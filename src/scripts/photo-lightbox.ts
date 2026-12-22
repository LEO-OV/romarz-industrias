type Point = { x: number; y: number };
type Photo = { trigger: HTMLAnchorElement; image: HTMLImageElement };
const limit = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function initPhotoLightbox(dialog: HTMLDialogElement) {
  const viewport = dialog.querySelector<HTMLElement>('[data-photo-viewport]');
  const display = dialog.querySelector<HTMLImageElement>('[data-photo-display]');
  const title = dialog.querySelector<HTMLElement>('[data-photo-title]');
  const details = dialog.querySelector<HTMLElement>('[data-photo-details]');
  const project = dialog.querySelector<HTMLAnchorElement>('[data-photo-project-link]');
  const count = dialog.querySelector<HTMLElement>('[data-photo-count]');
  const error = dialog.querySelector<HTMLElement>('[data-photo-error]');
  const plane = dialog.querySelector<HTMLButtonElement>('[data-photo-action="toggle"]');
  const closeButton = dialog.querySelector<HTMLButtonElement>('[data-photo-action="close"]');
  if (!viewport || !display || !title || !count || !error || !plane || !closeButton || !dialog.showModal) return;

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let photos: Photo[] = [];
  let index = 0;
  let opener: HTMLAnchorElement | undefined;
  let sequence = 0;
  let transition: ViewTransition | undefined;
  let changing = false;
  let scale = 1;
  let translation = { x: 0, y: 0 };
  const pointers = new Map<number, Point>();
  let origin: Point | undefined;
  let last: Point | undefined;
  let pinchDistance = 0;
  let dragged = false;

  const action = (name: string) => dialog.querySelector<HTMLButtonElement>(`[data-photo-action="${name}"]`);
  const setUnavailable = (name: string, unavailable: boolean) => {
    action(name)?.setAttribute('aria-disabled', String(unavailable));
  };

  const paintZoom = () => {
    const maxX = Math.max(0, (display.offsetWidth * scale - viewport.clientWidth) / 2);
    const maxY = Math.max(0, (display.offsetHeight * scale - viewport.clientHeight) / 2);
    translation = {
      x: limit(translation.x, -maxX, maxX),
      y: limit(translation.y, -maxY, maxY),
    };
    display.style.setProperty('--photo-scale', String(scale));
    display.style.setProperty('--photo-x', `${translation.x}px`);
    display.style.setProperty('--photo-y', `${translation.y}px`);
    viewport.toggleAttribute('data-zoomed', scale > 1);
    plane.setAttribute('aria-label', scale > 1 ? 'Restablecer ampliación' : 'Acercar fotografía');
    setUnavailable('in', scale >= 4);
    setUnavailable('out', scale <= 1);
  };

  const zoom = (value: number) => {
    scale = limit(value, 1, 4);
    if (scale === 1) translation = { x: 0, y: 0 };
    paintZoom();
  };

  const show = (position: number) => {
    index = (position + photos.length) % photos.length;
    const { trigger, image } = photos[index];
    const request = ++sequence;
    const name = trigger.dataset.photoTitle || 'Fotografía de proyecto';
    const preview = image.currentSrc || image.src;
    title.textContent = name;
    if (details) {
      details.textContent = [trigger.dataset.photoClient, trigger.dataset.photoFacts].filter(Boolean).join(' · ');
      details.hidden = !details.textContent;
    }
    if (project) {
      const href = trigger.dataset.photoProject;
      project.hidden = !href;
      if (href) project.href = href;
      else project.removeAttribute('href');
    }
    count.textContent = `${index + 1} de ${photos.length}`;
    display.alt = name;
    error.hidden = true;
    display.hidden = false;
    zoom(1);
    display.src = preview || trigger.href;
    setUnavailable('previous', photos.length < 2);
    setUnavailable('next', photos.length < 2);

    if (trigger.href === display.src) return;
    const large = new Image();
    large.decoding = 'async';
    large.src = trigger.href;
    void large.decode().then(() => {
      if (request !== sequence || !dialog.open) return;
      display.src = large.src;
      paintZoom();
    }, () => {
      if (request === sequence && display.complete && !display.naturalWidth) error.hidden = false;
    });
  };

  const swap = (from: HTMLElement, to: HTMLElement, update: () => void) => {
    const bounds = from.getBoundingClientRect();
    if (!motion.matches || !document.startViewTransition || !bounds.width ||
        bounds.bottom <= 0 || bounds.top >= innerHeight ||
        bounds.right <= 0 || bounds.left >= innerWidth) {
      update();
      return;
    }

    transition?.skipTransition();
    changing = true;
    from.style.viewTransitionName = 'romarz-photo';
    document.documentElement.setAttribute('data-photo-transition', '');
    const current = document.startViewTransition(() => {
      from.style.removeProperty('view-transition-name');
      update();
      to.style.viewTransitionName = 'romarz-photo';
    });
    transition = current;
    void current.ready.catch(() => {});
    void current.finished.finally(() => {
      if (transition !== current) return;
      from.style.removeProperty('view-transition-name');
      to.style.removeProperty('view-transition-name');
      document.documentElement.removeAttribute('data-photo-transition');
      transition = undefined;
      changing = false;
    }).catch(() => {});
    void current.updateCallbackDone.then(() => {
      if (transition === current) changing = false;
    }, () => {});
  };

  const dismiss = () => {
    if (!dialog.open || changing) return;
    transition?.skipTransition();
    const thumb = photos[index]?.image;
    const update = () => {
      ++sequence;
      dialog.close();
      display.removeAttribute('src');
      pointers.clear();
      opener?.focus({ preventScroll: true });
    };
    if (thumb && photos[index].trigger === opener && scale === 1) swap(display, thumb, update);
    else update();
  };

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ||
        !(event.target instanceof Element)) return;
    const trigger = event.target.closest<HTMLAnchorElement>('a[data-photo-open]');
    if (!trigger || dialog.open || changing) return;
    const group = trigger.closest('[data-photo-gallery]');
    const links = group ? [...group.querySelectorAll<HTMLAnchorElement>('a[data-photo-open]')] : [trigger];
    photos = links.flatMap((link) => {
      const image = link.closest('article, figure')?.querySelector('img');
      return image ? [{ trigger: link, image }] : [];
    });
    const position = photos.findIndex((photo) => photo.trigger === trigger);
    if (position === -1) return;

    event.preventDefault();
    opener = trigger;
    swap(photos[position].image, display, () => {
      dialog.showModal();
      show(position);
      closeButton.focus({ preventScroll: true });
    });
  });

  display.addEventListener('load', () => {
    error.hidden = true;
    paintZoom();
  });
  display.addEventListener('error', () => { if (dialog.open) error.hidden = false; });
  window.addEventListener('resize', () => { if (dialog.open) paintZoom(); }, { passive: true });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    dismiss();
  });

  const movePhoto = (offset: number) => {
    if (photos.length > 1) {
      transition?.skipTransition();
      show(index + offset);
    }
  };

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dismiss();
      return;
    }
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLElement>('[data-photo-action]');
    if (button?.getAttribute('aria-disabled') === 'true') return;
    switch (button?.dataset.photoAction) {
      case 'close': dismiss(); break;
      case 'previous': movePhoto(-1); break;
      case 'next': movePhoto(1); break;
      case 'in': zoom(scale + 0.75); break;
      case 'out': zoom(scale - 0.75); break;
      case 'toggle':
        if (!dragged || event.detail === 0) zoom(scale > 1 ? 1 : 2);
        dragged = false;
        break;
    }
  });

  dialog.addEventListener('keydown', (event) => {
    const offset = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!offset) return;
    if (scale > 1) {
      translation.x -= offset[0] * 56;
      translation.y -= offset[1] * 56;
      paintZoom();
    } else if (offset[0]) {
      movePhoto(offset[0]);
    } else return;
    event.preventDefault();
  });

  const distanceBetweenPointers = () => {
    const [first, second] = pointers.values();
    return second ? Math.hypot(second.x - first.x, second.y - first.y) : 0;
  };

  viewport.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || pointers.size >= 2) return;
    const point = { x: event.clientX, y: event.clientY };
    pointers.set(event.pointerId, point);
    plane.setPointerCapture(event.pointerId);
    if (pointers.size === 1) {
      origin = point;
      last = point;
      dragged = false;
    } else {
      pinchDistance = distanceBetweenPointers();
      dragged = true;
    }
  });

  viewport.addEventListener('pointermove', (event) => {
    if (!pointers.has(event.pointerId)) return;
    const point = { x: event.clientX, y: event.clientY };
    pointers.set(event.pointerId, point);
    if (pointers.size === 2) {
      const distance = distanceBetweenPointers();
      if (pinchDistance && distance) zoom(scale * distance / pinchDistance);
      pinchDistance = distance;
    } else if (origin && last) {
      dragged ||= Math.hypot(point.x - origin.x, point.y - origin.y) > 8;
      if (scale > 1 && dragged) {
        translation.x += point.x - last.x;
        translation.y += point.y - last.y;
        paintZoom();
      }
      last = point;
    }
  });

  const finishPointer = (event: PointerEvent) => {
    if (!pointers.delete(event.pointerId)) return;
    if (pointers.size) {
      last = pointers.values().next().value;
      origin = last;
      return;
    }
    if (event.type === 'pointerup' && !pinchDistance && scale === 1 && origin) {
      const dx = event.clientX - origin.x;
      const dy = event.clientY - origin.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        dragged = true;
        movePhoto(dx < 0 ? 1 : -1);
      }
    }
    pinchDistance = 0;
    origin = undefined;
    last = undefined;
  };

  viewport.addEventListener('pointerup', finishPointer);
  viewport.addEventListener('pointercancel', finishPointer);
  viewport.addEventListener('lostpointercapture', finishPointer);
}
