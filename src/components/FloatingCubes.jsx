import Cube from '@/components/Cube';

const CUBES = [
  { top: '24%', left: '8%', size: 56, float: 'float-a', colors: { top: '#FFD600', front: '#FF0055', right: '#00F0FF' }, spin: true },
  { top: '62%', left: '14%', size: 38, float: 'float-b', colors: { top: '#32CD32', front: '#00F0FF', right: '#FFD600' } },
  { top: '18%', right: '10%', size: 44, float: 'float-c', colors: { top: '#FF0055', front: '#FFD600', right: '#32CD32' }, spin: true },
  { top: '70%', right: '16%', size: 30, float: 'float-a', colors: { top: '#00F0FF', front: '#32CD32', right: '#FF0055' } },
  { top: '40%', left: '3%', size: 26, float: 'float-b', colors: { top: '#FFD600', front: '#FF3366', right: '#00F0FF' } },
  { top: '50%', right: '4%', size: 34, float: 'float-c', colors: { top: '#32CD32', front: '#FF0055', right: '#FFD600' }, spin: true },
];

export default function FloatingCubes({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {CUBES.map((cb, i) => (
        <div key={i} className="absolute opacity-70" style={{ top: cb.top, left: cb.left, right: cb.right }}>
          <Cube size={cb.size} colors={cb.colors} spin={cb.spin} float={cb.float} />
        </div>
      ))}
    </div>
  );
}