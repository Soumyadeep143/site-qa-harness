# PRODUCT_READINESS

Run 2026-12-13T12-53-15 · generated 2026-12-13T13:09:51.346Z · 10 projects · 12 viewports

Built from measurements taken by the QA harness, not from what each project reports about itself. Statuses: NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED.

What is measurable from outside a project, and what is not:

- **API** — every configured endpoint check must return a real 200 with the expected shape. VERIFIED only if all pass, BLOCKED if any fail.
- **Security** — HTTPS, HSTS, CSP, nosniff and referrer policy on the live response, plus a scan of the served JavaScript for key-shaped strings. Header gaps are TESTING; secrets in a bundle are TESTING with the finding named.
- **Overflow** — viewports with no horizontal overflow and no clipped or overlapping interactive elements, out of 12.
- **Console** — viewports with zero console and page errors, out of 12.
- **Requests** — viewports with no failed requests and no HTTP 4xx/5xx responses, out of 12.
- **Targets** — viewports where every interactive element is at least 24x24 px, out of 12. A viewport is only unclean here for touch-target size; it says nothing about overflow or console.
- **Responsive** — VERIFIED only when overflow, console and requests are all clean at all 12 viewports.
- **Deployment** — the commit the host is serving compared with the latest commit on `main` in the repository.
- **Tests** — not measurable from outside. Reported as not measured rather than inferred from a README.
- **P0 / P1 / P2** — the harness cannot judge requirement completion. Where a ROADMAP.md exists it is marked "declared only"; it is never marked verified on the strength of a document.

Every viewport is judged once per assertion, so a project can be clean on overflow and dirty on console at the same time. Both are true and both are reported.

| Project | P0 | P1 | P2 | API | Security | Overflow | Console | Requests | Targets | Responsive | Tests | Deployment | Docs | Self-report vs measurement |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-analyst.vercel.app) | not measured | not measured | not measured | BLOCKED | TESTING | TESTING 11/12 | VERIFIED 12/12 | VERIFIED 12/12 | not measured | TESTING | not measured | not measured | n/a | no verification claim found |
| [Asteroid Orbit Lab](https://asteroid-orbit-lab.vercel.app) | not measured | not measured | not measured | VERIFIED | VERIFIED | TESTING 8/12 | VERIFIED 12/12 | VERIFIED 12/12 | not measured | TESTING | not measured | not measured | n/a | no verification claim found |
| [EcoVision](https://ecovision-soumyadeep143s-projects.vercel.app) | not measured | not measured | not measured | VERIFIED | TESTING | TESTING 11/12 | TESTING 9/12 | TESTING 9/12 | TESTING 3/12 | TESTING | not measured | not measured | n/a | no verification claim found |
| [LangGraph Support Agent](https://langgraph-support-agent.vercel.app) | not measured | not measured | not measured | VERIFIED | TESTING | VERIFIED 12/12 | TESTING 9/12 | TESTING 9/12 | not measured | TESTING | not measured | not measured | n/a | no verification claim found |
| [StaySense AI](https://staysense-ai-wheat.vercel.app) | not measured | not measured | not measured | not measured | VERIFIED | VERIFIED 12/12 | VERIFIED 12/12 | VERIFIED 12/12 | not measured | VERIFIED | not measured | not measured | n/a | no verification claim found |
| [SkillSnap](https://skillsnap-soumyadeep143s-projects.vercel.app) | not measured | not measured | not measured | VERIFIED | TESTING | TESTING 9/12 | VERIFIED 12/12 | VERIFIED 12/12 | not measured | TESTING | not measured | not measured | n/a | no verification claim found |
| [Voice Booking Agent](https://voice-booking-agent-1ibe.onrender.com) | not measured | not measured | not measured | BLOCKED | TESTING | VERIFIED 12/12 | VERIFIED 12/12 | VERIFIED 12/12 | not measured | VERIFIED | not measured | not measured | n/a | no verification claim found |
| [Portfolio (soumyadev)](https://soumyadev-eosin.vercel.app) | not measured | not measured | not measured | not measured | TESTING | TESTING 11/12 | VERIFIED 12/12 | VERIFIED 12/12 | not measured | TESTING | not measured | not measured | n/a | no verification claim found |
| [AI News Dashboard](https://ai-news-dashboard.vercel.app) | not measured | not measured | not measured | not measured | TESTING | TESTING 10/12 | TESTING 0/12 | TESTING 0/12 | VERIFIED 12/12 | TESTING | not measured | not measured | n/a | no verification claim found |
| [TeamOS (hustleos)](https://hustleos.vercel.app) | not measured | not measured | not measured | VERIFIED | TESTING | VERIFIED 12/12 | VERIFIED 12/12 | VERIFIED 12/12 | not measured | VERIFIED | not measured | not measured | n/a | no verification claim found |

## URL measured for each project

The URL the harness actually loaded in the browser, after redirects, at every viewport. If a project has more than one live alias, this is the one the numbers above describe.

| Project | URL configured | URL loaded |
| --- | --- | --- |
| ProdIntel Analyst | https://prodintel-analyst.vercel.app | not measured |
| Asteroid Orbit Lab | https://asteroid-orbit-lab.vercel.app | not measured |
| EcoVision | https://ecovision-soumyadeep143s-projects.vercel.app | https://ecovision-soumyadeep143s-projects.vercel.app/ |
| LangGraph Support Agent | https://langgraph-support-agent.vercel.app | not measured |
| StaySense AI | https://staysense-ai-wheat.vercel.app | not measured |
| SkillSnap | https://skillsnap-soumyadeep143s-projects.vercel.app | not measured |
| Voice Booking Agent | https://voice-booking-agent-1ibe.onrender.com | not measured |
| Portfolio (soumyadev) | https://soumyadev-eosin.vercel.app | not measured |
| AI News Dashboard | https://ai-news-dashboard.vercel.app | https://ai-news-dashboard.vercel.app/ |
| TeamOS (hustleos) | https://hustleos.vercel.app | not measured |

## Evidence per project

### ProdIntel Analyst

URL https://prodintel-analyst.vercel.app · repo not mapped · screenshots `reports/2026-12-13T12-53-15/shots/prodintel-analyst`

- **API** (BLOCKED): api health The operation was aborted due to timeout
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (TESTING 11/12): horizontal overflow, clipped or overlapping controls at 390x844
- **Console** (VERIFIED 12/12): zero console and page errors at all 12 viewports
- **Requests** (VERIFIED 12/12): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (not measured): touch-target measurement has not run for this project yet
- **Responsive** (TESTING): 11/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 0 checked, 0 dead

### Asteroid Orbit Lab

URL https://asteroid-orbit-lab.vercel.app · repo not mapped · screenshots `reports/2026-12-13T12-53-15/shots/asteroid-orbit-lab`

- **API** (VERIFIED): api health 200
- **Security** (VERIFIED): https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (TESTING 8/12): horizontal overflow, clipped or overlapping controls at 1280x800, 1366x768, 1440x900, 1920x1080
- **Console** (VERIFIED 12/12): zero console and page errors at all 12 viewports
- **Requests** (VERIFIED 12/12): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (not measured): touch-target measurement has not run for this project yet
- **Responsive** (TESTING): 8/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 0 checked, 0 dead

### EcoVision

URL https://ecovision-soumyadeep143s-projects.vercel.app · repo Soumyadeep143/ECO_VISION · screenshots `reports/2026-12-13T12-53-15/shots/ecovision`

- **API** (VERIFIED): api health 200, api meta 200
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (TESTING 11/12): horizontal overflow, clipped or overlapping controls at 1024x768
- **Console** (TESTING 9/12): 5 console and page errors across 3 viewports (430x932, 600x960, 768x1024)
- **Requests** (TESTING 9/12): 3 failed requests and 3 HTTP 4xx/5xx responses across 3 viewports (430x932, 600x960, 768x1024)
- **Targets** (TESTING 3/12): 71 interactive elements under 24x24 px across 9 viewports (320x568, 360x800, 375x812, 390x844, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 11/12 overflow-clean, 9/12 console-clean, 9/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 1 checked, 1 dead

### LangGraph Support Agent

URL https://langgraph-support-agent.vercel.app · repo not mapped · screenshots `reports/2026-12-13T12-53-15/shots/langgraph-support-agent`

- **API** (VERIFIED): api health 200
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (VERIFIED 12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (TESTING 9/12): 6 console and page errors across 3 viewports (1366x768, 1440x900, 1920x1080)
- **Requests** (TESTING 9/12): 0 failed requests and 6 HTTP 4xx/5xx responses across 3 viewports (1366x768, 1440x900, 1920x1080)
- **Targets** (not measured): touch-target measurement has not run for this project yet
- **Responsive** (TESTING): 12/12 overflow-clean, 9/12 console-clean, 9/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 0 checked, 0 dead

### StaySense AI

URL https://staysense-ai-wheat.vercel.app · repo not mapped · screenshots `reports/2026-12-13T12-53-15/shots/staysense-ai`

- **API** (not measured): no API endpoint configured
- **Security** (VERIFIED): https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (VERIFIED 12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (VERIFIED 12/12): zero console and page errors at all 12 viewports
- **Requests** (VERIFIED 12/12): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (not measured): touch-target measurement has not run for this project yet
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 0 checked, 0 dead

### SkillSnap

URL https://skillsnap-soumyadeep143s-projects.vercel.app · repo not mapped · screenshots `reports/2026-12-13T12-53-15/shots/skillsnap`

- **API** (VERIFIED): api health 200, api evaluation 200
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (TESTING 9/12): horizontal overflow, clipped or overlapping controls at 320x568, 360x800, 375x812
- **Console** (VERIFIED 12/12): zero console and page errors at all 12 viewports
- **Requests** (VERIFIED 12/12): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (not measured): touch-target measurement has not run for this project yet
- **Responsive** (TESTING): 9/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 0 checked, 0 dead

### Voice Booking Agent

URL https://voice-booking-agent-1ibe.onrender.com · repo not mapped · screenshots `reports/2026-12-13T12-53-15/shots/voice-booking-agent`

- **API** (BLOCKED): service health 404
- **Security** (TESTING): https: true; hsts: no; csp: no; nosniff: no; referrer: no; secrets in bundle: none (2 bundles scanned)
- **Overflow** (VERIFIED 12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (VERIFIED 12/12): zero console and page errors at all 12 viewports
- **Requests** (VERIFIED 12/12): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (not measured): touch-target measurement has not run for this project yet
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 1 checked, 0 dead

### Portfolio (soumyadev)

URL https://soumyadev-eosin.vercel.app · repo not mapped · screenshots `reports/2026-12-13T12-53-15/shots/portfolio`

- **API** (not measured): no API endpoint configured
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (7 bundles scanned)
- **Overflow** (TESTING 11/12): horizontal overflow, clipped or overlapping controls at 768x1024
- **Console** (VERIFIED 12/12): zero console and page errors at all 12 viewports
- **Requests** (VERIFIED 12/12): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (not measured): touch-target measurement has not run for this project yet
- **Responsive** (TESTING): 11/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 1 checked, 0 dead

### AI News Dashboard

URL https://ai-news-dashboard.vercel.app · repo Soumyadeep143/news_ai · screenshots `reports/2026-12-13T12-53-15/shots/ai-news-dashboard`

- **API** (not measured): no API endpoint configured
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (3 bundles scanned)
- **Overflow** (TESTING 10/12): horizontal overflow, clipped or overlapping controls at 320x568, 360x800
- **Console** (TESTING 0/12): 982 console and page errors across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Requests** (TESTING 0/12): 212 failed requests and 226 HTTP 4xx/5xx responses across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Targets** (VERIFIED 12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (TESTING): 10/12 overflow-clean, 0/12 console-clean, 0/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 0 checked, 0 dead

### TeamOS (hustleos)

URL https://hustleos.vercel.app · repo not mapped · screenshots `reports/2026-12-13T12-53-15/shots/hustleos`

- **API** (VERIFIED): api health 200
- **Security** (TESTING): https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (7 bundles scanned)
- **Overflow** (VERIFIED 12/12): no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports
- **Console** (VERIFIED 12/12): zero console and page errors at all 12 viewports
- **Requests** (VERIFIED 12/12): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (not measured): touch-target measurement has not run for this project yet
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Deployment** (not measured): no repository mapped
- **Docs** (not measured): no repository mapped
- **Links**: 19 checked, 0 dead
