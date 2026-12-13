# Production readiness

Run 2026-12-13T12-53-15 · generated 2026-12-13T13:08:34.256Z · 10 projects · 12 viewports

Every line below is produced by a measurement in this run. Statuses are one of NOT STARTED, AUDITING, FIXING, TESTING, BLOCKED, VERIFIED.

Gates for VERIFIED: page reachable at every viewport with HTTP 200; no horizontal overflow, clipped controls or overlapping interactive elements at any of the 12 viewports; zero console and page errors; every configured endpoint check passing; no oversized images; Lighthouse performance at least 50 and accessibility at least 80 on both mobile and desktop.

| Status | Count |
| --- | --- |
| VERIFIED | 1 |
| FIXING | 7 |
| BLOCKED | 2 |

| Project | Status | Functionality | API | Responsive | Console | Perf (m/d) | A11y (m/d) | Why |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-analyst.vercel.app) | **BLOCKED** | fail | fail | 11/12 clean | clean | 83/70 | 95/96 | deployed API failing: api health The operation was aborted due to timeout |
| [Asteroid Orbit Lab](https://asteroid-orbit-lab.vercel.app) | **FIXING** | pass | pass | 8/12 clean | clean | 76/97 | 91/100 | 4/12 viewports with faults (1280x800, 1366x768, 1440x900, 1920x1080) |
| [EcoVision](https://ecovision-soumyadeep143s-projects.vercel.app) | **FIXING** | pass | pass | 5/12 clean | errors | 83/90 | 96/96 | 7/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 1920x1080); console errors on at least one viewport |
| [LangGraph Support Agent](https://langgraph-support-agent.vercel.app) | **FIXING** | pass | pass | 9/12 clean | errors | 97/92 | 100/100 | 3/12 viewports with faults (1366x768, 1440x900, 1920x1080); console errors on at least one viewport |
| [StaySense AI](https://staysense-ai-wheat.vercel.app) | **VERIFIED** | pass | not measured | 12/12 clean | clean | 99/100 | 100/100 | all gates pass on this run |
| [SkillSnap](https://skillsnap-soumyadeep143s-projects.vercel.app) | **FIXING** | pass | pass | 9/12 clean | clean | 89/99 | 96/96 | 3/12 viewports with faults (320x568, 360x800, 375x812) |
| [Voice Booking Agent](https://voice-booking-agent-1ibe.onrender.com) | **BLOCKED** | fail | fail | 12/12 clean | clean | 100/100 | 100/100 | deployed API failing: service health 404 |
| [Portfolio (soumyadev)](https://soumyadev-eosin.vercel.app) | **FIXING** | pass | not measured | 11/12 clean | clean | 72/98 | 97/97 | 1/12 viewports with faults (768x1024); oversized images |
| [AI News Dashboard](https://ai-news-dashboard.vercel.app) | **FIXING** | pass | not measured | 0/12 clean | errors | –/– | –/– | 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport |
| [TeamOS (hustleos)](https://hustleos.vercel.app) | **FIXING** | pass | pass | 12/12 clean | clean | 83/98 | 91/91 | oversized images |

## Per-project evidence

### ProdIntel Analyst — BLOCKED

URL https://prodintel-analyst.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/prodintel-analyst`

- Reason: deployed API failing: api health The operation was aborted due to timeout
- Endpoint frontend: https://prodintel-analyst.vercel.app -> 200 in 40 ms
- Endpoint api health: https://prodintel-analyst.onrender.com/health -> The operation was aborted due to timeout in 45001 ms
- 390x844: 1 overlap(s) (prodintel-analyst/prodintel-analyst__390x844.png)
- Internal links: 0 checked, 0 dead

### Asteroid Orbit Lab — FIXING

URL https://asteroid-orbit-lab.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/asteroid-orbit-lab`

- Reason: 4/12 viewports with faults (1280x800, 1366x768, 1440x900, 1920x1080)
- Endpoint frontend: https://asteroid-orbit-lab.vercel.app -> 200 in 45 ms
- Endpoint api health: https://asteroid-3d-api.onrender.com/health -> 200 in 51 ms
- 1280x800: 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1280x800.png)
- 1366x768: 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1366x768.png)
- 1440x900: 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1440x900.png)
- 1920x1080: 3 overlap(s) (asteroid-orbit-lab/asteroid-orbit-lab__1920x1080.png)
- Internal links: 0 checked, 0 dead

### EcoVision — FIXING

URL https://ecovision-soumyadeep143s-projects.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/ecovision`

- Reason: 7/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 1920x1080); console errors on at least one viewport
- Endpoint frontend: https://ecovision-soumyadeep143s-projects.vercel.app -> 200 in 244 ms
- Endpoint api health: https://ecovision-api-kur0.onrender.com/api/health -> 200 in 172 ms
- Endpoint api meta: https://ecovision-api-kur0.onrender.com/api/meta -> 200 in 109 ms
- 320x568: 8 clipped control(s) (ecovision/ecovision__320x568.png)
- 360x800: 8 clipped control(s) (ecovision/ecovision__360x800.png)
- 375x812: 8 clipped control(s) (ecovision/ecovision__375x812.png)
- 390x844: 8 clipped control(s) (ecovision/ecovision__390x844.png)
- 430x932: 8 clipped control(s) (ecovision/ecovision__430x932.png)
- 600x960: 8 clipped control(s) (ecovision/ecovision__600x960.png)
- 1920x1080: 1 console error(s) (ecovision/ecovision__1920x1080.png)
- Internal links: 0 checked, 0 dead

### LangGraph Support Agent — FIXING

URL https://langgraph-support-agent.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/langgraph-support-agent`

- Reason: 3/12 viewports with faults (1366x768, 1440x900, 1920x1080); console errors on at least one viewport
- Endpoint frontend: https://langgraph-support-agent.vercel.app -> 200 in 80 ms
- Endpoint api health: https://langgraph-support-agent.onrender.com/health -> 200 in 86 ms
- 1366x768: 2 console error(s) (langgraph-support-agent/langgraph-support-agent__1366x768.png)
- 1440x900: 2 console error(s) (langgraph-support-agent/langgraph-support-agent__1440x900.png)
- 1920x1080: 2 console error(s) (langgraph-support-agent/langgraph-support-agent__1920x1080.png)
- Internal links: 0 checked, 0 dead

### StaySense AI — VERIFIED

URL https://staysense-ai-wheat.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/staysense-ai`

- Reason: all gates pass on this run
- Endpoint frontend: https://staysense-ai-wheat.vercel.app -> 200 in 44 ms
- Internal links: 0 checked, 0 dead

### SkillSnap — FIXING

URL https://skillsnap-soumyadeep143s-projects.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/skillsnap`

- Reason: 3/12 viewports with faults (320x568, 360x800, 375x812)
- Endpoint frontend: https://skillsnap-soumyadeep143s-projects.vercel.app -> 200 in 47 ms
- Endpoint api health: https://skillsnap-api-wgei.onrender.com/api/health -> 200 in 102 ms
- Endpoint api evaluation: https://skillsnap-api-wgei.onrender.com/api/evaluation -> 200 in 216 ms
- 320x568: overflow 377px (skillsnap/skillsnap__320x568.png)
- 360x800: overflow 377px (skillsnap/skillsnap__360x800.png)
- 375x812: overflow 377px (skillsnap/skillsnap__375x812.png)
- Internal links: 0 checked, 0 dead

### Voice Booking Agent — BLOCKED

URL https://voice-booking-agent-1ibe.onrender.com · screenshots `reports/2026-12-13T12-53-15/shots/voice-booking-agent`

- Reason: deployed API failing: service health 404
- Endpoint service health: https://voice-booking-agent-1ibe.onrender.com/health -> 404 in 94 ms
- Internal links: 1 checked, 0 dead

### Portfolio (soumyadev) — FIXING

URL https://soumyadev-eosin.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/portfolio`

- Reason: 1/12 viewports with faults (768x1024); oversized images
- Endpoint frontend: https://soumyadev-eosin.vercel.app -> 200 in 47 ms
- 768x1024: 2 clipped control(s) (portfolio/portfolio__768x1024.png)
- Internal links: 1 checked, 0 dead

### AI News Dashboard — FIXING

URL https://ai-news-dashboard.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/ai-news-dashboard`

- Reason: 12/12 viewports with faults (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080); console errors on at least one viewport
- Endpoint frontend: https://ai-news-dashboard.vercel.app -> 200 in 44 ms
- 320x568: 1 clipped control(s), 20 console error(s) (ai-news-dashboard/ai-news-dashboard__320x568.png)
- 360x800: 1 clipped control(s), 90 console error(s) (ai-news-dashboard/ai-news-dashboard__360x800.png)
- 375x812: 90 console error(s) (ai-news-dashboard/ai-news-dashboard__375x812.png)
- 390x844: 90 console error(s) (ai-news-dashboard/ai-news-dashboard__390x844.png)
- 430x932: 90 console error(s) (ai-news-dashboard/ai-news-dashboard__430x932.png)
- 600x960: 20 console error(s) (ai-news-dashboard/ai-news-dashboard__600x960.png)
- 768x1024: 90 console error(s) (ai-news-dashboard/ai-news-dashboard__768x1024.png)
- 1024x768: 90 console error(s) (ai-news-dashboard/ai-news-dashboard__1024x768.png)
- 1280x800: 90 console error(s) (ai-news-dashboard/ai-news-dashboard__1280x800.png)
- 1366x768: 90 console error(s) (ai-news-dashboard/ai-news-dashboard__1366x768.png)
- 1440x900: 90 console error(s) (ai-news-dashboard/ai-news-dashboard__1440x900.png)
- 1920x1080: 20 console error(s) (ai-news-dashboard/ai-news-dashboard__1920x1080.png)
- Internal links: 0 checked, 0 dead

### TeamOS (hustleos) — FIXING

URL https://hustleos.vercel.app · screenshots `reports/2026-12-13T12-53-15/shots/hustleos`

- Reason: oversized images
- Endpoint frontend: https://hustleos.vercel.app -> 200 in 211 ms
- Endpoint api health: https://hustleos-api.onrender.com/health -> 200 in 113 ms
- Internal links: 19 checked, 0 dead
