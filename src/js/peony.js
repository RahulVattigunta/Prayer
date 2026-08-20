import { TRUTHS, REMAINING_WORDS } from '../content.js';
import { svgEl, petalPath, prefersReducedMotion } from './utils.js';

const CX = 130;
const CY = 130;
const OUTER = { length: 112, width: 44 };
const INNER = { length: 62, width: 27 };

/**
 * A peony with two rings of petals. The outer ring is pullable —
 * each petal drifts off and leaves a line behind it.
 */
export function initPeony({ svg, saidEl, hintEl }) {
  const fade = prefersReducedMotion() ? 0 : 180;
  let pulled = 0;

  // inner ring, offset so the outer petals sit in the gaps
  for (let i = 0; i < 6; i++) {
    const group = svgEl('g', { transform: `rotate(${i * 60 + 30} ${CX} ${CY})` });
    group.appendChild(
      svgEl('path', {
        d: petalPath(CX, CY, INNER.length, INNER.width),
        fill: 'var(--petal-mid)',
        stroke: '#c98d89',
        'stroke-width': '.8'
      })
    );
    svg.appendChild(group);
  }

  // outer ring — these are the ones she pulls
  TRUTHS.forEach((line, i) => {
    const angle = i * 60;

    const group = svgEl('g', {
      class: 'petal',
      tabindex: '0',
      role: 'button',
      'aria-label': 'Pull a petal'
    });

    // The rotation lives in CSS, not in a transform="rotate(a cx cy)"
    // attribute: the attribute carries its own origin, which would then
    // compound with the `transform-origin` in .petal and throw the petal
    // clear of the flower — far enough to swallow taps on the controls.
    group.style.transform = `rotate(${angle}deg)`;

    group.appendChild(
      svgEl('path', {
        class: 'petal__shape',
        d: petalPath(CX, CY, OUTER.length, OUTER.width),
        fill: i % 2 ? 'var(--blush-pale)' : 'var(--blush)',
        stroke: 'var(--petal-edge)',
        'stroke-width': '.9'
      })
    );

    // the crease every real petal has down its spine
    group.appendChild(
      svgEl('path', {
        d: `M ${CX} ${CY - 12} L ${CX} ${CY - 100}`,
        stroke: 'var(--petal-crease)',
        'stroke-width': '.7',
        opacity: '.55',
        fill: 'none'
      })
    );

    function pull() {
      if (group.classList.contains('pulled')) return;

      // translate first so the petal falls straight down the card,
      // then carry its own rotation plus a little tumble
      const drift = (Math.random() - 0.5) * 70;
      const tumble = angle + (drift > 0 ? 55 : -55);
      group.style.transform = `translate(${drift}px, 190px) rotate(${tumble}deg) scale(.7)`;
      group.classList.add('pulled');
      pulled += 1;

      saidEl.classList.remove('show');
      setTimeout(() => {
        saidEl.textContent = line;
        saidEl.classList.add('show');
      }, fade);

      const left = TRUTHS.length - pulled;
      hintEl.textContent = left
        ? `${REMAINING_WORDS[left - 1]} left`
        : 'every one of them was true';
    }

    group.addEventListener('click', pull);
    group.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        pull();
      }
    });

    svg.appendChild(group);
  });

  // seed head
  svg.appendChild(svgEl('circle', { cx: CX, cy: CY, r: 21, fill: 'var(--gold-seed)' }));

  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2;
    const radius = 9 + (i % 3) * 4;
    svg.appendChild(
      svgEl('circle', {
        cx: CX + Math.cos(angle) * radius,
        cy: CY + Math.sin(angle) * radius,
        r: 1.9,
        fill: 'var(--gold-deep)',
        opacity: '.8'
      })
    );
  }
}
