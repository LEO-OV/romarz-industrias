import { progressBetween, trackScrollProgress } from './scroll-progress';

const presentationQuery = '(min-width: 56rem) and (min-height: 42rem) and (prefers-reduced-motion: no-preference)';
const minStep = 220;
const maxStep = 300;
const viewportShare = 0.27;
const hysteresis = 30;
const exitShare = 0.95;
const entryViewportShare = 0.62;

export function initServicesMotion(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>('[data-service-stage]');
  const indicator = section.querySelector<HTMLElement>('[data-service-current]');
  const slides = [...section.querySelectorAll<HTMLElement>('[data-service-slide]')];
  const controls = section.querySelector<HTMLElement>('[data-service-controls]');
  const segments = [...section.querySelectorAll<HTMLButtonElement>('[data-service-segment]')];
  if (!stage || !indicator || !controls || slides.length < 2) return;

  const canPin = window.matchMedia(presentationQuery);
  let active = 0;
  let step = minStep;
  let travel = 0;

  const syncSlides = () => {
    slides.forEach((slide, position) => {
      slide.dataset.serviceSlide = position === active ? 'active' : position < active ? 'previous' : 'next';
      slide.inert = travel > 0 && position !== active;
    });
  };

  const measure = () => {
    const hadControlFocus = controls.contains(document.activeElement);
    // Direct links keep their original, individually addressable layout.
    const directLink = slides.some((slide) => window.location.hash === `#${slide.id}`);
    step = Math.round(Math.max(minStep, Math.min(maxStep, window.innerHeight * viewportShare)));
    section.style.setProperty('--service-travel', `${step * (slides.length - 1 + exitShare)}px`);
    section.toggleAttribute('data-services-pinned', canPin.matches && !directLink);
    if (section.hasAttribute('data-services-pinned') && stage.scrollHeight > window.innerHeight + 1) {
      section.removeAttribute('data-services-pinned');
    }
    travel = section.hasAttribute('data-services-pinned') ? section.offsetHeight - stage.offsetHeight : 0;
    controls.inert = !travel;
    syncSlides();
    if (!travel) {
      section.removeAttribute('data-services-presenting');
      if (hadControlFocus) section.focus();
    }
  };

  canPin.addEventListener('change', measure);
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', measure);
  window.addEventListener('hashchange', measure);
  void document.fonts.ready.then(measure);
  measure();

  trackScrollProgress(section, '--service-entry', (viewportTop, viewportHeight) => (
    travel > 0
      ? progressBetween(section.getBoundingClientRect().top, viewportTop + viewportHeight * entryViewportShare, 0)
      : 1
  ), (progress) => {
    section.toggleAttribute('data-services-presenting', travel > 0 && progress === 1);
  });

  trackScrollProgress(section, '--service-progress', () => (
    travel > 0 ? progressBetween(-section.getBoundingClientRect().top, 0, travel) : 0
  ), (progress) => {
    const offset = progress * travel;
    // Use different thresholds in each direction so small reversals keep the current slide.
    const forward = Math.floor((offset - hysteresis) / step);
    const backward = Math.floor((offset + hysteresis) / step);
    const index = Math.max(0, Math.min(slides.length - 1, Math.max(forward, Math.min(active, backward))));
    if (index === active) return;
    const previous = active;
    section.toggleAttribute('data-services-jump', Math.abs(index - previous) > 1);
    active = index;
    syncSlides();
    indicator.textContent = String(index + 1).padStart(2, '0');
    segments[previous]?.removeAttribute('aria-current');
    segments[index]?.setAttribute('aria-current', 'true');
  });

  section.addEventListener('keydown', (event) => {
    if (event.target !== section || event.key !== 'Tab' || event.shiftKey || !travel || !segments[0]) return;
    // Native focus scrolling can advance the sticky scene before the first selection.
    event.preventDefault();
    segments[0].focus({ preventScroll: true });
  });

  controls.addEventListener('focusin', () => {
    const top = section.getBoundingClientRect().top;
    if (travel && top > 0) window.scrollBy({ top, behavior: 'instant' });
  });

  segments.forEach((segment, index) => {
    segment.addEventListener('click', () => {
      if (!travel || index === active) return;

      // Land inside the selected service's range so either scroll direction can resume.
      const target = Math.min(travel, (index + 0.5) * step);
      window.scrollBy({ top: section.getBoundingClientRect().top + target, behavior: 'instant' });
    });
  });
}
