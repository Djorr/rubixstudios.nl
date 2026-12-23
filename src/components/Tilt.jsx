import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Tilts its content in 3D towards the mouse on desktop only.
 * On touch screens and reduced-motion devices it renders a completely flat,
 * zero-GPU-layer container so iOS Safari never runs out of compositor memory.
 */
export default function Tilt({ children, className, max = 7 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let raf = 0;
    const set = (rx, ry) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
    };
    const onEnter = () => {
      el.style.willChange = 'transform';
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      set(-y * max, x * max);
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = '';
      el.style.willChange = 'auto';
    };
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.style.transform = '';
      el.style.willChange = 'auto';
    };
  }, [max]);

  return (
    <div ref={ref} className={cn('lg:transition-transform lg:duration-200 lg:ease-out', className)}>
      {children}
    </div>
  );
}
