import { progressBetween, trackScrollProgress } from './scroll-progress';

const startLine = 0.72;
const desktopEndLine = 0.18;
const stackedTravel = 0.38;

export function initMethodologyMotion(sequence: HTMLElement) {
  const stages = [...sequence.querySelectorAll<HTMLElement>('[data-methodology-stage]')];
  if (!stages.length) return;

  trackScrollProgress(sequence, '--methodology-progress', (viewportTop, viewportHeight) => {
    const bounds = stages.map((stage) => stage.getBoundingClientRect());
    const start = viewportTop + viewportHeight * startLine;

    if (bounds[0].top === bounds[bounds.length - 1].top) {
      return progressBetween(bounds[0].top, start, viewportTop + viewportHeight * desktopEndLine);
    }

    // Each stage gets its own visible segment of the same continuous timeline.
    return bounds.reduce((sum, { top, height }) => {
      const travel = Math.max(1, Math.min(height, viewportHeight * stackedTravel));
      return sum + progressBetween(top, start, start - travel);
    }, 0) / stages.length;
  });
}
