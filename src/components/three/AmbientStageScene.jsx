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

    // ---- Floating 3D beveled Rubik's cubes in calm matte-obsidian studio lighting
    // Positioned strictly along outer cinematic margins & deep parallax background
    const boxGeo = new RoundedBoxGeometry(1, 1, 1, 2, 0.14);
    const edgeGeo = new EdgesGeometry(boxGeo, 28);
    const darkMat = new MeshStandardMaterial({
      color: '#11121E',
      roughness: 0.42,
      metalness: 0.62,
    });

    const accentMats = PALETTE.map(
      (hex) =>
        new MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.14,
          roughness: 0.44,
          metalness: 0.28,
        })
    );
    const edgeMats = PALETTE.map(
      (hex) =>
        new LineBasicMaterial({
          color: hex,
          transparent: true,
          opacity: 0.26,
        })
    );

    // Restrained outer framing cubes so center copy stays 100% calm and legible
    const specs = [
      [-12.2, 5.4, -3.4, 1.15, 0],
      [12.2, 4.2, -3.8, 1.25, 1],
      [-12.2, -2.6, -5.8, 0.9, 2],
      [12.4, -3.8, -4.8, 1.05, 3],
      [-12.6, -9.5, -3.4, 1.25, 4],
      [12.6, -11.2, -4.2, 1.18, 5],
      [-11.6, -17.5, -4.6, 1.32, 1],
      [11.8, -19.0, -3.6, 1.02, 0],
      [-12.2, -25.2, -3.8, 1.22, 3],
      [12.0, -26.8, -5.0, 1.3, 2],
      [-11.6, -33.2, -3.8, 1.08, 5],
      [11.9, -34.8, -4.4, 1.24, 0],
      [-12.2, -40.8, -4.0, 1.16, 1],
      [11.8, -42.4, -3.6, 1.12, 4],
    ];

    const cubes = specs.map(([x, y, z, scale, colorIdx], idx) => {
      const group = new Group();
      // Only 2 subtle accent faces per cube, 4 deep matte obsidian faces for quiet luxury
      const mats = [
        accentMats[colorIdx],
        darkMat,
        accentMats[(colorIdx + 2) % PALETTE.length],
        darkMat,
        darkMat,
        darkMat,
      ];
      const mesh = new Mesh(boxGeo, mats);
      const wire = new LineSegments(edgeGeo, edgeMats[colorIdx]);
      wire.scale.setScalar(1.025);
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
        speedX: (idx % 2 === 0 ? 1 : -1) * (0.09 + (idx % 5) * 0.025),
        speedY: (idx % 3 === 0 ? -1 : 1) * (0.12 + (idx % 4) * 0.03),
        bobAmp: 0.28 + (idx % 4) * 0.1,
        bobSpeed: 0.5 + (idx % 5) * 0.1,
        phase: idx * 1.3,
      };
    });

    // ---- Subtle ambient dust motes (quiet luxury depth, never noisy)
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const paletteColors = PALETTE.map((hex) => new Color(hex));

    for (let i = 0; i < particleCount; i += 1) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      positions[i * 3] = (r1 - 0.5) * 34;
      positions[i * 3 + 1] = 10 - r2 * 58;
      positions[i * 3 + 2] = -4 - r3 * 22;

      const c = paletteColors[i % paletteColors.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new BufferGeometry();
    pGeo.setAttribute('position', new BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new BufferAttribute(colors, 3));
    const pMat = new PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.32,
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

      const boost = 1 + Math.min(4.5, scrollVelocity * 10);
      for (let i = 0; i < cubes.length; i += 1) {
        const c = cubes[i];
        c.group.rotation.x += c.speedX * dt * boost;
        c.group.rotation.y += c.speedY * dt * boost;
        c.group.position.y = c.baseY + Math.sin(elapsed * c.bobSpeed + c.phase) * c.bobAmp;
        c.group.position.x = c.baseX + Math.cos(elapsed * 0.35 + c.phase) * 0.22;
      }

      particles.rotation.y = elapsed * 0.01 + scrollCurrent * 0.22;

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

  return <div ref={hostRef} className="pointer-events-none fixed inset-0 z-0 opacity-70" aria-hidden="true" />;
}
