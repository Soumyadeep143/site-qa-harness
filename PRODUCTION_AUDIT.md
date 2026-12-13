# Production audit — site-qa-harness

| Area | Finding | Tag |
| --- | --- | --- |
| Framework and routing | Node 22 ESM CLI, no web server, no routes | NOT APPLICABLE |
| Backend entry points | `src/run.js` orchestrates; modules `responsive.js`, `lighthouse.js`, `links.js`, `repo-checks.js`, `report.js` | PASS |
| Database and migrations | none; every run writes JSON and Markdown into `reports/<runId>/` | NOT APPLICABLE |
| External integrations | GitHub REST API (documents, latest commit), Vercel API (deployed commit), Chrome DevTools Protocol via Playwright and Lighthouse | PASS |
| Auth | no auth surface; tokens are read from `GITHUB_TOKEN` and `VERCEL_TOKEN` in the environment and never written to disk or to a report | PASS |
| Env vars | `GITHUB_TOKEN`, `VERCEL_TOKEN`, `VERCEL_TEAM`, `CHROME_PATH` | PASS |
| Background jobs | none | NOT APPLICABLE |
| Deployment config | runs locally; no deploy target by design, so it cannot be gated by the thing it measures | PASS |
| Existing tests | no automated tests yet; the harness has been exercised end to end against ten live sites (this run) | MISSING |
| Responsive faults | the harness has no UI of its own | NOT APPLICABLE |

## API inventory

| Feature | Endpoint / provider | Implementation | Status |
| --- | --- | --- | --- |
| Required documents | `GET https://api.github.com/repos/{repo}/contents/` | `checkRepoDocs` | PASS — 401/403 and rate limits surface as `ok:false` with the reason |
| Declared claims | `GET raw.githubusercontent.com/{repo}/main/ROADMAP.md` | `readDeclaredClaims` | PASS — absence of a file is not treated as a failure |
| Deployed commit | `GET api.vercel.com/v6/deployments?projectId=...&target=production` + `GET api.github.com/repos/{repo}/commits/main` | `checkCommitMatch` | PASS |
| Security headers | the live URL itself | `checkSecuritySurface` | PASS |
| Secret scan | served `<script src>` bundles and inline scripts | `checkSecuritySurface` | PASS — five key shapes |
| Viewport sweep | Playwright Chromium | `sweep` | PASS |
| Lighthouse | `lighthouse` + `chrome-launcher` against system Chrome | `runLighthouse` | PASS |
| Link crawl | same-origin anchors from the rendered DOM | `crawlLinks` | PASS |

## Security review

No authentication, no data store, no user input beyond the configured URL list.
Tokens are read from the environment for the duration of a run; nothing is
persisted. The harness fetches third-party pages and executes their JavaScript in
a headless browser, which is the point of the tool; it runs on a machine the
owner controls. This is not a security audit and no penetration test was
performed.

## Deployment report

There is no deployed instance. The harness runs where the runner has Chromium and
Chrome available (`CHROME_PATH`, default `/usr/bin/google-chrome`). A run against
ten projects with twelve viewports and Lighthouse for both form factors takes
about six minutes on this runner and is split across invocations with `--resume`
when a single shell call has a time limit.
