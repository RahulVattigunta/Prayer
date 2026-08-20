import { VERSES } from '../content.js';
import { prefersReducedMotion } from './utils.js';

/** Scripture card: cross-fades between verses on request. */
export function initVerses({ textEl, refEl, hintEl, button }) {
  const fade = prefersReducedMotion() ? 0 : 180;
  let index = 0;

  function paint() {
    textEl.style.opacity = 0;

    setTimeout(() => {
      const verse = VERSES[index];
      textEl.textContent = `“${verse.text}”`;
      refEl.textContent = verse.ref;
      hintEl.textContent = `${index + 1} of ${VERSES.length}`;
      textEl.style.opacity = 1;
    }, fade);
  }

  button.addEventListener('click', () => {
    index = (index + 1) % VERSES.length;
    paint();
  });

  paint();
}
