/**
 * The six expertises of the studio, one per side of the cube.
 *
 * CUBE_FACES follows three.js BoxGeometry face order (+x, -x, +y, -y, +z, -z), so
 * `face` is the index the 3D cube turns towards. EXPERTISES is the reading order.
 */
export const CUBE_FACES = [
  { key: 'web', color: '#3E6DB0' },
  { key: 'marketing', color: '#C0763D' },
  { key: 'software', color: '#C7A64B' },
  { key: 'content', color: '#71609F' },
  { key: 'branding', color: '#A94058' },
  { key: 'ai', color: '#2E8C80' },
];

export const EXPERTISES = ['branding', 'web', 'software', 'marketing', 'content', 'ai'].map((key) => {
  const face = CUBE_FACES.findIndex((f) => f.key === key);
  return { key, face, color: CUBE_FACES[face].color };
});
