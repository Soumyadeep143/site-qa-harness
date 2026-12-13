// Runs inside the page. Returns only measurable facts.
export const probe = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const docW = document.documentElement.scrollWidth;
  const bodyW = document.body ? document.body.scrollWidth : 0;

  const describe = (el) => ({
    tag: el.tagName.toLowerCase(),
    cls: typeof el.className === "string" ? el.className.slice(0, 70) : "",
    text: (el.innerText || el.getAttribute("aria-label") || "").replace(/\s+/g, " ").slice(0, 60),
    rect: (() => {
      const r = el.getBoundingClientRect();
      return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) };
    })(),
  });

  const all = [...document.querySelectorAll("body *")];
  const wide = all
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 2 || r.left < -2);
    })
    .slice(0, 8)
    .map(describe);

  const interactive = [...document.querySelectorAll('a,button,input,select,textarea,[role="button"],[tabindex]:not([tabindex="-1"])')].filter((el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && s.display !== "none" && s.opacity !== "0";
  });

  const clipped = interactive
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.right > vw + 2 || r.left < -2;
    })
    .slice(0, 8)
    .map(describe);

  const overlaps = [];
  for (let i = 0; i < interactive.length && overlaps.length < 8; i += 1) {
    for (let j = i + 1; j < interactive.length && overlaps.length < 8; j += 1) {
      const a = interactive[i];
      const b = interactive[j];
      if (a.contains(b) || b.contains(a)) continue;
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      if (ra.bottom < 0 || rb.bottom < 0 || ra.top > vh * 4 || rb.top > vh * 4) continue;
      const ox = Math.max(0, Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left));
      const oy = Math.max(0, Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top));
      const area = ox * oy;
      const minArea = Math.min(ra.width * ra.height, rb.width * rb.height);
      if (area > 220 && area > 0.35 * minArea) {
        overlaps.push({ a: describe(a), b: describe(b), overlapPct: Math.round((area / minArea) * 100) });
      }
    }
  }

  const images = [...document.images].map((img) => {
    const r = img.getBoundingClientRect();
    return {
      src: (img.currentSrc || img.src || "").slice(0, 160),
      natural: [img.naturalWidth, img.naturalHeight],
      displayed: [Math.round(r.width), Math.round(r.height)],
      loading: img.loading || "",
    };
  });

  const animatedElements = all.filter((el) => {
    const s = getComputedStyle(el);
    return s.animationName !== "none" || (s.transitionDuration && s.transitionDuration !== "0s" && s.transitionDuration !== "0s, 0s");
  }).length;

  const smallTargets = interactive
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width < 24 || r.height < 24;
    })
    .slice(0, 8)
    .map(describe);

  return {
    viewport: { width: vw, height: vh },
    smallTargets,
    smallTargetCount: interactive.filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width < 24 || r.height < 24;
    }).length,
    scrollWidth: Math.max(docW, bodyW),
    overflow: Math.max(docW, bodyW) > vw + 1,
    wide,
    interactiveCount: interactive.length,
    clipped,
    overlaps,
    images,
    runningAnimations: document.getAnimations ? document.getAnimations().length : 0,
    animatedElements,
    documentHeight: Math.max(document.body ? document.body.scrollHeight : 0, document.documentElement.scrollHeight),
    h1: [...document.querySelectorAll("h1")].map((el) => el.innerText.trim().slice(0, 120)),
    title: document.title,
  };
};

export const reducedMotionProbe = () => (document.getAnimations ? document.getAnimations().length : 0);
