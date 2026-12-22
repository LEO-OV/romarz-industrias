import { progressBetween, trackScrollProgress } from './scroll-progress';

const entryStart = 0.88;
const entryEnd = 0.15;

export function initContactMotion(section: HTMLElement) {
  trackScrollProgress(section, '--contact-entry', (viewportTop, viewportHeight) => {
    const { top } = section.getBoundingClientRect();
    return progressBetween(top, viewportTop + viewportHeight * entryStart, viewportTop + viewportHeight * entryEnd);
  });
}
