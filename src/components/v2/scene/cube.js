/** The glossy 3x3x3 cube of the /v2 scene, with real quarter turns. */
import { CanvasTexture, Group, Matrix4, Mesh, MeshPhysicalMaterial, Quaternion, SRGBColorSpace, Vector3 } from 'three';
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

/** The four turns of the "how we work" chapter, one per step. */
export const STORY_MOVES = [
  { axis: 'y', layer: 1, dir: 1 },
  { axis: 'x', layer: 1, dir: -1 },
  { axis: 'z', layer: 1, dir: 1 },
  { axis: 'y', layer: -1, dir: -1 },
];

export const TILT = new Quaternion()
  .setFromAxisAngle(new Vector3(1, 0, 0), 0.46)
  .multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), -0.66));

/** Quaternion that turns face `i` towards the camera, slightly tilted. */
export function faceQuaternion(i) {
  const q = new Quaternion().setFromUnitVectors(new Vector3(...NORMALS[i]), new Vector3(0, 0, 1));
  return TILT.clone().multiply(q);
}

function stickerTexture(color) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, size, size);
  g.beginPath();
  g.roundRect(20, 20, size - 40, size - 40, 44);
  const fill = g.createLinearGradient(0, 0, size, size);
  fill.addColorStop(0, color);
  fill.addColorStop(1, `${color}9A`);
  g.fillStyle = fill;
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = 'rgba(255,255,255,0.55)';
  g.stroke();
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

export function createCube() {
  const group = new Group();
  const pivot = new Group();
  group.add(pivot);

  const geometry = new RoundedBoxGeometry(0.965, 0.965, 0.965, 4, 0.12);
  const textures = CUBE_FACES.map((f) => stickerTexture(f.color));
  const body = new MeshPhysicalMaterial({ color: '#07070F', roughness: 0.28, metalness: 0.7, clearcoat: 1, clearcoatRoughness: 0.2 });
  const stickers = textures.map(
    (map) =>
      new MeshPhysicalMaterial({
        map,
        color: '#9a9aa8',
        roughness: 0.18,
        metalness: 0.15,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        emissive: '#FFFFFF',
        emissiveMap: map,
        emissiveIntensity: 0.3,
      })
  );

  const cubies = [];
  for (let x = -1; x <= 1; x += 1) {
    for (let y = -1; y <= 1; y += 1) {
      for (let z = -1; z <= 1; z += 1) {
        const pos = [x, y, z];
        const materials = NORMALS.map((n, i) => {
          const axis = n.findIndex((v) => v !== 0);
          return pos[axis] === n[axis] ? stickers[i] : body;
        });
        const m = new Mesh(geometry, materials);
        m.position.set(x, y, z);
        group.add(m);
        cubies.push(m);
      }
    }
  }

  const matrix = new Matrix4();
  let move = null;
  let applied = 0; // how many story moves are on the cube
  let wanted = 0;
  let idle = null; // a hero turn that still has to be turned back
  let idleClock = 0;

  const start = (axis, layer, dir, duration, done) => {
    pivot.rotation.set(0, 0, 0);
    pivot.updateMatrixWorld(true);
    const pieces = cubies.filter((c) => Math.round(c.position[axis]) === layer);
    pieces.forEach((c) => pivot.attach(c));
    move = { axis, dir, duration, t: 0, pieces, done };
  };

  const finish = () => {
    pivot.rotation[move.axis] = (move.dir * Math.PI) / 2;
    pivot.updateMatrixWorld(true);
    move.pieces.forEach((c) => {
      group.attach(c);
      c.position.set(Math.round(c.position.x), Math.round(c.position.y), Math.round(c.position.z));
      // Snap to an exact quarter turn so rounding errors never build up.
      const e = matrix.makeRotationFromQuaternion(c.quaternion).elements;
      [0, 1, 2, 4, 5, 6, 8, 9, 10].forEach((i) => {
        e[i] = Math.round(e[i]);
      });
      c.quaternion.setFromRotationMatrix(matrix);
    });
    pivot.rotation.set(0, 0, 0);
    const { done } = move;
    move = null;
    done?.();
  };

  return {
    group,
    stickers,
    /** Number of story turns that should be visible (0 = solved). */
    setStory(count) {
      wanted = Math.max(0, Math.min(STORY_MOVES.length, count));
    },
    update(dt, playful) {
      if (move) {
        move.t += dt;
        const k = Math.min(1, move.t / move.duration);
        pivot.rotation[move.axis] = (move.dir * ease(k) * Math.PI) / 2;
        if (k >= 1) finish();
        return;
      }
      if (idle) {
        const back = idle;
        idle = null;
        start(back.axis, back.layer, -back.dir, 0.55);
      } else if (applied < wanted) {
        const m = STORY_MOVES[applied];
        start(m.axis, m.layer, m.dir, 0.6, () => {
          applied += 1;
        });
      } else if (applied > wanted) {
        const m = STORY_MOVES[applied - 1];
        start(m.axis, m.layer, -m.dir, 0.45, () => {
          applied -= 1;
        });
      } else if (playful) {
        idleClock += dt;
        if (idleClock > 1.9) {
          idleClock = 0;
          const m = {
            axis: ['x', 'y', 'z'][Math.floor(Math.random() * 3)],
            layer: Math.random() < 0.5 ? 1 : -1,
            dir: Math.random() < 0.5 ? 1 : -1,
          };
          start(m.axis, m.layer, m.dir, 0.55, () => {
            idle = m;
          });
        }
      }
    },
    dispose() {
      geometry.dispose();
      textures.forEach((t) => t.dispose());
      stickers.forEach((m) => m.dispose());
      body.dispose();
    },
  };
}
