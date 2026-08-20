/**
 * Generates a small tile of paper grain once at load and hands it to
 * CSS as --paper-tex. Cheaper and crisper than shipping an image, and
 * it keeps the card a single self-contained file.
 */
export function initPaperGrain(tile = 140) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = tile;

  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(tile, tile);

  for (let i = 0; i < image.data.length; i += 4) {
    // a narrow band of near-white keeps this a texture, not noise
    const value = 236 + Math.random() * 19;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = value;
    image.data[i + 3] = 255;
  }

  ctx.putImageData(image, 0, 0);
  document.documentElement.style.setProperty('--paper-tex', `url(${canvas.toDataURL()})`);
}
