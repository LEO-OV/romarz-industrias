const pinQuery = '(min-width: 48rem) and (min-height: 40rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const focusThreshold = 12;
const viewportTravel = 1.8;
const maxVerticalTravel = 2_100;

export function initProjectExhibit(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>('[data-project-stage]');
  const viewport = section.querySelector<HTMLElement>('[data-project-window]');
  const track = section.querySelector<HTMLElement>('[data-project-track]');
  if (!stage || !viewport || !track) return;

  const cards = [...track.querySelectorAll<HTMLElement>(':scope > li')];
  if (!cards.length) return;

  const canPin = window.matchMedia(pinQuery);
  let travel = 0;
  let distance = 0;
  let frame = 0;
  let position = 0;
  let centers: number[] = [];
  let cardSpacing = 1;
  let activeIndex = -1;

  const update = () => {
    frame = 0;

    const offset = distance
      ? -section.getBoundingClientRect().top * travel / distance
      : viewport.scrollLeft;
    position = Math.max(0, Math.min(travel, offset));
    if (distance) track.style.setProperty('--project-shift', `${-position}px`);

    // Move the focus point within the visible window from the first card's
    // starting center to the last card's ending center as the track passes it.
    const firstCenter = centers[0];
    const lastCenter = centers[centers.length - 1];
    const progress = travel ? position / travel : 0;
    const focusPoint = firstCenter + position + (lastCenter - travel - firstCenter) * progress;
    const closestIndex = centers.reduce((closest, center, index) => (
      Math.abs(center - focusPoint) < Math.abs(centers[closest] - focusPoint) ? index : closest
    ), 0);

    // Relative distance keeps the nearest card at full size and blends the
    // two approaching cards continuously through the midpoint.
    const closestDistance = Math.abs(centers[closestIndex] - focusPoint);
    cards.forEach((card, index) => {
      const difference = Math.abs(centers[index] - focusPoint) - closestDistance;
      const depth = Math.min(1, Math.max(0, difference - focusThreshold) / cardSpacing);
      card.style.setProperty('--project-depth', depth.toFixed(3));
      if (distance) {
        const offset = Math.max(-1, Math.min(1, (centers[index] - focusPoint) / cardSpacing));
        card.style.setProperty('--project-photo-offset', offset.toFixed(3));
      }
    });

    if (closestIndex === activeIndex) return;
    if (activeIndex !== -1 && position > 0 && position < travel) {
      const advantage = Math.abs(centers[activeIndex] - focusPoint) - Math.abs(centers[closestIndex] - focusPoint);
      if (advantage < focusThreshold) return;
    }

    cards[activeIndex]?.removeAttribute('data-project-active');
    cards[closestIndex].setAttribute('data-project-active', '');
    activeIndex = closestIndex;
  };

  const scheduleUpdate = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  const measure = () => {
    travel = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const nextDistance = canPin.matches
      ? Math.min(travel, Math.round(window.innerHeight * viewportTravel), maxVerticalTravel)
      : 0;

    if (nextDistance && !distance) viewport.scrollLeft = 0;
    distance = nextDistance;
    section.toggleAttribute('data-project-pinned', distance > 0);
    section.style.setProperty('--project-distance', `${distance}px`);

    // At larger text sizes, keep the native gallery if the pinned layout cannot fit.
    if (distance) {
      const stageHeight = stage.getBoundingClientRect().height;
      if (stageHeight > window.innerHeight + 1) {
        distance = 0;
        section.removeAttribute('data-project-pinned');
      } else {
        section.style.setProperty('--project-stage-height', `${stageHeight}px`);
      }
    }

    const trackLeft = track.getBoundingClientRect().left;
    centers = cards.map((card) => {
      const { left, width } = card.getBoundingClientRect();
      return left - trackLeft + width / 2;
    });
    const centerSpan = centers[centers.length - 1] - centers[0];
    cardSpacing = Math.max(1, centerSpan / Math.max(1, centers.length - 1) - focusThreshold);
    cancelAnimationFrame(frame);
    update();
    section.setAttribute('data-project-enhanced', '');
  };

  track.addEventListener('focusin', (event) => {
    if (!distance || !(event.target instanceof HTMLElement) || !event.target.matches(':focus-visible')) return;

    const card = event.target.getBoundingClientRect();
    const bounds = viewport.getBoundingClientRect();
    const edge = 6;
    const adjustment = card.left < bounds.left + edge
      ? card.left - bounds.left - edge
      : Math.max(0, card.right - bounds.right + edge);

    if (Math.abs(adjustment) < 1) return;

    const horizontalTarget = Math.max(0, Math.min(travel, position + adjustment));
    const target = horizontalTarget * distance / travel;
    // The focused card remains visible by moving along the same vertical path.
    window.scrollBy({ top: section.getBoundingClientRect().top + target, behavior: 'instant' });
    cancelAnimationFrame(frame);
    update();
  });

  let observedWidth = 0;
  const observer = new ResizeObserver(([entry]) => {
    if (entry.contentRect.width === observedWidth) return;

    observedWidth = entry.contentRect.width;
    measure();
  });
  observer.observe(viewport);
  canPin.addEventListener('change', measure);
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', measure);
  window.addEventListener('scroll', () => {
    if (distance) scheduleUpdate();
  }, { passive: true });
  viewport.addEventListener('scroll', () => {
    if (!distance) scheduleUpdate();
  }, { passive: true });
  void document.fonts.ready.then(measure);
  measure();
}
