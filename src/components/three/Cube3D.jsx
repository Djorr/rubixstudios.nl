import { lazy, Suspense, useEffect, useState } from 'react';

// three.js is only downloaded when this actually renders (desktop with a mouse).
const RubixCubeScene = lazy(() => import('@/components/three/RubixCubeScene'));

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * The 3D cube, for large screens with a fine pointer only. Phones and tablets render
 * nothing here: WebGL plus the page's other effects is too heavy for iOS Safari.
 */
export default function Cube3D({ mode, face, className }) {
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
    <Suspense fallback={<div className={className} aria-hidden="true" />}>
      <RubixCubeScene mode={mode} face={face} className={className} />
    </Suspense>
  );
}
