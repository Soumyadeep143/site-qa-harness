// Repository, deployment and security-surface measurements.
// Everything here is read from a public API or the deployed response.

export const REQUIRED_DOCS = [
  "PRODUCT_REQUIREMENTS.md",
  "ARCHITECTURE.md",
  "API_INVENTORY.md",
  "SECURITY_REVIEW.md",
  "RESPONSIVE_TEST_REPORT.md",
  "TEST_REPORT.md",
  "DEPLOYMENT_REPORT.md",
  "ROADMAP.md",
];

const SECRET_PATTERNS = [
  { name: "OpenAI-style key", re: /sk-[A-Za-z0-9]{20,}/ },
  { name: "Google API key", re: /AIza[0-9A-Za-z_-]{35}/ },
  { name: "GitHub token", re: /gh[pousr]_[A-Za-z0-9]{30,}/ },
  { name: "Supabase service role", re: /service_role/ },
  { name: "AWS access key", re: /AKIA[0-9A-Z]{16}/ },
];

function githubHeaders() {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "site-qa-harness" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

export async function checkRepoDocs(repo) {
  if (!repo) return { ok: false, reason: "no repository mapped" };
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/contents/`, { headers: githubHeaders(), signal: AbortSignal.timeout(20000) });
    if (!response.ok) return { ok: false, reason: `GitHub API ${response.status}`, repo };
    const entries = await response.json();
    const names = new Set(entries.map((entry) => entry.name));
    const present = REQUIRED_DOCS.filter((doc) => names.has(doc));
    const missing = REQUIRED_DOCS.filter((doc) => !names.has(doc));
    return { ok: true, repo, present, missing, count: present.length, total: REQUIRED_DOCS.length };
  } catch (error) {
    return { ok: false, reason: String(error.message).slice(0, 160), repo };
  }
}

export async function readDeclaredClaims(repo) {
  if (!repo) return { ok: false, claimsVerified: null, reason: "no repository mapped" };
  const files = ["ROADMAP.md", "TEST_REPORT.md", "DEPLOYMENT_REPORT.md"];
  const found = [];
  for (const file of files) {
    try {
      const response = await fetch(`https://raw.githubusercontent.com/${repo}/main/${file}`, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) continue;
      const text = await response.text();
      const matches = text.match(/\bVERIFIED\b/g);
      if (matches) found.push({ file, verifiedMentions: matches.length });
    } catch {
      /* a missing file is not a failure of the deployed product */
    }
  }
  return { ok: true, claimsVerified: found.length > 0, files: found };
}

export async function checkCommitMatch(project) {
  if (!project.repo) return { status: "not measured", reason: "no repository mapped" };
  if (!project.vercelProject) return { status: "not measured", reason: "not served by a mapped Vercel project" };
  const token = process.env.VERCEL_TOKEN;
  const team = process.env.VERCEL_TEAM || "team_bzeDCv7VV3kHcfhuU9gq8yKQ";
  if (!token) return { status: "not measured", reason: "no Vercel token in this run" };
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const [deployResponse, commitResponse] = await Promise.all([
      fetch(`https://api.vercel.com/v6/deployments?projectId=${encodeURIComponent(project.vercelProject)}&limit=1&target=production&teamId=${team}`, { headers, signal: AbortSignal.timeout(20000) }),
      fetch(`https://api.github.com/repos/${project.repo}/commits/main`, { headers: githubHeaders(), signal: AbortSignal.timeout(20000) }),
    ]);
    const deployments = deployResponse.ok ? await deployResponse.json() : { deployments: [] };
    const commit = commitResponse.ok ? await commitResponse.json() : null;
    // The live build is the newest production deployment that actually reached
    // READY, not the newest record in the list.
    const latest = (deployments.deployments ?? []).find((item) => item.readyState === "READY") ?? deployments.deployments?.[0];
    const deployedSha = latest?.meta?.githubCommitSha ?? null;
    const repoSha = commit?.sha ?? null;
    if (!deployedSha || !repoSha) return { status: "not measured", reason: "deployment or repo commit unavailable", deployedSha, repoSha: repoSha };
    // A commit that only touches reports does not make the live build stale.
    let docsOnly = false;
    let unreleasedFiles = [];
    if (deployedSha !== repoSha) {
      try {
        const compareResponse = await fetch(`https://api.github.com/repos/${project.repo}/compare/${deployedSha}...${repoSha}`, {
          headers: githubHeaders(),
          signal: AbortSignal.timeout(20000),
        });
        if (compareResponse.ok) {
          const compare = await compareResponse.json();
          unreleasedFiles = (compare.files ?? []).map((file) => file.filename);
          docsOnly = unreleasedFiles.length > 0 && unreleasedFiles.every((name) => /\.(md|markdown|txt)$/i.test(name) || /^docs\//i.test(name));
        }
      } catch {
        /* an unavailable compare leaves the plain mismatch standing */
      }
    }
    return {
      status: deployedSha === repoSha || docsOnly ? "match" : "mismatch",
      docsOnly,
      unreleasedFiles: unreleasedFiles.slice(0, 6),
      unreleasedCount: unreleasedFiles.length,
      deployedSha: deployedSha.slice(0, 7),
      repoSha: repoSha.slice(0, 7),
      deployedAt: latest?.createdAt ? new Date(latest.createdAt).toISOString() : null,
      reason:
        deployedSha === repoSha
          ? "deployed commit is the latest commit on main"
          : docsOnly
            ? `deployed commit is the last code commit; main is ahead by ${unreleasedFiles.length} documentation-only file(s)`
            : "deployed build is behind main",
    };
  } catch (error) {
    return { status: "not measured", reason: String(error.message).slice(0, 160) };
  }
}

export async function checkSecuritySurface(url) {
  const result = { ok: false, headers: {}, secrets: [], notes: [] };
  try {
    const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(25000) });
    const header = (name) => response.headers.get(name);
    result.status = response.status;
    // Headers only mean something when they come from the real page. If the
    // document itself is an error, refuse to score security rather than
    // reporting a false header fault.
    if (response.status !== 200) {
      result.ok = false;
      result.documentStatus = response.status;
      result.error = `the document returned HTTP ${response.status}; headers not scored`;
      return result;
    }
    result.ok = true;
    result.documentStatus = response.status;
    result.https = response.url.startsWith("https://");
    result.headers = {
      hsts: header("strict-transport-security"),
      csp: header("content-security-policy"),
      contentTypeOptions: header("x-content-type-options"),
      referrerPolicy: header("referrer-policy"),
      frameOptions: header("x-frame-options"),
      permissionsPolicy: header("permissions-policy"),
    };
    const html = await response.text();
    const scriptSrcs = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((match) => match[1]).slice(0, 6);
    const inline = [...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map((match) => match[1]).join("\n");
    const bundles = [inline];
    for (const src of scriptSrcs) {
      try {
        const absolute = new URL(src, response.url).href;
        const bundle = await fetch(absolute, { signal: AbortSignal.timeout(20000) });
        if (bundle.ok) bundles.push(await bundle.text());
      } catch {
        /* a missing bundle is reported elsewhere by the console/request checks */
      }
    }
    const haystack = bundles.join("\n");
    for (const pattern of SECRET_PATTERNS) {
      if (pattern.re.test(haystack)) result.secrets.push(pattern.name);
    }
    result.bundlesScanned = bundles.length;
  } catch (error) {
    result.error = String(error.message).slice(0, 160);
  }
  return result;
}

// Whether the HTML the server returns already contains the page, or only a shell
// that needs JavaScript. Measured from the raw response, before any script runs.
export async function checkRenderMode(url) {
  try {
    const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(25000) });
    const html = await response.text();
    const withoutScripts = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const h1InHtml = (html.match(/<h1[\s>]/gi) ?? []).length;
    const scriptBundles = (html.match(/<script[^>]+src=/gi) ?? []).length;
    const hasRootShell = /<div[^>]+id="(root|app)"[^>]*>\s*<\/div>/i.test(html);
    const rawTextChars = withoutScripts.length;
    const mode =
      rawTextChars >= 400 && h1InHtml > 0
        ? "prerendered/static"
        : rawTextChars < 400
          ? "client-rendered SPA"
          : "hybrid";
    return {
      ok: true,
      mode,
      rawTextChars,
      h1InHtml,
      scriptBundles,
      hasRootShell,
      status: response.status,
      note:
        mode === "client-rendered SPA"
          ? "the served HTML is an empty shell; the page only appears after JavaScript runs"
          : mode === "prerendered/static"
            ? "the served HTML already contains the page content"
            : "the served HTML carries some content but no h1",
    };
  } catch (error) {
    return { ok: false, mode: "unknown", error: String(error.message).slice(0, 160) };
  }
}

// Vercel counts deployments per account per day; a project whose fix is pushed
// but not deployed is blocked on the cap, not on its own work.
export async function checkDeploymentCap() {
  const token = process.env.VERCEL_TOKEN;
  const team = process.env.VERCEL_TEAM || "team_bzeDCv7VV3kHcfhuU9gq8yKQ";
  if (!token) return { ok: false, reason: "no Vercel token in this run" };
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const since = Date.now() - 24 * 60 * 60 * 1000;
    const response = await fetch(`https://api.vercel.com/v6/deployments?limit=100&since=${since}&teamId=${team}`, {
      headers,
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) return { ok: false, reason: `Vercel API ${response.status}` };
    const body = await response.json();
    const deployments = body.deployments ?? [];
    const count = deployments.length;
    const cap = 100;
    // Vercel counts deployments over a trailing 24 hour window, so the first
    // slot frees when the oldest deployment inside the window ages out.
    const oldest = deployments
      .map((item) => new Date(item.createdAt ?? item.ready ?? 0).getTime())
      .filter((time) => Number.isFinite(time) && time > 0)
      .sort((a, b) => a - b)[0] ?? null;
    const oldestAt = oldest ? new Date(oldest).toISOString() : null;
    const nextSlotAt = oldest ? new Date(oldest + 24 * 60 * 60 * 1000).toISOString() : null;
    // The list comes back as a page, so an exactly-full page is a floor, not a count.
    const countIsLowerBound = Boolean(body.pagination?.next) || count >= cap;
    return { ok: true, count, cap, atCap: count >= cap, countIsLowerBound, windowHours: 24, oldestAt, nextSlotAt, pagination: body.pagination ?? null };
  } catch (error) {
    return { ok: false, reason: String(error.message).slice(0, 160) };
  }
}

// Numbers a project claims about its own test suite. Recorded as claimed, with
// the file they came from, and never mixed into a measured column.
export async function readTestClaims(repo) {
  if (!repo) return { ok: false, reason: "no repository mapped" };
  const source = `https://raw.githubusercontent.com/${repo}/main/TEST_REPORT.md`;
  try {
    const response = await fetch(source, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) return { ok: false, reason: `TEST_REPORT.md not readable (HTTP ${response.status})`, source: `${repo}/TEST_REPORT.md` };
    const text = await response.text();
    const lines = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => /\b\d+\s*(?:\/\s*\d+\s*)?(?:tests?|passed|passing|failed|checks?|assertions?)\b/i.test(line))
      .slice(0, 4)
      .map((line) => line.replace(/\|/g, "/").replace(/\s+/g, " ").slice(0, 150));
    const counts = [...text.matchAll(/(\d+)\s*(?:\/\s*(\d+)\s*)?(?:tests?|checks?|passed|passing)\b/gi)]
      .map((match) => (match[2] ? `${match[1]}/${match[2]}` : match[1]))
      .slice(0, 8);
    return { ok: true, source: `${repo}/TEST_REPORT.md`, url: source, counts, lines, chars: text.length };
  } catch (error) {
    return { ok: false, reason: String(error.message).slice(0, 160), source: `${repo}/TEST_REPORT.md` };
  }
}

// Routes a project documents about itself, counted so a configured check can be
// seen against what the project says it exposes.
export async function readApiInventory(repo) {
  if (!repo) return { ok: false, reason: "no repository mapped" };
  try {
    const response = await fetch(`https://raw.githubusercontent.com/${repo}/main/API_INVENTORY.md`, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) return { ok: false, reason: `API_INVENTORY.md not readable (HTTP ${response.status})` };
    const text = await response.text();
    const routes = [...text.matchAll(/\b(?:GET|POST|PUT|PATCH|DELETE)\s+`?(\/[A-Za-z0-9_{}\-\/:.]+)/g)].map((match) => match[1]);
    const unique = [...new Set(routes)];
    return { ok: true, count: unique.length, sample: unique.slice(0, 8) };
  } catch (error) {
    return { ok: false, reason: String(error.message).slice(0, 160) };
  }
}

// Every domain attached to the same Vercel project, so a row can name the
// canonical domain instead of whichever alias a sweep happened to use.
export async function readVercelDomains(project) {
  const token = process.env.VERCEL_TOKEN;
  const team = process.env.VERCEL_TEAM || "team_bzeDCv7VV3kHcfhuU9gq8yKQ";
  if (!token || !project.vercelProject) return { ok: false, reason: "no Vercel project or token" };
  try {
    const response = await fetch(`https://api.vercel.com/v9/projects/${encodeURIComponent(project.vercelProject)}/domains?teamId=${team}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) return { ok: false, reason: `Vercel API ${response.status}` };
    const body = await response.json();
    const domains = (body.domains ?? []).map((entry) => entry.name);
    return { ok: true, domains, canonical: domains.includes(new URL(project.url).hostname) ? new URL(project.url).hostname : domains[0] ?? null };
  } catch (error) {
    return { ok: false, reason: String(error.message).slice(0, 160) };
  }
}

export async function runRepoChecks(project) {
  const [docs, commit, security, claims, render, tests, apiInventory, domains] = await Promise.all([
    checkRepoDocs(project.repo),
    checkCommitMatch(project),
    checkSecuritySurface(project.url),
    readDeclaredClaims(project.repo),
    checkRenderMode(project.url),
    readTestClaims(project.repo),
    readApiInventory(project.repo),
    readVercelDomains(project),
  ]);
  return { docs, commit, security, claims, render, tests, apiInventory, domains };
}
