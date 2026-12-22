type MeasureProgress = (viewportTop: number, viewportHeight: number) => number;

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const targets: {
  element: HTMLElement;
  property: string;
  measure: MeasureProgress;
  onProgress?: (progress: number) => void;
  previous?: string;
}[] = [];
let frame = 0;
let viewportTop = 0;
let viewportHeight = 1;

export function progressBetween(value: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (value - start) / (end - start)));
}

function update() {
  frame = 0;
  // Read all geometry before updating any styles.
  const progress = targets.map(({ measure }) => measure(viewportTop, viewportHeight).toFixed(4));
  targets.forEach((target, index) => {
    const value = progress[index];
    if (value === target.previous) return;
    target.element.style.setProperty(target.property, value);
    target.previous = value;
    target.onProgress?.(Number(value));
  });
}

function scheduleUpdate() {
  if (motion.matches && !frame) frame = requestAnimationFrame(update);
}

function measureViewport() {
  viewportTop = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  viewportHeight = Math.max(1, window.innerHeight - viewportTop);
  scheduleUpdate();
}

function syncMotion() {
  if (motion.matches) {
    measureViewport();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
  } else {
    cancelAnimationFrame(frame);
    frame = 0;
    window.removeEventListener('scroll', scheduleUpdate);
  }
}

export function trackScrollProgress(
  element: HTMLElement, property: string, measure: MeasureProgress, onProgress?: (progress: number) => void,
) {
  if (targets.length === 0) {
    motion.addEventListener('change', syncMotion);
    window.addEventListener('resize', measureViewport);
    window.addEventListener('pageshow', measureViewport);
    void document.fonts.ready.then(scheduleUpdate);
    syncMotion();
  }

  targets.push({ element, property, measure, onProgress });
  scheduleUpdate();
}
