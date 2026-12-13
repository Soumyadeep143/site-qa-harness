# Production readiness

Run 2026-12-13T19-05-00 · generated 2026-12-13T13:19:47.117Z · 11 projects · 12 viewports

Every line below is produced by a measurement in this run. Statuses are one of NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED.

Gates for VERIFIED: page reachable at every viewport with HTTP 200; no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports; zero console and page errors; every configured endpoint check passing; no oversized images; Lighthouse performance at least 50 and accessibility at least 80 on both mobile and desktop.

| Status | Count |
| --- | --- |
| VERIFIED | 2 |
| TESTING | 8 |
| BLOCKED | 1 |

| Project | Status | Functionality | API | Responsive | Console | Perf (m/d) | A11y (m/d) | Why |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-soumyadeep.vercel.app) | **BLOCKED** | fail | fail | 11/12 clean | clean | 81/98 | 95/93 | deployed API failing: api health The operation was aborted due to timeout |
| [Asteroid 3D](https://asteroid-3d.vercel.app) | **TESTING** | pass | pass | 7/12 clean | clean | 76/96 | 91/100 | 5/12 viewports with faults (1024x768, 1280x800, 1366x768, 1440x900, 1920x1080) |
| [EcoVision](https://ecovision-soumyadeep.vercel.app) | **TESTING** | pass | pass | 11/12 clean | clean | 81/86 | 96/96 | 1/12 viewports with faults (1024x768) |
| [LangGraph Console](https://langgraph-support.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 96/96 | 100/100 | all gates pass on this run |
| [StaySense](https://staysense-soumyadeep.vercel.app) | **VERIFIED** | pass | not measured | 12/12 clean | clean | 99/100 | 100/100 | all gates pass on this run |
| [RAG Evidence Dashboard](https://rag-evidence.vercel.app) | **TESTING** | pass | pass | 6/12 clean | errors | 86/– | 94/– | 6/12 viewports with faults (360x800, 600x960, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport |
| [AgentGuard](https://agentguard-soumyadeep.vercel.app) | **TESTING** | pass | pass | 0/12 clean | errors | 92/– | 96/– | 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport |
| [SkillSnap](https://skillsnap-soumyadeep.vercel.app) | **TESTING** | pass | pass | 9/12 clean | clean | 91/– | 96/– | 3/12 viewports with faults (320x568, 360x800, 375x812) |
| [AI News Dashboard](https://ai-news-soumyadeep.vercel.app) | **TESTING** | pass | not measured | 0/12 clean | errors | 80/– | 96/– | 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport; oversized images |
| [TeamOS](https://teamos-soumyadeep.vercel.app) | **TESTING** | pass | not measured | 0/12 clean | clean | 95/– | 100/– | 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080) |
| [Portfolio](https://soumyadev-eosin.vercel.app) | **TESTING** | pass | not measured | 11/12 clean | clean | 71/– | 97/– | 1/12 viewports with faults (768x1024); oversized images |

## Per-project evidence

### ProdIntel Analyst — BLOCKED

URL https://prodintel-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/prodintel-analyst`

- Reason: deployed API failing: api health The operation was aborted due to timeout
- Endpoint frontend: https://prodintel-soumyadeep.vercel.app -> 200 in 152 ms
- Endpoint api health: https://prodintel-analyst.onrender.com/health -> The operation was aborted due to timeout in 45002 ms
- 390x844: 1 overlap(s) (prodintel-analyst/prodintel-analyst__390x844.png)
- Internal links: 0 checked, 0 dead

### Asteroid 3D — TESTING

URL https://asteroid-3d.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/asteroid-orbit-lab`

- Reason: 5/12 viewports with faults (1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- Endpoint frontend: https://asteroid-3d.vercel.app -> 200 in 41 ms
- Endpoint api health: https://asteroid-3d-api.onrender.com/health -> 200 in 66 ms
- 1024x768: 5 clipped control(s), 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1024x768.png)
- 1280x800: 3 clipped control(s), 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1280x800.png)
- 1366x768: 3 clipped control(s), 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1366x768.png)
- 1440x900: 2 clipped control(s), 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1440x900.png)
- 1920x1080: 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1920x1080.png)
- Internal links: 0 checked, 0 dead

### EcoVision — TESTING

URL https://ecovision-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/ecovision`

- Reason: 1/12 viewports with faults (1024x768)
- Endpoint frontend: https://ecovision-soumyadeep.vercel.app -> 200 in 49 ms
- Endpoint api health: https://ecovision-api-kur0.onrender.com/api/health -> 200 in 107 ms
- Endpoint api meta: https://ecovision-api-kur0.onrender.com/api/meta -> 200 in 111 ms
- 1024x768: 1 overlap(s) (ecovision/ecovision__1024x768.png)
- Internal links: 1 checked, 1 dead

### LangGraph Console — VERIFIED

URL https://langgraph-support.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/langgraph-support-agent`

- Reason: all gates pass on this run
- Endpoint frontend: https://langgraph-support.vercel.app -> 200 in 41 ms
- Endpoint api health: https://langgraph-support-agent.onrender.com/health -> 200 in 74 ms
- Internal links: 0 checked, 0 dead

### StaySense — VERIFIED

URL https://staysense-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/staysense-ai`

- Reason: all gates pass on this run
- Endpoint frontend: https://staysense-soumyadeep.vercel.app -> 200 in 73 ms
- Internal links: 0 checked, 0 dead

### RAG Evidence Dashboard — TESTING

URL https://rag-evidence.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/rag-evidence`

- Reason: 6/12 viewports with faults (360x800, 600x960, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport
- Endpoint frontend: https://rag-evidence.vercel.app -> 200 in 43 ms
- Endpoint api health: https://rag-evidence-api.onrender.com/health -> 200 in 1724 ms
- 360x800: 2 console error(s) (rag-evidence/rag-evidence__360x800.png)
- 600x960: 2 console error(s) (rag-evidence/rag-evidence__600x960.png)
- 1280x800: 1 console error(s) (rag-evidence/rag-evidence__1280x800.png)
- 1366x768: 1 console error(s) (rag-evidence/rag-evidence__1366x768.png)
- 1440x900: 2 console error(s) (rag-evidence/rag-evidence__1440x900.png)
- 1920x1080: 2 console error(s) (rag-evidence/rag-evidence__1920x1080.png)
- Internal links: 0 checked, 0 dead

### AgentGuard — TESTING

URL https://agentguard-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/agentguard`

- Reason: 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport
- Endpoint frontend: https://agentguard-soumyadeep.vercel.app -> 200 in 41 ms
- Endpoint api health: https://agentguard-api-jokv.onrender.com/health -> 200 in 67 ms
- 320x568: 1 console error(s) (agentguard/agentguard__320x568.png)
- 360x800: 1 console error(s) (agentguard/agentguard__360x800.png)
- 375x812: 1 console error(s) (agentguard/agentguard__375x812.png)
- 390x844: 1 console error(s) (agentguard/agentguard__390x844.png)
- 430x932: 1 console error(s) (agentguard/agentguard__430x932.png)
- 600x960: 1 console error(s) (agentguard/agentguard__600x960.png)
- 768x1024: 1 console error(s) (agentguard/agentguard__768x1024.png)
- 1024x768: 1 console error(s) (agentguard/agentguard__1024x768.png)
- 1280x800: 1 console error(s) (agentguard/agentguard__1280x800.png)
- 1366x768: 1 console error(s) (agentguard/agentguard__1366x768.png)
- 1440x900: 1 console error(s) (agentguard/agentguard__1440x900.png)
- 1920x1080: 1 console error(s) (agentguard/agentguard__1920x1080.png)
- Internal links: 0 checked, 0 dead

### SkillSnap — TESTING

URL https://skillsnap-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/skillsnap`

- Reason: 3/12 viewports with faults (320x568, 360x800, 375x812)
- Endpoint frontend: https://skillsnap-soumyadeep.vercel.app -> 200 in 65 ms
- Endpoint api health: https://skillsnap-api-wgei.onrender.com/api/health -> 200 in 127 ms
- Endpoint api evaluation: https://skillsnap-api-wgei.onrender.com/api/evaluation -> 200 in 93 ms
- 320x568: overflow 377px (skillsnap/skillsnap__320x568.png)
- 360x800: overflow 377px (skillsnap/skillsnap__360x800.png)
- 375x812: overflow 377px (skillsnap/skillsnap__375x812.png)
- Internal links: 0 checked, 0 dead

### AI News Dashboard — TESTING

URL https://ai-news-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/ai-news-dashboard`

- Reason: 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport; oversized images
- Endpoint frontend: https://ai-news-soumyadeep.vercel.app -> 200 in 74 ms
- 320x568: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__320x568.png)
- 360x800: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__360x800.png)
- 375x812: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__375x812.png)
- 390x844: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__390x844.png)
- 430x932: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__430x932.png)
- 600x960: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__600x960.png)
- 768x1024: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__768x1024.png)
- 1024x768: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__1024x768.png)
- 1280x800: 2 console error(s) (ai-news-dashboard/ai-news-dashboard__1280x800.png)
- 1366x768: 2 console error(s) (ai-news-dashboard/ai-news-dashboard__1366x768.png)
- 1440x900: 2 console error(s) (ai-news-dashboard/ai-news-dashboard__1440x900.png)
- 1920x1080: 1 console error(s) (ai-news-dashboard/ai-news-dashboard__1920x1080.png)
- Internal links: 30 checked, 0 dead

### TeamOS — TESTING

URL https://teamos-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/teamos`

- Reason: 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- Endpoint frontend: https://teamos-soumyadeep.vercel.app -> 200 in 47 ms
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
- Endpoint frontend: https://soumyadev-eosin.vercel.app -> 200 in 53 ms
- 768x1024: 2 clipped control(s) (portfolio/portfolio__768x1024.png)
- Internal links: 1 checked, 0 dead
