import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useFadeUp — animates elements with class .fade-up when they enter the viewport.
 * Usage: const ref = useFadeUp(); then <section ref={ref}>
 */
export function useFadeUp(options = {}) {
  const ref = useRef(null);
  const {
    y = 40,
    duration = 0.85,
    stagger = 0.1,
    delay = 0,
    selector = '.fade-up',
    start = 'top 85%',
  } = options;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets = ref.current?.querySelectorAll(selector);
      if (!targets?.length) return;

      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start,
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * useParallax — subtle parallax on a container element.
 */
export function useParallax(speed = 0.3) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        yPercent: speed * 30,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * useRevealLine — horizontal reveal animation for headings.
 */
export function useRevealLine() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = ref.current?.querySelectorAll('.reveal-line');
      if (!lines?.length) return;

      gsap.fromTo(
        lines,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1,
          stagger: 0.06,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * useHeroGsap — entrance animation for hero section.
 */
export function useHeroGsap() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6 })
        .from('.hero-title', { y: 50, opacity: 0, duration: 1, stagger: 0.05 }, '-=0.3')
        .from('.hero-sub', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.hero-cta', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .from('.hero-visual', { scale: 1.05, opacity: 0, duration: 1.2 }, '-=1');
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

export { gsap, ScrollTrigger };
