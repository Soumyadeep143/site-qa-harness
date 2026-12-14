# PRODUCT_READINESS

Run 2026-12-13T19-05-00 · generated 2026-12-14T11:54:02.894Z · 11 projects · 12 viewports

Built from measurements taken by the QA harness, not from what each project reports about itself.

Status vocabulary is fixed to six words and each project gets exactly one: NOT STARTED, AUDITING, IMPLEMENTING, TESTING, BLOCKED, VERIFIED. The Status column is the single word. Every other column is a measurement, shown as a count so a change reads as a change.

The Blocker class column says why a row is not VERIFIED: "behind main" means a build is owed, "measured faults" means something this harness measured is wrong, and "behind main + measured faults" means both. A deployment whose only newer commits are documentation counts as at head, and the report says so in that row.

A project is VERIFIED only when every one of these holds on the live build: reachable at all twelve viewports with HTTP 200; no horizontal overflow, clipped or overlapping controls; zero console and page errors; no failed or 4xx/5xx requests; every interactive element at least 24x24 px; HTTPS with HSTS and nosniff on the response and no key-shaped string in the served bundles; every configured endpoint returning a real 200; the deployed commit equal to the latest commit on main; and all eight required documents present. Anything short of that is TESTING, and a live build behind main or a failing endpoint is BLOCKED.

What this harness cannot measure, and therefore never marks VERIFIED: real authentication and authorization, real database operations, real critical user workflows end to end, and a project's own test suite. Those stay not measured here and belong to each project's own report. Screenshots are real captures at all twelve viewports, mobile through desktop, and are never reused across builds: a run re-captures them from the URL it measured.

What is measurable from outside a project, and what is not:

- **API** — a route the owner of its credential verified is recorded as verified on the owner's report, with the owner named, and stays in the documented count. This harness does not hold other parties' credentials and does not ask for them. Every other configured endpoint check must return a real 200 with the expected shape, or a status the project documents as correct for a capability it does not offer: a 503 whose body says the provider is not configured is a pass, marked accepted by design. Routes are taken from each project's API_INVENTORY.md rather than guessed, and the count of documented routes is printed next to the configured checks. VERIFIED only if all pass, BLOCKED if any fail. Where a project has no API on its measured URL the cell says "none on this URL" and the probe evidence is printed, so an absent API is never confused with an unmeasured one.
- **Security** — HTTPS, HSTS, CSP, nosniff and referrer policy read from the live response, plus a scan of the served JavaScript for key-shaped strings. Headers are only scored when the document itself returned HTTP 200; an error document is recorded as not measured, never as a header fault. Header gaps are TESTING; secrets in a bundle are TESTING with the finding named.
- **Overflow** — viewports where the document's scrollWidth is not wider than the viewport, out of 12. This is horizontal overflow only; vertical content taller than the viewport is normal on a scrolling page and is never counted as a fault.
- **Clipped** — viewports where no interactive control crosses the viewport's left or right edge, out of 12.
- **Overlaps** — viewports where no two interactive controls overlap by more than 35% of the smaller one, out of 12.
- **Console** — viewports with zero console and page errors, out of 12, followed by the total number of errors seen across all twelve. A count moves when a project fixes one dead image; a pass/fail does not.
- **Requests** — viewports with no failed requests and no HTTP 4xx/5xx responses, out of 12.
- **Targets** — viewports where every interactive element is at least 24x24 CSS px (WCAG 2.2 AA 2.5.8), out of 12. A viewport is only unclean here for touch-target size; it says nothing about overflow or console.
- **Responsive** — VERIFIED only when overflow, console and requests are all clean at all 12 viewports.
- **Deployment** — the commit the host is serving compared with the latest commit on `main` in the repository.
- **Tests** — not measurable from outside. Reported as not measured rather than inferred from a README.
- **Tests (claimed)** — the counts a project states in its own TEST_REPORT.md, with the file path they came from. Marked CLAIMED and never merged with anything this harness measured.
- **P0 / P1 / P2** — the harness cannot judge requirement completion. Where a ROADMAP.md exists it is marked "declared only"; it is never marked verified on the strength of a document.

Every viewport is judged once per assertion, so a project can be clean on overflow and dirty on console at the same time. Both are true and both are reported.

| Project | Status | Blocker class | P0 | P1 | P2 | API | Security | Overflow | Clipped | Overlaps | Console | Requests | Targets | Responsive | Tests | Tests (claimed) | Deployment | Live build | Docs | Self-report vs measurement |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [ProdIntel Analyst](https://prodintel-soumyadeep.vercel.app) | TESTING | measured faults | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 | 11/12 | 12/12 (0 errors) | 12/12 (0 failed) | 12/12 | TESTING | not measured | CLAIMED 82, 29 | VERIFIED | 31123b7 live / 31123b7 main | 8/8 | no verification claim found |
| [Asteroid 3D](https://asteroid-3d.vercel.app) | VERIFIED | none | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 12/12 | VERIFIED | not measured | CLAIMED 3, 19 | VERIFIED | 5717fc2 live / 5717fc2 main | 8/8 | repo claims VERIFIED; harness agrees on the measured columns |
| [EcoVision](https://ecovision-soumyadeep.vercel.app) | TESTING | measured faults | declared only | declared only | declared only | VERIFIED | VERIFIED | 7/12 | 7/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | TESTING | not measured | CLAIMED 37, 19 | VERIFIED | d99f198 live / d99f198 main | 8/8 | repo claims VERIFIED; harness disagrees |
| [LangGraph Console](https://langgraph-support.vercel.app) | VERIFIED | none | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 12/12 | VERIFIED | not measured | CLAIMED 148, 148 | VERIFIED | 44eb261 live / 44eb261 main | 8/8 | no verification claim found |
| [StaySense](https://staysense-soumyadeep.vercel.app) | VERIFIED | none | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 12/12 | VERIFIED | not measured | CLAIMED 18, 28 | VERIFIED | af730c8 live / af730c8 main | 8/8 | repo claims VERIFIED; harness agrees on the measured columns |
| [RAG Evidence Dashboard](https://rag-evidence.vercel.app) | TESTING | measured faults | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | VERIFIED | not measured | CLAIMED 80, 80 | VERIFIED | fc961a8 live / fc961a8 main | 8/8 | no verification claim found |
| [AgentGuard](https://agentguard-soumyadeep.vercel.app) | VERIFIED | none | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 12/12 | VERIFIED | not measured | CLAIMED 128, 42 | VERIFIED | cb546fa live / cb546fa main | 8/8 | repo claims VERIFIED; harness agrees on the measured columns |
| [SkillSnap](https://skillsnap-soumyadeep.vercel.app) | TESTING | measured faults | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | VERIFIED | not measured | CLAIMED 39, 60 | VERIFIED | 1e73239 live / 1e73239 main | 8/8 | repo claims VERIFIED; harness agrees on the measured columns |
| [AI News Dashboard](https://ai-news-soumyadeep.vercel.app) | VERIFIED | none | declared only | declared only | declared only | VERIFIED | VERIFIED | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 12/12 | VERIFIED | not measured | CLAIMED 25, 33 | VERIFIED | b9bf19c live / b9bf19c main | 8/8 | repo claims VERIFIED; harness agrees on the measured columns |
| [TeamOS](https://teamos-soumyadeep.vercel.app) | VERIFIED | none | declared only | declared only | declared only | none on this URL | VERIFIED | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 12/12 | VERIFIED | not measured | CLAIMED 63, 2 | VERIFIED | c9d9b23 live / c9d9b23 main | 8/8 | repo claims VERIFIED; harness agrees on the measured columns |

## Measured separately

Not one of the ten tracked projects, measured with the same harness and the same viewports.

| Project | Status | Blocker class | P0 | P1 | P2 | API | Security | Overflow | Clipped | Overlaps | Console | Requests | Targets | Responsive | Tests | Tests (claimed) | Deployment | Live build | Docs | Self-report vs measurement |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Portfolio](https://soumyadev-eosin.vercel.app) | TESTING | measured faults | not measured | not measured | not measured | none on this URL | TESTING | 12/12 | 12/12 | 12/12 | 12/12 (0 errors) | 12/12 (0 failed) | 0/12 | VERIFIED | not measured | not measured | VERIFIED | 86779dc live / e46569d main | 4/8 | no verification claim found |

## Account-level blockers

- **Vercel deployment cap** — the free plan allows 100 deployments per account per day. Measured in the last 24 hours: **100 of 100** (the API returns a page of 100, so this is a floor rather than an exact count), so the cap is used up. The oldest deployment still inside the window was created at 2026-12-13T12:59:48.015Z, so the first slot frees 24 hours after that, at 2026-12-14T12:59:48.015Z. A project whose fix is pushed but not deployed is blocked on this cap, not on its own work. Any row marked BLOCKED in the Deployment column is in that state.

## Prerender standard

Settled 13 Dec, recorded here so every SPA row is measured against the same fix rather than each project inventing one:

Build-time static prerender using the project's own Vite SSR build, with the rendered markup injected into `dist/index.html` and `hydrateRoot` for the static frame only. No framework migration, no SSR runtime, no third-party prerender service. ProdIntel is the reference implementation.

Second rule, from the same reference implementation: a prerendered frame mirrors the layout and never invents a value. Where live data has not arrived it renders a placeholder that reserves the same height, so there is no reflow and nothing looks like a real number. A prerender that shows fabricated metrics, stale counts, or a spinner that shifts the page is a defect, not a shortcut.

What this harness can measure of that rule: layout shift, in the CLS column below, which is what a shifting spinner produces. Whether a prerendered placeholder shows a fabricated number cannot be judged from outside; that stays with each project's own review, and this report does not claim to have checked it.
## URL measured for each project

The URL the harness actually loaded in the browser, after redirects, at every viewport. If a project has more than one live alias, this is the one the numbers above describe.

| Project | URL measured (canonical) | URL loaded | Every domain on the same Vercel project |
| --- | --- | --- | --- |
| ProdIntel Analyst | https://prodintel-soumyadeep.vercel.app | https://prodintel-soumyadeep.vercel.app/ | prodintel-soumyadeep.vercel.app, prodintel-analyst.vercel.app |
| Asteroid 3D | https://asteroid-3d.vercel.app | https://asteroid-3d.vercel.app/#orrery | asteroid-3d.vercel.app, asteroid-orbit-lab.vercel.app |
| EcoVision | https://ecovision-soumyadeep.vercel.app | https://ecovision-soumyadeep.vercel.app/?country=India&indicator=co2_pcap_cons&start=1998&end=2018&compare=India%2CChina&compare_indicator=co2_pcap_cons | ecovision-soumyadeep.vercel.app, ecovision-pink.vercel.app |
| LangGraph Console | https://langgraph-support.vercel.app | https://langgraph-support.vercel.app/ | langgraph-support.vercel.app, langgraph-support-agent.vercel.app |
| StaySense | https://staysense-soumyadeep.vercel.app | https://staysense-soumyadeep.vercel.app/ | staysense-soumyadeep.vercel.app, staysense-ai-wheat.vercel.app |
| RAG Evidence Dashboard | https://rag-evidence.vercel.app | https://rag-evidence.vercel.app/ | rag-evidence.vercel.app |
| AgentGuard | https://agentguard-soumyadeep.vercel.app | https://agentguard-soumyadeep.vercel.app/#analyze | agentguard-soumyadeep.vercel.app, agentguard-console-brown.vercel.app |
| SkillSnap | https://skillsnap-soumyadeep.vercel.app | https://skillsnap-soumyadeep.vercel.app/ | skillsnap-soumyadeep.vercel.app, skillsnap-orcin.vercel.app |
| AI News Dashboard | https://ai-news-soumyadeep.vercel.app | https://ai-news-soumyadeep.vercel.app/ | ai-news-soumyadeep.vercel.app, ai-news-dashboard-three.vercel.app |
| TeamOS | https://teamos-soumyadeep.vercel.app | https://teamos-soumyadeep.vercel.app/ | teamos-soumyadeep.vercel.app, teamos-landing.vercel.app |
| Portfolio | https://soumyadev-eosin.vercel.app | https://soumyadev-eosin.vercel.app/ | soumyadev-soumyadeep.vercel.app, soumyadev-eosin.vercel.app |

## Itemised faults

The measurement behind each failing cell, so a claim can be checked rather than taken on trust: document width against viewport width, every control that crosses the viewport edge, the size of every control under 24x24 px, and the exact requests that failed.

### ProdIntel Analyst

- 320x568: document scrollWidth 320 vs viewport 320 (no horizontal overflow); overlapping: button.btn over button by 37%; button.btn over button by 37%

### EcoVision

- 320x568: document scrollWidth 488 vs viewport 320 (horizontal overflow); crossing the edge: button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473
- 360x800: document scrollWidth 488 vs viewport 360 (horizontal overflow); crossing the edge: button.seg__button at left 327 right 400; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473
- 375x812: document scrollWidth 488 vs viewport 375 (horizontal overflow); crossing the edge: button.seg__button at left 327 right 400; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473
- 390x844: document scrollWidth 488 vs viewport 390 (horizontal overflow); crossing the edge: button.seg__button at left 327 right 400; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473
- 430x932: document scrollWidth 488 vs viewport 430 (horizontal overflow); crossing the edge: button.seg__button at left 400 right 469; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473; button.rank-row at left 33 right 473
- 320x568: 5 control(s) under 24x24 px, e.g. a 114x16 "What was checked", a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0"
- 360x800: 4 control(s) under 24x24 px, e.g. a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0", a 74x14 "Rawpixel · CC0"
- 375x812: 4 control(s) under 24x24 px, e.g. a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0", a 74x14 "Rawpixel · CC0"
- 390x844: 5 control(s) under 24x24 px, e.g. a 114x16 "What was checked", a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0"
- 430x932: 5 control(s) under 24x24 px, e.g. a 114x16 "What was checked", a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0"
- 600x960: 5 control(s) under 24x24 px, e.g. a 114x16 "What was checked", a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0"
- 768x1024: 5 control(s) under 24x24 px, e.g. a 114x16 "What was checked", a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0"
- 1024x768: 5 control(s) under 24x24 px, e.g. a 114x16 "What was checked", a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0"
- 1280x800: 4 control(s) under 24x24 px, e.g. a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0", a 74x14 "Rawpixel · CC0"
- 1366x768: 4 control(s) under 24x24 px, e.g. a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0", a 74x14 "Rawpixel · CC0"
- 1440x900: 4 control(s) under 24x24 px, e.g. a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0", a 74x14 "Rawpixel · CC0"
- 1920x1080: 4 control(s) under 24x24 px, e.g. a 117x14 "Shipon Karmakar · CC0", a 109x14 "Bernard Spragg · CC0", a 74x14 "Rawpixel · CC0", a 74x14 "Rawpixel · CC0"

### RAG Evidence Dashboard

- 320x568: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 250x21, input 13x13
- 360x800: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 290x21, input 13x13
- 375x812: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 305x21, input 13x13
- 390x844: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 320x21, input 13x13
- 430x932: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 360x21, input 13x13
- 600x960: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 530x21, input 13x13
- 768x1024: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 678x21, input 13x13
- 1024x768: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 934x21, input 13x13
- 1280x800: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 990x21, input 13x13
- 1366x768: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 990x21, input 13x13
- 1440x900: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 990x21, input 13x13
- 1920x1080: 4 control(s) under 24x24 px, e.g. input 13x13, input 185x21, input 990x21, input 13x13

### SkillSnap

- 320x568: 1 control(s) under 24x24 px, e.g. a 288x19 "Repository"
- 360x800: 1 control(s) under 24x24 px, e.g. a 328x19 "Repository"
- 375x812: 1 control(s) under 24x24 px, e.g. a 343x19 "Repository"
- 390x844: 1 control(s) under 24x24 px, e.g. a 358x19 "Repository"
- 430x932: 1 control(s) under 24x24 px, e.g. a 398x19 "Repository"
- 600x960: 1 control(s) under 24x24 px, e.g. a 568x19 "Repository"
- 768x1024: 1 control(s) under 24x24 px, e.g. a 61x19 "Repository"
- 1024x768: 1 control(s) under 24x24 px, e.g. a 61x19 "Repository"
- 1280x800: 1 control(s) under 24x24 px, e.g. a 61x19 "Repository"
- 1366x768: 1 control(s) under 24x24 px, e.g. a 61x19 "Repository"
- 1440x900: 1 control(s) under 24x24 px, e.g. a 61x19 "Repository"
- 1920x1080: 1 control(s) under 24x24 px, e.g. a 61x19 "Repository"

### Portfolio

- 320x568: 25 control(s) under 24x24 px, e.g. a 66x23 "Open it ↗", a 52x23 "Repo ↗", a 66x23 "Open it ↗", a 52x23 "Repo ↗"
- 360x800: 25 control(s) under 24x24 px, e.g. a 66x23 "Open it ↗", a 52x23 "Repo ↗", a 66x23 "Open it ↗", a 52x23 "Repo ↗"
- 375x812: 25 control(s) under 24x24 px, e.g. a 66x23 "Open it ↗", a 52x23 "Repo ↗", a 66x23 "Open it ↗", a 52x23 "Repo ↗"
- 390x844: 25 control(s) under 24x24 px, e.g. a 66x23 "Open it ↗", a 52x23 "Repo ↗", a 66x23 "Open it ↗", a 52x23 "Repo ↗"
- 430x932: 25 control(s) under 24x24 px, e.g. a 66x23 "Open it ↗", a 52x23 "Repo ↗", a 66x23 "Open it ↗", a 52x23 "Repo ↗"
- 600x960: 25 control(s) under 24x24 px, e.g. a 66x23 "Open it ↗", a 52x23 "Repo ↗", a 66x23 "Open it ↗", a 52x23 "Repo ↗"
- 768x1024: 34 control(s) under 24x24 px, e.g. a 29x24 "work", a 43x24 "skills", a 72x24 "experience", a 58x24 "projects"
- 1024x768: 34 control(s) under 24x24 px, e.g. a 29x24 "work", a 43x24 "skills", a 72x24 "experience", a 58x24 "projects"
- 1280x800: 34 control(s) under 24x24 px, e.g. a 53x24 "01.work", a 67x24 "02.skills", a 96x24 "03.experience", a 82x24 "04.projects"
- 1366x768: 34 control(s) under 24x24 px, e.g. a 53x24 "01.work", a 67x24 "02.skills", a 96x24 "03.experience", a 82x24 "04.projects"
- 1440x900: 34 control(s) under 24x24 px, e.g. a 54x24 "01.work", a 68x24 "02.skills", a 98x24 "03.experience", a 83x24 "04.projects"
- 1920x1080: 34 control(s) under 24x24 px, e.g. a 54x24 "01.work", a 68x24 "02.skills", a 98x24 "03.experience", a 83x24 "04.projects"

## Rendering mode, mobile Lighthouse and LCP

Rendering mode is read from the raw HTML the server returns, before any JavaScript runs: prerendered/static means the markup already contains the page, client-rendered SPA means the response is a shell. Every score below was measured by this run against the live URL in the URL table above, on a mobile Lighthouse profile, and copied out of the raw Lighthouse JSON saved in this run. The path to that file is the last column, so no score here is accepted without the report it came from.

A number measured against a local static server is a local floor, not a production score, and is not recorded in this table. Where a project reports a figure like that (ProdIntel's 4.8 s LCP is the known case), it belongs in that project's own report as a floor.

| Project | Rendering | Mobile performance | LCP | CLS | Raw Lighthouse report |
| --- | --- | --- | --- | --- | --- |
| ProdIntel Analyst | client-rendered SPA | 65 | 3.19 s | 0.910 | `reports/2026-12-13T19-05-00/lighthouse/prodintel-analyst/lighthouse__mobile.json` |
| Asteroid 3D | client-rendered SPA | 90 | 3.51 s | 0.000 | `reports/2026-12-13T19-05-00/lighthouse/asteroid-orbit-lab/lighthouse__mobile.json` |
| EcoVision | client-rendered SPA | 96 | 2.30 s | 0.000 | `reports/2026-12-13T19-05-00/lighthouse/ecovision/lighthouse__mobile.json` |
| LangGraph Console | client-rendered SPA | 97 | 2.07 s | 0.000 | `reports/2026-12-13T19-05-00/lighthouse/langgraph-support-agent/lighthouse__mobile.json` |
| StaySense | client-rendered SPA | 100 | 1.72 s | 0.012 | `reports/2026-12-13T19-05-00/lighthouse/staysense-ai/lighthouse__mobile.json` |
| RAG Evidence Dashboard | client-rendered SPA | 87 | 2.95 s | 0.099 | `reports/2026-12-13T19-05-00/lighthouse/rag-evidence/lighthouse__mobile.json` |
| AgentGuard | client-rendered SPA | 91 | 2.75 s | 0.001 | `reports/2026-12-13T19-05-00/lighthouse/agentguard/lighthouse__mobile.json` |
| SkillSnap | client-rendered SPA | 100 | 1.53 s | 0.002 | `reports/2026-12-13T19-05-00/lighthouse/skillsnap/lighthouse__mobile.json` |
| AI News Dashboard | client-rendered SPA | 80 | 3.95 s | 0.017 | `reports/2026-12-13T19-05-00/lighthouse/ai-news-dashboard/lighthouse__mobile.json` |
| TeamOS | client-rendered SPA | 99 | 1.67 s | 0.000 | `reports/2026-12-13T19-05-00/lighthouse/teamos/lighthouse__mobile.json` |
| Portfolio | prerendered/static | 92 | 2.57 s | 0.008 | `reports/2026-12-13T19-05-00/lighthouse/portfolio/lighthouse__mobile.json` |

**Same likely cause across the SPA bucket:** ProdIntel Analyst, Asteroid 3D, EcoVision, LangGraph Console, StaySense, RAG Evidence Dashboard, AgentGuard, SkillSnap, AI News Dashboard, TeamOS serve an empty HTML shell, so the largest element cannot paint until the JavaScript bundle loads and React mounts. CSS and asset tweaks do not move that number; the fix is the prerender standard above, applied once per project and measured the same way.

## Evidence per project

### ProdIntel Analyst

URL https://prodintel-soumyadeep.vercel.app · repo Soumyadeep143/ProdIntel-Analyst · screenshots `reports/2026-12-13T19-05-00/shots/prodintel-analyst`

- **API** (VERIFIED): api health 200, api documents 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (TESTING): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 82, 29): read from Soumyadeep143/ProdIntel-Analyst/TEST_REPORT.md: `cd backend && python3 -m pytest -q` → **82 passed, 7 skipped, 2 warnings in 1.45s** / `npx vitest run` → **29 passed in 6 files**. `npx eslint src tests scripts` → clean. `npm run build` → clean. / **Result: 10 passed in 24.5 s**, covering the store round-trip, lexical and vector retrieval, / database: 107 passed, 11 skipped.
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 31123b7, main 31123b7)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: measured faults
- **Rendering**: client-rendered SPA — 187 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 65, LCP 3.2 s; raw report `reports/2026-12-13T19-05-00/lighthouse/prodintel-analyst/lighthouse__mobile.json`
- **Documented API routes**: 1 listed in API_INVENTORY.md (/api/query) against 2 configured endpoint checks
- **Links**: 0 checked, 0 dead

### Asteroid 3D

URL https://asteroid-3d.vercel.app · repo Soumyadeep143/asteroid-3d-system · screenshots `reports/2026-12-13T19-05-00/shots/asteroid-orbit-lab`

- **API** (VERIFIED): api health 200, api model 200, api orbit list 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 3, 19): read from Soumyadeep143/asteroid-3d-system/TEST_REPORT.md: Test Suites: 3 passed, 3 total / Tests: 19 passed, 19 total / - `kepler.test.js` (7 tests, pre-existing) — Kepler solver, circular orbit radius, perihelion / - `orbit.test.js` (8 tests, added in this pass) — `orbitShape` derives b, c and both apsides;
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 5717fc2, main 5717fc2)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: none; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 134 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 90, LCP 3.5 s; raw report `reports/2026-12-13T19-05-00/lighthouse/asteroid-orbit-lab/lighthouse__mobile.json`
- **Documented API routes**: 11 listed in API_INVENTORY.md (/health, /api/dataset/summary, /api/asteroids, /api/asteroids/{id}, /api/predict, /api/model, /api/predictions/history, /orbit/list, ...) against 3 configured endpoint checks
- **Links**: 0 checked, 0 dead

### EcoVision

URL https://ecovision-soumyadeep.vercel.app · repo Soumyadeep143/ECO_VISION · screenshots `reports/2026-12-13T19-05-00/shots/ecovision`

- **API** (VERIFIED): api health 200, api meta 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: yes; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (7/12): document scrollWidth wider than the viewport at 320x568, 360x800, 375x812, 390x844, 430x932
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 54 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (TESTING): 7/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 37, 19): read from Soumyadeep143/ECO_VISION/TEST_REPORT.md: / Backend suite / `cd backend && python3 -m pytest -q` / **37 passed** / / 19 passed in 1.48s
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed d99f198, main d99f198)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: measured faults; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 176 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 96, LCP 2.3 s; raw report `reports/2026-12-13T19-05-00/lighthouse/ecovision/lighthouse__mobile.json`
- **Documented API routes**: 10 listed in API_INVENTORY.md (/api/meta, /api/series, /api/global, /api/rank, /api/analyze, /api/insights, /api/ai-summary, /api/live/air-quality, ...) against 2 configured endpoint checks
- **Links**: 1 checked, 1 dead

### LangGraph Console

URL https://langgraph-support.vercel.app · repo Soumyadeep143/langgraph-support-agent · screenshots `reports/2026-12-13T19-05-00/shots/langgraph-support-agent`

- **API** (VERIFIED): api health 200, api graph 200, api tickets 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: yes; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 148, 148): read from Soumyadeep143/langgraph-support-agent/TEST_REPORT.md: ## Backend: 148 passed, 92.07% coverage / 148 passed in 6.06s / ## Browser suite: 13 passed, 1 skipped against production / 13 passed (16.9s)
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 44eb261, main 44eb261)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: none
- **Rendering**: client-rendered SPA — 58 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 97, LCP 2.1 s; raw report `reports/2026-12-13T19-05-00/lighthouse/langgraph-support-agent/lighthouse__mobile.json`
- **Documented API routes**: 10 listed in API_INVENTORY.md (/health, /graph, /tools, /tickets, /tickets/{thread_id}, /tickets/{thread_id}/approval, /tickets/{thread_id}/escalate, /auth/login, ...) against 3 configured endpoint checks
- **Links**: 0 checked, 0 dead

### StaySense

URL https://staysense-soumyadeep.vercel.app · repo Soumyadeep143/STAY_SENSE_AI · screenshots `reports/2026-12-13T19-05-00/shots/staysense-ai`

- **API** (VERIFIED): api health 200, api live status (503 by design) 503 (accepted by design, documented as not configured), api search 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 18, 28): read from Soumyadeep143/STAY_SENSE_AI/TEST_REPORT.md: Deployed and measured on the live alias: `4d439e3bd24559c8fa31539727a221b648db0627` (byte-matched to a local build of that commit). Production browser / Repository only on `main`, verified locally against the original adapter serving the production build: the real-place planner, its lodging comparison, / / Production browser tests / `STAYSENSE_TEST_URL=https://staysense-ai-wheat.vercel.app npm test` / 16 passed in 22.8s. Includes 12 requested sizes plu / / Public adapter plus existing core / `cd backend && python -m pytest -q tests/test_catalog_adapter.py tests/test_api.py tests/test_agents.py tests/te
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed af730c8, main af730c8)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: none; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 45 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 100, LCP 1.7 s; raw report `reports/2026-12-13T19-05-00/lighthouse/staysense-ai/lighthouse__mobile.json`
- **Documented API routes**: 3 listed in API_INVENTORY.md (/api/v1/travel/catalog/source, /api/v1/travel/search/advanced, /api/v1/travel/live/status) against 3 configured endpoint checks
- **Links**: 0 checked, 0 dead

### RAG Evidence Dashboard

URL https://rag-evidence.vercel.app · repo Soumyadeep143/rag-evidence-dashboard · screenshots `reports/2026-12-13T19-05-00/shots/rag-evidence`

- **API** (VERIFIED): api health 200, api eval latest 200, api config 200, api corpus 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 48 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 80, 80): read from Soumyadeep143/rag-evidence-dashboard/TEST_REPORT.md: cluster, not a mock). 80 tests. / 80 passed, 2 warnings in 2.57s / 62 passed, 18 skipped in 0.80s / 80 tests in seven files:
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed fc961a8, main fc961a8)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: measured faults
- **Rendering**: client-rendered SPA — 28 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 87, LCP 2.9 s; raw report `reports/2026-12-13T19-05-00/lighthouse/rag-evidence/lighthouse__mobile.json`
- **Documented API routes**: 23 listed in API_INVENTORY.md (/ask, /eval/latest, /eval/run, /corpus, /health, /openai/v1/chat/completions, /config, /collections, ...) against 4 configured endpoint checks
- **Links**: 0 checked, 0 dead

### AgentGuard

URL https://agentguard-soumyadeep.vercel.app · repo Soumyadeep143/agentguard-guardrails · screenshots `reports/2026-12-13T19-05-00/shots/agentguard`

- **API** (VERIFIED): verified on the owner's report, not re-measured here: api pipeline stats reported by the AgentGuard project agent (owner of the credential) (pipeline endpoints answering with the demo key, /api/meta listing operator admin and demo-public scopes, the removed console key returning 401, and a blocked audit row rendering on the live console); api health 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 128, 42): read from Soumyadeep143/agentguard-guardrails/TEST_REPORT.md: 128 passed, 3 warnings in 5.69s / Baseline for comparison: before this pass the same suite was **42 tests, 42 passed**. The / Test Suites: 1 passed, 1 total / Tests: 10 passed, 10 total
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed cb546fa, main cb546fa)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: none; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 86 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 91, LCP 2.7 s; raw report `reports/2026-12-13T19-05-00/lighthouse/agentguard/lighthouse__mobile.json`
- **Documented API routes**: 21 listed in API_INVENTORY.md (/api/guard/analyze, /api/pipeline/run, /api/pipeline/stats, /api/pipeline/runs, /api/events, /api/events/{id}, /api/events/stats, /api/benchmark, ...) against 2 configured endpoint checks
- **Links**: 0 checked, 0 dead

### SkillSnap

URL https://skillsnap-soumyadeep.vercel.app · repo Soumyadeep143/SkillSnap · screenshots `reports/2026-12-13T19-05-00/shots/skillsnap`

- **API** (VERIFIED): api health 200, api evaluation 200, api sample 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: yes; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 12 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 39, 60): read from Soumyadeep143/SkillSnap/TEST_REPORT.md: 39 passed in 1.00s / 60 tests, up from 21 at the baseline. Nothing was removed or skipped. What the / 40 passed (57.2s) / 40 passed (57.2s)
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed 1e73239, main 1e73239)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: measured faults; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 290 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 100, LCP 1.5 s; raw report `reports/2026-12-13T19-05-00/lighthouse/skillsnap/lighthouse__mobile.json`
- **Documented API routes**: 6 listed in API_INVENTORY.md (/api/health, /api/lexicon, /api/analyze, /api/evaluation, /api/sample, /api/openapi.json) against 3 configured endpoint checks
- **Links**: 0 checked, 0 dead

### AI News Dashboard

URL https://ai-news-soumyadeep.vercel.app · repo Soumyadeep143/news_ai · screenshots `reports/2026-12-13T19-05-00/shots/ai-news-dashboard`

- **API** (VERIFIED): api stories 200, api status 200
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: yes; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 25, 33): read from Soumyadeep143/news_ai/TEST_REPORT.md: 25 passed, 3 warnings in 0.63s / 33 passed — 21 layout and workflow tests plus 12 console/failed-request tests / viewport on the coverage ordering. `npx playwright test tests/console.spec.ts --reporter=line` → 12 passed / Backend: `./.venv/bin/python -m pytest -q` -> **56 passed, 5 skipped**. The five skips are the durable-corpus
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed b9bf19c, main b9bf19c)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: none; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 36 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 80, LCP 4.0 s; raw report `reports/2026-12-13T19-05-00/lighthouse/ai-news-dashboard/lighthouse__mobile.json`
- **Documented API routes**: 12 listed in API_INVENTORY.md (/health, /api/stories, /api/stories/{id}, /api/categories, /api/sources, /api/stats, /api/method, /api/eval/clustering, ...) against 2 configured endpoint checks
- **Links**: 30 checked, 0 dead

### TeamOS

URL https://teamos-soumyadeep.vercel.app · repo Soumyadeep143/TeamOS · screenshots `reports/2026-12-13T19-05-00/shots/teamos`

- **API** (none on this URL): no API on this URL by design; probed the usual paths
- **Security** (VERIFIED): document HTTP 200; https: true; hsts: yes; csp: yes; nosniff: yes; referrer: yes; secrets in bundle: none (2 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (12/12): every interactive element at least 24x24 px at all 12 viewports
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (CLAIMED 63, 2): read from Soumyadeep143/TeamOS/TEST_REPORT.md: 63 passed, 14 warnings in 0.89s / Test Files 2 passed (2) / Tests 16 passed (16) / Test Files 4 passed (4)
- **Deployment** (VERIFIED): deployed commit is the latest commit on main (deployed c9d9b23, main c9d9b23)
- **Docs** (not measured): 8/8 required documents present
- **Blocker class**: none; the repository carries a VERIFIED claim of its own
- **Rendering**: client-rendered SPA — 73 characters of text in the raw HTML, 0 h1, 1 script bundles, root shell empty; the served HTML is an empty shell; the page only appears after JavaScript runs
- **Mobile Lighthouse**: performance 99, LCP 1.7 s; raw report `reports/2026-12-13T19-05-00/lighthouse/teamos/lighthouse__mobile.json`
- **Documented API routes**: 24 listed in API_INVENTORY.md (/auth/me, /auth/dev-token, /auth/config, /storage/{id}, /workspace/create, /workspace/join, /workspace/{id}, /workspace/{id}/members, ...) against 0 configured endpoint checks
- **Links**: 0 checked, 0 dead

### Portfolio

URL https://soumyadev-eosin.vercel.app · repo Soumyadeep143/PORTFOLIO · screenshots `reports/2026-12-13T19-05-00/shots/portfolio`

- **API** (none on this URL): no API on this URL by design; probed the usual paths
- **Security** (TESTING): document HTTP 200; https: true; hsts: yes; csp: no; nosniff: no; referrer: no; secrets in bundle: none (7 bundles scanned)
- **Overflow** (12/12): document scrollWidth equals the viewport width at all 12 viewports
- **Console** (12/12 (0 errors)): zero console and page errors at all 12 viewports
- **Requests** (12/12 (0 failed)): no failed requests and no 4xx/5xx responses at any of the 12 viewports
- **Targets** (0/12): 354 interactive elements under 24x24 px across 12 viewports (320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080)
- **Responsive** (VERIFIED): 12/12 overflow-clean, 12/12 console-clean, 12/12 request-clean
- **Tests** (not measured): this harness runs outside the repository and cannot read a project's test suite
- **Tests (claimed)** (not measured): TEST_REPORT.md not readable (HTTP 404)
- **Deployment** (VERIFIED): deployed commit is the last code commit; main is ahead by 1 documentation-only file(s) (deployed 86779dc, main e46569d)
- **Docs** (not measured): 4/8 required documents present; missing PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md, SECURITY_REVIEW.md, ROADMAP.md
- **Blocker class**: measured faults
- **Rendering**: prerendered/static — 12601 characters of text in the raw HTML, 1 h1, 14 script bundles, root shell not an empty root; the served HTML already contains the page content
- **Mobile Lighthouse**: performance 92, LCP 2.6 s; raw report `reports/2026-12-13T19-05-00/lighthouse/portfolio/lighthouse__mobile.json`
- **Links**: 2 checked, 0 dead
