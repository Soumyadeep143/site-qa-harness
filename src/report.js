import fs from "node:fs";
import path from "node:path";

const clean = (viewport) =>
  viewport.status === 200 &&
  viewport.overflow === false &&
  viewport.clipped.length === 0 &&
  viewport.overlaps.length === 0 &&
  viewport.consoleErrors.length === 0 &&
  viewport.pageErrors.length === 0;

function whyDirty(viewport) {
  const reasons = [];
  if (viewport.status !== 200) reasons.push(`HTTP ${viewport.status ?? "no response"}`);
  if (viewport.overflow) reasons.push(`overflow ${viewport.scrollWidth}px`);
  if (viewport.clipped.length) reasons.push(`${viewport.clipped.length} clipped control(s)`);
  if (viewport.overlaps.length) reasons.push(`${viewport.overlaps.length} overlap(s)`);
  if (viewport.consoleErrors.length + viewport.pageErrors.length) reasons.push(`${viewport.consoleErrors.length + viewport.pageErrors.length} console error(s)`);
  return reasons.join(", ");
}

function verdicts(project) {
  const viewports = project.viewports;
  const responsiveClean = viewports.filter(clean).length;
  const dirty = viewports.filter((viewport) => !clean(viewport));

  const checks = project.checks ?? [];
  const checksPassed = checks.filter((check) => check.ok).length;
  const apiChecks = checks.filter((check) => /api|service/i.test(check.label));
  const apiPassed = apiChecks.filter((check) => check.ok).length;

  const desktopViewport = viewports.find((viewport) => viewport.viewport.name === "1440x900");
  const imageTotals = viewports.reduce(
    (acc, viewport) => ({ count: Math.max(acc.count, viewport.images.count), oversized: Math.max(acc.oversized, viewport.images.oversized) }),
    { count: 0, oversized: 0 },
  );
  const formats = [...new Set(viewports.flatMap((viewport) => viewport.images.formats))];
  const reduced = viewports.find((viewport) => viewport.animations.reducedMotion)?.animations.reducedMotion ?? null;
  const mobile = project.lighthouse?.find((run) => run.variant === "mobile");
  const desktop = project.lighthouse?.find((run) => run.variant === "desktop");

  const productionOk =
    (desktopViewport?.status === 200) &&
    (desktopViewport?.consoleErrors.length ?? 1) === 0 &&
    (desktopViewport?.pageErrors.length ?? 1) === 0 &&
    (apiChecks.length ? apiPassed === apiChecks.length : true);

  return {
    functionality: {
      value: checks.length ? `${checksPassed}/${checks.length} checks pass` : "not measured",
      ok: checks.length ? checksPassed === checks.length : null,
      evidence: checks.length
        ? checks.map((check) => `${check.label}: ${check.status ?? "error"}${check.latencyMs ? ` (${check.latencyMs} ms)` : ""}`).join("; ")
        : "no endpoint checks configured for this project",
    },
    responsive: {
      value: `${responsiveClean}/${viewports.length} viewports clean`,
      ok: responsiveClean === viewports.length,
      evidence: dirty.length ? dirty.map((viewport) => `${viewport.viewport.name}: ${whyDirty(viewport)}`).join("; ") : "no overflow, clipped controls, overlaps or console errors at any configured viewport",
    },
    images: {
      value: imageTotals.count === 0 ? "no images" : `${imageTotals.count} images, ${imageTotals.oversized} oversized`,
      ok: imageTotals.count === 0 ? null : imageTotals.oversized === 0,
      evidence: imageTotals.count === 0 ? "page renders no <img> elements" : `formats: ${formats.join(", ") || "unknown"}; oversized = natural width more than 2.2x displayed width`,
    },
    animations: {
      value: reduced ? `${desktopViewport?.animations.animatedElements ?? 0} animated elements, reduced-motion ${reduced.respected ? "respected" : "ignored"}` : "not measured",
      ok: reduced ? reduced.respected : null,
      evidence: reduced
        ? `running animations at 1440x900: ${reduced.animationsDefault} default, ${reduced.animationsReduced} with prefers-reduced-motion: reduce`
        : "reduced-motion check did not run",
    },
    backend: {
      value: apiChecks.length ? `${apiPassed}/${apiChecks.length} API checks pass` : "not measured",
      ok: apiChecks.length ? apiPassed === apiChecks.length : null,
      evidence: apiChecks.length
        ? apiChecks.map((check) => `${check.url} -> ${check.status ?? check.error ?? "error"}${check.expectJsonKey ? ` (json key ${check.expectJsonKey}: ${check.jsonKeyFound})` : ""}`).join("; ")
        : "no API endpoint configured for this project",
    },
    tests: {
      value: "not measured",
      ok: null,
      evidence: "this harness runs from outside the repository and cannot see a project's test suite",
    },
    performance: {
      value: mobile?.ok || desktop?.ok ? `mobile ${mobile?.scores?.performance ?? "–"} · desktop ${desktop?.scores?.performance ?? "–"}` : "not measured",
      ok: null,
      evidence: mobile?.ok || desktop?.ok ? `Lighthouse ${mobile?.lighthouseVersion ?? ""}; mobile report ${mobile?.reportPath ?? "–"}, desktop report ${desktop?.reportPath ?? "–"}` : mobile?.error ?? "Lighthouse did not run",
    },
    accessibility: {
      value: mobile?.ok || desktop?.ok ? `mobile ${mobile?.scores?.accessibility ?? "–"} · desktop ${desktop?.scores?.accessibility ?? "–"}` : "not measured",
      ok: null,
      evidence: mobile?.ok ? `failing audits (mobile): ${(mobile.a11yFailures ?? []).map((audit) => audit.id).join(", ") || "none"}` : mobile?.error ?? "Lighthouse did not run",
    },
    production: {
      value: productionOk ? "verified" : "failed",
      ok: productionOk,
      evidence: [
        `frontend at 1440x900: HTTP ${desktopViewport?.status ?? "no response"}`,
        `console errors: ${desktopViewport?.consoleErrors.length ?? "?"}`,
        apiChecks.length ? `API: ${apiPassed}/${apiChecks.length}` : "no API configured",
        project.links?.ok ? `internal links: ${project.links.dead}/${project.links.checked} dead` : "link crawl unavailable",
      ].join(" · "),
    },
  };
}

export function buildReport(run) {
  const projects = run.projects.map((project) => ({ ...project, verdicts: verdicts(project) }));
  return { ...run, projects };
}

const ICON = { true: "PASS", false: "FAIL", null: "n/a" };

export function writeTracker(report, outDir) {
  const columns = [
    ["functionality", "Functionality preserved"],
    ["responsive", "Responsive"],
    ["images", "Images optimised"],
    ["animations", "Animations"],
    ["backend", "Backend verified"],
    ["tests", "Tests"],
    ["performance", "Performance"],
    ["accessibility", "Accessibility"],
    ["production", "Production verified"],
  ];

  const header = ["Project", ...columns.map(([, label]) => label), "Evidence"];
  const rows = report.projects.map((project) => {
    const cells = columns.map(([key]) => {
      const verdict = project.verdicts[key];
      const marker = verdict.ok === null ? "" : verdict.ok ? " ✅" : " ❌";
      return `${verdict.value}${marker}`;
    });
    return [`[${project.name}](${project.url})`, ...cells, `[shots](${project.shotsDir}) · [json](#${project.id})`];
  });

  const lines = [];
  lines.push(`# Site QA tracker`);
  lines.push("");
  lines.push(`Run ${report.runId} · ${report.projects.length} projects · ${report.viewports.length} viewports · generated ${report.generatedAt}`);
  lines.push("");
  lines.push(`Every cell is a measurement from this run. A cell that could not be measured says "not measured" rather than guessing. Screenshots are in \`${path.basename(report.shotsRoot)}/\`.`);
  lines.push("");
  lines.push(`| ${header.join(" | ")} |`);
  lines.push(`| ${header.map(() => "---").join(" | ")} |`);
  for (const row of rows) lines.push(`| ${row.join(" | ")} |`);
  lines.push("");
  lines.push(`## Evidence behind each cell`);
  lines.push("");
  for (const project of report.projects) {
    lines.push(`### ${project.name}`);
    lines.push("");
    lines.push(`URL: ${project.url}`);
    lines.push("");
    lines.push(`| Column | Value | Evidence |`);
    lines.push(`| --- | --- | --- |`);
    for (const [key, label] of columns) {
      const verdict = project.verdicts[key];
      lines.push(`| ${label} | ${ICON[verdict.ok === null ? "null" : String(verdict.ok)]} ${verdict.value} | ${verdict.evidence.replace(/\|/g, "\\|")} |`);
    }
    lines.push("");
    if (project.links?.ok) {
      lines.push(`Links: ${project.links.discovered} discovered, ${project.links.checked} checked, ${project.links.dead} dead${project.links.deadLinks.length ? ` (${project.links.deadLinks.map((link) => `${link.url} ${link.status ?? "error"}`).join(", ")})` : ""}.`);
      lines.push("");
    }
    const dirty = project.viewports.filter((viewport) => !clean(viewport));
    if (dirty.length) {
      lines.push(`Failing viewports:`);
      lines.push("");
      for (const viewport of dirty) {
        lines.push(`- \`${viewport.viewport.name}\` — ${whyDirty(viewport)} · screenshot \`${viewport.screenshot}\``);
      }
      lines.push("");
    }
  }
  lines.push(`## How to re-run`);
  lines.push("");
  lines.push("```bash");
  lines.push("npm install && npx playwright install chromium");
  lines.push("npm run qa                 # every project in config/projects.json");
  lines.push("npm run qa -- --only ecovision,skillsnap   # a subset");
  lines.push("npm run qa -- --skip-lighthouse            # fast responsive pass");
  lines.push("```");
  lines.push("");

  const file = path.join(outDir, "tracker.md");
  fs.writeFileSync(file, lines.join("\n"));
  return file;
}

export const GATES = {
  performance: 50,
  accessibility: 80,
  note: "A project is VERIFIED only when every gate below passes on this run.",
};

function gateRows(project) {
  const checks = project.checks ?? [];
  const apiChecks = checks.filter((check) => /api|service/i.test(check.label));
  const lighthouse = project.lighthouse ?? [];
  const mobile = lighthouse.find((run) => run.variant === "mobile");
  const desktop = lighthouse.find((run) => run.variant === "desktop");
  const reachable = project.viewports.some((viewport) => viewport.status === 200);
  const responsiveClean = project.viewports.every(clean);
  const consoleClean = project.viewports.every(
    (viewport) => viewport.consoleErrors.length === 0 && viewport.pageErrors.length === 0,
  );
  const oversized = project.viewports.some((viewport) => viewport.images.oversized > 0);
  return {
    reachable,
    checksPass: checks.length ? checks.every((check) => check.ok) : null,
    apiPass: apiChecks.length ? apiChecks.every((check) => check.ok) : null,
    responsiveClean,
    consoleClean,
    oversized,
    perfMobile: mobile?.scores?.performance ?? null,
    perfDesktop: desktop?.scores?.performance ?? null,
    a11yMobile: mobile?.scores?.accessibility ?? null,
    a11yDesktop: desktop?.scores?.accessibility ?? null,
  };
}

export function statusFor(project) {
  const g = gateRows(project);
  if (!g.reachable) return { status: "NOT STARTED", gates: g, reason: "no viewport returned HTTP 200" };
  if (g.apiPass === false) {
    const failing = (project.checks ?? []).filter((check) => /api|service/i.test(check.label) && !check.ok);
    return {
      status: "BLOCKED",
      gates: g,
      reason: `deployed API failing: ${failing.map((check) => `${check.label} ${check.status ?? check.error ?? "error"}`).join(", ")}`,
    };
  }
  if (!g.responsiveClean || !g.consoleClean || g.oversized) {
    const dirty = project.viewports.filter((viewport) => !clean(viewport));
    return {
      status: "TESTING",
      gates: g,
      reason: [
        dirty.length ? `${dirty.length}/${project.viewports.length} viewports with faults (${dirty.map((viewport) => viewport.viewport.name).join(", ")})` : null,
        !g.consoleClean ? "console errors on at least one viewport" : null,
        g.oversized ? "oversized images" : null,
      ].filter(Boolean).join("; "),
    };
  }
  const perfOk =
    (g.perfMobile === null || g.perfMobile >= GATES.performance) &&
    (g.perfDesktop === null || g.perfDesktop >= GATES.performance);
  const a11yOk =
    (g.a11yMobile === null || g.a11yMobile >= GATES.accessibility) &&
    (g.a11yDesktop === null || g.a11yDesktop >= GATES.accessibility);
  if (g.perfMobile === null && g.perfDesktop === null) {
    return { status: "TESTING", gates: g, reason: "Lighthouse has not run for this project yet" };
  }
  if (!perfOk || !a11yOk) {
    return {
      status: "TESTING",
      gates: g,
      reason: [
        !perfOk ? `performance below ${GATES.performance} (mobile ${g.perfMobile ?? "–"}, desktop ${g.perfDesktop ?? "–"})` : null,
        !a11yOk ? `accessibility below ${GATES.accessibility} (mobile ${g.a11yMobile ?? "–"}, desktop ${g.a11yDesktop ?? "–"})` : null,
      ].filter(Boolean).join("; "),
    };
  }
  return { status: "VERIFIED", gates: g, reason: "all gates pass on this run" };
}

export function writeReadiness(report, outDir) {
  const rows = report.projects.map((project) => ({ project, verdict: statusFor(project) }));
  const counts = rows.reduce((acc, row) => ({ ...acc, [row.verdict.status]: (acc[row.verdict.status] ?? 0) + 1 }), {});
  const order = ["VERIFIED", "TESTING", "AUDITING", "IMPLEMENTING", "BLOCKED", "NOT STARTED"];

  const lines = [];
  lines.push("# Production readiness");
  lines.push("");
  lines.push(`Run ${report.runId} · generated ${report.generatedAt} · ${report.projects.length} projects · ${report.viewports.length} viewports`);
  lines.push("");
  lines.push("Every line below is produced by a measurement in this run. Statuses are one of NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED.");
  lines.push("");
  lines.push("Gates for VERIFIED: page reachable at every viewport with HTTP 200; no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports; zero console and page errors; every configured endpoint check passing; no oversized images; Lighthouse performance at least 50 and accessibility at least 80 on both mobile and desktop.");
  lines.push("");
  lines.push("| Status | Count |");
  lines.push("| --- | --- |");
  for (const status of order) if (counts[status]) lines.push(`| ${status} | ${counts[status]} |`);
  lines.push("");
  lines.push("| Project | Status | Functionality | API | Responsive | Console | Perf (m/d) | A11y (m/d) | Why |");
  lines.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const { project, verdict } of rows) {
    const g = verdict.gates;
    const responsiveClean = project.viewports.filter(clean).length;
    lines.push(
      `| [${project.name}](${project.url}) | **${verdict.status}** | ${g.checksPass === null ? "not measured" : g.checksPass ? "pass" : "fail"} | ${
        g.apiPass === null ? "not measured" : g.apiPass ? "pass" : "fail"
      } | ${responsiveClean}/${project.viewports.length} clean | ${g.consoleClean ? "clean" : "errors"} | ${g.perfMobile ?? "–"}/${g.perfDesktop ?? "–"} | ${
        g.a11yMobile ?? "–"
      }/${g.a11yDesktop ?? "–"} | ${verdict.reason.replace(/\|/g, "\\|")} |`,
    );
  }
  lines.push("");
  lines.push("## Per-project evidence");
  lines.push("");
  for (const { project, verdict } of rows) {
    lines.push(`### ${project.name} — ${verdict.status}`);
    lines.push("");
    lines.push(`URL ${project.url} · screenshots \`${project.shotsDir}\``);
    lines.push("");
    lines.push(`- Reason: ${verdict.reason}`);
    for (const check of project.checks ?? []) {
      lines.push(`- Endpoint ${check.label}: ${check.url} -> ${check.status ?? check.error ?? "error"}${check.latencyMs ? ` in ${check.latencyMs} ms` : ""}`);
    }
    const dirty = project.viewports.filter((viewport) => !clean(viewport));
    for (const viewport of dirty) {
      lines.push(`- ${viewport.viewport.name}: ${whyDirty(viewport)} (${viewport.screenshot})`);
    }
    if (project.links?.ok) {
      lines.push(`- Internal links: ${project.links.checked} checked, ${project.links.dead} dead`);
    }
    lines.push("");
  }

  const file = path.join(outDir, "PRODUCTION_READINESS.md");
  fs.writeFileSync(file, lines.join("\n"));
  fs.copyFileSync(file, path.join(path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."), "PRODUCTION_READINESS.md"));
  return file;
}

const NOT_MEASURED = "not measured";

// One counter per assertion the parent asked to see separately. A viewport only
// counts as clean for the reason named here, so "0/12" always says which fault.
export function assertionCounts(project) {
  const viewports = project.viewports ?? [];
  const targetsMeasured = viewports.filter((viewport) => typeof viewport.smallTargetCount === "number").length;
  return {
    total: viewports.length,
    overflow: viewports.filter((v) => v.overflow === false).length,
    clipped: viewports.filter((v) => (v.clipped?.length ?? 1) === 0).length,
    overlaps: viewports.filter((v) => (v.overlaps?.length ?? 1) === 0).length,
    // Only viewports whose document was a real 200 count for or against a
    // project; an error document is reported separately, never scored here.
    console: viewports.filter((v) => v.status === 200 && v.consoleErrors.length + v.pageErrors.length === 0).length,
    requests: viewports.filter((v) => v.status === 200 && (v.failedRequests?.length ?? 0) + (v.badResponses?.length ?? 0) === 0).length,
    documentsOk: viewports.filter((v) => v.status === 200).length,
    targets: viewports.filter((v) => v.smallTargetCount === 0).length,
    targetsMeasured,
    failedRequestTotal: viewports.filter((v) => v.status === 200).reduce((sum, v) => sum + (v.failedRequests?.length ?? 0), 0),
    badResponseTotal: viewports.filter((v) => v.status === 200).reduce((sum, v) => sum + (v.badResponses?.length ?? 0), 0),
    consoleTotal: viewports.filter((v) => v.status === 200).reduce((sum, v) => sum + v.consoleErrors.length + v.pageErrors.length, 0),
    smallTargetTotal: viewports.reduce((sum, v) => sum + (v.smallTargetCount ?? 0), 0),
    overflowViewports: viewports.filter((v) => v.overflow).map((v) => v.viewport.name),
    clippedViewports: viewports.filter((v) => (v.clipped?.length ?? 0) > 0).map((v) => v.viewport.name),
    overlapViewports: viewports.filter((v) => (v.overlaps?.length ?? 0) > 0).map((v) => v.viewport.name),
    consoleViewports: viewports.filter((v) => v.consoleErrors.length + v.pageErrors.length).map((v) => v.viewport.name),
    requestViewports: viewports.filter((v) => (v.failedRequests?.length ?? 0) + (v.badResponses?.length ?? 0)).map((v) => v.viewport.name),
    targetViewports: viewports.filter((v) => (v.smallTargetCount ?? 0) > 0).map((v) => v.viewport.name),
  };
}

function statusFromCount(clean, total) {
  if (!total) return NOT_MEASURED;
  if (clean === total) return "VERIFIED";
  return "TESTING";
}

function cell(value, status) {
  return status === NOT_MEASURED ? NOT_MEASURED : `${status} ${value}`;
}

export function writeProductReadiness(report, outDir) {
  const rows = report.projects.map((project) => {
    const g = gateRows(project);
    const repoChecks = project.repoChecks ?? {};
    const apiChecksAll = (project.checks ?? []).filter((check) => /api|service/i.test(check.label));
    const credentialBlockedChecks = apiChecksAll.filter((check) => check.credentialBlocked && !check.ownerVerified);
    // A route the owner of its credential verified is verified, not missing: this
    // harness does not hold third-party credentials and should not ask for them.
    const ownerVerifiedChecks = apiChecksAll.filter((check) => check.ownerVerified);
    // A route that demands a credential this run does not hold is named, not
    // counted against the project: it proves neither a pass nor a fault.
    const apiChecks = apiChecksAll.filter((check) => !check.credentialBlocked && !check.ownerVerified);
    const a = assertionCounts(project);

    const noApi = Boolean(project.noApi);
    const apiStatus = noApi
      ? "none on this URL"
      : !apiChecks.length
        ? NOT_MEASURED
        : apiChecks.every((c) => c.ok)
          ? "VERIFIED"
          : "BLOCKED";
    const overflowStatus = statusFromCount(a.overflow, a.total);
    const clippedStatus = statusFromCount(a.clipped, a.total);
    const overlapsStatus = statusFromCount(a.overlaps, a.total);
    const consoleStatus = statusFromCount(a.console, a.total);
    const requestsStatus = statusFromCount(a.requests, a.total);
    const targetsStatus = a.targetsMeasured === a.total && a.total ? statusFromCount(a.targets, a.total) : NOT_MEASURED;
    const responsiveStatus = [overflowStatus, clippedStatus, overlapsStatus, consoleStatus, requestsStatus].every((status) => status === "VERIFIED") ? "VERIFIED" : "TESTING";

    const sec = repoChecks.security;
    const securityStatus = !sec || !sec.ok
      ? "BLOCKED"
      : sec.secrets.length
        ? "TESTING"
        : sec.headers.hsts && sec.headers.contentTypeOptions
          ? "VERIFIED"
          : "TESTING";
    const deploy = repoChecks.commit;
    const capAtLimit = Boolean(report.deploymentCap?.ok && report.deploymentCap.atCap);
    const deployStatus = !deploy || deploy.status === "not measured"
      ? NOT_MEASURED
      : deploy.status === "match"
        ? "VERIFIED"
        : capAtLimit
          ? "BLOCKED"
          : "TESTING";
    const render = repoChecks.render;
    const mobileLh = (project.lighthouse ?? []).find((run) => run.variant === "mobile");
    const lcpMetric = (mobileLh?.metrics ?? []).find((metric) => metric.id === "largest-contentful-paint");
    const clsMetric = (mobileLh?.metrics ?? []).find((metric) => metric.id === "cumulative-layout-shift");
    const docs = repoChecks.docs;
    const roadmapPresent = Boolean(docs?.ok && docs.present?.includes("ROADMAP.md"));

    const measuredUrls = [...new Set((project.viewports ?? []).map((v) => v.measuredUrl).filter(Boolean))];

    const reachable = (project.viewports ?? []).some((viewport) => viewport.status === 200);
    // Separate the reasons a row is not VERIFIED, so "nothing landed" and "landed
    // and waiting for a build" never read the same.
    const apiCounts = noApi ? [] : [apiStatus];
    const measuredFaults = [overflowStatus, clippedStatus, overlapsStatus, consoleStatus, requestsStatus, targetsStatus, securityStatus, ...apiCounts].filter(
      (value) => value !== "VERIFIED" && value !== NOT_MEASURED,
    ).length;
    const notMeasured = [overflowStatus, clippedStatus, overlapsStatus, consoleStatus, requestsStatus, targetsStatus, securityStatus, apiStatus].filter(
      (value) => value === NOT_MEASURED,
    ).length;
    const behindMain = deployStatus === "BLOCKED";
    const blockerClass = !reachable
      ? "not reachable"
      : behindMain && measuredFaults
        ? "behind main + measured faults"
        : behindMain
          ? "behind main only"
          : measuredFaults
            ? "measured faults"
            : notMeasured
              ? "not measured columns"
              : "none";
    const docsComplete = Boolean(docs?.ok && docs.count === docs.total);
    const status = !reachable
      ? "NOT STARTED"
      : apiStatus === "BLOCKED" || deployStatus === "BLOCKED"
        ? "BLOCKED"
        : deployStatus !== "VERIFIED"
          ? "TESTING"
          : [overflowStatus, clippedStatus, overlapsStatus, consoleStatus, requestsStatus, targetsStatus, securityStatus, ...apiCounts].every((value) => value === "VERIFIED") && docsComplete
            ? "VERIFIED"
            : "TESTING";

    return {
      project,
      status,
      blockerClass,
      measuredUrls,
      counts: a,
      cells: {
        Status: status,
        "Blocker class": blockerClass,
        P0: roadmapPresent ? "declared only" : NOT_MEASURED,
        P1: roadmapPresent ? "declared only" : NOT_MEASURED,
        P2: roadmapPresent ? "declared only" : NOT_MEASURED,
        API: apiStatus,
        Security: securityStatus,
        Overflow: `${a.overflow}/${a.total}`,
        Clipped: `${a.clipped}/${a.total}`,
        Overlaps: `${a.overlaps}/${a.total}`,
        Console: `${a.console}/${a.total} (${a.consoleTotal} errors)`,
        Requests: `${a.requests}/${a.total} (${a.failedRequestTotal + a.badResponseTotal} failed)`,
        Targets: a.targetsMeasured === a.total && a.total ? `${a.targets}/${a.total}` : NOT_MEASURED,
        Responsive: responsiveStatus,
        Tests: NOT_MEASURED,
        "Tests (claimed)": repoChecks.tests?.ok
          ? `CLAIMED${repoChecks.tests.counts.length ? ` ${repoChecks.tests.counts.slice(0, 2).join(", ")}` : " (no number parsed)"}`
          : NOT_MEASURED,
        Deployment: deployStatus,
        "Live build": deploy?.deployedSha ? `${deploy.deployedSha} live / ${deploy.repoSha} main` : NOT_MEASURED,
      },
      evidence: {
        API: (() => {
          const keyNote = credentialBlockedChecks.length
            ? `${credentialBlockedChecks.length} documented route(s) not verified because they require ${credentialBlockedChecks
                .map((check) => check.credential)
                .join(", ")}; `
            : "";
          const ownerNote = ownerVerifiedChecks.length
            ? `verified on the owner's report, not re-measured here: ${ownerVerifiedChecks
                .map((check) => `${check.label} reported by ${check.ownerVerified.by} (${check.ownerVerified.what})`)
                .join("; ")}; `
            : "";
          if (noApi) return `${keyNote}${ownerNote}no API on this URL by design; probed ${project.noApiEvidence ?? "the usual paths"}`;
          if (!apiChecks.length) return keyNote ? keyNote.trim() : "no API endpoint configured";
          const detail = apiChecks
            .map((check) => {
              const base = `${check.label} ${check.status ?? check.error ?? "error"}${check.acceptedStatus ? " (accepted by design, documented as not configured)" : ""}`;
              if (check.attemptCount > 1) {
                const sequence = check.attempts.map((attempt) => attempt.status ?? "error").join(" -> ");
                return `${base} (${check.attemptCount} attempts, ${sequence}${check.recoveredAfterMs !== null ? `, recovered after ${Math.round(check.recoveredAfterMs / 1000)}s` : ", no recovery"})`;
              }
              return base;
            })
            .join(", ");
          return keyNote + ownerNote + detail;
        })(),
        Security: sec?.ok
          ? `document HTTP ${sec.documentStatus ?? 200}; https: ${sec.https}; hsts: ${sec.headers.hsts ? "yes" : "no"}; csp: ${sec.headers.csp ? "yes" : "no"}; nosniff: ${sec.headers.contentTypeOptions ? "yes" : "no"}; referrer: ${sec.headers.referrerPolicy ? "yes" : "no"}; secrets in bundle: ${sec.secrets.length ? sec.secrets.join(", ") : "none"} (${sec.bundlesScanned ?? 0} bundles scanned)`
          : `${sec?.error ?? "page not reachable"}${sec?.documentStatus ? ` (document HTTP ${sec.documentStatus})` : ""}`,
        Overflow: a.overflowViewports.length
          ? `document scrollWidth wider than the viewport at ${a.overflowViewports.join(", ")}`
          : `document scrollWidth equals the viewport width at all ${a.total} viewports`,
        Clipped: a.clippedViewports.length
          ? `interactive controls crossing the viewport edge at ${a.clippedViewports.join(", ")}`
          : `no interactive control crosses the viewport edge at any of the ${a.total} viewports`,
        Overlaps: a.overlapViewports.length
          ? `interactive controls overlapping each other at ${a.overlapViewports.join(", ")}`
          : `no two interactive controls overlap at any of the ${a.total} viewports`,
        Console: a.consoleViewports.length
          ? `${a.consoleTotal} console and page errors across ${a.consoleViewports.length} viewports (${a.consoleViewports.join(", ")})`
          : `zero console and page errors at all ${a.total} viewports`,
        Requests: a.requestViewports.length
          ? `${a.failedRequestTotal} failed requests and ${a.badResponseTotal} HTTP 4xx/5xx responses across ${a.requestViewports.length} viewports (${a.requestViewports.join(", ")})`
          : `no failed requests and no 4xx/5xx responses at any of the ${a.total} viewports`,
        Targets: a.targetsMeasured === a.total && a.total
          ? a.smallTargetTotal
            ? `${a.smallTargetTotal} interactive elements under 24x24 px across ${a.targetViewports.length} viewports (${a.targetViewports.join(", ")})`
            : `every interactive element at least 24x24 px at all ${a.total} viewports`
          : "touch-target measurement has not run for this project yet",
        Responsive: `${a.overflow}/${a.total} overflow-clean, ${a.console}/${a.total} console-clean, ${a.requests}/${a.total} request-clean`,
        Tests: "this harness runs outside the repository and cannot read a project's test suite",
        "Tests (claimed)": repoChecks.tests?.ok
          ? `read from ${repoChecks.tests.source}${repoChecks.tests.lines.length ? `: ${repoChecks.tests.lines.join(" / ")}` : "; the file states no numeric count"}`
          : repoChecks.tests?.reason ?? "TEST_REPORT.md not read",
        Deployment: !deploy
          ? "no deployment comparison has run for this project yet"
          : deploy.status === "not measured"
            ? deploy.reason
            : deploy.status === "match"
              ? `${deploy.reason} (deployed ${deploy.deployedSha}, main ${deploy.repoSha})`
              : `${deploy.reason} (deployed ${deploy.deployedSha}, main ${deploy.repoSha})${capAtLimit ? `; Vercel is at the daily deployment cap (${report.deploymentCap.count}/${report.deploymentCap.cap} in 24h), so the fix cannot be deployed until the window resets` : ""}`,
        Docs: docs?.ok ? `${docs.count}/${docs.total} required documents present${docs.missing.length ? `; missing ${docs.missing.join(", ")}` : ""}` : docs?.reason ?? "repository not readable",
      },
      claimsVerified: repoChecks.claims?.claimsVerified ?? null,
      render,
      mobilePerf: mobileLh?.ok ? mobileLh.scores?.performance ?? null : null,
      mobileLhError: mobileLh?.ok ? null : mobileLh?.error ?? "Lighthouse has not run for this project",
      lcpMs: lcpMetric?.numericValue ?? null,
      lcpDisplay: lcpMetric?.display ?? null,
      cls: clsMetric?.numericValue ?? null,
      lhReport: mobileLh?.reportPath ?? null,
      liveBuildBehind: deploy?.status === "mismatch",
    };
  });

  const columns = ["Status", "Blocker class", "P0", "P1", "P2", "API", "Security", "Overflow", "Clipped", "Overlaps", "Console", "Requests", "Targets", "Responsive", "Tests", "Tests (claimed)", "Deployment", "Live build"];
  const lines = [];
  lines.push("# PRODUCT_READINESS");
  lines.push("");
  lines.push(`Run ${report.runId} · generated ${report.generatedAt} · ${report.projects.length} projects · ${report.viewports.length} viewports`);
  lines.push("");
  lines.push("Built from measurements taken by the QA harness, not from what each project reports about itself.");
  lines.push("");
  lines.push("Status vocabulary is fixed to six words and each project gets exactly one: NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED. The Status column is the single word. Every other column is a measurement, shown as a count so a change reads as a change.");
  lines.push("");
  lines.push("The Blocker class column says why a row is not VERIFIED: \"behind main\" means a build is owed, \"measured faults\" means something this harness measured is wrong, and \"behind main + measured faults\" means both. A deployment whose only newer commits are documentation counts as at head, and the report says so in that row.");
  lines.push("");
  lines.push("A project is VERIFIED only when every one of these holds on the live build: reachable at all twelve viewports with HTTP 200; no horizontal overflow, clipped or overlapping controls; zero console and page errors; no failed or 4xx/5xx requests; every interactive element at least 24x24 px; HTTPS with HSTS and nosniff on the response and no key-shaped string in the served bundles; every configured endpoint returning a real 200; the deployed commit equal to the latest commit on main; and all eight required documents present. Anything short of that is TESTING, and a live build behind main or a failing endpoint is BLOCKED.");
  lines.push("");
  lines.push("What this harness cannot measure, and therefore never marks VERIFIED: real authentication and authorization, real database operations, real critical user workflows end to end, and a project's own test suite. Those stay not measured here and belong to each project's own report. Screenshots are real captures at all twelve viewports, mobile through desktop, and are never reused across builds: a run re-captures them from the URL it measured.");
  lines.push("");
  lines.push("What is measurable from outside a project, and what is not:");
  lines.push("");
  lines.push("- **API** — a route the owner of its credential verified is recorded as verified on the owner's report, with the owner named, and stays in the documented count. This harness does not hold other parties' credentials and does not ask for them. Every other configured endpoint check must return a real 200 with the expected shape, or a status the project documents as correct for a capability it does not offer: a 503 whose body says the provider is not configured is a pass, marked accepted by design. Routes are taken from each project's API_INVENTORY.md rather than guessed, and the count of documented routes is printed next to the configured checks. VERIFIED only if all pass, BLOCKED if any fail. Where a project has no API on its measured URL the cell says \"none on this URL\" and the probe evidence is printed, so an absent API is never confused with an unmeasured one.");
  lines.push("- **Security** — HTTPS, HSTS, CSP, nosniff and referrer policy read from the live response, plus a scan of the served JavaScript for key-shaped strings. Headers are only scored when the document itself returned HTTP 200; an error document is recorded as not measured, never as a header fault. Header gaps are TESTING; secrets in a bundle are TESTING with the finding named.");
  lines.push("- **Overflow** — viewports where the document's scrollWidth is not wider than the viewport, out of 12. This is horizontal overflow only; vertical content taller than the viewport is normal on a scrolling page and is never counted as a fault.");
  lines.push("- **Clipped** — viewports where no interactive control crosses the viewport's left or right edge, out of 12.");
  lines.push("- **Overlaps** — viewports where no two interactive controls overlap by more than 35% of the smaller one, out of 12.");
  lines.push("- **Console** — viewports with zero console and page errors, out of 12, followed by the total number of errors seen across all twelve. A count moves when a project fixes one dead image; a pass/fail does not.");
  lines.push("- **Requests** — viewports with no failed requests and no HTTP 4xx/5xx responses, out of 12.");
  lines.push("- **Targets** — viewports where every interactive element is at least 24x24 CSS px (WCAG 2.2 AA 2.5.8), out of 12. A viewport is only unclean here for touch-target size; it says nothing about overflow or console.");
  lines.push("- **Responsive** — VERIFIED only when overflow, console and requests are all clean at all 12 viewports.");
  lines.push("- **Deployment** — the commit the host is serving compared with the latest commit on `main` in the repository.");
  lines.push("- **Tests** — not measurable from outside. Reported as not measured rather than inferred from a README.");
  lines.push("- **Tests (claimed)** — the counts a project states in its own TEST_REPORT.md, with the file path they came from. Marked CLAIMED and never merged with anything this harness measured.");
  lines.push("- **P0 / P1 / P2** — the harness cannot judge requirement completion. Where a ROADMAP.md exists it is marked \"declared only\"; it is never marked verified on the strength of a document.");
  lines.push("");
  lines.push("Every viewport is judged once per assertion, so a project can be clean on overflow and dirty on console at the same time. Both are true and both are reported.");
  lines.push("");
  const tableHeader = () => {
    lines.push(`| Project | ${columns.join(" | ")} | Docs | Self-report vs measurement |`);
    lines.push(`| --- | ${columns.map(() => "---").join(" | ")} | --- | --- |`);
  };
  const emit = (subset) => {
    for (const row of subset) {
      const docs = row.project.repoChecks?.docs;
      const disagreement =
        row.claimsVerified && (row.cells.Responsive !== "VERIFIED" || row.cells.API === "BLOCKED" || row.cells.Security !== "VERIFIED")
          ? "repo claims VERIFIED; harness disagrees"
          : row.claimsVerified
            ? "repo claims VERIFIED; harness agrees on the measured columns"
            : "no verification claim found";
      lines.push(`| [${row.project.name}](${row.project.url}) | ${columns.map((c) => row.cells[c]).join(" | ")} | ${docs?.ok ? `${docs.count}/${docs.total}` : "n/a"} | ${disagreement} |`);
    }
    lines.push("");
  };
  const main = rows.filter((row) => !row.project.separate);
  const separate = rows.filter((row) => row.project.separate);
  tableHeader();
  emit(main);
  if (separate.length) {
    lines.push("## Measured separately");
    lines.push("");
    lines.push("Not one of the ten tracked projects, measured with the same harness and the same viewports.");
    lines.push("");
    tableHeader();
    emit(separate);
  }
  const cap = report.deploymentCap;
  lines.push("## Account-level blockers");
  lines.push("");
  if (cap?.ok) {
    lines.push(
      `- **Vercel deployment cap** — the free plan allows ${cap.cap} deployments per account per day. Measured in the last ${cap.windowHours ?? 24} hours: **${cap.count} of ${cap.cap}**${cap.countIsLowerBound ? " (the API returns a page of 100, so this is a floor rather than an exact count)" : ""}${cap.atCap ? ", so the cap is used up" : ""}${cap.nextSlotAt ? `. The oldest deployment still inside the window was created at ${cap.oldestAt}, so the first slot frees 24 hours after that, at ${cap.nextSlotAt}` : ""}. A project whose fix is pushed but not deployed is blocked on this cap, not on its own work. Any row marked BLOCKED in the Deployment column is in that state.`,
    );
  } else {
    lines.push(`- **Vercel deployment cap** — not measured this run (${cap?.reason ?? "no Vercel token"}). The free plan allows 100 deployments per account per day; whether that limit was hit is therefore unknown for this run.`);
  }
  lines.push("");
  lines.push("## Prerender standard");
  lines.push("");
  lines.push("Settled 13 Dec, recorded here so every SPA row is measured against the same fix rather than each project inventing one:");
  lines.push("");
  lines.push("Build-time static prerender using the project's own Vite SSR build, with the rendered markup injected into `dist/index.html` and `hydrateRoot` for the static frame only. No framework migration, no SSR runtime, no third-party prerender service. ProdIntel is the reference implementation.");
  lines.push("");
  lines.push("Second rule, from the same reference implementation: a prerendered frame mirrors the layout and never invents a value. Where live data has not arrived it renders a placeholder that reserves the same height, so there is no reflow and nothing looks like a real number. A prerender that shows fabricated metrics, stale counts, or a spinner that shifts the page is a defect, not a shortcut.");
  lines.push("");
  lines.push("What this harness can measure of that rule: layout shift, in the CLS column below, which is what a shifting spinner produces. Whether a prerendered placeholder shows a fabricated number cannot be judged from outside; that stays with each project's own review, and this report does not claim to have checked it.");
  lines.push("## URL measured for each project");
  lines.push("");
  lines.push("The URL the harness actually loaded in the browser, after redirects, at every viewport. If a project has more than one live alias, this is the one the numbers above describe.");
  lines.push("");
  lines.push("| Project | URL measured (canonical) | URL loaded | Every domain on the same Vercel project |");
  lines.push("| --- | --- | --- | --- |");
  for (const row of rows) {
    const domains = row.project.repoChecks?.domains;
    lines.push(
      `| ${row.project.name} | ${row.project.url} | ${row.measuredUrls.length ? row.measuredUrls.join(", ") : "not measured"} | ${
        domains?.ok ? domains.domains.join(", ") : domains?.reason ?? "not measured"
      } |`,
    );
  }
  lines.push("");
  lines.push("## Itemised faults");
  lines.push("");
  lines.push("The measurement behind each failing cell, so a claim can be checked rather than taken on trust: document width against viewport width, every control that crosses the viewport edge, the size of every control under 24x24 px, and the exact requests that failed.");
  lines.push("");
  for (const row of rows) {
    const project = row.project;
    const viewports = project.viewports ?? [];
    const layoutBad = viewports.filter((v) => v.overflow || (v.clipped?.length ?? 0) > 0 || (v.overlaps?.length ?? 0) > 0);
    const targetBad = viewports.filter((v) => (v.smallTargetCount ?? 0) > 0);
    const requestBad = viewports.filter((v) => v.status === 200 && ((v.badResponses?.length ?? 0) + (v.failedRequests?.length ?? 0)) > 0);
    if (!layoutBad.length && !targetBad.length && !requestBad.length) continue;
    lines.push(`### ${project.name}`);
    lines.push("");
    for (const v of layoutBad) {
      const parts = [`document scrollWidth ${v.scrollWidth} vs viewport ${v.viewport.width}${v.overflow ? " (horizontal overflow)" : " (no horizontal overflow)"}`];
      if (v.clipped?.length) {
        parts.push(
          `crossing the edge: ${v.clipped
            .map((item) => `${item.tag}${item.cls ? `.${item.cls.split(" ")[0]}` : ""} at left ${item.rect.left} right ${item.rect.right}`)
            .join("; ")}`,
        );
      }
      if (v.overlaps?.length) {
        parts.push(`overlapping: ${v.overlaps.map((item) => `${item.a.tag}${item.a.cls ? `.${item.a.cls.split(" ")[0]}` : ""} over ${item.b.tag} by ${item.overlapPct}%`).join("; ")}`);
      }
      lines.push(`- ${v.viewport.name}: ${parts.join("; ")}`);
    }
    for (const v of targetBad) {
      const sample = (v.smallTargets ?? [])
        .slice(0, 4)
        .map((item) => `${item.tag}${item.cls ? `.${item.cls.split(" ")[0]}` : ""} ${item.rect.width}x${item.rect.height}${item.text ? ` "${item.text.slice(0, 24)}"` : ""}`)
        .join(", ");
      lines.push(`- ${v.viewport.name}: ${v.smallTargetCount} control(s) under 24x24 px${sample ? `, e.g. ${sample}` : ""}`);
    }
    if (requestBad.length) {
      const first = requestBad[0];
      const requests = [...(first.badResponses ?? []), ...(first.failedRequests ?? [])]
        .slice(0, 3)
        .map((item) => `${item.status ?? item.error} ${item.url}`);
      lines.push(`- failed requests, seen at ${requestBad.map((v) => v.viewport.name).join(", ")}: ${requests.join(" | ")}`);
    }
    lines.push("");
  }
  lines.push("## Rendering mode, mobile Lighthouse and LCP");
  lines.push("");
  lines.push("Rendering mode is read from the raw HTML the server returns, before any JavaScript runs: prerendered/static means the markup already contains the page, client-rendered SPA means the response is a shell. Every score below was measured by this run against the live URL in the URL table above, on a mobile Lighthouse profile, and copied out of the raw Lighthouse JSON saved in this run. The path to that file is the last column, so no score here is accepted without the report it came from.");
  lines.push("");
  lines.push("A number measured against a local static server is a local floor, not a production score, and is not recorded in this table. Where a project reports a figure like that (ProdIntel's 4.8 s LCP is the known case), it belongs in that project's own report as a floor.");
  lines.push("");
  lines.push("| Project | Rendering | Mobile performance | LCP | CLS | Raw Lighthouse report |");
  lines.push("| --- | --- | --- | --- | --- | --- |");
  for (const row of rows) {
    const mode = row.render?.ok ? row.render.mode : "not measured";
    const perf = row.mobilePerf === null ? "not measured" : String(row.mobilePerf);
    const lcp = row.lcpMs === null ? "not measured" : `${(row.lcpMs / 1000).toFixed(2)} s`;
    const cls = row.cls === null ? "not measured" : row.cls.toFixed(3);
    lines.push(`| ${row.project.name} | ${mode} | ${perf} | ${lcp} | ${cls} | ${row.lhReport ? `\`${row.lhReport}\`` : "not measured"} |`);
  }
  lines.push("");
  const spaRows = rows.filter((row) => row.render?.mode === "client-rendered SPA");
  if (spaRows.length) {
    lines.push(
      `**Same likely cause across the SPA bucket:** ${spaRows.map((row) => row.project.name).join(", ")} ${spaRows.length === 1 ? "serves" : "serve"} an empty HTML shell, so the largest element cannot paint until the JavaScript bundle loads and React mounts. CSS and asset tweaks do not move that number; the fix is the prerender standard above, applied once per project and measured the same way.`,
    );
    lines.push("");
  }
  const hybridRows = rows.filter((row) => row.render?.mode === "hybrid");
  if (hybridRows.length) {
    lines.push(`Partial markup, no h1 in the raw HTML: ${hybridRows.map((row) => row.project.name).join(", ")}.`);
    lines.push("");
  }
  lines.push("## Evidence per project");
  lines.push("");
  for (const row of rows) {
    lines.push(`### ${row.project.name}`);
    lines.push("");
    lines.push(`URL ${row.project.url} · repo ${row.project.repo ?? "not mapped"} · screenshots \`${row.project.shotsDir}\``);
    lines.push("");
    for (const column of ["API", "Security", "Overflow", "Console", "Requests", "Targets", "Responsive", "Tests", "Tests (claimed)", "Deployment", "Docs"]) {
      lines.push(`- **${column}** (${row.cells[column] ?? NOT_MEASURED}): ${row.evidence[column]}`);
    }
    lines.push(
      `- **Blocker class**: ${row.blockerClass}${row.claimsVerified ? "; the repository carries a VERIFIED claim of its own" : ""}${row.blockerClass?.startsWith("behind main") && row.project.repoChecks?.commit?.docsOnly ? "; the live build is the last code commit, main only adds documentation" : ""}`,
      `- **Rendering**: ${
        row.render?.ok
          ? `${row.render.mode} — ${row.render.rawTextChars} characters of text in the raw HTML, ${row.render.h1InHtml} h1, ${row.render.scriptBundles} script bundles, root shell ${row.render.hasRootShell ? "empty" : "not an empty root"}; ${row.render.note}`
          : row.render?.error ?? "not measured"
      }`,
    );
    lines.push(
      `- **Mobile Lighthouse**: ${
        row.mobilePerf === null
          ? row.mobileLhError ?? "not measured"
          : `performance ${row.mobilePerf}, LCP ${row.lcpDisplay ?? `${row.lcpMs} ms`}; raw report \`${row.lhReport}\``
      }`,
    );
    const inventory = row.project.repoChecks?.apiInventory;
    if (inventory?.ok) {
      lines.push(`- **Documented API routes**: ${inventory.count} listed in API_INVENTORY.md (${inventory.sample.join(", ")}${inventory.count > inventory.sample.length ? ", ..." : ""}) against ${(row.project.checks ?? []).length - 1} configured endpoint checks`);
    }
    if (row.project.links?.ok) lines.push(`- **Links**: ${row.project.links.checked} checked, ${row.project.links.dead} dead`);
    lines.push("");
  }

  const file = path.join(outDir, "PRODUCT_READINESS.md");
  fs.writeFileSync(file, lines.join("\n"));
  fs.copyFileSync(file, path.join(path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."), "PRODUCT_READINESS.md"));
  return file;
}
