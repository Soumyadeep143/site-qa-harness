# Site QA tracker

Run 2026-12-13T19-05-00 · 11 projects · 12 viewports · generated 2026-12-14T11:52:32.480Z

Every cell is a measurement from this run. A cell that could not be measured says "not measured" rather than guessing. Screenshots are in `shots/`.

| Project | Functionality preserved | Responsive | Images optimised | Animations | Backend verified | Tests | Performance | Accessibility | Production verified | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-soumyadeep.vercel.app) | 3/3 checks pass ✅ | 11/12 viewports clean ❌ | no images | 35 animated elements, reduced-motion respected ✅ | 2/2 API checks pass ✅ | not measured | mobile 65 · desktop 98 | mobile 100 · desktop 93 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/prodintel-analyst) · [json](#prodintel-analyst) |
| [Asteroid 3D](https://asteroid-3d.vercel.app) | 4/4 checks pass ✅ | 12/12 viewports clean ✅ | no images | 35 animated elements, reduced-motion respected ✅ | 3/3 API checks pass ✅ | not measured | mobile 90 · desktop 96 | mobile 100 · desktop 100 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/asteroid-orbit-lab) · [json](#asteroid-orbit-lab) |
| [EcoVision](https://ecovision-soumyadeep.vercel.app) | 3/3 checks pass ✅ | 7/12 viewports clean ❌ | 6 images, 0 oversized ✅ | 88 animated elements, reduced-motion respected ✅ | 2/2 API checks pass ✅ | not measured | mobile 96 · desktop 86 | mobile 100 · desktop 96 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/ecovision) · [json](#ecovision) |
| [LangGraph Console](https://langgraph-support.vercel.app) | 4/4 checks pass ✅ | 12/12 viewports clean ✅ | no images | 18 animated elements, reduced-motion respected ✅ | 3/3 API checks pass ✅ | not measured | mobile 97 · desktop 96 | mobile 100 · desktop 100 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/langgraph-support-agent) · [json](#langgraph-support-agent) |
| [StaySense](https://staysense-soumyadeep.vercel.app) | 4/4 checks pass ✅ | 12/12 viewports clean ✅ | 5 images, 0 oversized ✅ | 8 animated elements, reduced-motion respected ✅ | 3/3 API checks pass ✅ | not measured | mobile 100 · desktop 100 | mobile 100 · desktop 100 | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/staysense-ai) · [json](#staysense-ai) |
| [RAG Evidence Dashboard](https://rag-evidence.vercel.app) | 5/5 checks pass ✅ | 12/12 viewports clean ✅ | no images | 0 animated elements, reduced-motion respected ✅ | 4/4 API checks pass ✅ | not measured | mobile 87 · desktop – | mobile 94 · desktop – | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/rag-evidence) · [json](#rag-evidence) |
| [AgentGuard](https://agentguard-soumyadeep.vercel.app) | 2/3 checks pass ❌ | 12/12 viewports clean ✅ | no images | 0 animated elements, reduced-motion respected ✅ | 1/2 API checks pass ❌ | not measured | mobile 91 · desktop – | mobile 96 · desktop – | failed ❌ | [shots](reports/2026-12-13T19-05-00/shots/agentguard) · [json](#agentguard) |
| [SkillSnap](https://skillsnap-soumyadeep.vercel.app) | 4/4 checks pass ✅ | 12/12 viewports clean ✅ | no images | 6 animated elements, reduced-motion respected ✅ | 3/3 API checks pass ✅ | not measured | mobile 100 · desktop – | mobile 100 · desktop – | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/skillsnap) · [json](#skillsnap) |
| [AI News Dashboard](https://ai-news-soumyadeep.vercel.app) | 3/3 checks pass ✅ | 12/12 viewports clean ✅ | no images | 31 animated elements, reduced-motion respected ✅ | 2/2 API checks pass ✅ | not measured | mobile 80 · desktop – | mobile 100 · desktop – | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/ai-news-dashboard) · [json](#ai-news-dashboard) |
| [TeamOS](https://teamos-soumyadeep.vercel.app) | 1/1 checks pass ✅ | 12/12 viewports clean ✅ | 10 images, 0 oversized ✅ | 59 animated elements, reduced-motion respected ✅ | not measured | not measured | mobile 99 · desktop – | mobile 100 · desktop – | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/teamos) · [json](#teamos) |
| [Portfolio](https://soumyadev-eosin.vercel.app) | 1/1 checks pass ✅ | 12/12 viewports clean ✅ | 9 images, 4 oversized ❌ | 648 animated elements, reduced-motion respected ✅ | not measured | not measured | mobile 92 · desktop – | mobile 93 · desktop – | verified ✅ | [shots](reports/2026-12-13T19-05-00/shots/portfolio) · [json](#portfolio) |

## Evidence behind each cell

### ProdIntel Analyst

URL: https://prodintel-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 3/3 checks pass | frontend: 200 (63 ms); api health: 200 (1588 ms); api documents: 200 (684 ms) |
| Responsive | FAIL 11/12 viewports clean | 320x568: 2 overlap(s) |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 35 animated elements, reduced-motion respected | running animations at 1440x900: 1 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 2/2 API checks pass | https://prodintel-analyst.onrender.com/health -> 200; https://prodintel-analyst.onrender.com/api/documents?limit=5 -> 200 (json key total: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 65 · desktop 98 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/prodintel-analyst/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/prodintel-analyst/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 93 | failing audits (mobile): label-content-name-mismatch |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 2/2 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

Failing viewports:

- `320x568` — 2 overlap(s) · screenshot `prodintel-analyst/prodintel-analyst__320x568.png`

### Asteroid 3D

URL: https://asteroid-3d.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 4/4 checks pass | frontend: 200 (48 ms); api health: 200 (144 ms); api model: 200 (62 ms); api orbit list: 200 (48 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 35 animated elements, reduced-motion respected | running animations at 1440x900: 5 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 3/3 API checks pass | https://asteroid-3d-api.onrender.com/health -> 200; https://asteroid-3d-api.onrender.com/api/model -> 200 (json key loaded: true); https://asteroid-3d-api.onrender.com/orbit/list -> 200 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 90 · desktop 96 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/asteroid-orbit-lab/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/asteroid-orbit-lab/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 100 | failing audits (mobile): label-content-name-mismatch |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 3/3 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### EcoVision

URL: https://ecovision-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 3/3 checks pass | frontend: 200 (81 ms); api health: 200 (94 ms); api meta: 200 (114 ms) |
| Responsive | FAIL 7/12 viewports clean | 320x568: overflow 488px, 8 clipped control(s); 360x800: overflow 488px, 8 clipped control(s); 375x812: overflow 488px, 8 clipped control(s); 390x844: overflow 488px, 8 clipped control(s); 430x932: overflow 488px, 8 clipped control(s) |
| Images optimised | PASS 6 images, 0 oversized | formats: image/webp; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 88 animated elements, reduced-motion respected | running animations at 1440x900: 11 default, 4 with prefers-reduced-motion: reduce |
| Backend verified | PASS 2/2 API checks pass | https://ecovision-api-kur0.onrender.com/api/health -> 200; https://ecovision-api-kur0.onrender.com/api/meta -> 200 (json key countries: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 96 · desktop 86 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/ecovision/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/ecovision/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 96 | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 2/2 · internal links: 1/1 dead |

Links: 1 discovered, 1 checked, 1 dead (https://ecovision-soumyadeep.vercel.app/api/health 404).

Failing viewports:

- `320x568` — overflow 488px, 8 clipped control(s) · screenshot `ecovision/ecovision__320x568.png`
- `360x800` — overflow 488px, 8 clipped control(s) · screenshot `ecovision/ecovision__360x800.png`
- `375x812` — overflow 488px, 8 clipped control(s) · screenshot `ecovision/ecovision__375x812.png`
- `390x844` — overflow 488px, 8 clipped control(s) · screenshot `ecovision/ecovision__390x844.png`
- `430x932` — overflow 488px, 8 clipped control(s) · screenshot `ecovision/ecovision__430x932.png`

### LangGraph Console

URL: https://langgraph-support.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 4/4 checks pass | frontend: 200 (52 ms); api health: 200 (57 ms); api graph: 200 (77 ms); api tickets: 200 (4993 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 18 animated elements, reduced-motion respected | running animations at 1440x900: 4 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 3/3 API checks pass | https://langgraph-support-agent.onrender.com/health -> 200; https://langgraph-support-agent.onrender.com/graph -> 200 (json key nodes: true); https://langgraph-support-agent.onrender.com/tickets -> 200 (json key tickets: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 97 · desktop 96 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/langgraph-support-agent/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/langgraph-support-agent/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 100 | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 3/3 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### StaySense

URL: https://staysense-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 4/4 checks pass | frontend: 200 (72 ms); api health: 200 (1226 ms); api live status (503 by design): 503 (94 ms); api search: 200 (107 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | PASS 5 images, 0 oversized | formats: image/webp, image/svg+xml; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 8 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 3/3 API checks pass | https://staysense-soumyadeep.vercel.app/api/v1/travel/health -> 200 (json key status: true); https://staysense-soumyadeep.vercel.app/api/v1/travel/live/status -> 503 (json key code: true); https://staysense-soumyadeep.vercel.app/api/v1/travel/search/advanced -> 200 (json key hotels: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 100 · desktop 100 | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/staysense-ai/lighthouse__mobile.json, desktop report reports/2026-12-13T19-05-00/lighthouse/staysense-ai/lighthouse__desktop.json |
| Accessibility | n/a mobile 100 · desktop 100 | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 3/3 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### RAG Evidence Dashboard

URL: https://rag-evidence.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 5/5 checks pass | frontend: 200 (71 ms); api health: 200 (1697 ms); api eval latest: 200 (3287 ms); api config: 200 (1687 ms); api corpus: 200 (1759 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 0 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 4/4 API checks pass | https://rag-evidence-api.onrender.com/health -> 200; https://rag-evidence-api.onrender.com/eval/latest -> 200 (json key run: true); https://rag-evidence-api.onrender.com/config -> 200 (json key threshold: true); https://rag-evidence-api.onrender.com/corpus -> 200 (json key documents: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 87 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/rag-evidence/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 94 · desktop – | failing audits (mobile): color-contrast, td-has-header |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 4/4 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### AgentGuard

URL: https://agentguard-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | FAIL 2/3 checks pass | frontend: 200 (274 ms); api health: 200 (184 ms); api pipeline stats: 401 (34 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 0 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | FAIL 1/2 API checks pass | https://agentguard-api-jokv.onrender.com/health -> 200; https://agentguard-api-jokv.onrender.com/api/pipeline/stats -> 401 |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 91 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/agentguard/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 96 · desktop – | failing audits (mobile): color-contrast |
| Production verified | FAIL failed | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 1/2 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### SkillSnap

URL: https://skillsnap-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 4/4 checks pass | frontend: 200 (70 ms); api health: 200 (99 ms); api evaluation: 200 (90 ms); api sample: 200 (79 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 6 animated elements, reduced-motion respected | running animations at 1440x900: 0 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 3/3 API checks pass | https://skillsnap-api-wgei.onrender.com/api/health -> 200; https://skillsnap-api-wgei.onrender.com/api/evaluation -> 200 (json key overall: true); https://skillsnap-api-wgei.onrender.com/api/sample -> 200 (json key id: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 100 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/skillsnap/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 100 · desktop – | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 3/3 · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### AI News Dashboard

URL: https://ai-news-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 3/3 checks pass | frontend: 200 (72 ms); api stories: 200 (2036 ms); api status: 200 (71 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | n/a no images | page renders no <img> elements |
| Animations | PASS 31 animated elements, reduced-motion respected | running animations at 1440x900: 30 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | PASS 2/2 API checks pass | https://ai-news-soumyadeep.vercel.app/api/stories -> 200 (json key total: true); https://ai-news-soumyadeep.vercel.app/api/status -> 200 (json key ingest: true) |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 80 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/ai-news-dashboard/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 100 · desktop – | failing audits (mobile): label-content-name-mismatch |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · API: 2/2 · internal links: 0/30 dead |

Links: 34 discovered, 30 checked, 0 dead.

### TeamOS

URL: https://teamos-soumyadeep.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (58 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | PASS 10 images, 0 oversized | formats: image/png; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 59 animated elements, reduced-motion respected | running animations at 1440x900: 1 default, 0 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 99 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/teamos/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 100 · desktop – | failing audits (mobile): none |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · no API configured · internal links: 0/0 dead |

Links: 0 discovered, 0 checked, 0 dead.

### Portfolio

URL: https://soumyadev-eosin.vercel.app

| Column | Value | Evidence |
| --- | --- | --- |
| Functionality preserved | PASS 1/1 checks pass | frontend: 200 (71 ms) |
| Responsive | PASS 12/12 viewports clean | no overflow, clipped controls, overlaps or console errors at any configured viewport |
| Images optimised | FAIL 9 images, 4 oversized | formats: image/svg+xml, image/webp; oversized = natural width more than 2.2x displayed width |
| Animations | PASS 648 animated elements, reduced-motion respected | running animations at 1440x900: 375 default, 359 with prefers-reduced-motion: reduce |
| Backend verified | n/a not measured | no API endpoint configured for this project |
| Tests | n/a not measured | this harness runs from outside the repository and cannot see a project's test suite |
| Performance | n/a mobile 92 · desktop – | Lighthouse 12.8.2; mobile report reports/2026-12-13T19-05-00/lighthouse/portfolio/lighthouse__mobile.json, desktop report – |
| Accessibility | n/a mobile 93 · desktop – | failing audits (mobile): color-contrast, listitem |
| Production verified | PASS verified | frontend at 1440x900: HTTP 200 · console errors: 0 · no API configured · internal links: 0/2 dead |

Links: 2 discovered, 2 checked, 0 dead.

## How to re-run

```bash
npm install && npx playwright install chromium
npm run qa                 # every project in config/projects.json
npm run qa -- --only ecovision,skillsnap   # a subset
npm run qa -- --skip-lighthouse            # fast responsive pass
```
