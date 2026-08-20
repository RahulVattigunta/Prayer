const MAX_SHOWN = 24;

const CANDLE_SVG = `
  <svg viewBox="0 0 15 40" width="100%" height="100%" aria-hidden="true">
    <ellipse cx="7.5" cy="6" rx="6.5" ry="5" fill="#e8c98f" opacity=".28"/>
    <path d="M7.5 1 C10 5.5 9.2 9 7.5 10 C5.8 9 5 5.5 7.5 1Z" fill="#d99b4e"/>
    <path d="M7.5 4 C8.7 6.4 8.3 8.3 7.5 9 C6.7 8.3 6.3 6.4 7.5 4Z" fill="#f6e2b4"/>
    <rect x="4" y="11" width="7" height="27" rx="1.4" fill="#f2ece0"/>
    <rect x="4" y="11" width="2.6" height="27" rx="1.2" fill="#dcd2c0" opacity=".8"/>
  </svg>`;

/** Each tap adds a lit candle and bumps the tally. */
export function initCandles({ row, tallyEl, button }) {
  let lit = 0;

  button.addEventListener('click', () => {
    lit += 1;
    tallyEl.textContent = lit;

    const candle = document.createElement('div');
    candle.className = 'candle';
    candle.innerHTML = CANDLE_SVG;
    row.appendChild(candle);

    // keep the row from overrunning the card
    if (row.children.length > MAX_SHOWN) {
      row.removeChild(row.firstChild);
    }
  });
}
