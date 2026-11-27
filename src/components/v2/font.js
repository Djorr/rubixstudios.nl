const FONT_URL = 'https://fonts.googleapis.com/css2?family=Urbanist:wght@200;300;400;500;600;700&display=swap';

/** Loads the typeface of the 3D pages once; resolves when it can be drawn on a canvas. */
export function loadFont() {
  let link = document.querySelector(`link[href="${FONT_URL}"]`);
  const loaded = new Promise((resolve) => {
    if (link) return resolve();
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    link.onload = resolve;
    link.onerror = resolve;
    document.head.appendChild(link);
    return undefined;
  });
  const timeout = new Promise((resolve) => window.setTimeout(resolve, 1500));
  return Promise.race([loaded.then(() => document.fonts?.load('500 38px Urbanist')).catch(() => {}), timeout]);
}
