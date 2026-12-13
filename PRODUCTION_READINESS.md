# Production readiness

Run 2026-12-13T19-05-00 · generated 2026-12-13T15:46:11.410Z · 11 projects · 12 viewports

Every line below is produced by a measurement in this run. Statuses are one of NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED.

Gates for VERIFIED: page reachable at every viewport with HTTP 200; no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports; zero console and page errors; every configured endpoint check passing; no oversized images; Lighthouse performance at least 50 and accessibility at least 80 on both mobile and desktop.

| Status | Count |
| --- | --- |
| VERIFIED | 3 |
| TESTING | 8 |

| Project | Status | Functionality | API | Responsive | Console | Perf (m/d) | A11y (m/d) | Why |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-soumyadeep.vercel.app) | **TESTING** | pass | pass | 0/12 clean | errors | 79/98 | 95/93 | 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport |
| [Asteroid 3D](https://asteroid-3d.vercel.app) | **TESTING** | pass | pass | 7/12 clean | clean | 82/96 | 100/100 | 5/12 viewports with faults (1024x768, 1280x800, 1366x768, 1440x900, 1920x1080) |
| [EcoVision](https://ecovision-soumyadeep.vercel.app) | **TESTING** | pass | pass | 11/12 clean | clean | 81/86 | 96/96 | 1/12 viewports with faults (1024x768) |
| [LangGraph Console](https://langgraph-support.vercel.app) | **TESTING** | pass | pass | 10/12 clean | clean | 97/96 | 100/100 | 2/12 viewports with faults (430x932, 600x960) |
| [StaySense](https://staysense-soumyadeep.vercel.app) | **VERIFIED** | pass | not measured | 12/12 clean | clean | 99/100 | 100/100 | all gates pass on this run |
| [RAG Evidence Dashboard](https://rag-evidence.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 86/– | 94/– | all gates pass on this run |
| [AgentGuard](https://agentguard-soumyadeep.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 91/– | 96/– | all gates pass on this run |
| [SkillSnap](https://skillsnap-soumyadeep.vercel.app) | **TESTING** | pass | pass | 9/12 clean | clean | 91/– | 96/– | 3/12 viewports with faults (320x568, 360x800, 375x812) |
| [AI News Dashboard](https://ai-news-soumyadeep.vercel.app) | **TESTING** | pass | not measured | 6/12 clean | errors | 80/– | 96/– | 6/12 viewports with faults (375x812, 390x844, 430x932, 1280x800, 1366x768, 1440x900); console errors on at least one viewport; oversized images |
| [TeamOS](https://teamos-soumyadeep.vercel.app) | **TESTING** | pass | not measured | 0/12 clean | clean | 95/– | 100/– | 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080) |
| [Portfolio](https://soumyadev-eosin.vercel.app) | **TESTING** | pass | not measured | 11/12 clean | clean | 71/– | 97/– | 1/12 viewports with faults (768x1024); oversized images |

## Per-project evidence

### ProdIntel Analyst — TESTING

URL https://prodintel-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/prodintel-analyst`

- Reason: 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport
- Endpoint frontend: https://prodintel-soumyadeep.vercel.app -> 200 in 42 ms
- Endpoint api health: https://prodintel-analyst.onrender.com/health -> 200 in 1524 ms
- 320x568: 2 console error(s) (prodintel-analyst/prodintel-analyst__320x568.png)
- 360x800: 2 console error(s) (prodintel-analyst/prodintel-analyst__360x800.png)
- 375x812: 2 console error(s) (prodintel-analyst/prodintel-analyst__375x812.png)
- 390x844: 2 console error(s) (prodintel-analyst/prodintel-analyst__390x844.png)
- 430x932: 2 console error(s) (prodintel-analyst/prodintel-analyst__430x932.png)
- 600x960: 2 console error(s) (prodintel-analyst/prodintel-analyst__600x960.png)
- 768x1024: 2 console error(s) (prodintel-analyst/prodintel-analyst__768x1024.png)
- 1024x768: 2 console error(s) (prodintel-analyst/prodintel-analyst__1024x768.png)
- 1280x800: 2 console error(s) (prodintel-analyst/prodintel-analyst__1280x800.png)
- 1366x768: 2 console error(s) (prodintel-analyst/prodintel-analyst__1366x768.png)
- 1440x900: 2 console error(s) (prodintel-analyst/prodintel-analyst__1440x900.png)
- 1920x1080: 2 console error(s) (prodintel-analyst/prodintel-analyst__1920x1080.png)
- Internal links: 0 checked, 0 dead

### Asteroid 3D — TESTING

URL https://asteroid-3d.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/asteroid-orbit-lab`

- Reason: 5/12 viewports with faults (1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- Endpoint frontend: https://asteroid-3d.vercel.app -> 200 in 35 ms
- Endpoint api health: https://asteroid-3d-api.onrender.com/health -> 200 in 45 ms
- 1024x768: 6 clipped control(s), 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1024x768.png)
- 1280x800: 4 clipped control(s), 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1280x800.png)
- 1366x768: 3 clipped control(s), 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1366x768.png)
- 1440x900: 3 clipped control(s), 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1440x900.png)
- 1920x1080: 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1920x1080.png)
- Internal links: 0 checked, 0 dead

### EcoVision — TESTING

URL https://ecovision-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/ecovision`

- Reason: 1/12 viewports with faults (1024x768)
- Endpoint frontend: https://ecovision-soumyadeep.vercel.app -> 200 in 125 ms
- Endpoint api health: https://ecovision-api-kur0.onrender.com/api/health -> 200 in 108 ms
- Endpoint api meta: https://ecovision-api-kur0.onrender.com/api/meta -> 200 in 112 ms
- 1024x768: 1 overlap(s) (ecovision/ecovision__1024x768.png)
- Internal links: 1 checked, 1 dead

### LangGraph Console — TESTING

URL https://langgraph-support.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/langgraph-support-agent`

- Reason: 2/12 viewports with faults (430x932, 600x960)
- Endpoint frontend: https://langgraph-support.vercel.app -> 200 in 43 ms
- Endpoint api health: https://langgraph-support-agent.onrender.com/health -> 200 in 739 ms
- 430x932: 1 overlap(s) (langgraph-support-agent/langgraph-support-agent__430x932.png)
- 600x960: 1 overlap(s) (langgraph-support-agent/langgraph-support-agent__600x960.png)
- Internal links: 0 checked, 0 dead

### StaySense — VERIFIED

URL https://staysense-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/staysense-ai`

- Reason: all gates pass on this run
- Endpoint frontend: https://staysense-soumyadeep.vercel.app -> 200 in 46 ms
- Internal links: 0 checked, 0 dead

### RAG Evidence Dashboard — VERIFIED

URL https://rag-evidence.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/rag-evidence`

- Reason: all gates pass on this run
- Endpoint frontend: https://rag-evidence.vercel.app -> 200 in 86 ms
- Endpoint api health: https://rag-evidence-api.onrender.com/health -> 200 in 1776 ms
- Internal links: 0 checked, 0 dead

### AgentGuard — VERIFIED

URL https://agentguard-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/agentguard`

- Reason: all gates pass on this run
- Endpoint frontend: https://agentguard-soumyadeep.vercel.app -> 200 in 69 ms
- Endpoint api health: https://agentguard-api-jokv.onrender.com/health -> 200 in 71 ms
- Internal links: 0 checked, 0 dead

### SkillSnap — TESTING

URL https://skillsnap-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/skillsnap`

- Reason: 3/12 viewports with faults (320x568, 360x800, 375x812)
- Endpoint frontend: https://skillsnap-soumyadeep.vercel.app -> 200 in 46 ms
- Endpoint api health: https://skillsnap-api-wgei.onrender.com/api/health -> 200 in 112 ms
- Endpoint api evaluation: https://skillsnap-api-wgei.onrender.com/api/evaluation -> 200 in 104 ms
- 320x568: overflow 377px (skillsnap/skillsnap__320x568.png)
- 360x800: overflow 377px (skillsnap/skillsnap__360x800.png)
- 375x812: overflow 377px (skillsnap/skillsnap__375x812.png)
- Internal links: 0 checked, 0 dead

### AI News Dashboard — TESTING

URL https://ai-news-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/ai-news-dashboard`

- Reason: 6/12 viewports with faults (375x812, 390x844, 430x932, 1280x800, 1366x768, 1440x900); console errors on at least one viewport; oversized images
- Endpoint frontend: https://ai-news-soumyadeep.vercel.app -> 200 in 66 ms
- 375x812: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__375x812.png)
- 390x844: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__390x844.png)
- 430x932: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__430x932.png)
- 1280x800: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__1280x800.png)
- 1366x768: 2 console error(s) (ai-news-dashboard/ai-news-dashboard__1366x768.png)
- 1440x900: 2 console error(s) (ai-news-dashboard/ai-news-dashboard__1440x900.png)
- Internal links: 30 checked, 0 dead

### TeamOS — TESTING

URL https://teamos-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/teamos`

- Reason: 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- Endpoint frontend: https://teamos-soumyadeep.vercel.app -> 200 in 39 ms
- 320x568: 1 clipped control(s) (teamos/teamos__320x568.png)
- 360x800: 1 clipped control(s) (teamos/teamos__360x800.png)
- 375x812: 1 clipped control(s) (teamos/teamos__375x812.png)
- 390x844: 1 clipped control(s) (teamos/teamos__390x844.png)
- 430x932: 1 clipped control(s) (teamos/teamos__430x932.png)
- 600x960: 1 clipped control(s) (teamos/teamos__600x960.png)
- 768x1024: 1 clipped control(s) (teamos/teamos__768x1024.png)
- 1024x768: 1 clipped control(s) (teamos/teamos__1024x768.png)
- 1280x800: 1 clipped control(s) (teamos/teamos__1280x800.png)
- 1366x768: 1 clipped control(s) (teamos/teamos__1366x768.png)
- 1440x900: 1 clipped control(s) (teamos/teamos__1440x900.png)
- 1920x1080: 1 clipped control(s) (teamos/teamos__1920x1080.png)
- Internal links: 0 checked, 0 dead

### Portfolio — TESTING

URL https://soumyadev-eosin.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/portfolio`

- Reason: 1/12 viewports with faults (768x1024); oversized images
- Endpoint frontend: https://soumyadev-eosin.vercel.app -> 200 in 48 ms
- 768x1024: 2 clipped control(s) (portfolio/portfolio__768x1024.png)
- Internal links: 1 checked, 0 dead
