# Site QA tracker

Run 2026-12-13T19-05-00 · 11 projects · 12 viewports · generated 2026-12-13T13:19:47.126Z

Every cell is a measurement from this run. A cell that could not be measured says "not measured" rather than guessing. Screenshots are in `shots/`.

| Project | Functionality preserved | Responsive | Images optimised | Animations | Backend verified | Tests | Performance | Accessibility | Production verified | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-soumyadeep.vercel.app) | 1/2 checks pass ❌ | 11/12 viewports clean ❌ | no images | 27 animated elements, reduced-motion respected ✅ | 0/1 API checks pass ❌ | not measured | mobile 81 · desktop 98 | mobile 95 · desktop 93 | failed ❌ | [shots](reports/2026-12-13T19-05-00/shots/prodintel-analyst) · [json](#prodintel-analyst) |
| [Asteroid 3D](https://asteroid-3d.vercel.app) | 2/2 checks pass ✅ | 7/12 viewports clean ❌ | no images | 45 animated elements, reduced-motion respected ✅ | 1/1 API checks pass ✅ | not measured | mobile 76 · desktop 96 | mobile 91 · desktop 100 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/asteroid-orbit-lab) · [json](#asteroid-orbit-lab) |
| [EcoVision](https://ecovision-soumyadeep.vercel.app) | 3/3 checks pass ✅ | 11/12 viewports clean ❌ | 6 images, 0 oversized ✅ | 259 animated elements, reduced-motion respected ✅ | 2/2 API checks pass ✅ | not measured | mobile 81 · desktop 86 | mobile 96 · desktop 96 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/ecovision) · [json](#ecovision) |
| [LangGraph Console](https://langgraph-support.vercel.app) | 2/2 checks pass ✅ | 12/12 viewports clean ✅ | no images | 15 animated elements, reduced-motion respected ✅ | 1/1 API checks pass ✅ | not measured | mobile 96 · desktop 96 | mobile 100 · desktop 100 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/langgraph-support-agent) · [json](#langgraph-support-agent) |
| [StaySense](https://staysense-soumyadeep.vercel.app) | 1/1 checks pass ✅ | 12/12 viewports clean ✅ | 5 images, 0 oversized ✅ | 6 animated elements, reduced-motion respected ✅ | not measured | not measured | mobile 99 · desktop 100 | mobile 100 · desktop 100 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/staysense-ai) · [json](#staysense-ai) |
| [RAG Evidence Dashboard](https://rag-evidence.vercel.app) | 2/2 checks pass ✅ | 6/12 viewports clean ❌ | no images | 0 animated elements, reduced-motion respected ✅ | 1/1 API checks pass ✅ | not measured | mobile 86 · desktop – | mobile 94 · desktop – | failed ❌ | [shots](reports/2026-12-13T19-05-00/shots/rag-evidence) · [json](#rag-evidence) |
| [AgentGuard](https://agentguard-soumyadeep.vercel.app) | 2/2 checks pass ✅ | 0/12 viewports clean ❌ | no images | 0 animated elements, reduced-motion respected ✅ | 1/1 API checks pass ✅ | not measured | mobile 92 · desktop – | mobile 96 · desktop – | failed ❌ | [shots](reports/2026-12-13T19-05-00/shots/agentguard) · [json](#agentguard) |
| [SkillSnap](https://skillsnap-soumyadeep.vercel.app) | 3/3 checks pass ✅ | 9/12 viewports clean ❌ | no images | 5 animated elements, reduced-motion respected ✅ | 2/2 API checks pass ✅ | not measured | mobile 91 · desktop – | mobile 96 · desktop – | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/skillsnap) · [json](#skillsnap) |
| [AI News Dashboard](https://ai-news-soumyadeep.vercel.app) | 1/1 checks pass ✅ | 0/12 viewports clean ❌ | 24 images, 2 oversized ❌ | 31 animated elements, reduced-motion respected ✅ | not measured | not measured | mobile 80 · desktop – | mobile 96 · desktop – | failed ❌ | [shots](reports/2026-12-13T19-05-00/shots/ai-news-dashboard) · [json](#ai-news-dashboard) |
| [TeamOS](https://teamos-soumyadeep.vercel.app) | 1/1 checks pass ✅ | 0/12 viewports clean ❌ | 10 images, 0 oversized ✅ | 59 animated elements, reduced-motion respected ✅ | not measured | not measured | mobile 95 · desktop – | mobile 100 · desktop – | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/teamos) · [json](#teamos) |
| [Portfolio](https://soumyadev-eosin.vercel.app) | 1/1 checks pass ✅ | 11/12 viewports clean ❌ | 6 images, 5 oversized ❌ | 670 animated elements, reduced-motion respected ✅ | not measured | not measured | mobile 71 · desktop – | mobile 97 · desktop – | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/portfolio) · [json](#portfolio) |

## Evidence behind each cell

### ProdIntel Analyst

URL: https://prodintel-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | FAIL 1/2 checks pass | frontend: 200 (152 ms); api health: error (45002 ms) |
| Responsive | FAIL 11/12 viewports clean | 390x844: 1 overlap(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 27 animated elements, reduced-motion respected | running animations at 1440x900: 15 default, 1 with prefers-reduced-motion: reduce |
| Backend verified | FAIL 0/1 API checks pass | https://prodintel-analyst.onrender.com/health -> The operation was aborted due to timeout |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 81 · desktop 98 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/prodintel-analyst/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/prodintel-analyst/lighthouse__desktop.json |
| Accessibility | n/a mobile 95 · desktop 93 | failing audits (mobile): color-contrast, label-content-name-mismatch |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 0/1 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `390x844` — 1 overlap(s) · screenshot `prodintel-analyst/prodintel-analyst__390x844.png`

### Asteroid 3D

URL: https://asteroid-3d.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 2/2 checks pass | frontend: 200 (41 ms); api health: 200 (66 ms) |
| Responsive | FAIL 7/12 viewports clean | 1024x768: 5 clipped control(s), 3 overlap(s); 1280x800: 3 clipped control(s), 3 overlap(s); 1366x768: 3 clipped control(s), 3 overlap(s); 1440x900: 2 clipped control(s), 3 overlap(s); 1920x1080: 3 overlap(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 45 animated elements, reduced-motion respected | running animations at 1440x900: 1 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 1/1 API checks pass | https://asteroid-3d-api.onrender.com/health -> 200 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 76 · desktop 96 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/asteroid-orbit-lab/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/asteroid-orbit-lab/lighthouse__desktop.json |
| Accessibility | n/a mobile 91 · desktop 100 | failing audits (mobile): button-name, color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 1/1 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `1024x768` — 5 clipped control(s), 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1024x768.png`
- `1280x800` — 3 clipped control(s), 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1280x800.png`
- `1366x768` — 3 clipped control(s), 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1366x768.png`
- `1440x900` — 2 clipped control(s), 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1440x900.png`
- `1920x1080` — 3 overlap(s) · screenshot `asteroid-orbit-lab/asteroid-orbit-lab__1920x1080.png`

### EcoVision

URL: https://ecovision-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 3/3 checks pass | frontend: 200 (49 ms); api health: 200 (107 ms); api meta: 200 (111 ms) |
| Responsive | FAIL 11/12 viewports clean | 1024x768: 1 overlap(s) |
| Images optimised | PASS 6 images, 0 oversized | formats: image/webp; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 259 animated elements, reduced-motion respected | running animations at 1440x900: 6 default, 4 with prefers-reduced-motion: reduce |
| Backend verified | PASS 2/2 API checks pass | https://ecovision-api-kur0.onrender.com/api/health -> 200; https://ecovision-api-kur0.onrender.com/api/meta -> 200 (json key countries: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 81 · desktop 86 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/ecovision/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/ecovision/lighthouse__desktop.json |
| Accessibility | n/a mobile 96 · desktop 96 | failing audits (mobile): aria-allowed-role, color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 2/2 · internal links: 1/1 dead |

Links: 1 discovered, 1 checked, 1 dead (https://ecovision-soumyadeep.vercel.app/api/health 404).

Failing viewports:

- `1024x768` — 1 overlap(s) · screenshot `ecovision/ecovision__1024x768.png`

### LangGraph Console

URL: https://langgraph-support.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 2/2 checks pass | frontend: 200 (41 ms); api health: 200 (74 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 15 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 1/1 API checks pass | https://langgraph-support-agent.onrender.com/health -> 200 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 96 · desktop 96 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/langgraph-support-agent/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/langgraph-support-agent/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 100 | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 1/1 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### StaySense

URL: https://staysense-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (73 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | PASS 5 images, 0 oversized | formats: image/webp, image/svg+xml; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 6 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 99 · desktop 100 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/staysense-ai/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/staysense-ai/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 100 | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · no API configured · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### RAG Evidence Dashboard

URL: https://rag-evidence.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 2/2 checks pass | frontend: 200 (43 ms); api health: 200 (1724 ms) |
| Responsive | FAIL 6/12 viewports clean | 360x800: 2 console error(s); 600x960: 2 console error(s); 1280x800: 1 console error(s); 1366x768: 1 console error(s); 1440x900: 2 console error(s); 1920x1080: 2 console error(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 0 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 1/1 API checks pass | https://rag-evidence-api.onrender.com/health -> 200 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 86 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/rag-evidence/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 94 · desktop – | failing audits (mobile): color-contrast, td-has-header |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 2 · API: 1/1 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `360x800` — 2 console error(s) · screenshot `rag-evidence/rag-evidence__360x800.png`
- `600x960` — 2 console error(s) · screenshot `rag-evidence/rag-evidence__600x960.png`
- `1280x800` — 1 console error(s) · screenshot `rag-evidence/rag-evidence__1280x800.png`
- `1366x768` — 1 console error(s) · screenshot `rag-evidence/rag-evidence__1366x768.png`
- `1440x900` — 2 console error(s) · screenshot `rag-evidence/rag-evidence__1440x900.png`
- `1920x1080` — 2 console error(s) · screenshot `rag-evidence/rag-evidence__1920x1080.png`

### AgentGuard

URL: https://agentguard-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 2/2 checks pass | frontend: 200 (41 ms); api health: 200 (67 ms) |
| Responsive | FAIL 0/12 viewports clean | 320x568: 1 console error(s); 360x800: 1 console error(s); 375x812: 1 console error(s); 390x844: 1 console error(s); 430x932: 1 console error(s); 600x960: 1 console error(s); 768x1024: 1 console error(s); 1024x768: 1 console error(s); 1280x800: 1 console error(s); 1366x768: 1 console error(s); 1440x900: 1 console error(s); 1920x1080: 1 console error(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 0 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 1/1 API checks pass | https://agentguard-api-jokv.onrender.com/health -> 200 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 92 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/agentguard/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 96 · desktop – | failing audits (mobile): color-contrast |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 1 · API: 1/1 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `320x568` — 1 console error(s) · screenshot `agentguard/agentguard__320x568.png`
- `360x800` — 1 console error(s) · screenshot `agentguard/agentguard__360x800.png`
- `375x812` — 1 console error(s) · screenshot `agentguard/agentguard__375x812.png`
- `390x844` — 1 console error(s) · screenshot `agentguard/agentguard__390x844.png`
- `430x932` — 1 console error(s) · screenshot `agentguard/agentguard__430x932.png`
- `600x960` — 1 console error(s) · screenshot `agentguard/agentguard__600x960.png`
- `768x1024` — 1 console error(s) · screenshot `agentguard/agentguard__768x1024.png`
- `1024x768` — 1 console error(s) · screenshot `agentguard/agentguard__1024x768.png`
- `1280x800` — 1 console error(s) · screenshot `agentguard/agentguard__1280x800.png`
- `1366x768` — 1 console error(s) · screenshot `agentguard/agentguard__1366x768.png`
- `1440x900` — 1 console error(s) · screenshot `agentguard/agentguard__1440x900.png`
- `1920x1080` — 1 console error(s) · screenshot `agentguard/agentguard__1920x1080.png`

### SkillSnap

URL: https://skillsnap-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 3/3 checks pass | frontend: 200 (65 ms); api health: 200 (127 ms); api evaluation: 200 (93 ms) |
| Responsive | FAIL 9/12 viewports clean | 320x568: overflow 377px; 360x800: overflow 377px; 375x812: overflow 377px |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 5 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 2/2 API checks pass | https://skillsnap-api-wgei.onrender.com/api/health -> 200; https://skillsnap-api-wgei.onrender.com/api/evaluation -> 200 (json key overall: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 91 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/skillsnap/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 96 · desktop – | failing audits (mobile): color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 2/2 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `320x568` — overflow 377px · screenshot `skillsnap/skillsnap__320x568.png`
- `360x800` — overflow 377px · screenshot `skillsnap/skillsnap__360x800.png`
- `375x812` — overflow 377px · screenshot `skillsnap/skillsnap__375x812.png`

### AI News Dashboard

URL: https://ai-news-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (74 ms) |
| Responsive | FAIL 0/12 viewports clean | 320x568: 1 console error(s); 360x800: 1 console error(s); 375x812: 1 console error(s); 390x844: 1 console error(s); 430x932: 1 console error(s); 600x960: 1 console error(s); 768x1024: 1 console error(s); 1024x768: 1 console error(s); 1280x800: 2 console error(s); 1366x768: 2 console error(s); 1440x900: 2 console error(s); 1920x1080: 1 console error(s) |
| Images optimised | FAIL 24 images, 2 oversized | formats: image/webp, image/avif; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 31 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 80 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/ai-news-dashboard/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 96 · desktop – | failing audits (mobile): link-in-text-block |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 2 · no API configured · internal links: 0/30 dead |

Links: 36 discovered, 30 checked, 0 dead.

Failing viewports:

- `320x568` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__320x568.png`
- `360x800` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__360x800.png`
- `375x812` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__375x812.png`
- `390x844` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__390x844.png`
- `430x932` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__430x932.png`
- `600x960` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__600x960.png`
- `768x1024` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__768x1024.png`
- `1024x768` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1024x768.png`
- `1280x800` — 2 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1280x800.png`
- `1366x768` — 2 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1366x768.png`
- `1440x900` — 2 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1440x900.png`
- `1920x1080` — 1 console error(s) · screenshot `ai-news-dashboard/ai-news-dashboard__1920x1080.png`

### TeamOS

URL: https://teamos-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (47 ms) |
| Responsive | FAIL 0/12 viewports clean | 320x568: 1 clipped control(s); 360x800: 1 clipped control(s); 375x812: 1 clipped control(s); 390x844: 1 clipped control(s); 430x932: 1 clipped control(s); 600x960: 1 clipped control(s); 768x1024: 1 clipped control(s); 1024x768: 1 clipped control(s); 1280x800: 1 clipped control(s); 1366x768: 1 clipped control(s); 1440x900: 1 clipped control(s); 1920x1080: 1 clipped control(s) |
| Images optimised | PASS 10 images, 0 oversized | formats: image/png; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 59 animated elements, reduced-motion respected | running animations at 1440x900: 1 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 95 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/teamos/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 100 · desktop – | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · no API configured · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `320x568` — 1 clipped control(s) · screenshot `teamos/teamos__320x568.png`
- `360x800` — 1 clipped control(s) · screenshot `teamos/teamos__360x800.png`
- `375x812` — 1 clipped control(s) · screenshot `teamos/teamos__375x812.png`
- `390x844` — 1 clipped control(s) · screenshot `teamos/teamos__390x844.png`
- `430x932` — 1 clipped control(s) · screenshot `teamos/teamos__430x932.png`
- `600x960` — 1 clipped control(s) · screenshot `teamos/teamos__600x960.png`
- `768x1024` — 1 clipped control(s) · screenshot `teamos/teamos__768x1024.png`
- `1024x768` — 1 clipped control(s) · screenshot `teamos/teamos__1024x768.png`
- `1280x800` — 1 clipped control(s) · screenshot `teamos/teamos__1280x800.png`
- `1366x768` — 1 clipped control(s) · screenshot `teamos/teamos__1366x768.png`
- `1440x900` — 1 clipped control(s) · screenshot `teamos/teamos__1440x900.png`
- `1920x1080` — 1 clipped control(s) · screenshot `teamos/teamos__1920x1080.png`

### Portfolio

URL: https://soumyadev-eosin.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (53 ms) |
| Responsive | FAIL 11/12 viewports clean | 768x1024: 2 clipped control(s) |
| Images optimised | FAIL 6 images, 5 oversized | formats: image/svg+xml, image/webp; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 670 animated elements, reduced-motion respected | running animations at 1440x900: 371 default, 358 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 71 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/portfolio/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 97 · desktop – | failing audits (mobile): color-contrast |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · no API configured · internal links: 0/1 dead |

Links: 1 discovered, 1 checked, 0 dead.

Failing viewports:

- `768x1024` — 2 clipped control(s) · screenshot `portfolio/portfolio__768x1024.png`

## How to re-run

```bash
npm install && npx playwright install chromium
npm run qa                 # every project in config/projects.json
npm run qa -- --only ecovision,skillsnap   # a subset
npm run qa -- --skip-lighthouse            # fast responsive pass
```
