import { gsap, ScrollTrigger, motion } from './motion';

const entry = {
  text: 1,
  image: 1.35,
  stagger: 0.12,
  ease: 'power2.out',
} as const;

export function initReveals(root: HTMLElement) {
  const media = gsap.matchMedia();
  const seen = new WeakSet<Element>();

  media.add(motion.preference, () => {
    const listeners = new AbortController();
    const targets = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
    const viewportBottom = document.documentElement.clientHeight;

    for (const element of targets) {
      if (seen.has(element) || !element.getClientRects().length) continue;
      // If the viewer has already reached this block, leave it fully visible.
      if (element.getBoundingClientRect().top <= viewportBottom || element.matches(':focus-within')) {
        seen.add(element);
        continue;
      }

      const kind = element.dataset.reveal;
      const visual = element.querySelector<HTMLElement>('[data-reveal-visual]');
      const image = kind === 'photo' ? element.querySelector('img') : null;
      const tween = gsap.timeline({ paused: true, defaults: { ease: entry.ease } });

      if (kind === 'heading' && visual) {
        gsap.set(element, { clipPath: 'inset(0 -2% 0 -2%)' });
        gsap.set(visual, { yPercent: 105, opacity: 0.25 });
        tween.to(visual, {
          yPercent: 0, opacity: 1, duration: entry.text, clearProps: 'transform,opacity',
        }).set(element, { clearProps: 'clipPath' });

        const trace = element.closest('[data-reveal-trace]');
        if (trace) {
          gsap.set(trace, { '--reveal-trace': 0 });
          tween.to(trace, { '--reveal-trace': 1, duration: entry.text, clearProps: '--reveal-trace' }, 0);
        }
      } else if (kind === 'media' || kind === 'photo') {
        gsap.set(element, { clipPath: 'inset(50% 0 0 0)', opacity: 0.62 });
        tween.to(element, {
          clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: entry.image, clearProps: 'clipPath,opacity',
        });
        if (visual) {
          gsap.set(visual, { scale: motion.scale });
          tween.to(visual, { scale: 1, duration: entry.image, clearProps: 'transform' }, 0);
        }
      } else {
        const items = element.querySelectorAll('[data-reveal-item]');
        const content = items.length ? items : element;
        gsap.set(content, { opacity: 0.45, y: motion.offset });
        tween.to(content, {
          opacity: 1, y: 0, duration: entry.text, stagger: entry.stagger, clearProps: 'transform,opacity',
        });
      }

      const finish = () => {
        seen.add(element);
        tween.progress(1).pause();
      };

      ScrollTrigger.create({
        trigger: element,
        start: 'top bottom',
        once: true,
        onEnter() {
          if (seen.has(element)) return;
          if (element.getBoundingClientRect().bottom <= 0 || (image && (!image.complete || !image.naturalWidth))) {
            finish();
            return;
          }

          seen.add(element);
          tween.play();
        },
        onLeave: finish,
        onEnterBack: finish,
      });

      element.addEventListener('focusin', finish, { once: true, signal: listeners.signal });
    }

    return () => listeners.abort();
  });

  return () => media.revert();
}
