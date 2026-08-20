/** The last thing on the last card: tap to fill it in. */
export function initHeart({ button, hintEl }) {
  const shape = button.querySelector('path');
  let loved = false;

  button.addEventListener('click', () => {
    loved = !loved;
    button.classList.toggle('lit', loved);
    shape.setAttribute('fill', loved ? 'currentColor' : 'none');
    hintEl.textContent = loved ? 'received — and returned' : 'tap the heart';
  });
}
