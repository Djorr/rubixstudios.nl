import { lazy, Suspense, useEffect, useState } from 'react';

const AmbientStageScene = lazy(() => import('@/components/three/AmbientStageScene'));

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Lazy-loaded desktop WebGL 3D floating-cube field that glides with page scroll. */
export default function AmbientStage3D() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const update = () => setEnabled(mq.matches && supportsWebGL());
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (!enabled) return null;
  return (
    <Suspense fallback={null}>
      <AmbientStageScene />
    </Suspense>
  );
}
