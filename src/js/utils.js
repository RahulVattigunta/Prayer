export const SVG_NS = 'http://www.w3.org/2000/svg';

/** Honour the reader's motion preference everywhere, not just in CSS. */
export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Build an SVG element with attributes in one call. */
export function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  return el;
}

/**
 * One petal, drawn from the flower's centre outward.
 * Returns a closed path with the slight asymmetry a real petal has.
 */
export function petalPath(cx, cy, length, width) {
  return `M ${cx} ${cy}
          C ${cx - width} ${cy - length * 0.45},
            ${cx - width * 0.75} ${cy - length * 0.86},
            ${cx} ${cy - length}
          C ${cx + width * 0.75} ${cy - length * 0.86},
            ${cx + width} ${cy - length * 0.45},
            ${cx} ${cy} Z`;
}
