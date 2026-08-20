import { prefersReducedMotion } from './utils.js';

const TONES = ['rgba(230,179,174,1)', 'rgba(242,214,207,1)'];

/**
 * Petals drifting across the whole viewport, above the card.
 * Each one is a teardrop bezier rather than a circle, so it reads as
 * a petal even at 8px.
 */
export function initPetals(canvas) {
  const ctx = canvas.getContext('2d');
  const reduce = prefersReducedMotion();
  let petals = [];

  const seed = () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    // kept small: these are ambience behind the card, not confetti
    radius: (5 + Math.random() * 4) * devicePixelRatio,
    fall: (0.18 + Math.random() * 0.32) * devicePixelRatio,
    sway: 0.5 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    spin: Math.random() * Math.PI * 2,
    spinRate: (Math.random() - 0.5) * 0.008,
    tone: TONES[Math.random() > 0.55 ? 0 : 1]
  });

  function resize() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    const count = reduce ? 0 : Math.max(7, Math.floor(window.innerWidth / 130));
    petals = Array.from({ length: count }, seed);
  }

  function drawPetal(petal, x, time) {
    const r = petal.radius;
    ctx.save();
    ctx.translate(x, petal.y);
    ctx.rotate(petal.spin + time * petal.spinRate);
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = petal.tone;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.bezierCurveTo(r * 0.95, -r * 0.35, r * 0.62, r * 0.85, 0, r);
    ctx.bezierCurveTo(-r * 0.62, r * 0.85, -r * 0.95, -r * 0.35, 0, -r);
    ctx.fill();
    ctx.restore();
  }

  function frame(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const petal of petals) {
      petal.y += petal.fall;

      if (petal.y - petal.radius > canvas.height) {
        Object.assign(petal, seed());
        petal.y = -petal.radius;
      }

      const drift = Math.sin((time / 1500) * petal.sway + petal.phase) * 34 * devicePixelRatio;
      drawPetal(petal, petal.x + drift, time);
    }

    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(frame);
}
