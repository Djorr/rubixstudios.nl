/**
 * The six expertises of the studio, one per side of the cube.
 *
 * CUBE_FACES follows three.js BoxGeometry face order (+x, -x, +y, -y, +z, -z), so
 * `face` is the index the 3D cube turns towards. EXPERTISES is the reading order.
 */
export const CUBE_FACES = [
  { key: 'web', color: '#1E90FF' },
  { key: 'marketing', color: '#FF8A00' },
  { key: 'software', color: '#FFD600' },
  { key: 'content', color: '#A855F7' },
  { key: 'branding', color: '#FF0055' },
  { key: 'ai', color: '#00C2A8' },
];

export const EXPERTISES = ['branding', 'web', 'software', 'marketing', 'content', 'ai'].map((key) => {
  const face = CUBE_FACES.findIndex((f) => f.key === key);
  return { key, face, color: CUBE_FACES[face].color };
});
