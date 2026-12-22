import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import './styles/base.css';

import * as deck from './deck.js';
import * as slides from './sections/slides.js';
import './variants/storm.css';
import storm from './variants/storm.js';
import * as track from './track.js';
import { moments, cohorts, creators, hosts, hostsMore, asks, pages, slug, creatorByName, fmtFollowers } from './data/content.js';

// One look: Storm Night, as on the Thunder Land site. / and /storm serve this page (vercel.json).

const pad = (i) => String(i + 1).padStart(2, '0');
const photo = (name) => `<img src="/img/cr-${slug(name)}.webp" alt="" loading="lazy" />`;
const crew = (list) => list.map((c) => `<li data-reveal>${photo(c.name)}<b>${c.name}</b><small>@${c.handle}</small><span class="fol"><i>${fmtFollowers(c.followers)}</i> followers</span></li>`).join('');
const pop = creators.filter((c) => c.cohort === 'pop');
const hostCards = (list) => list.map((h) => `<li data-reveal><figure class="frame"><img src="/img/${h.img}.webp" alt="" /></figure><div><h3>${h.name}</h3><p class="fol"><i>${fmtFollowers(h.followers)}</i> Instagram followers</p><dl class="notes"><dt>Style</dt><dd>${h.style}</dd></dl></div></li>`).join('');
const lists = {
  moments: () => moments.map((m, i) => {
    const inner = `<span class="m-n">${pad(i)}</span><time>${m.time}</time><b>${m.name}</b><span class="m-line">${m.line}</span>`;
    return `<li data-reveal${m.srk ? ' class="is-srk"' : ''}>${m.to ? `<a href="#${m.to}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
  }).join(''),
  cohorts: () => cohorts.map((c) => `<li data-reveal><a href="#${c.id}"><b class="count" data-n="${c.n}">${c.n}</b><small>creators</small><h3>${c.name}</h3><p>${c.who}</p><p class="why">${c.why}</p></a></li>`).join(''),
  'crew-reach': () => crew(creators.filter((c) => c.cohort === 'reach')),
  'crew-pop-1': () => crew(pop.slice(0, 10)),
  'crew-pop-2': () => crew(pop.slice(10)),
  'crew-friends': () => crew(creators.filter((c) => c.cohort === 'friends')),
  'crew-thrill': () => crew(creators.filter((c) => c.cohort === 'thrill')),
  pages: () => pages.map(([group, list]) => `<div data-reveal><h3>${group}</h3><ul class="pg">${list.map((p) => `<li><img src="/img/pg-${p.img}.webp" alt="" /><b>${p.name}</b><small>@${p.handle}${p.yt ? ' · YouTube' : ''}</small><span class="fol"><i>${fmtFollowers(p.followers)}</i> ${p.yt ? 'subscribers' : 'followers'}</span></li>`).join('')}</ul></div>`).join(''),
  hosts: () => hostCards(hosts),
  'hosts-more': () => hostCards(hostsMore),
  asks: () => asks.map(([name, ask]) => `<li data-reveal>${photo(name)}<div><b>${name}</b> <small>@${creatorByName(name).handle}</small><p>${ask}</p></div></li>`).join(''),
};

async function start() {
  document.querySelectorAll('[data-list]').forEach((ul) => (ul.innerHTML = lists[ul.dataset.list]()));
  await document.fonts.ready;
  Object.assign(deck.config, { enter: storm.enter, strike: storm.strike, bolt: storm.bolt });

  slides.init();
  document.documentElement.classList.remove('is-loading');
  deck.start(0.2);
  track.start(); // who watched which slide, for how long (api/track.js)
  document.documentElement.classList.add('is-ready'); // read by scripts/smoke.mjs
}

start();
