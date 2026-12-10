import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectScrollCenter, type GalleryNavigation } from './project-gallery';

export function pinFeaturedProjects(content: HTMLElement, movePage: (top: number, animate: boolean) => void) {
  const gallery = content.querySelector<HTMLElement>('[data-project-gallery]');
  const track = gallery?.querySelector<HTMLElement>('.gallery-track');
  if (!gallery || !track) return;

  const layout = gsap.matchMedia();
  layout.add('(min-width: 54rem) and (min-height: 42rem)', () => {
    const distance = () => track.scrollWidth - track.clientWidth;
    const slides = Array.from(track.querySelectorAll<HTMLElement>('[data-project-slide]'));
    const last = slides.length - 1;
    if (last < 1 || distance() < 1) return;

    gallery.dataset.scrollGallery = '';
    const position = { step: 0 };
    const travel = gsap.fromTo(position, { step: 0 }, {
      step: last,
      ease: 'none',
      onUpdate: () => {
        const index = Math.min(Math.floor(position.step), last - 1);
        // Each card stays centered for a short stretch of the user's scroll.
        const progress = gsap.utils.clamp(0, 1, (position.step - index - 0.25) / 0.5);
        const eased = progress * progress * (3 - 2 * progress);
        track.scrollLeft = gsap.utils.interpolate(
          projectScrollCenter(track, slides[index]),
          projectScrollCenter(track, slides[index + 1]),
          eased,
        );
      },
      scrollTrigger: {
        trigger: gallery,
        start: 'top 95px',
        end: () => '+=' + distance() * .72,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        refreshPriority: 1,
      },
    });

    const navigate = (event: Event) => {
      const { index, immediate } = (event as CustomEvent<GalleryNavigation>).detail;
      const trigger = travel.scrollTrigger;
      if (!trigger || distance() < 1) return;
      event.preventDefault();
      const top = trigger.start + (trigger.end - trigger.start) * (index / last);
      movePage(top, !immediate);
    };

    track.addEventListener('project-gallery:navigate', navigate);
    return () => {
      track.removeEventListener('project-gallery:navigate', navigate);
      delete gallery.dataset.scrollGallery;
    };
  });

  return () => layout.revert();
}

export function revealHomeSections(content: HTMLElement) {
  const otherProjects = content.querySelectorAll<HTMLElement>('[data-other-project]');
  const projectReveals = gsap.context(() => {}, content);
  ScrollTrigger.batch(otherProjects, {
    start: 'top 92%',
    interval: .12,
    batchMax: 4,
    once: true,
    onEnter: rows => projectReveals.add(() => {
      gsap.fromTo(rows, { y: 28, opacity: .72, '--row-reveal': 0 }, {
        y: 0,
        opacity: 1,
        '--row-reveal': 1,
        stagger: .11,
        duration: .55,
        ease: 'power2.out',
      });
    }),
  });

  content.querySelectorAll('[data-reveal-row]').forEach((row) => {
    gsap.timeline({
      defaults: { ease: 'power1.out' },
      scrollTrigger: { trigger: row, start: 'top 94%', end: 'top 66%', scrub: true },
    })
      .fromTo(row, { '--row-reveal': 0 }, { '--row-reveal': 1, duration: 1 }, 0)
      .fromTo(row.children, { x: (index: number) => index === 0 ? -10 : 12, y: 16 }, {
        x: 0, y: 0, stagger: 0.12, duration: 0.64,
      }, 0.09);
  });

  return () => projectReveals.revert();
}
