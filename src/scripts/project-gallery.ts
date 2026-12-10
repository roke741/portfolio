export interface GalleryNavigation {
  index: number;
  immediate: boolean;
}

export function projectScrollCenter(track: HTMLElement, slide: HTMLElement) {
  const left = slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2;
  return Math.max(0, Math.min(left, track.scrollWidth - track.clientWidth));
}

export function bindProjectGallery(gallery: HTMLElement) {
  const track = gallery.querySelector<HTMLElement>('.gallery-track');
  const controls = gallery.querySelector<HTMLElement>('[data-gallery-controls]');
  const previous = gallery.querySelector<HTMLButtonElement>('[data-gallery-previous]');
  const next = gallery.querySelector<HTMLButtonElement>('[data-gallery-next]');
  const count = gallery.querySelector<HTMLElement>('[data-gallery-count]');
  const status = gallery.querySelector<HTMLElement>('[data-gallery-status]');
  const slides = Array.from(gallery.querySelectorAll<HTMLElement>('[data-project-slide]'));
  if (!track || !controls || !previous || !next || !count || !status || slides.length < 2) return;

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let current = -1;
  let displayed = -1;
  let pending: number | undefined;
  let announced = 0;
  let frame = 0;
  let settleTimer: number | undefined;

  const center = (index: number) => projectScrollCenter(track, slides[index]);

  const updateControls = (index: number) => {
    if (index === displayed) return;
    displayed = index;
    count.textContent = (index + 1) + ' / ' + slides.length;
    previous.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === slides.length - 1));
  };

  const measureSlide = () => {
    const left = track.scrollLeft;
    const nearest = slides.reduce((closest, _, index) => (
      Math.abs(center(index) - left) < Math.abs(center(closest) - left) ? index : closest
    ), 0);

    if (nearest !== current) {
      current = nearest;
      slides.forEach((slide, index) => {
        slide.dataset.projectPosition = index < current ? 'before' : index > current ? 'after' : 'current';
        if (index === current) slide.setAttribute('aria-current', 'true');
        else slide.removeAttribute('aria-current');
      });
    }
    updateControls(pending ?? current);
  };

  const settle = () => {
    pending = undefined;
    measureSlide();
    if (current === announced) return;
    announced = current;
    const name = slides[current].querySelector('h3')?.textContent?.trim();
    status.textContent = 'Proyecto ' + (current + 1) + ' de ' + slides.length + (name ? '. ' + name : '');
  };

  const goTo = (index: number, immediate = false) => {
    if (index < 0 || index >= slides.length) return;
    const left = center(index);
    pending = index;
    updateControls(index);

    const direction = new CustomEvent<GalleryNavigation>('project-gallery:navigate', {
      cancelable: true,
      detail: { index, immediate },
    });
    if (track.dispatchEvent(direction)) {
      track.scrollTo({ left, behavior: !immediate && motion.matches ? 'smooth' : 'instant' });
    }
    if (Math.abs(track.scrollLeft - left) < 1) settle();
  };

  previous.addEventListener('click', () => goTo((pending ?? current) - 1));
  next.addEventListener('click', () => goTo((pending ?? current) + 1));
  track.addEventListener('keydown', event => {
    if (event.target !== track || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    goTo((pending ?? current) + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  track.addEventListener('focusin', event => {
    const target = event.target;
    if (!gallery.hasAttribute('data-scroll-gallery') || !(target instanceof Element) || !target.matches(':focus-visible')) return;
    const slide = target.closest<HTMLElement>('[data-project-slide]');
    if (slide) goTo(slides.indexOf(slide), true);
  });

  const supportsScrollEnd = 'onscrollend' in window;
  track.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      measureSlide();
    });
    if (!supportsScrollEnd) {
      clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 140);
    }
  }, { passive: true });
  if (supportsScrollEnd) track.addEventListener('scrollend', settle);
  new ResizeObserver(measureSlide).observe(track);
  measureSlide();
  gallery.dataset.galleryReady = '';
  controls.hidden = false;
}
