import { useRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Interactive spotlight card: casts a cursor-following neon radial glow across the
 * surface and border without triggering React re-renders.
 */
export default function SpotlightCard({ children, className, color = '#FF0055', style, ...rest }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn('spotlight-card relative overflow-hidden', className)}
      style={{ '--spot-color': color, ...style }}
      {...rest}
    >
      <div className="spotlight-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" aria-hidden="true" />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
