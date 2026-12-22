export function trackGlassLight(root: HTMLElement) {
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

  for (const control of root.querySelectorAll<HTMLElement>('[data-glass-light]')) {
    let frame = 0;
    let cursorX = 0;

    control.addEventListener('pointermove', (event) => {
      if (!pointer.matches || event.pointerType !== 'mouse') return;
      cursorX = event.clientX;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const { left, width } = control.getBoundingClientRect();
        const position = width ? Math.max(0, Math.min(1, (cursorX - left) / width)) : 0.5;
        control.style.setProperty('--glass-light-x', `${26 + position * 48}%`);
      });
    }, { passive: true });

    control.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      frame = 0;
    });
  }
}
