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
    const latest = deployments.deployments?.[0];
    const deployedSha = latest?.meta?.githubCommitSha ?? null;
    const repoSha = commit?.sha ?? null;
    if (!deployedSha || !repoSha) return { status: "not measured", reason: "deployment or repo commit unavailable", deployedSha, repoSha: repoSha };
    return {
      status: deployedSha === repoSha ? "match" : "mismatch",
      deployedSha: deployedSha.slice(0, 7),
      repoSha: repoSha.slice(0, 7),
      deployedAt: latest?.createdAt ? new Date(latest.createdAt).toISOString() : null,
      reason: deployedSha === repoSha ? "deployed commit is the latest commit on main" : "deployed build is behind main",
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
    result.ok = true;
    result.status = response.status;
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

export async function runRepoChecks(project) {
  const [docs, commit, security, claims] = await Promise.all([
    checkRepoDocs(project.repo),
    checkCommitMatch(project),
    checkSecuritySurface(project.url),
    readDeclaredClaims(project.repo),
  ]);
  return { docs, commit, security, claims };
}
