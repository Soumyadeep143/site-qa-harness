# PRODUCT_READINESS

Run 2026-12-13T12-53-15 · generated 2026-12-13T13:08:34.256Z · 10 projects · 12 viewports

Built from measurements taken by the QA harness, not from what each project reports about itself. Statuses: NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED.

What is measurable from outside a project, and what is not:

- **API** — every configured endpoint check must return a real 200 with the expected shape. VERIFIED only if all pass, BLOCKED if any fail.
- **Security** — HTTPS, HSTS, CSP, nosniff and referrer policy on the live response, plus a scan of the served JavaScript for key-shaped strings. Header gaps are TESTING; secrets in a bundle are TESTING with the finding named.
- **Responsive** — 12 viewports, overflow, clipped and overlapping controls, console and page errors. Any fault is FIXING.
- **Deployment** — the commit the host is serving compared with the latest commit on `main` in the repository.
- **Tests** — not measurable from outside. Reported as not measured rather than inferred from a README.
- **P0 / P1 / P2** — the harness cannot judge requirement completion. Where a ROADMAP.md exists it is marked "declared only"; it is never marked verified on the strength of a document.

| Project | P0 | P1 | P2 | API | Security | Responsive | Tests | Deployment | Docs | Self-report vs measurement |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-analyst.vercel.app) | not measured | not measured | not measured | BLOCKED | TESTING | FIXING | not measured | VERIFIED | 5/8 | no verification claim found |
| [Asteroid Orbit Lab](https://asteroid-orbit-lab.vercel.app) | not measured | not measured | not measured | VERIFIED | VERIFIED | FIXING | not measured | VERIFIED | 4/8 | repo claims VERIFIED; harness disagrees |
| [EcoVision](https://ecovision-soumyadeep143s-projects.vercel.app) | not measured | not measured | not measured | VERIFIED | TESTING | FIXING | not measured | VERIFIED | 0/8 | no verification claim found |
| [LangGraph Support Agent](https://langgraph-support-agent.vercel.app) | not measured | not measured | not measured | VERIFIED | TESTING | FIXING | not measured | not measured | 4/8 | no verification claim found |
| [StaySense AI](https://staysense-ai-wheat.vercel.app) | not measured | not measured | not measured | not measured | VERIFIED | VERIFIED | not measured | VERIFIED | 4/8 | no verification claim found |
| [SkillSnap](https://skillsnap-soumyadeep143s-projects.vercel.app) | not measured | not measured | not measured | VERIFIED | TESTING | FIXING | not measured | VERIFIED | 0/8 | no verification claim found |
| [Voice Booking Agent](https://voice-booking-agent-1ibe.onrender.com) | not measured | not measured | not measured | BLOCKED | TESTING | VERIFIED | not measured | not measured | 0/8 | no verification claim found |
| [Portfolio (soumyadev)](https://soumyadev-eosin.vercel.app) | not measured | not measured | not measured | not measured | TESTING | FIXING | not measured | VERIFIED | 0/8 | no verification claim found |
| [AI News Dashboard](https://ai-news-dashboard.vercel.app) | declared only | declared only | declared only | not measured | TESTING | FIXING | not measured | VERIFIED | 5/8 | repo claims VERIFIED; harness disagrees |
| [TeamOS (hustleos)](https://hustleos.vercel.app) | declared only | declared only | declared only | VERIFIED | TESTING | VERIFIED | not measured | VERIFIED | 1/8 | no verification claim found |

## Evidence per project

### ProdIntel Analyst

URL https://prodintel-analyst.vercel.app · repo Soumyadeep143/ProdIntel-Analyst · screenshots `reports/2026-12-13T12-53-15/shots/prodintel-analyst`

- **API** (BLOCKED): api health The operation was aborted due to timeout
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Responsive** (FIXING): 11/12 viewports clean; console errors: 0
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 6a93a1f, main 6a93a1f)
- **Docs** (not measured): 5/8 required documents present; missing PRODUCT_REQUIREMENTS.md, SECURITY_REVIEW.md, ROADMAP.md
- **Links**: 0 checked, 0 dead

### Asteroid Orbit Lab

URL https://asteroid-orbit-lab.vercel.app · repo Soumyadeep143/asteroid-3d-system · screenshots `reports/2026-12-13T12-53-15/shots/asteroid-orbit-lab`

- **API** (VERIFIED): api health 200
- **Security** (VERIFIED): https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Responsive** (FIXING): 8/12 viewports clean; console errors: 0
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 55c50ed, main 55c50ed)
- **Docs** (not measured): 4/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, SECURITY_REVIEW.md, ROADMAP.md
- **Links**: 0 checked, 0 dead

### EcoVision

URL https://ecovision-soumyadeep143s-projects.vercel.app · repo Soumyadeep143/ECO_VISION · screenshots `reports/2026-12-13T12-53-15/shots/ecovision`

- **API** (VERIFIED): api health 200, api meta 200
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Responsive** (FIXING): 5/12 viewports clean; console errors: 1
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 690233e, main 690233e)
- **Docs** (not measured): 0/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, API_INVENTORY.md, SECURITY_REVIEW.md, RESPONSIVE_TEST_REPORT.md, TEST_REPORT.md, DEPLOYMENT_REPORT.md, ROADMAP.md
- **Links**: 0 checked, 0 dead

### LangGraph Support Agent

URL https://langgraph-support-agent.vercel.app · repo Soumyadeep143/langgraph-support-agent · screenshots `reports/2026-12-13T12-53-15/shots/langgraph-support-agent`

- **API** (VERIFIED): api health 200
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Responsive** (FIXING): 9/12 viewports clean; console errors: 6
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): not served by a mapped Vercel project
- **Docs** (not measured): 4/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, SECURITY_REVIEW.md, ROADMAP.md
- **Links**: 0 checked, 0 dead

### StaySense AI

URL https://staysense-ai-wheat.vercel.app · repo Soumyadeep143/STAY_SENSE_AI · screenshots `reports/2026-12-13T12-53-15/shots/staysense-ai`

- **API** (not measured): no API endpoint configured
- **Security** (VERIFIED): https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Responsive** (VERIFIED): 12/12 viewports clean; console errors: 0
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 1a8fa7f, main 1a8fa7f)
- **Docs** (not measured): 4/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, SECURITY_REVIEW.md, ROADMAP.md
- **Links**: 0 checked, 0 dead

### SkillSnap

URL https://skillsnap-soumyadeep143s-projects.vercel.app · repo Soumyadeep143/SkillSnap · screenshots `reports/2026-12-13T12-53-15/shots/skillsnap`

- **API** (VERIFIED): api health 200, api evaluation 200
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Responsive** (FIXING): 9/12 viewports clean; console errors: 0
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed b6a9da7, main b6a9da7)
- **Docs** (not measured): 0/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, API_INVENTORY.md, SECURITY_REVIEW.md, RESPONSIVE_TEST_REPORT.md, TEST_REPORT.md, DEPLOYMENT_REPORT.md, ROADMAP.md
- **Links**: 0 checked, 0 dead

### Voice Booking Agent

URL https://voice-booking-agent-1ibe.onrender.com · repo Soumyadeep143/voice-booking-agent · screenshots `reports/2026-12-13T12-53-15/shots/voice-booking-agent`

- **API** (BLOCKED): service health 404
- **Security** (TESTING): https: true; hsts: no; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Responsive** (VERIFIED): 12/12 viewports clean; console errors: 0
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): not served by a mapped Vercel project
- **Docs** (not measured): 0/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, API_INVENTORY.md, SECURITY_REVIEW.md, RESPONSIVE_TEST_REPORT.md, TEST_REPORT.md, DEPLOYMENT_REPORT.md, ROADMAP.md
- **Links**: 1 checked, 0 dead

### Portfolio (soumyadev)

URL https://soumyadev-eosin.vercel.app · repo Soumyadeep143/PORTFOLIO · screenshots `reports/2026-12-13T12-53-15/shots/portfolio`

- **API** (not measured): no API endpoint configured
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (7 bundles scanned)
- **Responsive** (FIXING): 11/12 viewports clean; console errors: 0
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 74ab51b, main 74ab51b)
- **Docs** (not measured): 0/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, API_INVENTORY.md, SECURITY_REVIEW.md, RESPONSIVE_TEST_REPORT.md, TEST_REPORT.md, DEPLOYMENT_REPORT.md, ROADMAP.md
- **Links**: 1 checked, 0 dead

### AI News Dashboard

URL https://ai-news-dashboard.vercel.app · repo Soumyadeep143/news_ai · screenshots `reports/2026-12-13T12-53-15/shots/ai-news-dashboard`

- **API** (not measured): no API endpoint configured
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (3 bundles scanned)
- **Responsive** (FIXING): 0/12 viewports clean; console errors: 870
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 3bd7db7, main 3bd7db7)
- **Docs** (not measured): 5/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, SECURITY_REVIEW.md
- **Links**: 0 checked, 0 dead

### TeamOS (hustleos)

URL https://hustleos.vercel.app · repo Soumyadeep143/Hustle_OS · screenshots `reports/2026-12-13T12-53-15/shots/hustleos`

- **API** (VERIFIED): api health 200
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (7 bundles scanned)
- **Responsive** (VERIFIED): 12/12 viewports clean; console errors: 0
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 3e8dbd7, main 3e8dbd7)
- **Docs** (not measured): 1/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, API_INVENTORY.md, SECURITY_REVIEW.md, RESPONSIVE_TEST_REPORT.md, TEST_REPORT.md, DEPLOYMENT_REPORT.md
- **Links**: 19 checked, 0 dead
