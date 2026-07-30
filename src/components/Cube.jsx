import { cn } from '@/lib/utils';

export default function Cube({ size = 80, colors = {}, className, spin = false, float = null }) {
  const half = size / 2;
  const c = {
    top: colors.top || '#FFD600',
    front: colors.front || '#FF0055',
    back: colors.back || '#1a0a1e',
    right: colors.right || '#00F0FF',
    left: colors.left || '#FF3366',
    bottom: colors.bottom || '#0a0a0a',
  };
  const face = { position: 'absolute', width: size, height: size, borderRadius: 6 };
  return (
    <div className={cn('css-cube-wrapper', float, className)} style={{ width: size, height: size }}>
      <div className={cn('css-cube', spin && 'cube-spin')}>
        <div style={{ ...face, background: c.top, transform: `rotateX(90deg) translateZ(${half}px)` }} />
        <div style={{ ...face, background: c.front, transform: `translateZ(${half}px)` }} />
        <div style={{ ...face, background: c.back, transform: `rotateY(180deg) translateZ(${half}px)` }} />
        <div style={{ ...face, background: c.right, transform: `rotateY(90deg) translateZ(${half}px)` }} />
        <div style={{ ...face, background: c.left, transform: `rotateY(-90deg) translateZ(${half}px)` }} />
        <div style={{ ...face, background: c.bottom, transform: `rotateX(-90deg) translateZ(${half}px)` }} />
      </div>
    </div>
  );
}