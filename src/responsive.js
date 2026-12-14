import path from "node:path";
import { probe, reducedMotionProbe } from "./page-probe.js";

const NAV_TIMEOUT = 45000;
const SETTLE_MS = 1500;

async function openPage(browser, viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    userAgent: undefined,
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  const badResponses = [];
  const imageBytes = new Map();

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text().replace(/\s+/g, " ").slice(0, 240));
  });
  page.on("pageerror", (error) => pageErrors.push(String(error.message).slice(0, 240)));
  page.on("requestfailed", (request) =>
    failedRequests.push({ url: request.url().slice(0, 200), error: request.failure()?.errorText ?? "unknown" }),
  );
  page.on("response", (response) => {
    const status = response.status();
    if (status >= 400) badResponses.push({ url: response.url().slice(0, 200), status });
    const type = response.headers()["content-type"] || "";
    if (type.startsWith("image/")) {
      const length = Number(response.headers()["content-length"] || 0);
      imageBytes.set(response.url(), { bytes: length, type });
    }
  });

  return { context, page, consoleErrors, pageErrors, failedRequests, badResponses, imageBytes };
}

export async function sweep(browser, project, viewports, shotsDir) {
  const results = [];
  let baselineAnimations = null;

  for (const viewport of viewports) {
    const session = await openPage(browser, viewport);
    const { page } = session;
    const started = Date.now();
    let status = null;
    let navigationError = null;
    try {
      const response = await page.goto(project.url, { waitUntil: "domcontentloaded", timeout: NAV_TIMEOUT });
      status = response ? response.status() : null;
      await page.waitForLoadState("load", { timeout: 15000 }).catch(() => {});
    } catch (error) {
      navigationError = String(error.message).slice(0, 240);
    }
    await page.waitForTimeout(SETTLE_MS);

    let metrics = null;
    let probeError = null;
    try {
      metrics = await page.evaluate(probe);
    } catch (error) {
      probeError = String(error.message).slice(0, 200);
    }

    const measuredUrl = page.url();
    const screenshot = path.join(shotsDir, `${project.id}__${viewport.name}.png`);
    let screenshotOk = true;
    try {
      await page.screenshot({ path: screenshot, fullPage: true, timeout: 30000 });
    } catch {
      screenshotOk = false;
    }

    let reducedMotion = null;
    if (viewport.name === "1440x900" && metrics) {
      baselineAnimations = metrics.runningAnimations;
      try {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.waitForTimeout(400);
        const reduced = await page.evaluate(reducedMotionProbe);
        reducedMotion = {
          animationsDefault: baselineAnimations,
          animationsReduced: reduced,
          respected: reduced < baselineAnimations || baselineAnimations === 0,
        };
      } catch {
        reducedMotion = null;
      }
    }

    const imageList = metrics?.images ?? [];
    const oversized = imageList.filter((img) => img.natural[0] > 0 && img.displayed[0] > 0 && img.natural[0] > img.displayed[0] * 2.2);
    const formats = [...new Set([...session.imageBytes.values()].map((entry) => entry.type))];
    const bytes = [...session.imageBytes.values()].reduce((sum, entry) => sum + entry.bytes, 0);

    results.push({
      viewport,
      status,
      navigationError,
      probeError,
      durationMs: Date.now() - started,
      measuredUrl,
      screenshot: path.relative(path.dirname(shotsDir), screenshot),
      screenshotOk,
      scrollWidth: metrics?.scrollWidth ?? null,
      overflow: metrics ? metrics.overflow : null,
      wide: metrics?.wide ?? [],
      clipped: metrics?.clipped ?? [],
      overlaps: metrics?.overlaps ?? [],
      interactiveCount: metrics?.interactiveCount ?? null,
      smallTargetCount: metrics?.smallTargetCount ?? null,
      smallTargets: metrics?.smallTargets ?? [],
      documentHeight: metrics?.documentHeight ?? null,
      h1: metrics?.h1 ?? [],
      title: metrics?.title ?? null,
      consoleErrors: session.consoleErrors,
      pageErrors: session.pageErrors,
      failedRequests: session.failedRequests,
      badResponses: session.badResponses,
      images: {
        count: imageList.length,
        oversized: oversized.length,
        oversizedSample: oversized.slice(0, 3),
        formats,
        bytes: bytes || null,
      },
      animations: {
        running: metrics?.runningAnimations ?? null,
        animatedElements: metrics?.animatedElements ?? null,
        reducedMotion,
      },
    });

    await session.context.close();
  }

  return results;
}

async function probeEndpoint(check) {
  const started = Date.now();
  const at = new Date().toISOString();
  try {
    const init = { redirect: "follow", signal: AbortSignal.timeout(45000), method: check.method ?? "GET" };
    if (check.body !== undefined) {
      init.method = check.method ?? "POST";
      init.headers = { "content-type": "application/json" };
      init.body = JSON.stringify(check.body);
    }
    const response = await fetch(check.url, init);
    const latency = Date.now() - started;
    let jsonKeyFound = null;
    let bodySnippet = null;
    const type = response.headers.get("content-type") || "";
    if (check.expectJsonKey) {
      try {
        const body = await response.json();
        jsonKeyFound = Object.prototype.hasOwnProperty.call(body, check.expectJsonKey);
      } catch {
        jsonKeyFound = false;
      }
    } else if (type.includes("text/html")) {
      bodySnippet = (await response.text()).slice(0, 120).replace(/\s+/g, " ");
    }
    // A documented endpoint that answers "not configured" is a correct state for
    // a project that does not offer that capability, so a listed status counts as
    // a pass and is reported as accepted by design.
    const acceptedStatus = (check.acceptStatus ?? []).includes(response.status);
    // A documented route that demands a credential we do not hold is neither a
    // pass nor a product fault: it is recorded as unverified with the exact
    // credential named, and it does not count against the project's API column.
    const credentialBlocked = Boolean(check.requiresCredential) && (response.status === 401 || response.status === 403);
    return {
      ...check,
      label: check.label,
      url: check.url,
      method: check.method ?? "GET",
      status: response.status,
      acceptedStatus,
      latencyMs: latency,
      credentialBlocked,
      credential: check.requiresCredential ?? null,
      ok: (response.ok || acceptedStatus) && (check.expectJsonKey ? jsonKeyFound === true : true),
      expectJsonKey: check.expectJsonKey ?? null,
      jsonKeyFound,
      bodySnippet,
      at,
    };
  } catch (error) {
    return {
      label: check.label,
      url: check.url,
      status: null,
      latencyMs: Date.now() - started,
      ok: false,
      error: String(error.message).slice(0, 200),
      at,
    };
  }
}

const RETRY_DELAY_MS = 5000;
const RETRY_ATTEMPTS = 4;

// A single failed probe does not say whether an endpoint is down or flapping on a
// cold start. Retry it and keep every attempt, so the report can state how many
// attempts failed in a row and how long recovery took.
export async function checkEndpoints(project) {
  const results = [];
  for (const check of project.checks ?? []) {
    const first = await probeEndpoint(check);
    const attempts = [{ at: first.at, status: first.status, ok: first.ok, latencyMs: first.latencyMs, error: first.error ?? null }];
    let final = first;
    let consecutiveFailures = first.ok ? 0 : 1;
    let recoveredAfterMs = null;
    while (!final.ok && !final.credentialBlocked && attempts.length <= RETRY_ATTEMPTS) {
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      final = await probeEndpoint(check);
      attempts.push({ at: final.at, status: final.status, ok: final.ok, latencyMs: final.latencyMs, error: final.error ?? null });
      if (final.ok) {
        recoveredAfterMs = new Date(final.at).getTime() - new Date(attempts[0].at).getTime();
        break;
      }
      consecutiveFailures += 1;
    }
    results.push({
      ...final,
      ok: attempts.some((attempt) => attempt.ok),
      attempts,
      attemptCount: attempts.length,
      consecutiveFailures,
      recoveredAfterMs,
      flapping: recoveredAfterMs !== null && attempts.some((attempt) => !attempt.ok),
      firstAttemptStatus: first.status,
      firstAttemptError: first.error ?? null,
    });
  }
  return results;
}
