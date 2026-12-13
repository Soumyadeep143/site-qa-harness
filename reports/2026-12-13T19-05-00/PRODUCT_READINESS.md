# PRODUCT_READINESS

Run 2026-12-13T19-05-00 · generated 2026-12-13T14:27:39.170Z · 11 projects · 12 viewports

Built from measurements taken by the QA harness, not from what each project reports about itself.

Status vocabulary is fixed to six words and each project gets exactly one: NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED. The Status column is the single word. Every other column is a measurement, shown as a count so a change reads as a change.

The Blocker class column says why a row is not VERIFIED: "behind main" means a build is owed, "measured faults" means something this harness measured is wrong, and "behind main + measured faults" means both. A deployment whose only newer commits are documentation counts as at head, and the report says so in that row.

A project is VERIFIED only when every one of these holds on the live build: reachable at all twelve viewports with HTTP 200; no horizontal overflow, clipped or overlapping controls; zero console and page errors; no failed or 4xx/5xx requests; every interactive element at least 24x24 px; HTTPS with HSTS and nosniff on the response and no key-shaped string in the served bundles; every configured endpoint returning a real 200; the deployed commit equal to the latest commit on main; and all eight required documents present. Anything short of that is TESTING, and a live build behind main or a failing endpoint is BLOCKED.

What this harness cannot measure, and therefore never marks VERIFIED: real authentication and authorization, real database operations, real critical user workflows end to end, and a project's own test suite. Those stay not measured here and belong to each project's own report. Screenshots are real captures at all twelve viewports, mobile through desktop, and are never reused across builds: a run re-captures them from the URL it measured.

What is measurable from outside a project, and what is not:

- **API** — every configured endpoint check must return a real 200 with the expected shape. VERIFIED only if all pass, BLOCKED if any fail.
- **Security** — HTTPS, HSTS, CSP, nosniff and referrer policy read from the live response, plus a scan of the served JavaScript for key-shaped strings. Headers are only scored when the document itself returned HTTP 200; an error document is recorded as not measured, never as a header fault. Header gaps are TESTING; secrets in a bundle are TESTING with the finding named.
- **Overflow** — viewports with no horizontal overflow and no clipped or overlapping interactive elements, out of 12.
- **Console** — viewports with zero console and page errors, out of 12, followed by the total number of errors seen across all twelve. A count moves when a project fixes one dead image; a pass/fail does not.
- **Requests** — viewports with no failed requests and no HTTP 4xx/5xx responses, out of 12.
- **Targets** — viewports where every interactive element is at least 24x24 px, out of 12. A viewport is only unclean here for touch-target size; it says nothing about overflow or console.
- **Responsive** — VERIFIED only when overflow, console and requests are all clean at all 12 viewports.
- **Deployment** — the commit the host is serving compared with the latest commit on `main` in the repository.
- **Tests** — not measurable from outside. Reported as not measured rather than inferred from a README.
- **Tests (claimed)** — the counts a project states in its own TEST_REPORT.md, with the file path they came from. Marked CLAIMED and never merged with anything this harness measured.
- **P0 / P1 / P2** — the harness cannot judge requirement completion. Where a ROADMAP.md exists it is marked "declared only"; it is never marked verified on the strength of a document.

Every viewport is judged once per assertion, so a project can be clean on overflow and dirty on console at the same time. Both are true and both are reported.

| Project | Status | Blocker class | P0 | P1 | P2 | API | Security | Overflow | Console | Requests | Targets | Responsive | Tests | Tests (claimed) | Deployment | Live build | Docs | Self-report vs measurement |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-soumyadeep.vercel.app) | BLOCKED | behind main + measured faults | declared only | declared only | declared only | VERIFIED | TESTING | 11/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | TESTING | not measured | CLAIMED 5, 6 | BLOCKED | 6a93a1f live / ad7fbaf main | 8/8 | repo claims VERIFIED; harness disagrees |
| [Asteroid 3D](https://asteroid-3d.vercel.app) | BLOCKED | behind main + measured faults | declared only | declared only | declared only | VERIFIED | VERIFIED | 7/12 | 12/12 (0 errors) | 12/12 (0 failed) | 7/12 | TESTING | not measured | CLAIMED 3, 19 | BLOCKED | f08289a live / 5559743 main | 8/8 | repo claims VERIFIED; harness disagrees |
| [EcoVision](https://ecovision-soumyadeep.vercel.app) | BLOCKED | behind main + measured faults | declared only | declared only | declared only | VERIFIED | TESTING | 11/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | TESTING | not measured | CLAIMED 18 | BLOCKED | 1699100 live / 19799da main | 8/8 | repo claims VERIFIED; harness disagrees |
| [LangGraph Console](https://langgraph-support.vercel.app) | BLOCKED | behind main + measured faults | not measured | not measured | not measured | VERIFIED | TESTING | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 12/12 | VERIFIED | not measured | CLAIMED 135, 135 | BLOCKED | 8db12da live / 0c5dfd4 main | 5/8 | no verification claim found |
| [StaySense](https://staysense-soumyadeep.vercel.app) | TESTING | measured faults | declared only | declared only | declared only | not measured | VERIFIED | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | VERIFIED | not measured | CLAIMED 16, 9 | VERIFIED | 333e98f live / 333e98f main | 8/8 | no verification claim found |
| [RAG Evidence Dashboard](https://rag-evidence.vercel.app) | BLOCKED | behind main + measured faults | not measured | not measured | not measured | VERIFIED | TESTING | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | VERIFIED | not measured | CLAIMED 19, 16 | BLOCKED | 4572517 live / 36956f8 main | 4/8 | no verification claim found |
| [AgentGuard](https://agentguard-soumyadeep.vercel.app) | BLOCKED | behind main + measured faults | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 5/12 | VERIFIED | not measured | CLAIMED 24, 19 | BLOCKED | af393ba live / fc7ad53 main | 8/8 | no verification claim found |
| [SkillSnap](https://skillsnap-soumyadeep.vercel.app) | BLOCKED | behind main + measured faults | declared only | declared only | declared only | VERIFIED | TESTING | 9/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | TESTING | not measured | CLAIMED 39, 39 | BLOCKED | 388b9ec live / 2d28a20 main | 8/8 | repo claims VERIFIED; harness disagrees |
| [AI News Dashboard](https://ai-news-soumyadeep.vercel.app) | BLOCKED | behind main + measured faults | declared only | declared only | declared only | not measured | VERIFIED | 12/12 | 6/12 (8 errors) | 6/12 (8 failed) | 0/12 | TESTING | not measured | CLAIMED 21, 33 | BLOCKED | bd230ca live / 7d737f5 main | 8/8 | repo claims VERIFIED; harness disagrees |
| [TeamOS](https://teamos-soumyadeep.vercel.app) | BLOCKED | behind main + measured faults | declared only | declared only | declared only | not measured | TESTING | 0/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | TESTING | not measured | CLAIMED 63, 2 | BLOCKED | e5eeae8 live / edd0ca0 main | 8/8 | repo claims VERIFIED; harness disagrees |

## Measured separately

Not one of the ten tracked projects, measured with the same harness and the same viewports.

| Project | Status | Blocker class | P0 | P1 | P2 | API | Security | Overflow | Console | Requests | Targets | Responsive | Tests | Tests (claimed) | Deployment | Live build | Docs | Self-report vs measurement |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Portfolio](https://soumyadev-eosin.vercel.app) | BLOCKED | behind main + measured faults | not measured | not measured | not measured | not measured | TESTING | 11/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | TESTING | not measured | not measured | BLOCKED | 74ab51b live / 86779dc main | 4/8 | no verification claim found |

## Account-level blockers

- **Vercel deployment cap** — the free plan allows 100 deployments per account per day. Measured in the last 24 hours: **100 of 100** (the API returns a page of 100, so this is a floor rather than an exact count), so the cap is used up. The oldest deployment still inside the window was created at 2026-12-13T11:10:49.355Z, so the first slot frees 24 hours after that, at 2026-12-14T11:10:49.355Z. A project whose fix is pushed but not deployed is blocked on this cap, not on its own work. Any row marked BLOCKED in the Deployment column is in that state.

## Prerender standard

Settled 13 Dec, recorded here so every SPA row is measured against the same fix rather than each project inventing one:

Build-time static prerender using the project's own Vite SSR build, with the rendered markup injected into `dist/index.html` and `hydrateRoot` for the static frame only. No framework migration, no SSR runtime, no third-party prerender service. ProdIntel is the reference implementation.

Second rule, from the same reference implementation: a prerendered frame mirrors the layout and never invents a value. Where live data has not arrived it renders a placeholder that reserves the same height, so there is no reflow and nothing looks like a real number. A prerender that shows fabricated metrics, stale counts, or a spinner that shifts the page is a defect, not a shortcut.

What this harness can measure of that rule: layout shift, in the CLS column below, which is what a shifting spinner produces. Whether a prerendered placeholder shows a fabricated number cannot be judged from outside; that stays with each project's own review, and this report does not claim to have checked it.
## URL measured for each project

The URL the harness actually loaded in the browser, after redirects, at every viewport. If a project has more than one live alias, this is the one the numbers above describe.

| Project | URL configured | URL loaded |
| --- | --- | --- |
| ProdIntel Analyst | https://prodintel-soumyadeep.vercel.app | https://prodintel-soumyadeep.vercel.app/ |
| Asteroid 3D | https://asteroid-3d.vercel.app | https://asteroid-3d.vercel.app/ |
| EcoVision | https://ecovision-soumyadeep.vercel.app | https://ecovision-soumyadeep.vercel.app/ |
| LangGraph Console | https://langgraph-support.vercel.app | https://langgraph-support.vercel.app/ |
| StaySense | https://staysense-soumyadeep.vercel.app | https://staysense-soumyadeep.vercel.app/ |
| RAG Evidence Dashboard | https://rag-evidence.vercel.app | https://rag-evidence.vercel.app/ |
| AgentGuard | https://agentguard-soumyadeep.vercel.app | https://agentguard-soumyadeep.vercel.app/#analyze |
| SkillSnap | https://skillsnap-soumyadeep.vercel.app | https://skillsnap-soumyadeep.vercel.app/ |
| AI News Dashboard | https://ai-news-soumyadeep.vercel.app | https://ai-news-soumyadeep.vercel.app/ |
| TeamOS | https://teamos-soumyadeep.vercel.app | https://teamos-soumyadeep.vercel.app/ |
| Portfolio | https://soumyadev-eosin.vercel.app | https://soumyadev-eosin.vercel.app/ |

## Rendering mode, mobile Lighthouse and LCP

Rendering mode is read from the raw HTML the server returns, before any JavaScript runs: prerendered/static means the markup already contains the page, client-rendered SPA means the response is a shell. Every score below was measured by this run against the live URL in the URL table above, on a mobile Lighthouse profile, and copied out of the raw Lighthouse JSON saved in this run. The path to that file is the last column, so no score here is accepted without the report it came from.

A number measured against a local static server is a local floor, not a production score, and is not recorded in this table. Where a project reports a figure like that (ProdIntel's 4.8 s LCP is the known case), it belongs in that project's own report as a floor.

| Project | Rendering | Mobile performance | LCP | CLS | Raw Lighthouse report |
| --- | --- | --- | --- | --- | --- |
| ProdIntel Analyst | client-rendered SPA | 81 | 3.16 s | 0.081 | `reports/2026-12-13T19-05-00/lighthouse/prodintel-analyst/lighthouse__mobile.json` |
| Asteroid 3D | client-rendered SPA | 82 | 3.44 s | 0.187 | `reports/2026-12-13T19-05-00/lighthouse/asteroid-orbit-lab/lighthouse__mobile.json` |
| EcoVision | client-rendered SPA | 81 | 1.71 s | 0.125 | `reports/2026-12-13T19-05-00/lighthouse/ecovision/lighthouse__mobile.json` |
| LangGraph Console | client-rendered SPA | 96 | 2.09 s | 0.084 | `reports/2026-12-13T19-05-00/lighthouse/langgraph-support-agent/lighthouse__mobile.json` |
| StaySense | client-rendered SPA | 99 | 1.99 s | 0.017 | `reports/2026-12-13T19-05-00/lighthouse/staysense-ai/lighthouse__mobile.json` |
| RAG Evidence Dashboard | client-rendered SPA | 86 | 3.00 s | 0.099 | `reports/2026-12-13T19-05-00/lighthouse/rag-evidence/lighthouse__mobile.json` |
| AgentGuard | client-rendered SPA | 92 | 2.79 s | 0.106 | `reports/2026-12-13T19-05-00/lighthouse/agentguard/lighthouse__mobile.json` |
| SkillSnap | client-rendered SPA | 91 | 2.79 s | 0.040 | `reports/2026-12-13T19-05-00/lighthouse/skillsnap/lighthouse__mobile.json` |
| AI News Dashboard | client-rendered SPA | 80 | 3.88 s | 0.000 | `reports/2026-12-13T19-05-00/lighthouse/ai-news-dashboard/lighthouse__mobile.json` |
| TeamOS | client-rendered SPA | 95 | 1.94 s | 0.125 | `reports/2026-12-13T19-05-00/lighthouse/teamos/lighthouse__mobile.json` |
| Portfolio | prerendered/static | 71 | 2.95 s | 0.036 | `reports/2026-12-13T19-05-00/lighthouse/portfolio/lighthouse__mobile.json` |

**Same likely cause across the SPA bucket:** ProdIntel Analyst, Asteroid 3D, EcoVision, LangGraph Console, StaySense, RAG Evidence Dashboard, AgentGuard, SkillSnap, AI News Dashboard, TeamOS serve an empty HTML shell, so the largest element cannot paint until the JavaScript bundle loads and React mounts. CSS and asset tweaks do not move that number; the fix is the prerender standard above, applied once per project and measured the same way.

## Evidence per project

### ProdIntel Analyst

URL https://prodintel-soumyadeep.vercel.app · repo Soumyadeep143/ProdIntel-Analyst · screenshots `reports/2026-12-13T19-05-00/shots/prodintel-analyst`

- **API** (VERIFIED): api health 200
- **Security** (TESTING): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (11/12): horizontal overflow, clipped or overlapping controls at 390x844
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 12 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 11/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 5, 6): read from Soumyadeep143/ProdIntel-Analyst/TEST_REPORT.md: ✓ tests/markdown.test.jsx (5 tests) / ✓ tests/format.test.js (6 tests) / ✓ tests/api.test.js (3 tests) / Test Files 3 passed (3)
- **Deployment** (BLOCKED): deployed build is behind main (deployed 6a93a1f, main ad7fbaf); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: behind main + measured faults; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 187 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 81, LCP 3.2 s; raw report `reports/2026-12-13T19-05-00/lighthouse/prodintel-analyst/lighthouse__mobile.json`
- **Links**: 0 checked, 0 dead

### Asteroid 3D

URL https://asteroid-3d.vercel.app · repo Soumyadeep143/asteroid-3d-system · screenshots `reports/2026-12-13T19-05-00/shots/asteroid-orbit-lab`

- **API** (VERIFIED): api health 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (7/12): horizontal overflow, clipped or overlapping controls at 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (7/12): 10 interactive elements under 24x24 px across 5 viewports (1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 7/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 3, 19): read from Soumyadeep143/asteroid-3d-system/TEST_REPORT.md: Test Suites: 3 passed, 3 total / Tests: 19 passed, 19 total / - `kepler.test.js` (7 tests, pre-existing) — Kepler solver, circular orbit radius, perihelion / - `orbit.test.js` (8 tests, added in this pass) — `orbitShape` derives b, c and both apsides;
- **Deployment** (BLOCKED): deployed build is behind main (deployed f08289a, main 5559743); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: behind main + measured faults; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 134 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 82, LCP 3.4 s; raw report `reports/2026-12-13T19-05-00/lighthouse/asteroid-orbit-lab/lighthouse__mobile.json`
- **Links**: 0 checked, 0 dead

### EcoVision

URL https://ecovision-soumyadeep.vercel.app · repo Soumyadeep143/ECO_VISION · screenshots `reports/2026-12-13T19-05-00/shots/ecovision`

- **API** (VERIFIED): api health 200, api meta 200
- **Security** (TESTING): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (11/12): horizontal overflow, clipped or overlapping controls at 1024x768
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 95 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 11/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 18): read from Soumyadeep143/ECO_VISION/TEST_REPORT.md: 18 passed in 2.07s
- **Deployment** (BLOCKED): deployed build is behind main (deployed 1699100, main 19799da); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: behind main + measured faults; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 176 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 81, LCP 1.7 s; raw report `reports/2026-12-13T19-05-00/lighthouse/ecovision/lighthouse__mobile.json`
- **Links**: 1 checked, 1 dead

### LangGraph Console

URL https://langgraph-support.vercel.app · repo Soumyadeep143/langgraph-support-agent · screenshots `reports/2026-12-13T19-05-00/shots/langgraph-support-agent`

- **API** (VERIFIED): api health 200
- **Security** (TESTING): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 135, 135): read from Soumyadeep143/langgraph-support-agent/TEST_REPORT.md: ## Backend: 135 passed, 92.05% coverage / 135 passed in 5.10s / ## Browser suite: 13 passed, 1 skipped against production / 13 passed (16.9s)
- **Deployment** (BLOCKED): deployed build is behind main (deployed 8db12da, main 0c5dfd4); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 5/8 required documents present; missing PRODUCT_REQUIREMENTS.md, SECURITY_REVIEW.md, ROADMAP.md
- **Blocker class**: behind main + measured faults
- **Rendering**: client-rendered SPA — 58 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 96, LCP 2.1 s; raw report `reports/2026-12-13T19-05-00/lighthouse/langgraph-support-agent/lighthouse__mobile.json`
- **Links**: 0 checked, 0 dead

### StaySense

URL https://staysense-soumyadeep.vercel.app · repo Soumyadeep143/STAY_SENSE_AI · screenshots `reports/2026-12-13T19-05-00/shots/staysense-ai`

- **API** (not measured): no API endpoint configured
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 87 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 16, 9): read from Soumyadeep143/STAY_SENSE_AI/TEST_REPORT.md: / Production browser tests / `STAYSENSE_TEST_URL=https://staysense-ai-wheat.vercel.app npm test` / 16 passed in 22.8s. Includes 12 requested sizes plu / / Public adapter plus existing core / `cd backend && python -m pytest -q tests/test_catalog_adapter.py tests/test_api.py tests/test_agents.py tests/te / / Full legacy Python suite / `cd backend && HF_HUB_OFFLINE=1 python -m pytest -q tests` (after embedding model had been fetched) / Baseline `b641030`: / The immediately preceding production baseline (`1a8fa7f`) was re-run before editing: `STAYSENSE_TEST_URL=https://staysense-ai-wheat.vercel.app npm --p
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 333e98f, main 333e98f)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: measured faults
- **Rendering**: client-rendered SPA — 45 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 99, LCP 2.0 s; raw report `reports/2026-12-13T19-05-00/lighthouse/staysense-ai/lighthouse__mobile.json`
- **Links**: 0 checked, 0 dead

### RAG Evidence Dashboard

URL https://rag-evidence.vercel.app · repo Soumyadeep143/rag-evidence-dashboard · screenshots `reports/2026-12-13T19-05-00/shots/rag-evidence`

- **API** (VERIFIED): api health 200
- **Security** (TESTING): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 24 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 19, 16): read from Soumyadeep143/rag-evidence-dashboard/TEST_REPORT.md: 19 passed in 50.74s
- **Deployment** (BLOCKED): deployed build is behind main (deployed 4572517, main 36956f8); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 4/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, SECURITY_REVIEW.md, ROADMAP.md
- **Blocker class**: behind main + measured faults
- **Rendering**: client-rendered SPA — 28 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 86, LCP 3.0 s; raw report `reports/2026-12-13T19-05-00/lighthouse/rag-evidence/lighthouse__mobile.json`
- **Links**: 0 checked, 0 dead

### AgentGuard

URL https://agentguard-soumyadeep.vercel.app · repo Soumyadeep143/agentguard-guardrails · screenshots `reports/2026-12-13T19-05-00/shots/agentguard`

- **API** (VERIFIED): api health 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (5/12): 7 interactive elements under 24x24 px across 7 viewports (600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 24, 19): read from Soumyadeep143/agentguard-guardrails/TEST_REPORT.md: 24 passed, 2 warnings in 2.95s / What the 19 tests assert:
- **Deployment** (BLOCKED): deployed build is behind main (deployed af393ba, main fc7ad53); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: behind main + measured faults
- **Rendering**: client-rendered SPA — 86 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 92, LCP 2.8 s; raw report `reports/2026-12-13T19-05-00/lighthouse/agentguard/lighthouse__mobile.json`
- **Links**: 0 checked, 0 dead

### SkillSnap

URL https://skillsnap-soumyadeep.vercel.app · repo Soumyadeep143/SkillSnap · screenshots `reports/2026-12-13T19-05-00/shots/skillsnap`

- **API** (VERIFIED): api health 200, api evaluation 200
- **Security** (TESTING): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (9/12): horizontal overflow, clipped or overlapping controls at 320x568, 360x800, 375x812
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 12 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 9/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 39, 39): read from Soumyadeep143/SkillSnap/TEST_REPORT.md: 39 passed in 1.00s / 39 tests, up from 21 at the baseline. Nothing was removed or skipped. What the / 26 passed (36.1s) / 26 passed (36.1s)
- **Deployment** (BLOCKED): deployed build is behind main (deployed 388b9ec, main 2d28a20); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: behind main + measured faults; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 290 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 91, LCP 2.8 s; raw report `reports/2026-12-13T19-05-00/lighthouse/skillsnap/lighthouse__mobile.json`
- **Links**: 0 checked, 0 dead

### AI News Dashboard

URL https://ai-news-soumyadeep.vercel.app · repo Soumyadeep143/news_ai · screenshots `reports/2026-12-13T19-05-00/shots/ai-news-dashboard`

- **API** (not measured): no API endpoint configured
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: yes; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (6/12 (8 errors)): 8 console and page errors across 6 viewports (375x812, 390x844, 430x932, 1280x800, 1366x768, 1440x900)
- **Requests** (6/12 (8 failed)): 0 failed requests and 8 HTTP 4xx/5xx responses across 6 viewports (375x812, 390x844, 430x932, 1280x800, 1366x768, 1440x900)
- **Targets** (0/12): 41 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 12/12 overflow-clean, 6/12 console-clean, 6/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 21, 33): read from Soumyadeep143/news_ai/TEST_REPORT.md: 21 passed, 3 warnings in 0.25s / 33 passed — 21 layout and workflow tests plus 12 console/failed-request tests / viewport on the coverage ordering. `npx playwright test tests/console.spec.ts --reporter=line` → 12 passed
- **Deployment** (BLOCKED): deployed build is behind main (deployed bd230ca, main 7d737f5); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: behind main + measured faults; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 36 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 80, LCP 3.9 s; raw report `reports/2026-12-13T19-05-00/lighthouse/ai-news-dashboard/lighthouse__mobile.json`
- **Links**: 30 checked, 0 dead

### TeamOS

URL https://teamos-soumyadeep.vercel.app · repo Soumyadeep143/TeamOS · screenshots `reports/2026-12-13T19-05-00/shots/teamos`

- **API** (not measured): no API endpoint configured
- **Security** (TESTING): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (0/12): horizontal overflow, clipped or overlapping controls at 320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 212 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 0/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 63, 2): read from Soumyadeep143/TeamOS/TEST_REPORT.md: 63 passed, 14 warnings in 0.89s / Test Files 2 passed (2) / Tests 16 passed (16) / Test Files 4 passed (4)
- **Deployment** (BLOCKED): deployed build is behind main (deployed e5eeae8, main edd0ca0); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: behind main + measured faults; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 73 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 95, LCP 1.9 s; raw report `reports/2026-12-13T19-05-00/lighthouse/teamos/lighthouse__mobile.json`
- **Links**: 0 checked, 0 dead

### Portfolio

URL https://soumyadev-eosin.vercel.app · repo Soumyadeep143/PORTFOLIO · screenshots `reports/2026-12-13T19-05-00/shots/portfolio`

- **API** (not measured): no API endpoint configured
- **Security** (TESTING): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (7 bundles scanned)
- **Overflow** (11/12): horizontal overflow, clipped or overlapping controls at 768x1024
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 66 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 11/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (not measured): TEST_REPORT.md not readable (HTTP 404)
- **Deployment** (BLOCKED): deployed build is behind main (deployed 74ab51b, main 86779dc); Vercel is at the daily deployment cap (100/100 in 24h), so the fix cannot be deployed until the window resets
- **Docs** (not measured): 4/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, SECURITY_REVIEW.md, ROADMAP.md
- **Blocker class**: behind main + measured faults
- **Rendering**: prerendered/static — 8193 characters of text in the raw HTML, 1 h1, 11 script bundles, root shell not an empty root; the served HTML already contains the page content
- **Mobile Lighthouse**: performance 71, LCP 2.9 s; raw report `reports/2026-12-13T19-05-00/lighthouse/portfolio/lighthouse__mobile.json`
- **Links**: 1 checked, 0 dead
