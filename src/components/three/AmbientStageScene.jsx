import { useEffect, useRef } from 'react';
import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const PALETTE = ['#FF0055', '#1E90FF', '#FFD600', '#00C2A8', '#FF8A00', '#A855F7'];

/**
 * Full-viewport 3D WebGL ambient stage behind the landing page:
 * - Floating beveled 3D micro-cubes in Rubix colours with glowing neon wireframes
 * - 3D depth starfield / energy particles
 * - Scroll-driven camera flight + scroll-velocity rotational boost + mouse 3D parallax
 */
export default function AmbientStageScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = SRGBColorSpace;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';

    const scene = new Scene();
    const camera = new PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0, 16);

    scene.add(new AmbientLight(0xffffff, 0.85));
    const key = new DirectionalLight(0xffffff, 1.6);
    key.position.set(6, 8, 12);
    scene.add(key);

    const lightA = new PointLight(0xff0055, 110, 45);
    lightA.position.set(-10, 5, 8);
    scene.add(lightA);

    const lightB = new PointLight(0x1e90ff, 100, 45);
    lightB.position.set(10, -4, 6);
    scene.add(lightB);

    const lightC = new PointLight(0x00c2a8, 70, 40);
    lightC.position.set(0, -10, 4);
    scene.add(lightC);

    const world = new Group();
    scene.add(world);

    // ---- Floating 3D beveled Rubik's cubes distributed left/right to frame content
    const boxGeo = new RoundedBoxGeometry(1, 1, 1, 2, 0.12);
    const edgeGeo = new EdgesGeometry(boxGeo, 28);
    const darkMat = new MeshStandardMaterial({
      color: '#0D0D1A',
      roughness: 0.25,
      metalness: 0.65,
    });

    const accentMats = PALETTE.map(
      (hex) =>
        new MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.35,
          roughness: 0.28,
          metalness: 0.25,
        })
    );
    const edgeMats = PALETTE.map(
      (hex) =>
        new LineBasicMaterial({
          color: hex,
          transparent: true,
          opacity: 0.55,
        })
    );

    // Deterministic layout along left & right outer margins across vertical scroll depth
    // so 3D cubes frame the page dramatically without sitting directly behind headline/card text.
    const specs = [
      [-9.2, 4.8, -2.5, 1.25, 0],
      [9.4, 3.6, -3.2, 1.4, 1],
      [-8.4, -2.2, -5.2, 0.95, 2],
      [8.8, -3.5, -4.0, 1.15, 3],
      [-11.4, -8.8, -2.4, 1.35, 4],
      [11.2, -10.5, -3.5, 1.25, 5],
      [-10.8, -16.2, -4.2, 1.45, 1],
      [11.0, -17.8, -2.8, 1.1, 0],
      [-11.5, -23.5, -3.0, 1.3, 3],
      [11.3, -25.0, -4.8, 1.4, 2],
      [-10.8, -31.2, -2.8, 1.15, 5],
      [11.1, -33.0, -3.8, 1.35, 0],
      [-11.4, -39.0, -3.4, 1.25, 1],
      [11.0, -40.8, -2.6, 1.2, 4],
      [-7.2, 7.4, -14.5, 0.72, 3],
      [7.6, -13.0, -15.5, 0.75, 2],
      [-7.8, -27.5, -14.5, 0.78, 0],
      [8.0, -36.5, -15.5, 0.72, 5],
    ];

    const cubes = specs.map(([x, y, z, scale, colorIdx], idx) => {
      const group = new Group();
      const mats = [
        accentMats[colorIdx],
        darkMat,
        accentMats[(colorIdx + 2) % PALETTE.length],
        darkMat,
        darkMat,
        accentMats[(colorIdx + 4) % PALETTE.length],
      ];
      const mesh = new Mesh(boxGeo, mats);
      const wire = new LineSegments(edgeGeo, edgeMats[colorIdx]);
      wire.scale.setScalar(1.03);
      group.add(mesh);
      group.add(wire);
      group.position.set(x, y, z);
      group.scale.setScalar(scale);
      group.rotation.set(idx * 0.7, idx * 1.1, idx * 0.4);
      world.add(group);
      return {
        group,
        baseX: x,
        baseY: y,
        baseZ: z,
        speedX: (idx % 2 === 0 ? 1 : -1) * (0.14 + (idx % 5) * 0.04),
        speedY: (idx % 3 === 0 ? -1 : 1) * (0.18 + (idx % 4) * 0.05),
        bobAmp: 0.35 + (idx % 4) * 0.14,
        bobSpeed: 0.65 + (idx % 5) * 0.15,
        phase: idx * 1.3,
      };
    });

    // ---- Glowing 3D particle field spanning the full vertical scroll tunnel
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const paletteColors = PALETTE.map((hex) => new Color(hex));

    for (let i = 0; i < particleCount; i += 1) {
      // Deterministic pseudo-random distribution
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      positions[i * 3] = (r1 - 0.5) * 34;
      positions[i * 3 + 1] = 10 - r2 * 58;
      positions[i * 3 + 2] = -2 - r3 * 22;

      const c = paletteColors[i % paletteColors.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new BufferGeometry();
    pGeo.setAttribute('position', new BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new BufferAttribute(colors, 3));
    const pMat = new PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: AdditiveBlending,
      depthWrite: false,
    });
    const particles = new Points(pGeo, pMat);
    world.add(particles);

    // ---- Scroll + pointer state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollTarget = 0;
    let scrollCurrent = 0;
    let scrollVelocity = 0;

    const readScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    readScroll();
    scrollCurrent = scrollTarget;

    const onScroll = () => readScroll();
    const onPointer = (e) => {
      pointer.tx = e.clientX / window.innerWidth - 0.5;
      pointer.ty = e.clientY / window.innerHeight - 0.5;
    };

    const resize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reduced) renderer.render(scene, camera);
    };
    resize();

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      elapsed += dt;

      const prevScroll = scrollCurrent;
      scrollCurrent += (scrollTarget - scrollCurrent) * Math.min(1, dt * 5.5);
      const instantVel = Math.abs(scrollCurrent - prevScroll) * 60;
      scrollVelocity += (instantVel - scrollVelocity) * Math.min(1, dt * 6);

      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);

      // Fly camera down through the 3D field as the user scrolls
      const travelY = -scrollCurrent * 38;
      camera.position.x = pointer.x * 2.2;
      camera.position.y = travelY - pointer.y * 1.4;
      camera.position.z = 16 - Math.sin(scrollCurrent * Math.PI) * 2.2;
      camera.rotation.z = -pointer.x * 0.05 + Math.sin(scrollCurrent * Math.PI * 2) * 0.03;
      camera.lookAt(pointer.x * 0.5, travelY - 0.3, -4);

      // Keep colored lights riding along the camera viewport
      lightA.position.set(-10 + Math.sin(elapsed * 0.4) * 3, travelY + 5, 8);
      lightB.position.set(10 + Math.cos(elapsed * 0.35) * 3, travelY - 4, 6);
      lightC.position.set(Math.sin(elapsed * 0.25) * 5, travelY - 8, 5);

      const boost = 1 + Math.min(8, scrollVelocity * 18);
      for (let i = 0; i < cubes.length; i += 1) {
        const c = cubes[i];
        c.group.rotation.x += c.speedX * dt * boost;
        c.group.rotation.y += c.speedY * dt * boost;
        c.group.position.y = c.baseY + Math.sin(elapsed * c.bobSpeed + c.phase) * c.bobAmp;
        c.group.position.x = c.baseX + Math.cos(elapsed * 0.4 + c.phase) * 0.28;
      }

      particles.rotation.y = elapsed * 0.015 + scrollCurrent * 0.35;

      renderer.render(scene, camera);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (reduced) {
        renderer.render(scene, camera);
        return;
      }
      if (!raf && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    wake();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', wake);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', wake);
      boxGeo.dispose();
      edgeGeo.dispose();
      darkMat.dispose();
      accentMats.forEach((m) => m.dispose());
      edgeMats.forEach((m) => m.dispose());
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="pointer-events-none fixed inset-0 z-0 opacity-85" aria-hidden="true" />;
}
