import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let pluginRegistered = false;

function ensureScrollTrigger() {
  if (pluginRegistered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  pluginRegistered = true;
}

/**
 * Progressive scroll-triggered section glide with `gsap.context()` cleanup
 * and strict `prefers-reduced-motion` + jsdom safety. Keeps opacity visible
 * so un-scrolled captures, anchor jumps, and print/fullPage views never hide content.
 */
export function useGsapReveal(scopeRef, selector = '[data-reveal]') {
  useGSAP(
    () => {
      if (typeof window === 'undefined' || !scopeRef.current) return;
      if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

      ensureScrollTrigger();

      const targets = gsap.utils.toArray(selector, scopeRef.current);
      if (!targets.length) return;

      gsap.from(targets, {
        y: 16,
        duration: 0.48,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: scopeRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: scopeRef },
  );
}
