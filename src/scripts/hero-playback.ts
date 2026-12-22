const DWELL_MS = 5_000;
const FADE_MS = 2_000;
const CAPTION_MS = 220;

export class HeroPlayback extends HTMLElement {
  private cleanup?: () => void;

  connectedCallback() {
    const frames = [...this.querySelectorAll<HTMLElement>('[data-hero-frame]')];
    const projects = [...this.querySelectorAll<HTMLElement>('[data-hero-project]')];
    const link = this.querySelector<HTMLAnchorElement>('[data-hero-projects] a');
    const toggle = this.querySelector<HTMLButtonElement>('[data-hero-playback]');
    const toggleLabel = toggle?.querySelector('span');
    if (!link || !toggle || !toggleLabel || frames.length < 2 || frames.length !== projects.length) return;

    const listeners = new AbortController();
    const { signal } = listeners;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    let hoveringLink = false;
    let paused = toggle.hasAttribute('data-paused');
    let current = Math.max(0, frames.findIndex((frame) => frame.hasAttribute('data-current')));
    let shown = current;
    let timer: number | undefined;
    let midpoint: number | undefined;
    let transition: { next: number; background: Animation } | undefined;
    let caption: Animation | undefined;
    let revision = 0;
    const prepared = new Map<number, Promise<boolean>>();
    const failed = new Set<number>();

    const canPlay = () => inView && !hoveringLink && !paused && !document.hidden && !motion.matches &&
      document.activeElement !== link;

    const showProject = (index: number) => {
      projects[shown].setAttribute('aria-hidden', 'true');
      const project = projects[index];
      project.removeAttribute('aria-hidden');
      // The visible identification and the destination change together.
      link.setAttribute('href', project.dataset.projectHref!);
      link.setAttribute('aria-label', project.dataset.projectLabel!);
      shown = index;
      caption?.cancel();
      caption = project.animate([{ transform: 'translateY(4px)' }, { transform: 'none' }], {
        duration: CAPTION_MS,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      });
    };

    const settleTransition = () => {
      if (!transition) return;
      const { next, background } = transition;
      transition = undefined;
      window.clearTimeout(midpoint);
      frames[current].removeAttribute('data-current');
      frames[shown].setAttribute('data-current', '');
      frames[next].removeAttribute('data-entering');
      current = shown;
      background.cancel();
    };

    const prepareFrame = (index: number) => {
      const existing = prepared.get(index);
      if (existing) return existing;

      const frame = frames[index];
      const template = frame.querySelector('template');
      if (template) {
        frame.append(template.content.cloneNode(true));
        template.remove();
      }
      const image = frame.querySelector('img');
      const ready = image?.decode().then(() => true, () => false) ?? Promise.resolve(false);
      prepared.set(index, ready);
      return ready;
    };

    const updateMidpoint = () => {
      if (!transition || shown === transition.next || !canPlay()) return;
      const remaining = FADE_MS / 2 - Number(transition.background.currentTime ?? 0);
      if (remaining <= 1) showProject(transition.next);
      else midpoint = window.setTimeout(updateMidpoint, remaining);
    };

    const finish = () => {
      if (!transition || !canPlay()) return;
      if (shown !== transition.next) showProject(transition.next);
      settleTransition();
      sync();
    };

    const sync = () => {
      const request = ++revision;
      window.clearTimeout(timer);
      window.clearTimeout(midpoint);
      if (!canPlay()) {
        if (motion.matches) settleTransition();
        else transition?.background.pause();
        caption?.cancel();
        return;
      }
      if (transition) {
        if (Number(transition.background.currentTime) >= FADE_MS) {
          finish();
        } else {
          transition.background.play();
          updateMidpoint();
        }
        return;
      }

      let candidate = (current + 1) % frames.length;
      while (candidate !== current && failed.has(candidate)) {
        candidate = (candidate + 1) % frames.length;
      }
      if (candidate === current) return;
      const ready = prepareFrame(candidate);
      timer = window.setTimeout(async () => {
        const decoded = await ready;
        if (request !== revision || !canPlay()) return;
        if (decoded) advance(candidate);
        else {
          failed.add(candidate);
          sync();
        }
      }, DWELL_MS);
    };

    const advance = (next: number) => {
      frames[next].setAttribute('data-entering', '');
      const background = frames[next].animate([
        { opacity: 0, transform: 'scale(1.025)' },
        { opacity: 1, transform: 'none' },
      ], {
        duration: FADE_MS,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'both',
      });
      transition = { next, background };
      updateMidpoint();

      void background.finished.then(() => {
        if (transition?.background === background) finish();
      }, () => {});
    };

    const syncMotion = () => {
      if (motion.matches && document.activeElement === toggle) link.focus({ preventScroll: true });
      toggle.hidden = motion.matches;
      sync();
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio > 0;
      sync();
    }, { threshold: [0, 0.001] });

    observer.observe(this);
    toggle.addEventListener('click', () => {
      paused = !paused;
      toggle.toggleAttribute('data-paused', paused);
      toggleLabel.textContent = paused ? 'Reanudar proyectos destacados' : 'Pausar proyectos destacados';
      sync();
    }, { signal });
    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      hoveringLink = true;
      sync();
    }, { signal });
    link.addEventListener('pointerleave', () => {
      if (!hoveringLink) return;
      hoveringLink = false;
      sync();
    }, { signal });
    link.addEventListener('focus', sync, { signal });
    link.addEventListener('blur', () => queueMicrotask(sync), { signal });
    document.addEventListener('visibilitychange', sync, { signal });
    motion.addEventListener('change', syncMotion, { signal });
    window.addEventListener('pagehide', () => {
      inView = false;
      sync();
    }, { signal });
    window.addEventListener('pageshow', () => {
      observer.unobserve(this);
      observer.observe(this);
    }, { signal });
    syncMotion();

    this.cleanup = () => {
      inView = false;
      settleTransition();
      sync();
      listeners.abort();
      observer.disconnect();
      toggle.hidden = true;
    };
  }

  disconnectedCallback() {
    this.cleanup?.();
  }
}
