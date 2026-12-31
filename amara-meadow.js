/* Decorative, non-interactive watercolor sprites in the empty meadow. */
(() => {
  'use strict';
  const selector = '.event-timeline.scent-timeline, .care-schedule, .care-health-history .event-timeline';
  const art = [
    { src: './art/amara-sniff-1.webp', ratio: 256 / 320 },
    { src: './art/amara-sniff-2.webp', ratio: 239 / 320 },
    { src: './art/amara-sniff-3.webp', ratio: 174 / 320 }
  ];
  const layers = new WeakMap();
  const observed = new Set();
  let frame = 0;
  const hash = value => {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
    return h >>> 0;
  };
  function random(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  const overlaps = (a, b, pad = 0) => a.x < b.x + b.w + pad && a.x + a.w + pad > b.x && a.y < b.y + b.h + pad && a.y + a.h + pad > b.y;
  function layout(timeline) {
    const width = timeline.clientWidth, height = timeline.clientHeight;
    if (!width || !height) return;
    const isCare = timeline.classList.contains('care-schedule');
    const rows = [...timeline.querySelectorAll(isCare ? '.care-entry' : '.timeline-day > .event')];
    const origin = timeline.getBoundingClientRect();
    const sx = origin.width / timeline.offsetWidth || 1, sy = origin.height / timeline.offsetHeight || 1;
    const rect = element => {
      const r = element.getBoundingClientRect();
      return { x: (r.left - origin.left) / sx, y: (r.top - origin.top) / sy, w: r.width / sx, h: r.height / sy };
    };
    const headings = [...timeline.querySelectorAll('.group-day')];
    // In the regular health history, the article is much wider than its centered content.
    // Protect complete scent rows; for wide health/care entries protect the actual
    // text, icon and button rectangles, including individual wrapped text lines.
    const blockers = [...headings, ...rows.flatMap(row => isCare
      ? [...row.querySelectorAll('.due-art, .care-home-link, .care-today-chip, .btn')]
      : timeline.classList.contains('scent-timeline') ? [row] : [...row.querySelectorAll('.event-body, time')])].map(rect).filter(r => r.w && r.h);
    if (isCare) for (const row of rows) for (const small of row.querySelectorAll('.care-due-copy small')) {
      const range = document.createRange(); range.selectNodeContents(small);
      for (const r of range.getClientRects()) if (r.width && r.height) blockers.push({ x: (r.left - origin.left) / sx, y: (r.top - origin.top) / sy, w: r.width / sx, h: r.height / sy });
    }
    blockers.sort((a, b) => a.y - b.y);
    const key = rows.map(row => row.dataset.event || row.dataset.careId || '').join('|');
    const signature = [width, height, key, ...blockers.map(r => [r.x, r.y, r.w, r.h].map(v => Math.round(v * 2)).join(','))].join(';');
    let state = layers.get(timeline);
    if (state?.signature === signature) return;
    let layer = state?.layer || timeline.querySelector(':scope > .amara-meadow-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'amara-meadow-layer';
      layer.setAttribute('aria-hidden', 'true');
      timeline.append(layer);
    }
    layers.set(timeline, { signature, layer });
    const rand = random(hash(key + '|' + (isCare ? 'care' : 'diary')));
    const dogs = [];
    // Use vertical bands, not row indices or fixed left/right lanes. Each band searches
    // the whole width, with a slight preference for open interior space.
    const density = isCare ? 300 : 260;
    const count = rows.length >= 2 ? Math.max(1, Math.round(height / density)) : 0;
    const band = height / Math.max(count, 1);
    const maxWidth = .90 * Math.min(isCare ? 112 : 126, Math.max(80, width * .32));
    const minWidth = Math.round(Math.min(maxWidth, .90 * (isCare ? 62 : 67)));
    const phase = Math.floor(rand() * art.length);
    let firstBlocker = 0;
    for (let i = 0; i < count; i++) {
      const top = i * band, bottom = Math.min(height, top + band);
      while (firstBlocker < blockers.length && blockers[firstBlocker].y + blockers[firstBlocker].h < top - 12) firstBlocker++;
      const near = [];
      for (let j = firstBlocker; j < blockers.length && blockers[j].y < bottom + 12; j++) if (blockers[j].y + blockers[j].h > top - 12) near.push(blockers[j]);
      const preferredWidth = maxWidth * (.82 + rand() * .18);
      const firstPose = (i + phase) % art.length;
      let best = null;
      for (let step = 0; step < 5 && !best; step++) {
        const w = Math.max(minWidth, Math.round(preferredWidth * (1 - step * .14)));
        for (let p = 0; p < art.length; p++) {
          const pose = (firstPose + p) % art.length, h = Math.ceil(w * art[pose].ratio);
          const xMax = width - w - 5, yMin = top + 5, yMax = bottom - h - 5;
          if (xMax < 5 || yMax < yMin) continue;
          // Random positions with a small deterministic grid fallback for narrow gaps.
          const points = Array.from({ length: 60 }, () => [5 + rand() * (xMax - 5), yMin + rand() * (yMax - yMin)]);
          for (let y = yMin; y <= yMax; y += 14) for (let x = 5; x <= xMax; x += 14) points.push([x, y]);
          for (const [x0, y0] of points) {
            const candidate = { x: Math.round(x0), y: Math.round(y0), w, h, pose };
            if (near.some(b => overlaps(candidate, b, 7)) || dogs.slice(-2).some(b => overlaps(candidate, b, 16))) continue;
            const centerX = (candidate.x + w / 2) / width;
            const interior = 1 - 2 * Math.abs(centerX - .5);
            const previous = dogs[dogs.length - 1];
            const repeatedX = previous ? Math.max(0, 1 - Math.abs(candidate.x + w / 2 - previous.x - previous.w / 2) / Math.max(w, previous.w)) : 0;
            const score = rand() * .65 + interior * .5 - repeatedX * .5 - p * .15;
            if (!best || score > best.score) best = { ...candidate, score };
          }
        }
      }
      if (best) dogs.push({ ...best, flip: rand() < .5 });
    }
    layer.replaceChildren(...dogs.map(dog => {
      const img = document.createElement('img');
      img.className = 'amara-meadow-dog';
      img.alt = '';
      img.draggable = false;
      img.decoding = 'async';
      img.loading = 'lazy';
      img.src = art[dog.pose].src;
      Object.assign(img.style, { left: `${dog.x}px`, top: `${dog.y}px`, width: `${dog.w}px`, height: `${dog.h}px`, transform: dog.flip ? 'scaleX(-1)' : 'none' });
      return img;
    }));
  }
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
  function update() {
    frame = 0;
    const timelines = new Set(document.querySelectorAll(selector));
    for (const timeline of observed) if (!timelines.has(timeline)) { resize?.unobserve(timeline); observed.delete(timeline); }
    for (const timeline of timelines) {
      if (!observed.has(timeline)) { observed.add(timeline); resize?.observe(timeline); }
      if (timeline.getClientRects().length) layout(timeline);
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  const isLayer = node => node.nodeType === 1 && (node.classList.contains('amara-meadow-layer') || node.closest('.amara-meadow-layer'));
  const mutations = new MutationObserver(records => {
    if (records.some(record => {
      if (isLayer(record.target)) return false;
      if (record.type === 'childList') {
        const changed = [...record.addedNodes, ...record.removedNodes];
        if (changed.length && changed.every(isLayer)) return false;
      }
      const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      if (target?.closest(selector)) return true;
      if (record.type === 'attributes') return !!target?.querySelector(selector);
      if (record.type === 'childList') return [...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === 1 && (node.matches(selector) || node.querySelector(selector)));
      return false;
    })) schedule();
  });
  for (const root of [document.getElementById('main'), document.getElementById('dialogBody')]) {
    if (root) mutations.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['open', 'hidden'] });
  }
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('toggle', schedule, true);
  document.fonts?.ready.then(schedule);
  schedule();
})();
