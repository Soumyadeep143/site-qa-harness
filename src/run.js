import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import * as chromeLauncher from "chrome-launcher";
import { sweep, checkEndpoints } from "./responsive.js";
import { runLighthouse } from "./lighthouse.js";
import { crawlLinks } from "./links.js";
import { runRepoChecks, checkDeploymentCap } from "./repo-checks.js";
import { buildReport, writeTracker, writeReadiness, writeProductReadiness } from "./report.js";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

function parseArgs(argv) {
  const args = { only: null, skipLighthouse: false, concurrency: 2, viewports: null, resume: null, lighthouseOnly: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--only") args.only = (argv[++i] ?? "").split(",").map((value) => value.trim()).filter(Boolean);
    else if (arg === "--skip-lighthouse") args.skipLighthouse = true;
    else if (arg === "--concurrency") args.concurrency = Number(argv[++i] ?? 2);
    else if (arg === "--viewports") args.viewports = (argv[++i] ?? "").split(",").map((value) => value.trim()).filter(Boolean);
    else if (arg === "--resume") args.resume = argv[++i] ?? null;
    else if (arg === "--lighthouse-only") args.lighthouseOnly = true;
    else if (arg === "--checks-only") args.checksOnly = true;
    else if (arg === "--responsive-only") args.responsiveOnly = true;
    else if (arg === "--endpoints-only") args.endpointsOnly = true;
    else if (arg === "--refresh-lighthouse") args.refreshLighthouse = true;
    else if (arg === "--variants") args.variants = (argv[++i] ?? "").split(",").map((value) => value.trim()).filter(Boolean);
  }
  return args;
}

async function mapWithLimit(items, limit, worker) {
  const results = [];
  let index = 0;
  const runners = Array.from({ length: Math.max(1, limit) }, async () => {
    while (index < items.length) {
      const current = index;
      index += 1;
      results[current] = await worker(items[current], current);
    }
  });
  await Promise.all(runners);
  return results;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, "config", "projects.json"), "utf8"));
  const viewports = args.viewports ? config.viewports.filter((viewport) => args.viewports.includes(viewport.name)) : config.viewports;
  const projects = args.only ? config.projects.filter((project) => args.only.includes(project.id)) : config.projects;

  const runId = args.resume ?? new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const outDir = path.join(ROOT, "reports", runId);
  const shotsRoot = path.join(outDir, "shots");
  fs.mkdirSync(shotsRoot, { recursive: true });

  // Resume support: keep projects already measured in this run directory so a
  // long sweep can be split across invocations without losing work.
  const previousPath = path.join(outDir, "report.json");
  const previous = args.resume && fs.existsSync(previousPath) ? JSON.parse(fs.readFileSync(previousPath, "utf8")) : null;
  const doneIds = new Set((previous?.projects ?? []).filter((item) => item.viewports?.length).map((item) => item.id));
  const pending = args.lighthouseOnly || args.checksOnly || args.endpointsOnly
    ? []
    : args.responsiveOnly
      ? projects
      : projects.filter((project) => !doneIds.has(project.id));
  for (const project of projects) fs.mkdirSync(path.join(shotsRoot, project.id), { recursive: true });

  console.log(`[qa] run ${runId}: ${projects.length} projects x ${viewports.length} viewports (${pending.length} pending)`);

  const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-dev-shm-usage"] });

  const persist = (currentFresh) => {
    const byId = new Map();
    for (const item of [...(previous?.projects ?? []), ...currentFresh]) {
      if (item?.id) byId.set(item.id, item);
    }
    const combined = [...byId.values()].sort(
      (a, b) => config.projects.findIndex((project) => project.id === a.id) - config.projects.findIndex((project) => project.id === b.id),
    );
    const partial = buildReport({
      deploymentCap,
      runId,
      generatedAt: new Date().toISOString(),
      viewports,
      shotsRoot: path.relative(ROOT, shotsRoot),
      projects: combined,
    });
    fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify(partial, null, 2));
    writeTracker(partial, outDir);
    writeReadiness(partial, outDir);
    writeProductReadiness(partial, outDir);
    fs.copyFileSync(path.join(outDir, "tracker.md"), path.join(ROOT, "tracker.md"));
    return partial;
  };

  let deploymentCap = previous?.deploymentCap ?? null;
  const completed = [];
  const fresh = await mapWithLimit(pending, args.concurrency, async (project) => {
    const result = await (async () => {
    const shotsDir = path.join(shotsRoot, project.id);
    const started = Date.now();
    console.log(`[qa] ${project.id}: responsive sweep`);
    const viewportResults = await sweep(browser, project, viewports, shotsDir);

    console.log(`[qa] ${project.id}: endpoint checks`);
    const checks = await checkEndpoints(project);

    console.log(`[qa] ${project.id}: link crawl`);
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    let links = { ok: false, error: "not attempted", links: [] };
    try {
      await page.goto(project.url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(1000);
      links = await crawlLinks(page, project.url);
    } catch (error) {
      links = { ok: false, error: String(error.message).slice(0, 200), links: [] };
    }
    await context.close();

    return {
      ...project,
      shotsDir: path.relative(ROOT, shotsDir),
      durationMs: Date.now() - started,
      viewports: viewportResults,
      checks,
      links,
      // A re-sweep must not throw away work another pass already produced.
      lighthouse: previous?.projects?.find((item) => item.id === project.id)?.lighthouse ?? [],
      repoChecks: previous?.projects?.find((item) => item.id === project.id)?.repoChecks ?? null,
    };
    })();
    completed.push(result);
    persist(completed);
    console.log(`[qa] ${project.id}: saved`);
    return result;
  });

  await browser.close();

  // One row per project: a re-sweep replaces the stored row rather than adding
  // a second one beside it.
  const mergedById = new Map();
  for (const item of [...(previous?.projects ?? []).filter((entry) => doneIds.has(entry.id)), ...fresh]) {
    mergedById.set(item.id, item);
  }
  let results = [...mergedById.values()]
    .filter((item) => config.projects.some((project) => project.id === item.id))
    .sort((a, b) => config.projects.findIndex((project) => project.id === a.id) - config.projects.findIndex((project) => project.id === b.id));

  if (args.endpointsOnly) {
    for (const project of results.filter((item) => !args.only || args.only.includes(item.id))) {
      console.log(`[qa] ${project.id}: endpoint re-probe`);
      const current = config.projects.find((entry) => entry.id === project.id) ?? {};
      if (current.checks) project.checks = await checkEndpoints({ ...project, checks: current.checks });
      else project.checks = await checkEndpoints(project);
      if (current.noApi) project.noApi = true;
      const failed = project.checks.filter((check) => !check.ok || check.flapping);
      if (failed.length) {
        console.log(`[qa] ${project.id}: ${failed.map((check) => `${check.label} ${check.attemptCount} attempts, ${check.consecutiveFailures} consecutive failures`).join("; ")}`);
      }
    }
    persist(results);
  }

  if (args.checksOnly) {
    const targets = (previous?.projects ?? [])
      .filter((project) => !args.only || args.only.includes(project.id))
      .map((project) => {
        // Projects stored by an earlier run may predate config fields; take the
        // current repo mapping from config rather than the stale snapshot.
        const current = config.projects.find((entry) => entry.id === project.id) ?? {};
        return { ...project, repo: current.repo ?? project.repo, vercelProject: current.vercelProject ?? project.vercelProject };
      });
    deploymentCap = await checkDeploymentCap();
    console.log(`[qa] deployment cap: ${deploymentCap.ok ? `${deploymentCap.count}/${deploymentCap.cap} in the last 24h` : deploymentCap.reason}`);
    for (const project of targets) {
      console.log(`[qa] ${project.id}: repo + security + render checks`);
      project.repoChecks = await runRepoChecks(project);
    }
    // The final report is built from `results`, so the freshly checked rows must
    // replace their stale counterparts there too, not only in report.json.
    for (const target of targets) {
      const index = results.findIndex((item) => item.id === target.id);
      if (index >= 0) results[index] = target;
      else results.push(target);
    }
    persist(targets);
  }

  if (!args.skipLighthouse && !args.checksOnly && !args.responsiveOnly && !args.endpointsOnly) {
    const chrome = await chromeLauncher.launch({
      chromePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
      chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage", "--log-level=3"],
      logLevel: "silent",
    });
    try {
      const variants = args.variants ?? ["mobile", "desktop"];
      const lighthouseTargets = (args.lighthouseOnly ? results : fresh)
        .filter((project) => args.refreshLighthouse || variants.some((variant) => !(project.lighthouse ?? []).some((run) => run.variant === variant)))
        .filter((project) => !args.only || args.only.includes(project.id));
      for (const project of lighthouseTargets) {
        for (const variant of variants) {
          if (!args.refreshLighthouse && (project.lighthouse ?? []).some((run) => run.variant === variant && run.ok)) continue;
          if (args.refreshLighthouse) project.lighthouse = (project.lighthouse ?? []).filter((run) => run.variant !== variant);
          console.log(`[qa] ${project.id}: lighthouse ${variant}`);
          const lhDir = path.join(outDir, "lighthouse", project.id);
          fs.mkdirSync(lhDir, { recursive: true });
          const run = await runLighthouse(project.url, chrome.port, variant, lhDir);
          project.lighthouse.push({ ...run, reportPath: path.relative(ROOT, path.join(lhDir, `lighthouse__${variant}.json`)) });
          persist(fresh.length ? fresh : results);
        }
      }
    } finally {
      await chrome.kill();
    }
  }

  const report = buildReport({
    deploymentCap,
    runId,
    generatedAt: new Date().toISOString(),
    viewports,
    shotsRoot: path.relative(ROOT, shotsRoot),
    projects: results,
  });

  fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));
  const tracker = writeTracker(report, outDir);
  fs.copyFileSync(tracker, path.join(ROOT, "tracker.md"));

  console.log(`[qa] wrote ${path.relative(ROOT, tracker)} and report.json`);
  for (const project of report.projects) {
    const v = project.verdicts;
    console.log(
      `[qa] ${project.id.padEnd(24)} responsive ${v.responsive.value.padEnd(22)} prod ${v.production.value.padEnd(9)} perf ${v.performance.value}`,
    );
  }
}

main().catch((error) => {
  console.error("[qa] failed:", error);
  process.exit(1);
});
