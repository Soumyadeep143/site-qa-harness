const MAX_LINKS = 30;
const TIMEOUT = 20000;

export async function crawlLinks(page, baseUrl) {
  const origin = new URL(baseUrl).origin;
  let hrefs = [];
  try {
    hrefs = await page.evaluate((originValue) => {
      const anchors = [...document.querySelectorAll("a[href]")];
      const urls = anchors
        .map((anchor) => {
          try {
            return new URL(anchor.getAttribute("href"), document.baseURI).href;
          } catch {
            return null;
          }
        })
        .filter(Boolean)
        .filter((url) => url.startsWith(originValue))
        .filter((url) => !url.includes("#"));
      return [...new Set(urls)];
    }, origin);
  } catch (error) {
    return { ok: false, error: String(error.message).slice(0, 200), links: [] };
  }

  const sample = hrefs.slice(0, MAX_LINKS);
  const results = [];
  for (const url of sample) {
    try {
      const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(TIMEOUT) });
      results.push({ url, status: response.status, ok: response.ok });
    } catch (error) {
      results.push({ url, status: null, ok: false, error: String(error.message).slice(0, 120) });
    }
  }

  const dead = results.filter((item) => !item.ok);
  return {
    ok: true,
    discovered: hrefs.length,
    checked: results.length,
    dead: dead.length,
    deadLinks: dead.slice(0, 12),
    links: results,
  };
}
