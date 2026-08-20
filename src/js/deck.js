const SWIPE_DISTANCE = 55;

/**
 * Turns a set of .card elements into a deck you step through by
 * button, swipe, or arrow key. Returns { go, current } so other
 * modules (the wax seal, for one) can drive it.
 */
export function initDeck({ cards, prevButton, nextButton, budsContainer }) {
  let index = 0;

  cards.forEach((_, i) => {
    const bud = document.createElement('button');
    bud.setAttribute('aria-label', `Card ${i + 1}`);
    bud.addEventListener('click', () => go(i));
    budsContainer.appendChild(bud);
  });

  const buds = [...budsContainer.children];

  function go(next) {
    index = Math.max(0, Math.min(cards.length - 1, next));

    cards.forEach((card, i) => card.classList.toggle('active', i === index));
    buds.forEach((bud, i) => bud.classList.toggle('on', i <= index));

    prevButton.disabled = index === 0;
    nextButton.textContent = index === cards.length - 1 ? 'Start over' : 'Next';
  }

  prevButton.addEventListener('click', () => go(index - 1));
  nextButton.addEventListener('click', () =>
    go(index === cards.length - 1 ? 0 : index + 1)
  );

  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') go(index + 1);
    if (event.key === 'ArrowLeft') go(index - 1);
  });

  // swipe, since this is mostly going to be read on a phone
  let startX = 0;
  let startY = 0;

  window.addEventListener(
    'touchstart',
    (event) => {
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    (event) => {
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;
      const horizontal = Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.6;
      if (horizontal) go(index + (dx < 0 ? 1 : -1));
    },
    { passive: true }
  );

  go(0);

  return {
    go,
    get current() {
      return index;
    }
  };
}
