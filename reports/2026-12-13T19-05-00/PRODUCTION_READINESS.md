# Production readiness

Run 2026-12-13T19-05-00 · generated 2026-12-14T11:05:32.690Z · 11 projects · 12 viewports

Every line below is produced by a measurement in this run. Statuses are one of NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED.

Gates for VERIFIED: page reachable at every viewport with HTTP 200; no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports; zero console and page errors; every configured endpoint check passing; no oversized images; Lighthouse performance at least 50 and accessibility at least 80 on both mobile and desktop.

| Status | Count |
| --- | --- |
| VERIFIED | 8 |
| TESTING | 3 |

| Project | Status | Functionality | API | Responsive | Console | Perf (m/d) | A11y (m/d) | Why |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-soumyadeep.vercel.app) | **TESTING** | pass | pass | 11/12 clean | clean | 89/98 | 96/93 | 1/12 viewports with faults (320x568) |
| [Asteroid 3D](https://asteroid-3d.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 90/96 | 100/100 | all gates pass on this run |
| [EcoVision](https://ecovision-soumyadeep.vercel.app) | **TESTING** | pass | pass | 0/12 clean | errors | 97/86 | 100/96 | 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport |
| [LangGraph Console](https://langgraph-support.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 97/96 | 100/100 | all gates pass on this run |
| [StaySense](https://staysense-soumyadeep.vercel.app) | **VERIFIED** | pass | not measured | 12/12 clean | clean | 100/100 | 100/100 | all gates pass on this run |
| [RAG Evidence Dashboard](https://rag-evidence.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 87/– | 94/– | all gates pass on this run |
| [AgentGuard](https://agentguard-soumyadeep.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 91/– | 96/– | all gates pass on this run |
| [SkillSnap](https://skillsnap-soumyadeep.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 100/– | 100/– | all gates pass on this run |
| [AI News Dashboard](https://ai-news-soumyadeep.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 80/– | 100/– | all gates pass on this run |
| [TeamOS](https://teamos-soumyadeep.vercel.app) | **VERIFIED** | pass | not measured | 12/12 clean | clean | 99/– | 100/– | all gates pass on this run |
| [Portfolio](https://soumyadev-eosin.vercel.app) | **TESTING** | pass | not measured | 12/12 clean | clean | 92/– | 93/– | oversized images |

## Per-project evidence

### ProdIntel Analyst — TESTING

URL https://prodintel-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/prodintel-analyst`

- Reason: 1/12 viewports with faults (320x568)
- Endpoint frontend: https://prodintel-soumyadeep.vercel.app -> 200 in 42 ms
- Endpoint api health: https://prodintel-analyst.onrender.com/health -> 200 in 1458 ms
- 320x568: 4 overlap(s) (prodintel-analyst/prodintel-analyst__320x568.png)
- Internal links: 0 checked, 0 dead

### Asteroid 3D — VERIFIED

URL https://asteroid-3d.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/asteroid-orbit-lab`

- Reason: all gates pass on this run
- Endpoint frontend: https://asteroid-3d.vercel.app -> 200 in 65 ms
- Endpoint api health: https://asteroid-3d-api.onrender.com/health -> 200 in 22044 ms
- Internal links: 0 checked, 0 dead

### EcoVision — TESTING

URL https://ecovision-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/ecovision`

- Reason: 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport
- Endpoint frontend: https://ecovision-soumyadeep.vercel.app -> 200 in 43 ms
- Endpoint api health: https://ecovision-api-kur0.onrender.com/api/health -> 200 in 95 ms
- Endpoint api meta: https://ecovision-api-kur0.onrender.com/api/meta -> 200 in 88 ms
- 320x568: overflow 488px, 8 clipped control(s), 1 console error(s) (ecovision/ecovision__320x568.png)
- 360x800: overflow 488px, 8 clipped control(s), 1 console error(s) (ecovision/ecovision__360x800.png)
- 375x812: overflow 488px, 8 clipped control(s), 1 console error(s) (ecovision/ecovision__375x812.png)
- 390x844: overflow 488px, 8 clipped control(s), 1 console error(s) (ecovision/ecovision__390x844.png)
- 430x932: overflow 488px, 8 clipped control(s), 1 console error(s) (ecovision/ecovision__430x932.png)
- 600x960: 1 console error(s) (ecovision/ecovision__600x960.png)
- 768x1024: 1 console error(s) (ecovision/ecovision__768x1024.png)
- 1024x768: 1 console error(s) (ecovision/ecovision__1024x768.png)
- 1280x800: 1 console error(s) (ecovision/ecovision__1280x800.png)
- 1366x768: 1 console error(s) (ecovision/ecovision__1366x768.png)
- 1440x900: 1 console error(s) (ecovision/ecovision__1440x900.png)
- 1920x1080: 1 console error(s) (ecovision/ecovision__1920x1080.png)
- Internal links: 1 checked, 1 dead

### LangGraph Console — VERIFIED

URL https://langgraph-support.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/langgraph-support-agent`

- Reason: all gates pass on this run
- Endpoint frontend: https://langgraph-support.vercel.app -> 200 in 41 ms
- Endpoint api health: https://langgraph-support-agent.onrender.com/health -> 200 in 5586 ms
- Internal links: 0 checked, 0 dead

### StaySense — VERIFIED

URL https://staysense-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/staysense-ai`

- Reason: all gates pass on this run
- Endpoint frontend: https://staysense-soumyadeep.vercel.app -> 200 in 96 ms
- Internal links: 0 checked, 0 dead

### RAG Evidence Dashboard — VERIFIED

URL https://rag-evidence.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/rag-evidence`

- Reason: all gates pass on this run
- Endpoint frontend: https://rag-evidence.vercel.app -> 200 in 61 ms
- Endpoint api health: https://rag-evidence-api.onrender.com/health -> 200 in 1750 ms
- Internal links: 0 checked, 0 dead

### AgentGuard — VERIFIED

URL https://agentguard-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/agentguard`

- Reason: all gates pass on this run
- Endpoint frontend: https://agentguard-soumyadeep.vercel.app -> 200 in 100 ms
- Endpoint api health: https://agentguard-api-jokv.onrender.com/health -> 200 in 20091 ms
- Internal links: 0 checked, 0 dead

### SkillSnap — VERIFIED

URL https://skillsnap-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/skillsnap`

- Reason: all gates pass on this run
- Endpoint frontend: https://skillsnap-soumyadeep.vercel.app -> 200 in 44 ms
- Endpoint api health: https://skillsnap-api-wgei.onrender.com/api/health -> 200 in 209 ms
- Endpoint api evaluation: https://skillsnap-api-wgei.onrender.com/api/evaluation -> 200 in 88 ms
- Internal links: 0 checked, 0 dead

### AI News Dashboard — VERIFIED

URL https://ai-news-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/ai-news-dashboard`

- Reason: all gates pass on this run
- Endpoint frontend: https://ai-news-soumyadeep.vercel.app -> 200 in 68 ms
- Endpoint api stories: https://ai-news-soumyadeep.vercel.app/api/stories -> 200 in 2009 ms
- Endpoint api status: https://ai-news-soumyadeep.vercel.app/api/status -> 200 in 82 ms
- Internal links: 30 checked, 0 dead

### TeamOS — VERIFIED

URL https://teamos-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/teamos`

- Reason: all gates pass on this run
- Endpoint frontend: https://teamos-soumyadeep.vercel.app -> 200 in 37 ms
- Internal links: 0 checked, 0 dead

### Portfolio — TESTING

URL https://soumyadev-eosin.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/portfolio`

- Reason: oversized images
- Endpoint frontend: https://soumyadev-eosin.vercel.app -> 200 in 47 ms
- Internal links: 2 checked, 0 dead
