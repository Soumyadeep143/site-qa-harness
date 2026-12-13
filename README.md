# site-qa-harness

One harness that measures every deployed project the same way, so the tracker is
built from evidence rather than from what each project says about itself.

```bash
npm install && npx playwright install chromium
npm run qa                                   # all projects, all viewports, Lighthouse both form factors
npm run qa -- --only ecovision,skillsnap     # a subset
npm run qa -- --skip-lighthouse              # fast responsive pass
npm run qa -- --lighthouse-only              # fill in Lighthouse for projects that lack it
npm run qa -- --checks-only                  # repository, deployment and security checks only
npm run qa -- --resume <runId>               # continue a run that was interrupted
```

## What it measures

| Check | How |
| --- | --- |
| Twelve viewports | 320x568, 360x800, 375x812, 390x844, 430x932, 600x960, 768x1024, 1024x768, 1280x800, 1366x768, 1440x900, 1920x1080. Full-page screenshot per viewport. |
| Horizontal overflow | `scrollWidth` vs `innerWidth`, with the offending elements listed |
| Clipped and overlapping controls | every visible interactive element: rects outside the viewport, and pairs overlapping by more than 35% of the smaller element |
| Touch targets | interactive elements under 24x24 CSS px (recorded per viewport) |
| Console and network | console errors, page errors, failed requests, HTTP >= 400 responses |
| Workflow status | configured endpoint checks per project, with latency and expected JSON keys |
| Lighthouse | mobile and desktop, performance, accessibility, best-practices, SEO, plus failing accessibility audits |
| Link crawl | same-origin anchors, up to 30 per project, dead links listed |
| Repo documents | the eight required documents at the repository root, via the GitHub API |
| Deployed vs main | the commit the host serves compared with the latest commit on `main` |
| Security surface | HTTPS, HSTS, CSP, nosniff, referrer policy, and a scan of served JavaScript for key-shaped strings |

## Outputs

Every run writes to `reports/<runId>/`:

- `report.json` — the full machine-readable record
- `tracker.md` — one row per project, his columns, each cell carrying its evidence
- `PRODUCTION_READINESS.md` — P0/P1/P2/API/Security/Responsive/Tests/Deployment with statuses
- `shots/<project>/<project>__<viewport>.png` — full-page screenshots
- `lighthouse/<project>/lighthouse__<mobile|desktop>.json` — raw Lighthouse reports

The same three documents are copied to the repository root so the latest run is
always the one at the top level.

## Honest limits

- Tests, P0, P1 and P2 cannot be measured from outside a repository. They are
  reported as `not measured` rather than inferred from a README. A ROADMAP.md
  makes P0/P1/P2 `declared only`, never `VERIFIED`.
- Lighthouse numbers are a lab measurement on a shared runner; they are
  comparable between runs of this harness, not absolute field data.
- The secret scan looks for known key shapes in served JavaScript. It is not a
  security audit and does not prove the absence of a leak.
- Render free instances sleep, so a cold start can fail an endpoint check; the
  latency in the report makes that visible.

## Visual review of the worst screenshots

Run `2026-12-13T19-05-00`. These notes come from looking at the PNGs, not from the probe, and the probe output does not produce them.

- **AI News at 320x568** (`shots/ai-news-dashboard/ai-news-dashboard__320x568.png`, 320x11798 px): the page is a single column 11,798 px tall, so one feed is about twenty phone screens of scrolling. Images in the list come from the site's own `/api/image` proxy, which returns 404 on every viewport, so cards show broken or missing artwork. No horizontal overflow at any width, which matches the matrix: this project's faults are console errors and failed requests, not layout.
- **EcoVision at 1024x768** (`shots/ecovision/ecovision__1024x768.png`, 1024x6407 px): the hero and country selector render, then several thousand pixels of blank page with one small country card floating in it. Sections below the fold leave their space reserved but paint nothing. The probe's only reported fault at this width is a button overlapping a select by 81%, which is a much smaller symptom than the blank regions.
- **AgentGuard at 320x568** (`shots/agentguard/agentguard__320x568.png`, exactly 320x568 px): the document is the height of the viewport, so the console app shell does not extend past one screen on a phone. Every viewport also logs a 403 from `https://agentguard-api-jokv.onrender.com/api/meta`, the project's own API refusing its own frontend.
