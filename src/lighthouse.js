import fs from "node:fs";
import path from "node:path";
import lighthouse from "lighthouse";

const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"];

async function loadDesktopConfig() {
  try {
    const module = await import("lighthouse/core/config/desktop-config.js");
    return module.default;
  } catch {
    return undefined;
  }
}

function pickAudits(lhr, ids) {
  return ids
    .map((id) => {
      const audit = lhr.audits?.[id];
      if (!audit) return null;
      return { id, score: audit.score, display: audit.displayValue ?? null, numericValue: audit.numericValue ?? null, title: audit.title };
    })
    .filter(Boolean);
}

export async function runLighthouse(url, port, variant, outDir) {
  const started = Date.now();
  const desktopConfig = variant === "desktop" ? await loadDesktopConfig() : undefined;
  const options = {
    port,
    output: "json",
    logLevel: "error",
    onlyCategories: CATEGORIES,
    formFactor: variant,
    screenEmulation:
      variant === "desktop"
        ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }
        : { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
    throttling:
      variant === "desktop"
        ? { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0 }
        : { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4, requestLatencyMs: 562.5, downloadThroughputKbps: 1474.56, uploadThroughputKbps: 675 },
    maxWaitForLoad: 30000,
  };

  try {
    const result = await lighthouse(url, options, desktopConfig);
    if (!result?.lhr) throw new Error("no lighthouse result");
    const lhr = result.lhr;
    const scores = {};
    for (const category of CATEGORIES) {
      const value = lhr.categories?.[category]?.score;
      scores[category] = value === null || value === undefined ? null : Math.round(value * 100);
    }
    const metrics = pickAudits(lhr, ["largest-contentful-paint", "cumulative-layout-shift", "total-blocking-time", "first-contentful-paint", "speed-index"]);
    const imageAudits = pickAudits(lhr, ["modern-image-formats", "uses-responsive-images", "uses-optimized-images", "efficient-animated-content"]);
    const a11yFailures = Object.values(lhr.audits ?? {})
      .filter((audit) => audit.score !== null && audit.score < 1 && lhr.categories?.accessibility?.auditRefs?.some((ref) => ref.id === audit.id))
      .map((audit) => ({ id: audit.id, title: audit.title, score: audit.score }))
      .slice(0, 6);

    const file = path.join(outDir, `lighthouse__${variant}.json`);
    fs.writeFileSync(file, JSON.stringify(lhr));
    return {
      variant,
      ok: true,
      scores,
      metrics,
      imageAudits,
      a11yFailures,
      reportPath: path.relative(path.dirname(outDir), file),
      durationMs: Date.now() - started,
      lighthouseVersion: lhr.lighthouseVersion ?? null,
    };
  } catch (error) {
    return { variant, ok: false, error: String(error.message).slice(0, 300), durationMs: Date.now() - started };
  }
}
