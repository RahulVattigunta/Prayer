import { svgEl, petalPath } from './utils.js';

const CENTRE = 100;
const IN_MS = 4000;
const HOLD_MS = 1500;
const OUT_MS = 6000;

/**
 * A bloom that opens on the inhale and closes on the exhale.
 * Four in, hold, six out — the ratio that actually settles a heart rate.
 */
export function initBreathe({ svg, wordEl, button }) {
  // two rings of petals, drawn once
  for (let ring = 0; ring < 2; ring++) {
    const length = ring ? 58 : 84;
    const width = ring ? 25 : 34;

    for (let i = 0; i < 6; i++) {
      const group = svgEl('g', {
        transform: `rotate(${i * 60 + ring * 30} ${CENTRE} ${CENTRE})`
      });
      group.appendChild(
        svgEl('path', {
          d: petalPath(CENTRE, CENTRE, length, width),
          fill: ring ? 'var(--petal-mid)' : 'var(--blush-pale)',
          stroke: 'var(--petal-edge)',
          'stroke-width': '.8'
        })
      );
      svg.appendChild(group);
    }
  }

  svg.appendChild(
    svgEl('circle', { cx: CENTRE, cy: CENTRE, r: 17, fill: 'var(--gold-seed)' })
  );

  let running = false;
  let timers = [];

  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  function cycle() {
    svg.style.transitionDuration = `${IN_MS}ms`;
    svg.classList.add('open');
    wordEl.textContent = 'in';

    timers.push(
      setTimeout(() => {
        wordEl.textContent = 'hold';

        timers.push(
          setTimeout(() => {
            svg.style.transitionDuration = `${OUT_MS}ms`;
            svg.classList.remove('open');
            wordEl.textContent = 'out';
            timers.push(setTimeout(cycle, OUT_MS));
          }, HOLD_MS)
        );
      }, IN_MS)
    );
  }

  button.addEventListener('click', () => {
    running = !running;

    if (running) {
      button.textContent = 'Stop';
      cycle();
      return;
    }

    clearTimers();
    svg.style.transitionDuration = '800ms';
    svg.classList.remove('open');
    wordEl.innerHTML = '&nbsp;';
    button.textContent = 'Begin';
  });
}
