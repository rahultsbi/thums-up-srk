import gsap from 'gsap';
import { slide, go, config, scrollMode } from '../deck.js';
import { hoverZoom } from '../zoom.js';
import * as open from './open.js';

// Every slide's build: the shared behaviour (videos play while it's on, creatives enlarge on hover) plus its own.

const slides = [...document.querySelectorAll('main > .slide')];
const indexOf = (hash) => slides.findIndex((s) => '#' + s.id === hash);

/** Meet and greet, social seeding: the first item arrives with the slide, each next one on a click. */
function steps(tl, el) {
  [...el.querySelectorAll('.beat, .seed-col')].forEach((s, i) => {
    if (i) tl.addLabel('step' + i, '>');
    config.enter(tl, [s], i ? 'step' + i : 0.4);
  });
}

/** Creator ecosystem: each cohort's size counts up. */
function counts(tl, el) {
  el.querySelectorAll('.count').forEach((out, i) => {
    const roll = { v: 0 };
    out.textContent = '0';
    tl.to(roll, { v: +out.dataset.n, duration: 1.2, ease: 'power2.out', onUpdate: () => (out.textContent = Math.round(roll.v)) }, 0.5 + i * 0.12);
  });
}

/** Thunderverse VR: one frame per click: the picture crossfades and its line lights up. */
function frames(tl, el) {
  if (scrollMode) return; // the phone page shows them all
  const shots = [...el.querySelectorAll('.frames-shots img')];
  const lines = [...el.querySelectorAll('.frames-steps li')];
  gsap.set(shots.slice(1), { opacity: 0 });
  gsap.set(lines.slice(1), { opacity: 0.28 });
  lines.forEach((line, i) => {
    if (!i) return;
    const at = 'frame' + i;
    tl.addLabel(at, i === 1 ? tl.duration() : '>') // the first stop waits for the whole entrance
      .to(shots[i], { opacity: 1, duration: 0.7, ease: 'power2.out' }, at) // stacked in order, so each covers the last
      .to(lines[i - 1], { opacity: 0.28, duration: 0.4 }, at)
      .to(line, { opacity: 1, duration: 0.4 }, at);
  });
}

/** Ranveer's ad and the creator's take, side by side: the same length (extract-deck.py TRIM), started and looped
 * together, and the right one is pulled back onto the left one's clock, so every cut lands on the same frame. */
function inSync(tl, el) {
  const [a, b] = el.querySelectorAll('video');
  const pull = () => {
    if (!b.paused && Math.abs(b.currentTime - a.currentTime) > 0.1) b.currentTime = a.currentTime;
  };
  a.addEventListener('timeupdate', pull);
  return () => a.removeEventListener('timeupdate', pull);
}

/** What is Thunderverse: each bottle cap lands on a click, then "= The Thunderverse" wipes in with the line. */
function caps(tl, el) {
  const caps = [...el.querySelectorAll('.what-cap')];
  const sum = el.querySelector('.what-sum');
  const line = el.querySelector('.what-line');
  caps.forEach((cap, i) => {
    const at = 'cap' + i;
    tl.addLabel(at, i ? '>' : tl.duration()) // the first stop waits for the whole entrance
      .fromTo(cap, { opacity: 0, scale: 0.35, rotation: -150 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.4)', immediateRender: true }, at);
  });
  tl.addLabel('sum', '>')
    .fromTo(sum, { opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' }, { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut', immediateRender: true }, 'sum')
    .fromTo(line, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', immediateRender: true }, 'sum+=0.7');
}

const own = { open: open.build, ecosystem: counts, vr: frames, meet: steps, seeding: steps, 'in-ad': inSync, what: caps };

/** Videos run only while their slide is on; a long reel loads only when its slide is near. */
function videos(tl, el) {
  const vids = [...el.querySelectorAll('video')];
  if (!vids.length) return;
  tl.call(() => vids.forEach((v) => {
    v.preload = 'auto';
    v.play().catch(() => {});
  }), null, 0.3);
  return () => vids.forEach((v) => v.pause());
}

function zoom(el) {
  const items = [...el.querySelectorAll('.zoomable')];
  return items.length ? hoverZoom(el, items, (it) => it.querySelector('.frame') ?? it) : null;
}

export function init() {
  open.init();
  for (const el of slides) {
    slide(el.id, (tl, el) => {
      const leaves = [videos(tl, el), scrollMode ? null : zoom(el), own[el.id]?.(tl, el)];
      return () => leaves.forEach((f) => f?.());
    });
  }
  // The run of show's moments and the cohort cards are links to their slides.
  document.querySelectorAll('.moments a, .cohorts a').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    go(indexOf(a.getAttribute('href')));
  }));
}
