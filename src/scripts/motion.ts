// Motion layer: headline pop, scroll reveals, progress rule. Pure enhancement: skipped for reduced-motion users.
// The selectors in REVEAL must match the `.motion` rule in portfolio.css that pre-hides them.
import { animate, inView, scroll, stagger } from 'motion';

const REVEAL = '.opening-text > :not(h1), .slip, .totals, .acct-head, .row, .entry-d, .closing > *';
const POP = { type: 'spring', stiffness: 260, damping: 18 } as const;

function words(h1: HTMLElement) {
  const spans = (h1.textContent ?? '').trim().split(/\s+/).map((w) => {
    const s = document.createElement('span');
    s.className = 'w';
    s.textContent = w;
    return s;
  });
  h1.replaceChildren(...spans.flatMap((s, i) => (i ? [' ', s] : [s])));
  h1.style.opacity = '1';
  animate(spans, { opacity: [0, 1], y: [28, 0], rotate: [4, 0] }, { ...POP, delay: stagger(0.07) });
}

function reveal() {
  inView(REVEAL, (el) => {
    animate(el, { opacity: [0, 1], y: [16, 0] }, { duration: 0.5, ease: [0.16, 1, 0.3, 1] });
  }, { amount: 0.15 });
}

function progressBar() {
  const bar = document.createElement('div');
  bar.className = 'progress';
  document.body.append(bar);
  scroll(animate(bar, { scaleX: [0, 1] }, { ease: 'linear' }));
}

document.documentElement.dataset.motionReady = '1';
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) try {
  const h1 = document.querySelector<HTMLElement>('.opening h1');
  if (h1) words(h1);
  reveal();
  progressBar();
} catch (err) {
  // Never leave content hidden if the motion layer fails.
  console.error('motion layer failed, showing static page', err);
  document.documentElement.classList.remove('motion');
}
