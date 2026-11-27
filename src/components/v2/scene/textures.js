/** Canvas textures for the /v2 scene: icons, glows and project screens. */
import { CanvasTexture, SRGBColorSpace } from 'three';

/** 24x24 stroke icons, one per tile. */
const ICONS = {
  branding: 'M12 19l7-7 3 3-7 7-3-3z M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z M2 2l7.6 7.6 M11 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  web: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M3 9h18 M6.5 6.5h.01 M9.5 6.5h.01 M7 13h6 M7 16h10',
  software: 'M16 18l6-6-6-6 M8 6l-6 6 6 6 M14 4l-4 16',
  marketing: 'M3 11l18-6v14l-18-5v-3z M11.6 16.8a3 3 0 1 1-5.8-1.6',
  content: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M10 8l6 4-6 4z',
  ai: 'M11 3l2 5.5L18.5 10.5 13 12.5 11 18l-2-5.5L3.5 10.5 9 8.5z M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z',
  bot: 'M21 14a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z M9 9.5h.01 M15 9.5h.01 M9 12.5c1.8 1 4.2 1 6 0',
  game: 'M6 11h4 M8 9v4 M15 12h.01 M18 10h.01 M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.4 1.9L9 15h6l1.6 1.9A3 3 0 0 0 22 15l-.7-6.4a4 4 0 0 0-4-3.6z',
};

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function toTexture(c) {
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function drawIcon(g, key, cx, cy, size, color, glow) {
  g.save();
  g.translate(cx - size / 2, cy - size / 2);
  g.scale(size / 24, size / 24);
  g.strokeStyle = color;
  g.lineWidth = 1.5;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.shadowColor = glow;
  g.shadowBlur = 18;
  const path = new Path2D(ICONS[key]);
  g.stroke(path);
  g.shadowBlur = 0;
  g.stroke(path);
  g.restore();
}

/** The front of a tile: a faint tinted wash, the icon and its name. */
export function tileTexture(key, color, label) {
  const [c, g] = canvas(512, 512);
  const wash = g.createRadialGradient(256, 190, 20, 256, 256, 360);
  wash.addColorStop(0, `${color}2E`);
  wash.addColorStop(1, `${color}00`);
  g.fillStyle = wash;
  g.beginPath();
  g.roundRect(8, 8, 496, 496, 104);
  g.fill();
  drawIcon(g, key, 256, 232, 250, '#FFFFFF', color);
  g.fillStyle = 'rgba(255,255,255,0.78)';
  g.font = '500 38px Urbanist, system-ui, sans-serif';
  g.textAlign = 'center';
  g.fillText(label, 256, 440, 440);
  return toTexture(c);
}

/** A small glyph used for the sparks that rise from the selected tile. */
export function glyphTexture(key) {
  const [c, g] = canvas(96, 96);
  drawIcon(g, key, 48, 48, 64, '#FFFFFF', '#FFFFFF');
  return toTexture(c);
}

/** Soft round light, used for flares and bokeh. */
export function glowTexture(ring = false) {
  const [c, g] = canvas(256, 256);
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  if (ring) {
    r.addColorStop(0, 'rgba(255,255,255,0.16)');
    r.addColorStop(0.72, 'rgba(255,255,255,0.2)');
    r.addColorStop(0.86, 'rgba(255,255,255,0.34)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
  } else {
    r.addColorStop(0, 'rgba(255,255,255,1)');
    r.addColorStop(0.14, 'rgba(255,255,255,0.62)');
    r.addColorStop(0.45, 'rgba(255,255,255,0.12)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
  }
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  return toTexture(c);
}

/** Thin horizontal and vertical streaks that make the flare feel like a lens. */
export function streakTexture() {
  const [c, g] = canvas(512, 64);
  const r = g.createLinearGradient(0, 0, 512, 0);
  r.addColorStop(0, 'rgba(255,255,255,0)');
  r.addColorStop(0.5, 'rgba(255,255,255,0.95)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 30, 512, 3);
  return toTexture(c);
}

/** A rounded-square halo that sits behind a tile. */
export function haloTexture() {
  const [c, g] = canvas(512, 512);
  g.shadowColor = '#FFFFFF';
  g.shadowBlur = 90;
  g.fillStyle = 'rgba(255,255,255,0.55)';
  g.beginPath();
  g.roundRect(136, 136, 240, 240, 60);
  g.fill();
  return toTexture(c);
}

/** A project screenshot with rounded corners. Fills in once the image has loaded. */
export function screenTexture(src, onLoad) {
  const [c, g] = canvas(1280, 800);
  g.fillStyle = '#0B0D1A';
  g.beginPath();
  g.roundRect(0, 0, 1280, 800, 56);
  g.fill();
  const texture = toTexture(c);
  const img = new window.Image();
  img.onload = () => {
    g.save();
    g.beginPath();
    g.roundRect(14, 14, 1252, 772, 44);
    g.clip();
    const scale = Math.max(1252 / img.width, 772 / img.height);
    g.drawImage(img, 14 + (1252 - img.width * scale) / 2, 14, img.width * scale, img.height * scale);
    g.restore();
    texture.needsUpdate = true;
    onLoad?.();
  };
  img.src = src;
  return texture;
}
