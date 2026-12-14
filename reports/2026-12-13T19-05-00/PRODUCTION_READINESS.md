# Production readiness

Run 2026-12-13T19-05-00 · generated 2026-12-14T11:52:32.474Z · 11 projects · 12 viewports

Every line below is produced by a measurement in this run. Statuses are one of NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED.

Gates for VERIFIED: page reachable at every viewport with HTTP 200; no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports; zero console and page errors; every configured endpoint check passing; no oversized images; Lighthouse performance at least 50 and accessibility at least 80 on both mobile and desktop.

| Status | Count |
| --- | --- |
| VERIFIED | 7 |
| TESTING | 3 |
| BLOCKED | 1 |

| Project | Status | Functionality | API | Responsive | Console | Perf (m/d) | A11y (m/d) | Why |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-soumyadeep.vercel.app) | **TESTING** | pass | pass | 11/12 clean | clean | 65/98 | 100/93 | 1/12 viewports with faults (320x568) |
| [Asteroid 3D](https://asteroid-3d.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 90/96 | 100/100 | all gates pass on this run |
| [EcoVision](https://ecovision-soumyadeep.vercel.app) | **TESTING** | pass | pass | 7/12 clean | clean | 96/86 | 100/96 | 5/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932) |
| [LangGraph Console](https://langgraph-support.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 97/96 | 100/100 | all gates pass on this run |
| [StaySense](https://staysense-soumyadeep.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 100/100 | 100/100 | all gates pass on this run |
| [RAG Evidence Dashboard](https://rag-evidence.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 87/– | 94/– | all gates pass on this run |
| [AgentGuard](https://agentguard-soumyadeep.vercel.app) | **BLOCKED** | fail | fail | 12/12 clean | clean | 91/– | 96/– | deployed API failing: api pipeline stats 401 |
| [SkillSnap](https://skillsnap-soumyadeep.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 100/– | 100/– | all gates pass on this run |
| [AI News Dashboard](https://ai-news-soumyadeep.vercel.app) | **VERIFIED** | pass | pass | 12/12 clean | clean | 80/– | 100/– | all gates pass on this run |
| [TeamOS](https://teamos-soumyadeep.vercel.app) | **VERIFIED** | pass | not measured | 12/12 clean | clean | 99/– | 100/– | all gates pass on this run |
| [Portfolio](https://soumyadev-eosin.vercel.app) | **TESTING** | pass | not measured | 12/12 clean | clean | 92/– | 93/– | oversized images |

## Per-project evidence

### ProdIntel Analyst — TESTING

URL https://prodintel-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/prodintel-analyst`

- Reason: 1/12 viewports with faults (320x568)
- Endpoint frontend: https://prodintel-soumyadeep.vercel.app -> 200 in 63 ms
- Endpoint api health: https://prodintel-analyst.onrender.com/health -> 200 in 1588 ms
- Endpoint api documents: https://prodintel-analyst.onrender.com/api/documents?limit=5 -> 200 in 684 ms
- 320x568: 2 overlap(s) (prodintel-analyst/prodintel-analyst__320x568.png)
- Internal links: 0 checked, 0 dead

### Asteroid 3D — VERIFIED

URL https://asteroid-3d.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/asteroid-orbit-lab`

- Reason: all gates pass on this run
- Endpoint frontend: https://asteroid-3d.vercel.app -> 200 in 48 ms
- Endpoint api health: https://asteroid-3d-api.onrender.com/health -> 200 in 144 ms
- Endpoint api model: https://asteroid-3d-api.onrender.com/api/model -> 200 in 62 ms
- Endpoint api orbit list: https://asteroid-3d-api.onrender.com/orbit/list -> 200 in 48 ms
- Internal links: 0 checked, 0 dead

### EcoVision — TESTING

URL https://ecovision-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/ecovision`

- Reason: 5/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932)
- Endpoint frontend: https://ecovision-soumyadeep.vercel.app -> 200 in 81 ms
- Endpoint api health: https://ecovision-api-kur0.onrender.com/api/health -> 200 in 94 ms
- Endpoint api meta: https://ecovision-api-kur0.onrender.com/api/meta -> 200 in 114 ms
- 320x568: overflow 488px, 8 clipped control(s) (ecovision/ecovision__320x568.png)
- 360x800: overflow 488px, 8 clipped control(s) (ecovision/ecovision__360x800.png)
- 375x812: overflow 488px, 8 clipped control(s) (ecovision/ecovision__375x812.png)
- 390x844: overflow 488px, 8 clipped control(s) (ecovision/ecovision__390x844.png)
- 430x932: overflow 488px, 8 clipped control(s) (ecovision/ecovision__430x932.png)
- Internal links: 1 checked, 1 dead

### LangGraph Console — VERIFIED

URL https://langgraph-support.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/langgraph-support-agent`

- Reason: all gates pass on this run
- Endpoint frontend: https://langgraph-support.vercel.app -> 200 in 52 ms
- Endpoint api health: https://langgraph-support-agent.onrender.com/health -> 200 in 57 ms
- Endpoint api graph: https://langgraph-support-agent.onrender.com/graph -> 200 in 77 ms
- Endpoint api tickets: https://langgraph-support-agent.onrender.com/tickets -> 200 in 4993 ms
- Internal links: 0 checked, 0 dead

### StaySense — VERIFIED

URL https://staysense-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/staysense-ai`

- Reason: all gates pass on this run
- Endpoint frontend: https://staysense-soumyadeep.vercel.app -> 200 in 72 ms
- Endpoint api health: https://staysense-soumyadeep.vercel.app/api/v1/travel/health -> 200 in 1226 ms
- Endpoint api live status (503 by design): https://staysense-soumyadeep.vercel.app/api/v1/travel/live/status -> 503 in 94 ms
- Endpoint api search: https://staysense-soumyadeep.vercel.app/api/v1/travel/search/advanced -> 200 in 107 ms
- Internal links: 0 checked, 0 dead

### RAG Evidence Dashboard — VERIFIED

URL https://rag-evidence.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/rag-evidence`

- Reason: all gates pass on this run
- Endpoint frontend: https://rag-evidence.vercel.app -> 200 in 71 ms
- Endpoint api health: https://rag-evidence-api.onrender.com/health -> 200 in 1697 ms
- Endpoint api eval latest: https://rag-evidence-api.onrender.com/eval/latest -> 200 in 3287 ms
- Endpoint api config: https://rag-evidence-api.onrender.com/config -> 200 in 1687 ms
- Endpoint api corpus: https://rag-evidence-api.onrender.com/corpus -> 200 in 1759 ms
- Internal links: 0 checked, 0 dead

### AgentGuard — BLOCKED

URL https://agentguard-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/agentguard`

- Reason: deployed API failing: api pipeline stats 401
- Endpoint frontend: https://agentguard-soumyadeep.vercel.app -> 200 in 274 ms
- Endpoint api health: https://agentguard-api-jokv.onrender.com/health -> 200 in 184 ms
- Endpoint api pipeline stats: https://agentguard-api-jokv.onrender.com/api/pipeline/stats -> 401 in 34 ms
- Internal links: 0 checked, 0 dead

### SkillSnap — VERIFIED

URL https://skillsnap-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/skillsnap`

- Reason: all gates pass on this run
- Endpoint frontend: https://skillsnap-soumyadeep.vercel.app -> 200 in 70 ms
- Endpoint api health: https://skillsnap-api-wgei.onrender.com/api/health -> 200 in 99 ms
- Endpoint api evaluation: https://skillsnap-api-wgei.onrender.com/api/evaluation -> 200 in 90 ms
- Endpoint api sample: https://skillsnap-api-wgei.onrender.com/api/sample -> 200 in 79 ms
- Internal links: 0 checked, 0 dead

### AI News Dashboard — VERIFIED

URL https://ai-news-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/ai-news-dashboard`

- Reason: all gates pass on this run
- Endpoint frontend: https://ai-news-soumyadeep.vercel.app -> 200 in 72 ms
- Endpoint api stories: https://ai-news-soumyadeep.vercel.app/api/stories -> 200 in 2036 ms
- Endpoint api status: https://ai-news-soumyadeep.vercel.app/api/status -> 200 in 71 ms
- Internal links: 30 checked, 0 dead

### TeamOS — VERIFIED

URL https://teamos-soumyadeep.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/teamos`

- Reason: all gates pass on this run
- Endpoint frontend: https://teamos-soumyadeep.vercel.app -> 200 in 58 ms
- Internal links: 0 checked, 0 dead

### Portfolio — TESTING

URL https://soumyadev-eosin.vercel.app · screenshots `reports/2026-12-13T19-05-00/shots/portfolio`

- Reason: oversized images
- Endpoint frontend: https://soumyadev-eosin.vercel.app -> 200 in 71 ms
- Internal links: 2 checked, 0 dead
