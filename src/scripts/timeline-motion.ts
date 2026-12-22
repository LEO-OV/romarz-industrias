export function initTimeline(section: HTMLElement) {
  const navigation = section.querySelector<HTMLElement>('[data-year-navigation]');
  const tablist = section.querySelector<HTMLElement>('[role="tablist"]');
  const tabs = [...section.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...section.querySelectorAll<HTMLElement>('[data-timeline-year]')];
  const controls = [...section.querySelectorAll<HTMLButtonElement>('[data-year-step]')];
  if (!navigation || !tablist || tabs.length !== panels.length || tabs.length < 2) return;

  let active = -1;
  let selection = 0;
  let resetMotion: (() => void) | undefined;
  const preference = matchMedia('(prefers-reduced-motion: no-preference)');
  const interrupt = () => {
    selection++;
    resetMotion?.();
    resetMotion = undefined;
  };
  preference.addEventListener('change', interrupt);
  window.addEventListener('pagehide', interrupt);

  const select = (index: number, focus = false, control?: HTMLButtonElement) => {
    if (index < 0 || index >= tabs.length) return;
    const tab = tabs[index];
    if (active !== index) {
      const previous = active < 0 ? undefined : tabs[active].querySelector('[data-year-indicator]')?.getBoundingClientRect();
      const direction = Math.sign(index - active);
      const scroll = tablist.scrollLeft;
      interrupt();
      const request = selection;
      active = index;
      tabs.forEach((candidate, position) => {
        const selected = position === active;
        candidate.tabIndex = selected ? 0 : -1;
        candidate.setAttribute('aria-selected', String(selected));
        panels[position].inert = !selected;
        panels[position].tabIndex = selected ? 0 : -1;
        panels[position].toggleAttribute('data-current', selected);
      });
      controls.forEach((button) => {
        const destination = index + Number(button.dataset.yearStep);
        button.setAttribute('aria-disabled', String(destination < 0 || destination >= tabs.length));
      });

      if (previous && preference.matches) {
        void import('./motion').then(({ gsap, motion }) => {
          if (selection !== request || !preference.matches) return;
          const indicator = tab.querySelector('[data-year-indicator]');
          const bounds = indicator?.getBoundingClientRect();
          const panel = panels[index];
          const photo = panel.querySelector('[data-year-photo]');
          const image = photo?.querySelector('img');
          const icon = control?.querySelector('svg');
          const scope = gsap.context(() => {
            if (indicator && bounds && tablist.scrollLeft === scroll) gsap.fromTo(indicator,
              { x: previous.left - bounds.left, scaleX: previous.width / bounds.width },
              { x: 0, scaleX: 1, transformOrigin: 'left', duration: motion.control, ease: motion.ease, clearProps: 'transform,transformOrigin' });
            const scene = gsap.timeline({ defaults: { ease: motion.ease } })
              .fromTo(panel.querySelector('h3'), { opacity: 0.72, y: 12 },
                { opacity: 1, y: 0, duration: motion.control, clearProps: 'transform,opacity' })
              .fromTo(panel.querySelectorAll('li'), { opacity: 0.74, y: 8 },
                { opacity: 1, y: 0, duration: motion.control, stagger: motion.stagger, clearProps: 'transform,opacity' }, 0.06);

            if (photo) {
              const inset = direction > 0 ? 'inset(0 12% 0 0)' : 'inset(0 0 0 12%)';
              scene.fromTo(photo, { opacity: 0.72, clipPath: inset },
                { opacity: 1, clipPath: 'inset(0 0 0 0)', duration: motion.text, clearProps: 'opacity,clipPath' }, 0);
              if (image?.naturalWidth) scene.fromTo(image, { scale: motion.scale },
                { scale: 1, duration: motion.image, clearProps: 'transform' }, 0);
            }
            if (icon) gsap.fromTo(icon, { x: Number(control?.dataset.yearStep) * 3 },
              { x: 0, duration: motion.control, ease: motion.ease, clearProps: 'transform' });
          }, section);
          resetMotion = () => scope.revert();
        }).catch(() => {});
      }
    }

    if (focus) tab.focus({ preventScroll: true });
    const bounds = tablist.getBoundingClientRect();
    const target = tab.getBoundingClientRect();
    tablist.scrollLeft += Math.min(0, target.left - bounds.left) + Math.max(0, target.right - bounds.right);
  };

  panels.forEach((panel, index) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[index].id);
  });
  select(tabs.length - 1);
  section.setAttribute('data-timeline-ready', '');
  navigation.hidden = false;
  select(tabs.length - 1);
  section.addEventListener('focusin', () => {
    if (panels[active]?.matches(':focus-within')) interrupt();
  });
  new ResizeObserver(() => select(active)).observe(tablist);

  tabs.forEach((tab, index) => tab.addEventListener('click', () => select(index)));
  controls.forEach((control) => control.addEventListener('click', () => select(active + Number(control.dataset.yearStep), false, control)));
  tablist.addEventListener('keydown', (event) => {
    const next = { ArrowRight: (active + 1) % tabs.length, ArrowLeft: (active + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next, true);
  });
}
