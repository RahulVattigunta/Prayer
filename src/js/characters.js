import { svgEl } from './utils.js';

/**
 * The two of you, drawn rather than set in emoji so the pair sits in the
 * same world as the botanicals. Each character exposes setMood(), which
 * redraws only the face — brows, eyes, mouth — so expressions can change
 * line by line as the story runs.
 */

const HEAD = { x: 40, y: 46, r: 25 };

/* Each mood is a brow tilt (degrees, applied mirrored per side),
   an eye style, and a mouth shape. */
const MOODS = {
  neutral:   { brow: 0,   eye: 'open',   mouth: 'flat' },
  soft:      { brow: 2,   eye: 'open',   mouth: 'soft' },
  warm:      { brow: 2,   eye: 'happy',  mouth: 'smile' },
  smile:     { brow: 0,   eye: 'open',   mouth: 'smile' },
  beam:      { brow: 4,   eye: 'happy',  mouth: 'beam' },
  worried:   { brow: -16, eye: 'open',   mouth: 'frown' },
  sheepish:  { brow: -10, eye: 'happy',  mouth: 'small' },
  brave:     { brow: 0,   eye: 'open',   mouth: 'small' },
  surprised: { brow: 8,   eye: 'wide',   mouth: 'oh' }
};

const MOUTHS = {
  flat:  'M 34 60 L 46 60',
  soft:  'M 34 59 Q 40 63 46 59',
  small: 'M 35 59 Q 40 63 45 60',
  smile: 'M 33 58 Q 40 66 47 58',
  beam:  'M 32 58 Q 40 69 48 58',
  frown: 'M 34 62 Q 40 57 46 62',
  oh:    null // drawn as an ellipse instead
};

function drawFace(group, mood) {
  // start from scratch each time so moods can't stack up
  group.replaceChildren();

  const { brow, eye, mouth } = MOODS[mood] ?? MOODS.neutral;
  const eyeY = 45;
  const eyes = [34, 46];

  eyes.forEach((cx, i) => {
    const side = i === 0 ? 1 : -1; // mirror the brow so both tilt inward

    group.appendChild(
      svgEl('line', {
        x1: cx - 4.5,
        y1: eyeY - 8,
        x2: cx + 4.5,
        y2: eyeY - 8,
        stroke: 'var(--feature)',
        'stroke-width': 1.6,
        'stroke-linecap': 'round',
        transform: `rotate(${brow * side} ${cx} ${eyeY - 8})`
      })
    );

    if (eye === 'happy') {
      // a closed, upturned eye — the one that reads as genuine
      group.appendChild(
        svgEl('path', {
          d: `M ${cx - 3.6} ${eyeY + 1} Q ${cx} ${eyeY - 4} ${cx + 3.6} ${eyeY + 1}`,
          fill: 'none',
          stroke: 'var(--feature)',
          'stroke-width': 1.8,
          'stroke-linecap': 'round'
        })
      );
    } else {
      group.appendChild(
        svgEl('circle', {
          cx,
          cy: eyeY,
          r: eye === 'wide' ? 3.4 : 2.6,
          fill: 'var(--feature)'
        })
      );
    }
  });

  if (mouth === 'oh') {
    group.appendChild(
      svgEl('ellipse', { cx: 40, cy: 61, rx: 2.6, ry: 3.4, fill: 'var(--feature)' })
    );
  } else {
    group.appendChild(
      svgEl('path', {
        d: MOUTHS[mouth],
        fill: 'none',
        stroke: 'var(--feature)',
        'stroke-width': 1.8,
        'stroke-linecap': 'round'
      })
    );
  }
}

/**
 * Draws one character into an <svg> and returns a handle for their face.
 * @param {SVGSVGElement} svg
 * @param {'her'|'him'} who
 */
export function createCharacter(svg, who) {
  const isHer = who === 'her';
  const hair = isHer ? 'var(--hair-her)' : 'var(--hair-him)';

  svg.setAttribute('viewBox', '0 0 80 110');

  // shoulders
  svg.appendChild(
    svgEl('path', {
      d: 'M 12 110 C 12 92 24 84 40 84 C 56 84 68 92 68 110 Z',
      // she wears the card's blush, he wears its sage, so the pair reads
      // as two people at a glance rather than one drawn twice
      fill: isHer ? 'var(--blush)' : 'var(--sage)'
    })
  );

  // neck
  svg.appendChild(svgEl('rect', { x: 35, y: 66, width: 10, height: 16, rx: 5, fill: 'var(--skin)' }));

  // her hair falls behind the head
  if (isHer) {
    svg.appendChild(
      svgEl('path', {
        d: 'M 12 48 C 12 24 26 14 40 14 C 54 14 68 24 68 48 L 68 88 C 62 78 60 66 60 56 L 20 56 C 20 66 18 78 12 88 Z',
        fill: hair
      })
    );
  }

  // head
  svg.appendChild(
    svgEl('circle', {
      cx: HEAD.x,
      cy: HEAD.y,
      r: HEAD.r,
      fill: 'var(--skin)',
      stroke: 'var(--skin-line)',
      'stroke-width': 0.8
    })
  );

  // ears
  svg.appendChild(svgEl('circle', { cx: 15.5, cy: 48, r: 4, fill: 'var(--skin)' }));
  svg.appendChild(svgEl('circle', { cx: 64.5, cy: 48, r: 4, fill: 'var(--skin)' }));

  // hair on top
  svg.appendChild(
    svgEl('path', {
      d: isHer
        ? 'M 15 44 C 15 24 27 15 40 15 C 53 15 65 24 65 44 C 60 34 52 30 40 30 C 30 30 20 34 15 44 Z'
        : 'M 16 44 C 16 25 27 16 40 16 C 53 16 64 25 64 44 C 58 36 50 32 40 32 C 30 32 21 36 16 44 Z',
      fill: hair
    })
  );

  // a small flower tucked into her hair, tying her to the rest of the card
  if (isHer) {
    const bloom = svgEl('g', { transform: 'translate(60 30)' });
    for (let i = 0; i < 5; i++) {
      bloom.appendChild(
        svgEl('ellipse', {
          cx: 0,
          cy: -3.4,
          rx: 2.1,
          ry: 3.4,
          fill: 'var(--blush-pale)',
          transform: `rotate(${i * 72})`
        })
      );
    }
    bloom.appendChild(svgEl('circle', { r: 1.8, fill: 'var(--gold-seed)' }));
    svg.appendChild(bloom);
  }

  // cheeks
  svg.appendChild(svgEl('ellipse', { cx: 27, cy: 55, rx: 4.6, ry: 3, fill: 'var(--cheek)' }));
  svg.appendChild(svgEl('ellipse', { cx: 53, cy: 55, rx: 4.6, ry: 3, fill: 'var(--cheek)' }));

  const face = svgEl('g', { class: 'face' });
  svg.appendChild(face);

  drawFace(face, 'neutral');

  return {
    setMood: (mood) => drawFace(face, mood)
  };
}
