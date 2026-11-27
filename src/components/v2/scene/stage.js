/**
 * The 3D stage behind /v2. One canvas for the whole page: the cube, the glowing tiles,
 * the light rays and the floor all move towards the pose that belongs to the current step.
 */
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HalfFloatType,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Quaternion,
  Raycaster,
  Scene,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  Path,
  Sprite,
  SpriteMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { EXPERTISES } from '@/lib/cube';
import { createCube, faceQuaternion, TILT } from './cube';
import { backdropFragment, backdropVertex, floorFragment, floorVertex } from './shaders';
import { glowTexture, glyphTexture, haloTexture, screenTexture, streakTexture, tileTexture } from './textures';

const FOV = 32;
const CAMERA_Z = 13;
const HALF_HEIGHT = Math.tan((FOV * Math.PI) / 360) * CAMERA_Z;
const DEG = Math.PI / 180;

/** Frame-rate independent smoothing factor. */
const damp = (rate, dt) => 1 - Math.exp(-rate * dt);

function roundedRect(path, w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  path.moveTo(x + r, y);
  path.lineTo(x + w - r, y);
  path.quadraticCurveTo(x + w, y, x + w, y + r);
  path.lineTo(x + w, y + h - r);
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  path.lineTo(x + r, y + h);
  path.quadraticCurveTo(x, y + h, x, y + h - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
  return path;
}

function frameGeometry(w, h, r, t) {
  const shape = roundedRect(new Shape(), w, h, r);
  shape.holes.push(roundedRect(new Path(), w - t * 2, h - t * 2, Math.max(0.01, r - t)));
  return new ShapeGeometry(shape, 12);
}

const additive = (extra) => new SpriteMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, ...extra });

/**
 * @param {HTMLElement} host element that receives the canvas
 * @param {{ labels: Record<string,string>, tiles: {key:string,color:string}[], screens: {src:string,color:string}[],
 *           clickable?: string[], onHover?: (hit: {key:string,x:number,y:number}|null) => void, onSelect?: (key:string) => void }} options
 */
export function createStage(host, { labels, tiles, screens, clickable, onHover, onSelect }) {
  const hitKeys = clickable || EXPERTISES.map((e) => e.key);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.matchMedia('(max-width: 820px)').matches;
  const renderer = new WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  const ratio = Math.min(window.devicePixelRatio || 1, small ? 1.35 : 1.75);
  renderer.setPixelRatio(ratio);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  camera.position.set(0, 0, CAMERA_Z);

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04).texture;
  scene.environment = environment;
  scene.environmentIntensity = 0.35;

  const key = new DirectionalLight('#FFE9E4', 1.5);
  key.position.set(-3, 5, 7);
  const rim = new PointLight('#8F7CFF', 90, 30);
  rim.position.set(5, 1, -2);
  const fill = new PointLight('#FF4D8D', 40, 30);
  fill.position.set(-6, -3, 3);
  scene.add(key, rim, fill);

  // ---- backdrop and floor
  const backdropUniforms = {
    uTime: { value: 0 },
    uAspect: { value: 1 },
    uOrigin: { value: new Vector2(0.5, 0.6) },
    uGlow: { value: new Vector2(0.5, 0.35) },
    uColor: { value: new Color('#8F7CFF') },
    uRays: { value: 1 },
  };
  const backdrop = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({ uniforms: backdropUniforms, vertexShader: backdropVertex, fragmentShader: backdropFragment, depthWrite: false, depthTest: false })
  );
  backdrop.renderOrder = -10;
  backdrop.frustumCulled = false;
  scene.add(backdrop);

  const floorUniforms = { uTime: { value: 0 }, uOpacity: { value: 0 }, uColor: { value: new Color('#5B6CFF') } };
  const floor = new Mesh(
    new PlaneGeometry(40, 22),
    new ShaderMaterial({ uniforms: floorUniforms, vertexShader: floorVertex, fragmentShader: floorFragment, transparent: true, depthWrite: false, blending: AdditiveBlending })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -2.9, -2);
  scene.add(floor);

  // ---- cube
  const cube = createCube();
  const cubeRig = new Group();
  const cubeSpin = new Group();
  cubeSpin.add(cube.group);
  cubeRig.add(cubeSpin);
  scene.add(cubeRig);
  cubeSpin.quaternion.copy(TILT);

  // ---- tiles
  const glow = glowTexture();
  const ringGlow = glowTexture(true);
  const streak = streakTexture();
  const halo = haloTexture();
  const tileBody = new ExtrudeGeometry(roundedRect(new Shape(), 0.94, 0.94, 0.22), {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 3,
    curveSegments: 12,
  });
  tileBody.translate(0, 0, -0.13);
  const tileFrame = frameGeometry(1.02, 1.02, 0.25, 0.028);
  const tileFace = new PlaneGeometry(0.94, 0.94);

  const tileObjects = tiles.map(({ key: id, color }) => {
    const group = new Group();
    const glass = new MeshPhysicalMaterial({ color: '#0A0B18', roughness: 0.22, metalness: 0.55, clearcoat: 1, transparent: true, opacity: 0.9 });
    const face = new MeshBasicMaterial({ map: tileTexture(id, color, labels[id]), transparent: true, depthWrite: false });
    const border = new MeshBasicMaterial({ color, transparent: true, toneMapped: false });
    const light = additive({ map: halo, color, opacity: 0 });
    const bodyMesh = new Mesh(tileBody, glass);
    const faceMesh = new Mesh(tileFace, face);
    faceMesh.position.z = 0.035;
    const borderMesh = new Mesh(tileFrame, border);
    borderMesh.position.z = 0.04;
    const haloSprite = new Sprite(light);
    haloSprite.scale.set(2.5, 2.5, 1);
    haloSprite.position.z = -0.35;
    group.add(haloSprite, bodyMesh, faceMesh, borderMesh);
    scene.add(group);
    bodyMesh.userData.tile = id;
    return {
      id,
      color: new Color(color),
      group,
      glass,
      face,
      border,
      light,
      hit: bodyMesh,
      pose: { p: new Vector3(0, -6, 0), s: 0.001, o: 0, g: 0, ry: 0, rz: 0 },
    };
  });

  // ---- project screens
  const screenPlane = new PlaneGeometry(1.6, 1);
  const screenFrame = frameGeometry(1.625, 1.025, 0.085, 0.014);
  const screenObjects = screens.map(({ src, color }) => {
    const group = new Group();
    const face = new MeshBasicMaterial({ map: screenTexture(src), transparent: true, opacity: 0, color: '#D8D8DE' });
    const border = new MeshBasicMaterial({ color, transparent: true, opacity: 0, toneMapped: false });
    const light = additive({ map: halo, color, opacity: 0 });
    const haloSprite = new Sprite(light);
    haloSprite.scale.set(3.6, 2.5, 1);
    haloSprite.position.z = -0.3;
    const frame = new Mesh(screenFrame, border);
    frame.position.z = 0.01;
    group.add(haloSprite, new Mesh(screenPlane, face), frame);
    scene.add(group);
    return { group, face, border, light, color: new Color(color) };
  });

  // ---- flare, sparks and bokeh
  const flare = new Group();
  const core = new Sprite(additive({ map: glow, color: '#FFD9B0' }));
  const across = new Sprite(additive({ map: streak, color: '#FFE6D0', opacity: 0.7 }));
  const down = new Sprite(additive({ map: streak, color: '#FFE6D0', opacity: 0.5, rotation: Math.PI / 2 }));
  core.scale.set(0.75, 0.75, 1);
  across.scale.set(2.1, 0.26, 1);
  down.scale.set(1.2, 0.18, 1);
  flare.add(core, across, down);
  flare.renderOrder = 5;
  scene.add(flare);

  const glyphs = Object.fromEntries(tiles.map((t) => [t.key, glyphTexture(t.key)]));
  const sparks = Array.from({ length: small ? 10 : 18 }, (_, i) => {
    const sprite = new Sprite(additive({ map: glyphs[tiles[0].key], opacity: 0 }));
    scene.add(sprite);
    return { sprite, phase: i / (small ? 10 : 18), drift: Math.sin(i * 91.7) };
  });

  const bokeh = [
    [-0.15, 0.62, 1.5, '#B2543F'],
    [0.78, 0.36, 2.3, '#2E6B50'],
    [0.52, -0.1, 1.2, '#3F5FAF'],
    [-0.74, -0.45, 1.9, '#5A3F9E'],
    [0.9, -0.62, 1.0, '#9E3F6E'],
    [-0.55, 0.15, 0.8, '#3F8E9E'],
  ].map(([x, y, s, color]) => {
    const sprite = new Sprite(additive({ map: ringGlow, color, opacity: 0 }));
    sprite.scale.set(s, s, 1);
    scene.add(sprite);
    return { sprite, x, y };
  });

  // ---- post processing
  const target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: small ? 0 : 4 });
  const composer = new EffectComposer(renderer, target);
  composer.setPixelRatio(ratio);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(256, 256), small ? 0.16 : 0.2, 0.4, 0.92);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---- state
  let step = { type: 'hero', index: 0 };
  let aspect = 1;
  let width = 1;
  let height = 1;
  const pointer = new Vector2(0, 0);
  const ndc = new Vector2(5, 5);
  let hovered = null;
  const raycaster = new Raycaster();
  const now = { origin: new Vector3(0, 0.4, 1), rays: 0, floor: 0, bokeh: 0, sparks: 0, color: new Color('#8F7CFF') };
  const sparkColor = new Color();
  const tint = new Color();
  const vector = new Vector3();
  const quaternion = new Quaternion();
  const spin = new Quaternion();
  const UP = new Vector3(0, 1, 0);

  /** Where everything should be for the current step, for this screen shape. */
  function pose(time) {
    const narrow = aspect < 0.9;
    const W = HALF_HEIGHT * aspect;
    const k = Math.min(1, Math.max(0.62, aspect / 1.7));
    const out = {
      cube: new Vector3(),
      cubeScale: 0.6,
      cubeQuat: quaternion,
      tiles: [],
      screens: screens.map(() => null),
      origin: new Vector3(),
      rays: 1,
      floor: 0,
      bokeh: 0,
      sparks: 0,
      sparkAt: new Vector3(),
      color: '#8F7CFF',
    };
    const hidden = (i) => ({ p: new Vector3((i - 3.5) * 0.5, -6.5, -2), s: 0.2, o: 0, g: 0, ry: 0, rz: 0 });

    if (step.type === 'enter') {
      // Leaving the intro: the cube comes closer while the website appears.
      const chosen = tiles.findIndex((t) => t.key === step.key);
      out.cube.set(0, -0.3, 2.2);
      out.cubeScale = narrow ? 0.7 : 1.05;
      quaternion.copy(TILT).multiply(spin.setFromAxisAngle(UP, time * 0.5));
      out.tiles = tiles.map((_, i) => hidden(i));
      if (chosen >= 0) quaternion.copy(faceQuaternion(EXPERTISES.find((e) => e.key === step.key)?.face ?? 4));
      out.origin.set(0, 0, 1.5);
      out.rays = 1.2;
      if (chosen >= 0) out.color = tiles[chosen].color;
    } else if (step.type === 'hero') {
      // `lift` moves the arc up to leave room for a button underneath (the intro).
      const lift = narrow ? 0 : step.lift || 0;
      const centre = narrow ? new Vector3(0, -0.85, 0) : new Vector3(0, -1.2 + lift, 0);
      out.cube.copy(centre);
      out.cubeScale = narrow ? 0.4 : 0.53 * Math.max(0.8, k);
      quaternion.copy(TILT).multiply(spin.setFromAxisAngle(UP, time * 0.16));
      // The tiles hang in a wide arc that dips in front of the cube.
      const rx = narrow ? W * 0.8 : Math.min(W * 0.66, 4.7);
      const ry = narrow ? 1.8 : 1.95 - lift * 0.8;
      const top = narrow ? -0.6 : -0.42 + lift;
      out.tiles = tiles.map((_, i) => {
        const a = (180 + 4 + (i * 172) / (tiles.length - 1)) * DEG;
        const bob = Math.sin(time * 1.2 + i * 1.7) * 0.07;
        return {
          p: new Vector3(Math.cos(a) * rx, top + Math.sin(a) * ry + bob, 0.7 - Math.sin(a) * 1.1),
          s: narrow ? 0.5 : 0.84 * k,
          o: 1,
          g: 0.42,
          ry: -Math.cos(a) * 0.5,
          rz: Math.cos(a) * 0.22,
        };
      });
      out.origin.set(centre.x - 0.05, centre.y + (narrow ? 1.0 : 1.38), 1.2);
      out.rays = 0.95;
      if (step.bare) {
        // The intro: just the cube, centred between the headline and the buttons.
        out.cube.set(0, narrow ? -0.2 : -0.5, 0);
        out.cubeScale = narrow ? 0.48 : 0.58 * Math.max(0.8, k);
        out.tiles = tiles.map((_, i) => hidden(i));
      }
    } else if (step.type === 'service') {
      const expertise = EXPERTISES[step.index];
      const selected = tiles.findIndex((t) => t.key === expertise.key);
      const centre = narrow ? new Vector3(W * 0.3, 1.35, -0.6) : new Vector3(W * 0.54, -1.05, -0.6);
      out.cube.copy(centre);
      out.cubeScale = narrow ? 0.34 : 0.66 * k;
      quaternion.copy(faceQuaternion(expertise.face));
      const front = narrow ? new Vector3(-W * 0.22, 1.35, 1.2) : new Vector3(W * 0.12, 0.16, 2);
      const size = narrow ? 1.12 : 1.9 * k;
      out.tiles = tiles.map((_, i) => {
        const rel = (i - selected + tiles.length) % tiles.length;
        if (rel === 0) {
          return { p: front.clone().setY(front.y + Math.sin(time * 1.4) * 0.05), s: size, o: 1, g: 1, ry: -0.2 + pointer.x * 0.3, rz: Math.sin(time * 0.7) * 0.03 };
        }
        const a = (-128 + ((rel - 1) * 218) / (tiles.length - 2)) * DEG;
        const rx = narrow ? W * 0.62 : 2.75 * k;
        const ry = narrow ? 1.3 : 2.35 * k;
        return {
          p: new Vector3(centre.x + Math.cos(a) * rx, centre.y + 0.25 + Math.sin(a) * ry + Math.sin(time + i) * 0.05, 0.2 - Math.abs(rel - 4) * 0.12),
          s: (narrow ? 0.36 : 0.66 * k) * (1 - Math.abs(rel - 4) * 0.025),
          o: 0.92,
          g: 0.12,
          ry: -Math.cos(a) * 0.5,
          rz: a * 0.12,
        };
      });
      out.origin.set(front.x + size * 0.5, front.y + size * 0.32, front.z + 0.25);
      out.rays = 0.78;
      out.sparks = 1;
      out.sparkAt.set(front.x + size * 0.12, front.y + size * 0.55, front.z);
      out.color = tiles[selected].color;
    } else if (step.type === 'work') {
      const centre = narrow ? new Vector3(0, 0.35, -1.4) : new Vector3(-W * 0.3, -1.25, -0.8);
      out.cube.copy(centre);
      out.cubeScale = narrow ? 0.34 : 0.62 * k;
      quaternion.copy(TILT).multiply(spin.setFromAxisAngle(UP, step.index * (Math.PI / 2) + time * 0.12));
      const front = narrow ? new Vector3(0, 1.55, 1.1) : new Vector3(-W * 0.2, 0.42, 1.6);
      const size = narrow ? W * 1.02 : Math.min(W * 0.44, 2.75);
      out.screens = screens.map((_, i) => {
        const rel = i - step.index;
        if (rel === 0) return { p: front.clone().setY(front.y + Math.sin(time * 1.2) * 0.05), s: size, o: 1, ry: 0.16 + pointer.x * 0.2 };
        const away = Math.abs(rel);
        return {
          p: new Vector3(front.x + Math.sign(rel) * (size * 0.55 + away * 0.55), front.y - 0.15 * away, -0.4 - away * 0.9),
          s: size * 0.46,
          o: Math.max(0, 0.6 - away * 0.17),
          ry: -Math.sign(rel) * 0.65,
        };
      });
      out.tiles = tiles.map((_, i) => {
        const a = (i / tiles.length) * Math.PI * 2 + time * 0.07;
        return { p: new Vector3(centre.x + Math.cos(a) * (narrow ? W : 3.1), centre.y + Math.sin(a) * 1.35, -2.2), s: narrow ? 0.28 : 0.46, o: 0.55, g: 0.06, ry: a * 0.2, rz: 0 };
      });
      out.origin.set(front.x - size * 0.72, front.y + size * 0.18, front.z);
      out.rays = 0.36;
      out.bokeh = 1;
      out.color = screens[step.index].color;
    } else if (step.type === 'process') {
      const centre = narrow ? new Vector3(W * 0.16, 0.95, 0) : new Vector3(W * 0.47, -0.15, 0);
      out.cube.copy(centre);
      out.cubeScale = narrow ? 0.55 : 0.92 * k;
      quaternion.copy(TILT).multiply(spin.setFromAxisAngle(UP, -0.15 + Math.sin(time * 0.35) * 0.16));
      out.tiles = tiles.map((_, i) => {
        const a = (i / tiles.length) * Math.PI * 2 + time * 0.35;
        const radius = narrow ? 1.05 : 2.35 * k;
        return {
          p: new Vector3(centre.x + Math.cos(a) * radius, centre.y - (narrow ? 1.15 : 1.5 * k), Math.sin(a) * radius * 0.7),
          s: narrow ? 0.22 : 0.38 * k,
          o: 0.92,
          g: 0.3,
          ry: Math.cos(a) * 0.5,
          rz: 0,
        };
      });
      out.origin.set(centre.x - (narrow ? 0.75 : 1.45 * k), centre.y + (narrow ? 0.95 : 1.65 * k), 1.5);
      out.rays = 0.35;
      out.floor = 1;
      out.color = '#6F86B8';
    } else {
      out.cube.set(0, narrow ? 2.05 : 1.45, -0.4);
      out.cubeScale = narrow ? 0.36 : 0.5;
      quaternion.copy(TILT).multiply(spin.setFromAxisAngle(UP, time * 0.3));
      // Four tiles on each side of the solved cube.
      const half = tiles.length / 2;
      out.tiles = tiles.map((_, i) => {
        const side = i < half ? -1 : 1;
        const away = i < half ? half - 1 - i : i - half;
        const x = narrow ? W * (0.4 + away * 0.18) : 1.9 + away * 1.05;
        const y = [0.1, 0.52, 0.28, -0.34][away] * (narrow ? 0.8 : 1);
        return {
          p: new Vector3(side * x, out.cube.y + y + Math.sin(time * 1.1 + i) * 0.06, -0.3),
          s: narrow ? 0.26 : 0.58,
          o: 0.95,
          g: 0.2,
          ry: -side * (0.2 + away * 0.12),
          rz: side * away * -0.06,
        };
      });
      out.origin.set(0, out.cube.y + 0.2, -1.8);
      out.rays = 0.85;
      out.floor = 0.7;
    }
    while (out.tiles.length < tiles.length) out.tiles.push(hidden(out.tiles.length));
    return out;
  }

  const toUv = (point, uv) => {
    vector.copy(point).project(camera);
    uv.set(vector.x * 0.5 + 0.5, vector.y * 0.5 + 0.5);
  };

  let time = 0;
  function draw(dt, instant) {
    time += dt;
    const want = pose(time);
    const f = (rate) => (instant ? 1 : damp(rate, dt));

    camera.position.x += (pointer.x * 0.55 - camera.position.x) * f(3);
    camera.position.y += (pointer.y * 0.32 - camera.position.y) * f(3);
    camera.lookAt(0, 0, 0);

    cubeRig.position.lerp(want.cube, f(4.2));
    cubeRig.position.y += Math.sin(time * 1.1) * 0.0016;
    cubeRig.scale.setScalar(cubeRig.scale.x + (want.cubeScale - cubeRig.scale.x) * f(4.2));
    cubeSpin.quaternion.slerp(want.cubeQuat, f(5));
    // The cube arrives mixed up and every step turns one layer back, so step four is solved.
    cube.setStory(step.type === 'process' ? 3 - step.index : 0);
    cube.update(instant ? 5 : dt, false);

    const activeFace = step.type === 'service' ? EXPERTISES[step.index].face : -1;
    cube.stickers.forEach((m, i) => {
      const glowTo = activeFace < 0 ? (step.bare || step.type === 'enter' ? 0.34 : 0.12) : i === activeFace ? 0.26 : 0.04;
      m.emissiveIntensity += (glowTo - m.emissiveIntensity) * f(5);
    });

    tileObjects.forEach((tile, i) => {
      const to = want.tiles[i];
      const state = tile.pose;
      const hover = hovered === tile.id ? 1 : 0;
      state.p.lerp(to.p, f(5.2));
      state.s += (to.s * (1 + hover * 0.14) - state.s) * f(6);
      state.o += (to.o - state.o) * f(5);
      state.g += (Math.max(to.g, hover * 0.75) - state.g) * f(6);
      state.ry += (to.ry - state.ry) * f(5);
      state.rz += (to.rz - state.rz) * f(5);
      tile.group.position.copy(state.p);
      tile.group.scale.setScalar(Math.max(0.001, state.s));
      tile.group.rotation.set(0, state.ry, state.rz);
      tile.group.visible = state.o > 0.02;
      tile.glass.opacity = 0.96 * state.o;
      tile.face.opacity = state.o;
      tile.border.opacity = state.o;
      tile.border.color.copy(tile.color).multiplyScalar(0.7 + state.g * 0.45);
      tile.light.opacity = state.g * 0.06 * state.o;
    });

    screenObjects.forEach((screen, i) => {
      const to = want.screens[i];
      const { group } = screen;
      const opacity = to ? to.o : 0;
      if (to) {
        group.position.lerp(to.p, f(4.6));
        group.scale.setScalar(group.scale.x + (to.s / 1.6 - group.scale.x) * f(4.6));
        group.rotation.y += (to.ry - group.rotation.y) * f(4.6);
      } else {
        group.position.y += (-6 - group.position.y) * f(2.5);
      }
      screen.face.opacity += (opacity - screen.face.opacity) * f(5);
      screen.border.opacity = screen.face.opacity;
      screen.border.color.copy(screen.color).multiplyScalar(i === step.index ? 1.1 : 0.6);
      screen.light.opacity = screen.face.opacity * (i === step.index ? 0.1 : 0.02);
      group.visible = screen.face.opacity > 0.01;
    });

    now.origin.lerp(want.origin, f(4.5));
    now.rays += (want.rays - now.rays) * f(3);
    now.floor += (want.floor - now.floor) * f(3);
    now.bokeh += (want.bokeh - now.bokeh) * f(2.5);
    now.sparks += (want.sparks - now.sparks) * f(3);
    // One cool tone, with only a hint of the colour of the current subject.
    now.color.lerp(sparkColor.set('#6F86B8').lerp(tint.set(want.color), 0.18), f(3.5));

    flare.position.copy(now.origin);
    const pulse = 1 + Math.sin(time * 2.3) * 0.08;
    core.scale.set(0.72 * pulse, 0.72 * pulse, 1);
    const flareOn = step.type === 'enter' ? 0.35 : 0;
    core.material.opacity = flareOn;
    across.material.opacity = 0.65 * flareOn;
    down.material.opacity = 0.45 * flareOn;

    toUv(now.origin, backdropUniforms.uOrigin.value);
    toUv(cubeRig.position, backdropUniforms.uGlow.value);
    backdropUniforms.uTime.value = reduced ? 0 : time;
    backdropUniforms.uColor.value.copy(now.color);
    backdropUniforms.uRays.value = now.rays * 0.28;
    rim.color.copy(now.color);
    floorUniforms.uTime.value = time;
    floorUniforms.uOpacity.value = now.floor;
    floorUniforms.uColor.value.copy(now.color).lerp(sparkColor.set('#3C55C8'), 0.6);
    floor.visible = now.floor > 0.01;

    const glyph = step.type === 'service' ? glyphs[EXPERTISES[step.index].key] : null;
    sparks.forEach((spark) => {
      const life = (spark.phase + time * 0.22) % 1;
      if (glyph) spark.sprite.material.map = glyph;
      spark.sprite.material.color.copy(now.color).multiplyScalar(1.5);
      spark.sprite.material.opacity = Math.sin(life * Math.PI) * now.sparks * 0.12;
      spark.sprite.position.set(want.sparkAt.x + spark.drift * 0.8 + Math.sin(time + spark.phase * 20) * 0.08, want.sparkAt.y + life * 1.25 - 0.15, want.sparkAt.z - 0.2);
      spark.sprite.scale.setScalar(0.13 + (1 - life) * 0.2);
    });

    const W = HALF_HEIGHT * aspect;
    bokeh.forEach((b, i) => {
      b.sprite.position.set(b.x * W * 1.25 + Math.sin(time * 0.2 + i) * 0.3, b.y * HALF_HEIGHT * 1.15 + Math.cos(time * 0.17 + i) * 0.2, -3.5);
      b.sprite.material.opacity = now.bokeh * 0.08;
    });

    composer.render();
  }

  // ---- pointer
  const pick = () => {
    if (step.type !== 'hero' && step.type !== 'service') return null;
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(tileObjects.filter((t) => t.group.visible).map((t) => t.hit), false)[0];
    const id = hit?.object.userData.tile;
    return id && hitKeys.includes(id) ? id : null;
  };
  const setPointer = (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -(((e.clientY - rect.top) / rect.height) * 2 - 1));
  };
  const onMove = (e) => {
    if (e.pointerType === 'touch') return;
    setPointer(e);
    pointer.set(ndc.x * 0.5, ndc.y * 0.5);
    const over = e.target.closest?.('a,button') ? null : pick();
    hovered = over;
    onHover?.(over ? { key: over, x: e.clientX, y: e.clientY } : null);
  };
  const onClick = (e) => {
    if (e.target.closest?.('a,button')) return;
    setPointer(e);
    const id = pick();
    if (id) onSelect?.(id);
  };

  // ---- loop
  let raf = 0;
  let last = performance.now();
  const frame = (stamp) => {
    const dt = Math.min(0.05, (stamp - last) / 1000 || 0.016);
    last = stamp;
    draw(dt, false);
    raf = requestAnimationFrame(frame);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (reduced) draw(0.016, true);
    else if (!document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  const resize = () => {
    width = host.clientWidth || 1;
    height = host.clientHeight || 1;
    aspect = width / height;
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    backdropUniforms.uAspect.value = aspect;
    if (reduced) draw(0.016, true);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  document.addEventListener('visibilitychange', run);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('click', onClick);
  run();

  return {
    /** The tile under a click, if any. */
    hitTest(event) {
      setPointer(event);
      return pick();
    },
    setStep(next) {
      step = next;
      hovered = null;
      if (reduced) draw(0.016, true);
    },
    dispose() {
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener('visibilitychange', run);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
      scene.traverse((object) => {
        object.geometry?.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((m) => {
          m?.map?.dispose();
          m?.dispose();
        });
      });
      cube.dispose();
      Object.values(glyphs).forEach((t) => t.dispose());
      [glow, ringGlow, streak, halo, environment].forEach((t) => t.dispose());
      room.dispose?.();
      pmrem.dispose();
      composer.dispose();
      target.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
