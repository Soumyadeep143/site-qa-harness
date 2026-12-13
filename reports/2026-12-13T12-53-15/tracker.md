# Site QA tracker

Run 2026-12-13T12-53-15 · 12 projects · 12 viewports · generated 2026-12-13T13:09:51.401Z

Every cell is a measurement from this run. A cell that could not be measured says "not measured" rather than guessing. Screenshots are in `shots/`.

| Project | Functionality preserved | Responsive | Images optimised | Animations | Backend verified | Tests | Performance | Accessibility | Production verified | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-analyst.vercel.app) | 1/2 checks pass ❌ | 11/12 viewports clean ❌ | no images | 26 animated elements, reduced-motion respected ✅ | 0/1 API checks pass ❌ | not measured | mobile 83 · desktop 70 | mobile 95 · desktop 96 | failed ❌ | [shots](reports/2026-12-13T12-53-15/shots/prodintel-analyst) · [json](#prodintel-analyst) |
| [Asteroid Orbit Lab](https://asteroid-orbit-lab.vercel.app) | 2/2 checks pass ✅ | 8/12 viewports clean ❌ | no images | 17 animated elements, reduced-motion respected ✅ | 1/1 API checks pass ✅ | not measured | mobile 76 · desktop 97 | mobile 91 · desktop 100 | verified ✅ | [shots](reports/2026-12-13T12-53-15/shots/asteroid-orbit-lab) · [json](#asteroid-orbit-lab) |
| [EcoVision](https://ecovision-soumyadeep143s-projects.vercel.app) | 3/3 checks pass ✅ | 5/12 viewports clean ❌ | no images | 202 animated elements, reduced-motion respected ✅ | 2/2 API checks pass ✅ | not measured | mobile 83 · desktop 90 | mobile 96 · desktop 96 | verified ✅ | [shots](reports/2026-12-13T12-53-15/shots/ecovision) · [json](#ecovision) |
| [EcoVision](https://ecovision-soumyadeep143s-projects.vercel.app) | 3/3 checks pass ✅ | 8/12 viewports clean ❌ | 6 images, 0 oversized ✅ | 259 animated elements, reduced-motion respected ✅ | 2/2 API checks pass ✅ | not measured | mobile 83 · desktop 90 | mobile 96 · desktop 96 | verified ✅ | [shots](reports/2026-12-13T12-53-15/shots/ecovision) · [json](#ecovision) |
| [LangGraph Support Agent](https://langgraph-support-agent.vercel.app) | 2/2 checks pass ✅ | 9/12 viewports clean ❌ | no images | 13 animated elements, reduced-motion respected ✅ | 1/1 API checks pass ✅ | not measured | mobile 97 · desktop 92 | mobile 100 · desktop 100 | failed ❌ | [shots](reports/2026-12-13T12-53-15/shots/langgraph-support-agent) · [json](#langgraph-support-agent) |
| [StaySense AI](https://staysense-ai-wheat.vercel.app) | 1/1 checks pass ✅ | 12/12 viewports clean ✅ | 5 images, 0 oversized ✅ | 6 animated elements, reduced-motion respected ✅ | not measured | not measured | mobile 99 · desktop 100 | mobile 100 · desktop 100 | verified ✅ | [shots](reports/2026-12-13T12-53-15/shots/staysense-ai) · [json](#staysense-ai) |
| [SkillSnap](https://skillsnap-soumyadeep143s-projects.vercel.app) | 3/3 checks pass ✅ | 9/12 viewports clean ❌ | no images | 5 animated elements, reduced-motion respected ✅ | 2/2 API checks pass ✅ | not measured | mobile 89 · desktop 99 | mobile 96 · desktop 96 | verified ✅ | [shots](reports/2026-12-13T12-53-15/shots/skillsnap) · [json](#skillsnap) |
| [Voice Booking Agent](https://voice-booking-agent-1ibe.onrender.com) | 0/1 checks pass ❌ | 12/12 viewports clean ✅ | no images | 0 animated elements, reduced-motion respected ✅ | 0/1 API checks pass ❌ | not measured | mobile 100 · desktop 100 | mobile 100 · desktop 100 | failed ❌ | [shots](reports/2026-12-13T12-53-15/shots/voice-booking-agent) · [json](#voice-booking-agent) |
| [Portfolio (soumyadev)](https://soumyadev-eosin.vercel.app) | 1/1 checks pass ✅ | 11/12 viewports clean ❌ | 6 images, 5 oversized ❌ | 670 animated elements, reduced-motion respected ✅ | not measured | not measured | mobile 72 · desktop 98 | mobile 97 · desktop 97 | verified ✅ | [shots](reports/2026-12-13T12-53-15/shots/portfolio) · [json](#portfolio) |
| [AI News Dashboard](https://ai-news-dashboard.vercel.app) | 1/1 checks pass ✅ | 0/12 viewports clean ❌ | no images | 15 animated elements, reduced-motion respected ✅ | not measured | not measured | not measured | not measured | failed ❌ | [shots](reports/2026-12-13T12-53-15/shots/ai-news-dashboard) · [json](#ai-news-dashboard) |
| [AI News Dashboard](https://ai-news-dashboard.vercel.app) | 1/1 checks pass ✅ | 0/12 viewports clean ❌ | no images | 15 animated elements, reduced-motion respected ✅ | not measured | not measured | not measured | not measured | failed ❌ | [shots](reports/2026-12-13T12-53-15/shots/ai-news-dashboard) · [json](#ai-news-dashboard) |
| [TeamOS (hustleos)](https://hustleos.vercel.app) | 2/2 checks pass ✅ | 12/12 viewports clean ✅ | 3 images, 3 oversized ❌ | 120 animated elements, reduced-motion ignored ❌ | 1/1 API checks pass ✅ | not measured | mobile 83 · desktop 98 | mobile 91 · desktop 91 | verified ✅ | [shots](reports/2026-12-13T12-53-15/shots/hustleos) · [json](#hustleos) |

## Evidence behind each cell

### ProdIntel Analyst

URL: https://prodintel-analyst.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | FAIL 1/2 checks pass | frontend: 200 (40 ms); api health: error (45001 ms) |
| Responsive | FAIL 11/12 viewports clean | 390x844: 1 overlap(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 26 animated elements, reduced-motion respected | running animations at 1440x900: 14 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | FAIL 0/1 API checks pass | https://prodintel-analyst.onrender.com/health -> The operation was aborted due to timeout |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 83 · desktop 70 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/prodintel-analyst/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/prodintel-analyst/lighthouse__desktop.json |
| Accessibility | n/a mobile 95 · desktop 96 | failing audits (mobile): color-contrast, label-content-name-mismatch |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 0/1 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `390x844` — 1 overlap(s) · screenshot `prodintel-analyst/prodintel-analyst__390x844.png`

### Asteroid Orbit Lab

URL: https://asteroid-orbit-lab.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 2/2 checks pass | frontend: 200 (45 ms); api health: 200 (51 ms) |
| Responsive | FAIL 8/12 viewports clean | 1280x800: 3 overlap(s); 1366x768: 3 overlap(s); 1440x900: 3 overlap(s); 1920x1080: 3 overlap(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 17 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 1/1 API checks pass | https://asteroid-3d-api.onrender.com/health -> 200 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 76 · desktop 97 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/asteroid-orbit-lab/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/asteroid-orbit-lab/lighthouse__desktop.json |
| Accessibility | n/a mobile 91 · desktop 100 | failing audits (mobile): button-name, color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 1/1 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `1280x800` — 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1280x800.png`
- `1366x768` — 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1366x768.png`
- `1440x900` — 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1440x900.png`
- `1920x1080` — 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1920x1080.png`

### EcoVision

URL: https://ecovision-soumyadeep143s-projects.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 3/3 checks pass | frontend: 200 (244 ms); api health: 200 (172 ms); api meta: 200 (109 ms) |
| Responsive | FAIL 5/12 viewports clean | 320x568: 8 clipped control(s); 360x800: 8 clipped control(s); 375x812: 8 clipped control(s); 390x844: 8 clipped control(s); 430x932: 8 clipped control(s); 600x960: 8 clipped control(s); 1920x1080: 1 console error(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 202 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 2/2 API checks pass | https://ecovision-api-kur0.onrender.com/api/health -> 200; https://ecovision-api-kur0.onrender.com/api/meta -> 200 (json key countries: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 83 · desktop 90 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/ecovision/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/ecovision/lighthouse__desktop.json |
| Accessibility | n/a mobile 96 · desktop 96 | failing audits (mobile): aria-allowed-role, color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 2/2 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `320x568` — 8 clipped control(s) · screenshot `ecovision/ecovision__320x568.png`
- `360x800` — 8 clipped control(s) · screenshot `ecovision/ecovision__360x800.png`
- `375x812` — 8 clipped control(s) · screenshot `ecovision/ecovision__375x812.png`
- `390x844` — 8 clipped control(s) · screenshot `ecovision/ecovision__390x844.png`
- `430x932` — 8 clipped control(s) · screenshot `ecovision/ecovision__430x932.png`
- `600x960` — 8 clipped control(s) · screenshot `ecovision/ecovision__600x960.png`
- `1920x1080` — 1 console error(s) · screenshot `ecovision/ecovision__1920x1080.png`

### EcoVision

URL: https://ecovision-soumyadeep143s-projects.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 3/3 checks pass | frontend: 200 (51 ms); api health: 200 (103 ms); api meta: 200 (109 ms) |
| Responsive | FAIL 8/12 viewports clean | 430x932: 1 console error(s); 600x960: 3 console error(s); 768x1024: 1 console error(s); 1024x768: 1 overlap(s) |
| Images optimised | PASS 6 images, 0 oversized | formats: image/webp; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 259 animated elements, reduced-motion respected | running animations at 1440x900: 6 default, 4 with prefers-reduced-motion: reduce |
| Backend verified | PASS 2/2 API checks pass | https://ecovision-api-kur0.onrender.com/api/health -> 200; https://ecovision-api-kur0.onrender.com/api/meta -> 200 (json key countries: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 83 · desktop 90 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/ecovision/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/ecovision/lighthouse__desktop.json |
| Accessibility | n/a mobile 96 · desktop 96 | failing audits (mobile): aria-allowed-role, color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 2/2 · internal links: 1/1 dead |

Links: 1 discovered, 1 checked, 1 dead (https://ecovision-soumyadeep143s-projects.vercel.app/api/health 404).

Failing viewports:

- `430x932` — 1 console error(s) · screenshot `ecovision/ecovision__430x932.png`
- `600x960` — 3 console error(s) · screenshot `ecovision/ecovision__600x960.png`
- `768x1024` — 1 console error(s) · screenshot `ecovision/ecovision__768x1024.png`
- `1024x768` — 1 overlap(s) · screenshot `ecovision/ecovision__1024x768.png`

### LangGraph Support Agent

URL: https://langgraph-support-agent.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 2/2 checks pass | frontend: 200 (80 ms); api health: 200 (86 ms) |
| Responsive | FAIL 9/12 viewports clean | 1366x768: 2 console error(s); 1440x900: 2 console error(s); 1920x1080: 2 console error(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 13 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 1/1 API checks pass | https://langgraph-support-agent.onrender.com/health -> 200 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 97 · desktop 92 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/langgraph-support-agent/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/langgraph-support-agent/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 100 | failing audits (mobile): none |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 2 · API: 1/1 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `1366x768` — 2 console error(s) · screenshot `langgraph-support-agent/langgraph-support-agent__1366x768.png`
- `1440x900` — 2 console error(s) · screenshot `langgraph-support-agent/langgraph-support-agent__1440x900.png`
- `1920x1080` — 2 console error(s) · screenshot `langgraph-support-agent/langgraph-support-agent__1920x1080.png`

### StaySense AI

URL: https://staysense-ai-wheat.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (44 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | PASS 5 images, 0 oversized | formats: image/svg+xml, image/webp; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 6 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 99 · desktop 100 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/staysense-ai/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/staysense-ai/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 100 | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · no API configured · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### SkillSnap

URL: https://skillsnap-soumyadeep143s-projects.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 3/3 checks pass | frontend: 200 (47 ms); api health: 200 (102 ms); api evaluation: 200 (216 ms) |
| Responsive | FAIL 9/12 viewports clean | 320x568: overflow 377px; 360x800: overflow 377px; 375x812: overflow 377px |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 5 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 2/2 API checks pass | https://skillsnap-api-wgei.onrender.com/api/health -> 200; https://skillsnap-api-wgei.onrender.com/api/evaluation -> 200 (json key overall: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 89 · desktop 99 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/skillsnap/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/skillsnap/lighthouse__desktop.json |
| Accessibility | n/a mobile 96 · desktop 96 | failing audits (mobile): color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 2/2 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `320x568` — overflow 377px · screenshot `skillsnap/skillsnap__320x568.png`
- `360x800` — overflow 377px · screenshot `skillsnap/skillsnap__360x800.png`
- `375x812` — overflow 377px · screenshot `skillsnap/skillsnap__375x812.png`

### Voice Booking Agent

URL: https://voice-booking-agent-1ibe.onrender.com

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | FAIL 0/1 checks pass | service health: 404 (94 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 0 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | FAIL 0/1 API checks pass | https://voice-booking-agent-1ibe.onrender.com/health -> 404 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 100 · desktop 100 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/voice-booking-agent/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/voice-booking-agent/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 100 | failing audits (mobile): none |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 0/1 · internal links: 0/1 dead |

Links: 1 discovered, 1 checked, 0 dead.

### Portfolio (soumyadev)

URL: https://soumyadev-eosin.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (47 ms) |
| Responsive | FAIL 11/12 viewports clean | 768x1024: 2 clipped control(s) |
| Images optimised | FAIL 6 images, 5 oversized | formats: image/webp, image/svg+xml; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 670 animated elements, reduced-motion respected | running animations at 1440x900: 381 default, 358 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 72 · desktop 98 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/portfolio/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/portfolio/lighthouse__desktop.json |
| Accessibility | n/a mobile 97 · desktop 97 | failing audits (mobile): color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · no API configured · internal links: 0/1 dead |

Links: 1 discovered, 1 checked, 0 dead.

Failing viewports:

- `768x1024` — 2 clipped control(s) · screenshot `portfolio/portfolio__768x1024.png`

### AI News Dashboard

URL: https://ai-news-dashboard.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (44 ms) |
| Responsive | FAIL 0/12 viewports clean | 320x568: 1 clipped control(s), 20 console error(s); 360x800: 1 clipped control(s), 90 console error(s); 375x812: 90 console error(s); 390x844: 90 console error(s); 430x932: 90 console error(s); 600x960: 20 console error(s); 768x1024: 90 console error(s); 1024x768: 90 console error(s); 1280x800: 90 console error(s); 1366x768: 90 console error(s); 1440x900: 90 console error(s); 1920x1080: 20 console error(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 15 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a not measured | Lighthouse did not run |
| Accessibility | n/a not measured | Lighthouse did not run |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 90 · no API configured · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `320x568` — 1 clipped control(s), 20 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__320x568.png`
- `360x800` — 1 clipped control(s), 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__360x800.png`
- `375x812` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__375x812.png`
- `390x844` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__390x844.png`
- `430x932` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__430x932.png`
- `600x960` — 20 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__600x960.png`
- `768x1024` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__768x1024.png`
- `1024x768` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1024x768.png`
- `1280x800` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1280x800.png`
- `1366x768` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1366x768.png`
- `1440x900` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1440x900.png`
- `1920x1080` — 20 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1920x1080.png`

### AI News Dashboard

URL: https://ai-news-dashboard.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (73 ms) |
| Responsive | FAIL 0/12 viewports clean | 320x568: 1 clipped control(s), 20 console error(s); 360x800: 1 clipped control(s), 90 console error(s); 375x812: 90 console error(s); 390x844: 90 console error(s); 430x932: 90 console error(s); 600x960: 90 console error(s); 768x1024: 62 console error(s); 1024x768: 90 console error(s); 1280x800: 90 console error(s); 1366x768: 90 console error(s); 1440x900: 90 console error(s); 1920x1080: 90 console error(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 15 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a not measured | Lighthouse did not run |
| Accessibility | n/a not measured | Lighthouse did not run |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 90 · no API configured · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `320x568` — 1 clipped control(s), 20 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__320x568.png`
- `360x800` — 1 clipped control(s), 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__360x800.png`
- `375x812` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__375x812.png`
- `390x844` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__390x844.png`
- `430x932` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__430x932.png`
- `600x960` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__600x960.png`
- `768x1024` — 62 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__768x1024.png`
- `1024x768` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1024x768.png`
- `1280x800` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1280x800.png`
- `1366x768` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1366x768.png`
- `1440x900` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1440x900.png`
- `1920x1080` — 90 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1920x1080.png`

### TeamOS (hustleos)

URL: https://hustleos.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 2/2 checks pass | frontend: 200 (211 ms); api health: 200 (113 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | FAIL 3 images, 3 oversized | formats: image/jpeg; oversized = natural width more than 2.2x displayed width |
| Animations | FAIL 120 animated elements, reduced-motion ignored | running animations at 1440x900: 3 default, 9 with prefers-reduced-motion: reduce |
| Backend verified | PASS 1/1 API checks pass | https://hustleos-api.onrender.com/health -> 200 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 83 · desktop 98 | Lighthouse 12.8.2; mobile report reports/2026-12-13T12-53-15/lighthouse/hustleos/lighthouse__mobile.json, desktop report reports/2026-12-13T12-53-15/lighthouse/hustleos/lighthouse__desktop.json |
| Accessibility | n/a mobile 91 · desktop 91 | failing audits (mobile): color-contrast, link-name |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 1/1 · internal links: 0/19 dead |

Links: 19 discovered, 19 checked, 0 dead.

## How to re-run

```bash
npm install && npx playwright install chromium
npm run qa                 # every project in config/projects.json
npm run qa -- --only ecovision,skillsnap   # a subset
npm run qa -- --skip-lighthouse            # fast responsive pass
```
