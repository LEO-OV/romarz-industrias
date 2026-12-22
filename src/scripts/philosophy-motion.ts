import { progressBetween, trackScrollProgress } from './scroll-progress';

const startLine = 0.9;
const endLine = 0.25;

export function initPhilosophyMotion(section: HTMLElement) {
  const panels = section.querySelectorAll<HTMLElement>('[data-philosophy-panel]');

  for (const panel of panels) {
    trackScrollProgress(panel, '--philosophy-progress', (viewportTop, viewportHeight) => {
      const { top } = panel.getBoundingClientRect();
      return progressBetween(top, viewportTop + viewportHeight * startLine, viewportTop + viewportHeight * endLine);
    });
  }

  // CSS applies the scrub only when motion is allowed.
  section.setAttribute('data-philosophy-motion', '');
}
