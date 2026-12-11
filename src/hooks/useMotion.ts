import { useEffect, useRef, useState } from 'react';

/** Tracks normalized page scroll progress from 0 to 1. */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(pct);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return progress;
}

/** Observes [data-reveal] elements and adds .is-visible reliably without leaving elements hidden. */
export function useScrollReveal(deps: unknown[] = []) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!elements.length) return;

    const revealIfInView = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80) {
        el.classList.add('is-visible');
        return true;
      }
      return false;
    };

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );

    elements.forEach((el) => {
      if (!revealIfInView(el)) {
        observer.observe(el);
      }
    });

    // Safety fallback so fast scrolling or tall sections never remain invisible
    const fallbackTimer = window.setTimeout(() => {
      elements.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= window.innerHeight + 400) {
          el.classList.add('is-visible');
        }
      });
    }, 1000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Animates a numeric value from 0 to target when the element enters the viewport. */
export function useCountUp(target: number, decimals = 0, durationMs = 1100) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState(target);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const startAnim = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setValue(0);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / durationMs);
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setValue(Number((target * eased).toFixed(decimals)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnim();
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, decimals, durationMs]);

  return { ref, value };
}
