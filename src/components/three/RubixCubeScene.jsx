import { useEffect, useRef } from 'react';
import {
  AmbientLight,
  CanvasTexture,
  DirectionalLight,
  Group,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Quaternion,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CUBE_FACES } from '@/lib/cube';

/** BoxGeometry material slots: +x, -x, +y, -y, +z, -z. */
const NORMALS = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];
const AXES = ['x', 'y', 'z'];
const BODY = '#0B0B14';
// The cube is shown slightly turned so three faces are visible, like a product shot.
const TILT = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 0.42).multiply(
  new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), -0.6)
);
const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

/** A sticker: a rounded colour tile on the dark cube body, with a soft highlight. */
function stickerTexture(color) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = BODY;
  g.fillRect(0, 0, size, size);
  const pad = 22;
  const r = 34;
  g.beginPath();
  g.roundRect(pad, pad, size - pad * 2, size - pad * 2, r);
  g.fillStyle = color;
  g.fill();
  const shine = g.createLinearGradient(0, pad, 0, size - pad);
  shine.addColorStop(0, 'rgba(255,255,255,0.28)');
  shine.addColorStop(0.5, 'rgba(255,255,255,0)');
  shine.addColorStop(1, 'rgba(0,0,0,0.22)');
  g.fillStyle = shine;
  g.fill();
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Quaternion that turns face `i` towards the camera (+z), then applies the display tilt. */
function faceQuaternion(i) {
  const q = new Quaternion().setFromUnitVectors(new Vector3(...NORMALS[i]), new Vector3(0, 0, 1));
  return TILT.clone().multiply(q);
}

/**
 * A real 3x3x3 Rubik's cube in the brand colours.
 *
 * mode "solve": scrambles itself and solves itself again, in a loop (hero).
 * mode "faces": turns the side that belongs to `face` towards the viewer (expertises).
 */
export default function RubixCubeScene({ mode = 'solve', face = 0, className }) {
  const hostRef = useRef(null);
  const faceRef = useRef(face);
  const wakeRef = useRef(() => {});

  useEffect(() => {
    faceRef.current = face;
    wakeRef.current();
  }, [face]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return undefined; // No WebGL: the wrapper keeps showing its fallback.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';

    const scene = new Scene();
    const camera = new PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    scene.add(new AmbientLight(0xffffff, 1.5));
    const key = new DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 8);
    scene.add(key);
    const pink = new PointLight(0xff0055, 60, 30);
    pink.position.set(-6, -2, 5);
    scene.add(pink);
    const blue = new PointLight(0x1e90ff, 50, 30);
    blue.position.set(6, 3, -4);
    scene.add(blue);

    // rig: pointer parallax and float. orient: which way the cube faces. cube: the 27 pieces.
    const rig = new Group();
    const orient = new Group();
    const cube = new Group();
    const pivot = new Group();
    scene.add(rig);
    rig.add(orient);
    orient.add(cube);
    cube.add(pivot);

    const geometry = new RoundedBoxGeometry(0.97, 0.97, 0.97, 3, 0.09);
    const textures = CUBE_FACES.map((f) => stickerTexture(f.color));
    const body = new MeshStandardMaterial({ color: BODY, roughness: 0.6, metalness: 0.2 });
    const stickers = textures.map(
      (map) => new MeshStandardMaterial({ map, roughness: 0.32, metalness: 0.08, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.18 })
    );

    const cubies = [];
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          const pos = [x, y, z];
          // Only the outward faces of a piece get a sticker.
          const materials = NORMALS.map((n, i) => {
            const axis = n.findIndex((v) => v !== 0);
            return pos[axis] === n[axis] ? stickers[i] : body;
          });
          const m = new Mesh(geometry, materials);
          m.position.set(x, y, z);
          cube.add(m);
          cubies.push(m);
        }
      }
    }

    orient.quaternion.copy(mode === 'faces' ? faceQuaternion(faceRef.current) : TILT);

    // ---- layer turns (solve mode)
    const rot = new Matrix4();
    let move = null;
    const history = [];
    let phase = 'hold';
    let phaseTime = 0;
    let scrambleLeft = 0;

    const startMove = (axis, layer, dir, dur) => {
      pivot.rotation.set(0, 0, 0);
      pivot.updateMatrixWorld(true);
      const pieces = cubies.filter((c) => Math.round(c.position[axis]) === layer);
      pieces.forEach((c) => pivot.attach(c));
      move = { axis, layer, dir, dur, t: 0, pieces };
    };
    const finishMove = () => {
      pivot.rotation[move.axis] = (move.dir * Math.PI) / 2;
      pivot.updateMatrixWorld(true);
      move.pieces.forEach((c) => {
        cube.attach(c);
        c.position.set(Math.round(c.position.x), Math.round(c.position.y), Math.round(c.position.z));
        // Snap to an exact quarter turn so rounding errors never build up.
        const e = rot.makeRotationFromQuaternion(c.quaternion).elements;
        [0, 1, 2, 4, 5, 6, 8, 9, 10].forEach((i) => {
          e[i] = Math.round(e[i]);
        });
        c.quaternion.setFromRotationMatrix(rot);
      });
      pivot.rotation.set(0, 0, 0);
      move = null;
    };
    const randomMove = () => {
      const last = history[history.length - 1];
      let axis;
      let layer;
      do {
        axis = AXES[Math.floor(Math.random() * 3)];
        layer = Math.floor(Math.random() * 3) - 1;
      } while (last && last.axis === axis && last.layer === layer);
      return { axis, layer, dir: Math.random() < 0.5 ? 1 : -1 };
    };

    const stepSolve = (dt) => {
      if (move) {
        move.t += dt;
        const k = Math.min(1, move.t / move.dur);
        pivot.rotation[move.axis] = (move.dir * easeInOut(k) * Math.PI) / 2;
        if (k >= 1) finishMove();
        return;
      }
      phaseTime += dt;
      if (phase === 'hold' && phaseTime > 2.4) {
        phase = 'scramble';
        scrambleLeft = 6;
        phaseTime = 0;
      } else if (phase === 'scramble') {
        if (scrambleLeft > 0) {
          const m = randomMove();
          history.push(m);
          scrambleLeft -= 1;
          startMove(m.axis, m.layer, m.dir, 0.3);
        } else if (phaseTime > 0.7) {
          phase = 'solve';
          phaseTime = 0;
        }
        if (move) phaseTime = 0;
      } else if (phase === 'solve') {
        const m = history.pop();
        if (m) startMove(m.axis, m.layer, -m.dir, 0.48);
        else {
          phase = 'hold';
          phaseTime = 0;
        }
      }
    };

    // ---- pointer parallax
    const pointer = { x: 0, y: 0 };
    const onPointer = (e) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };

    // ---- render loop, only while on screen and the tab is visible
    let raf = 0;
    let visible = false;
    let last = 0;
    let time = 0;
    const target = new Quaternion();
    const spin = new Quaternion();
    const Y = new Vector3(0, 1, 0);

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      time += dt;

      if (mode === 'faces') {
        target.copy(faceQuaternion(faceRef.current));
        orient.quaternion.slerp(target, 1 - Math.pow(0.0015, dt));
      } else {
        stepSolve(dt);
        spin.setFromAxisAngle(Y, time * 0.22);
        orient.quaternion.copy(TILT).multiply(spin);
      }
      rig.rotation.y += (pointer.x * 0.5 - rig.rotation.y) * Math.min(1, dt * 4);
      rig.rotation.x += (pointer.y * 0.35 - rig.rotation.x) * Math.min(1, dt * 4);
      rig.position.y = Math.sin(time * 1.1) * 0.12;

      renderer.render(scene, camera);
      if (visible && !document.hidden && !reduced) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (reduced) {
        // No animation: jump straight to the requested side and draw one frame.
        if (mode === 'faces') orient.quaternion.copy(faceQuaternion(faceRef.current));
        renderer.render(scene, camera);
        return;
      }
      if (!raf && visible && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    wakeRef.current = wake;

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reduced || !raf) renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(host);
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = () => {};
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      textures.forEach((t) => t.dispose());
      stickers.forEach((m) => m.dispose());
      body.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [mode]);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}
