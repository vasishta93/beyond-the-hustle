// Runs the homepage deck: pins each card, tips it back as the next one covers it,
// and moves the ten lights into place as each story card arrives.
(() => {
  const deck = document.querySelector('.deck');
  const cards = [...deck.querySelectorAll('.card')];
  const beats = cards.filter(c => c.classList.contains('beat'));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lights = [...Array(10).keys()];
  const circle = (rx, ry, cy) => lights.map(i => {
    const a = (i / 10) * Math.PI * 2;
    return [1100 + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });
  // One [x, y] per light for each beat. Phones show x from about 900 to 1300, so key moments stay inside that.
  const places = [
    [[1100, 742], [905, 598], [1262, 566], [1010, 622], [1175, 612], [850, 622], [1420, 552], [1350, 590], [1090, 598], [1530, 540]],
    lights.map(i => [922 + i * 39.5, 764 + (i % 2) * 5]),
    lights.map(i => [990 + (i % 5) * 55, i < 5 ? 758 : 822]),
    circle(165, 48, 806),
    [[1100, 640], [1010, 560], [925, 625], [950, 735], [1040, 790], [1130, 745], [1215, 800], [1285, 700], [1235, 590], [1140, 530]]
  ];
  const move = (beat, phase) => beat.querySelectorAll('.dot').forEach((d, i) => {
    d.style.transform = `translate(${places[phase][i][0]}px, ${places[phase][i][1]}px)`;
  });

  // Every story card gets its own copy of the hero scene; CSS sets its time of day.
  const scene = beats[0].querySelector('.scene');
  beats.slice(1).forEach((beat, i) => {
    const copy = scene.cloneNode(true);
    copy.querySelector('defs').remove();
    beat.prepend(copy);
    move(beat, calm ? i + 1 : i);
  });
  move(beats[0], 0);
  // Drop scenery a card never shows, so the browser has less to draw.
  const unused = [
    '.sky:not(.sky-dawn),.stars,.table,.links', '.sky:not(.sky-morning),.stars,.table,.links', '.sky:not(.sky-day),.stars,.table,.links',
    '.sky:not(.sky-night),.sun,.links', '.sky:not(.sky-night),.sun,.table'
  ];
  beats.forEach((beat, i) => beat.querySelectorAll(unused[i]).forEach(el => el.remove()));
  const arrive = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    move(e.target, beats.indexOf(e.target));
    arrive.unobserve(e.target);
  }), { threshold: 0.55 });
  beats.forEach(b => arrive.observe(b));

  // A card taller than the screen scrolls to its end before it pins.
  const stops = [...deck.querySelectorAll('.stop')];
  const bar = document.querySelector('.topbar').offsetHeight; // the menu stays on top; cards pin just under it
  const view = () => innerHeight - bar;
  const pin = () => cards.forEach((c, i) => {
    c.style.setProperty('--pin', `${bar + Math.min(0, view() - c.offsetHeight)}px`);
    stops[i].style.setProperty('--h', `${c.offsetHeight}px`);
  });
  const sizes = new ResizeObserver(pin);
  cards.forEach(c => sizes.observe(c));
  addEventListener('resize', pin);
  deck.classList.add('stacked');
  // Fetch the pictures further down once the first screen is ready, so they are there before you reach them.
  addEventListener('load', () => deck.querySelectorAll('img[loading=lazy]').forEach(i => { i.decoding = 'async'; i.loading = 'eager'; }));

  // Only the card being covered changes from frame to frame; the rest are left alone.
  const shades = cards.map(c => c.appendChild(Object.assign(document.createElement('i'), { className: 'shade' })));
  const shown = cards.map(() => -1);
  let waiting = false;
  const sink = () => {
    waiting = false;
    const y = scrollY, h = view();
    const starts = stops.map(s => s.offsetTop - bar);
    cards.forEach((c, i) => {
      const covered = i === cards.length - 1 ? 0 : Math.min(1, Math.max(0, 1 - (starts[i + 1] - y) / h));
      if (covered === shown[i]) return;
      shown[i] = covered;
      c.style.transform = covered ? `perspective(1300px) scale(${1 - covered * 0.08}) rotateX(${covered * 12}deg)` : '';
      c.style.opacity = covered === 1 ? 0 : ''; // fully hidden cards are not drawn, but stay reachable by keyboard
      shades[i].style.opacity = covered * 0.45;
    });
  };
  if (!calm) {
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(sink); } }, { passive: true });
    sink();
  }

  // One wheel or trackpad gesture, or one key press, moves one card. Touch gets the same from scroll snapping in CSS.
  if (!calm) {
    const root = document.documentElement;
    const top = i => stops[i].offsetTop - bar;
    const end = i => top(i) + Math.max(0, cards[i].offsetHeight - view());
    let frame = 0, target = 0;
    const halt = () => { cancelAnimationFrame(frame); frame = 0; };
    const here = () => (frame ? target : scrollY);
    const at = y => stops.reduce((found, s, i) => (y >= s.offsetTop - bar - 2 ? i : found), 0);
    const glide = (y, ms) => {
      halt();
      root.style.scrollSnapType = 'none';
      const from = scrollY, began = performance.now();
      target = y;
      const tick = now => {
        const t = Math.min(1, Math.max(0, (now - began) / ms));
        scrollTo({ top: from + (y - from) * (1 - (1 - t) ** 3), behavior: 'instant' });
        frame = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      frame = requestAnimationFrame(tick);
    };
    // Scroll inside a tall card until its edge; only a new gesture goes past it.
    const inside = (dir, by) => {
      const y = here(), i = at(y);
      const room = dir > 0 ? end(i) - y : y - top(i);
      if (room <= 2) return false;
      glide(y + dir * Math.min(room, by), 180);
      return true;
    };
    const next = dir => {
      const i = at(here()) + dir;
      if (cards[i]) glide(dir > 0 ? top(i) : end(i), 650);
    };

    let last = 0, began = 0, size = 0, way = 0, spent = false;
    addEventListener('wheel', e => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
      e.preventDefault();
      const by = Math.abs(e.deltaY) * [1, 32, view()][e.deltaMode], dir = Math.sign(e.deltaY), now = e.timeStamp;
      // Momentum only fades, so a pause, a turn or a fresh push means a new gesture.
      const fresh = now - last > 160 || dir !== way || (now - began > 700 && by > 20 && by > size * 1.8) || (now - began > 900 && by >= 100 && by >= size);
      last = now; size = by; way = dir;
      if (fresh) { began = now; spent = !inside(dir, by); if (spent) next(dir); }
      else if (!spent) inside(dir, by);
    }, { passive: false });

    addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('a,button,input,textarea,select,summary')) return;
      const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
      if (!dir) return;
      e.preventDefault();
      if (!e.repeat && !inside(dir, view() * 0.8)) next(dir);
    });
    addEventListener('pointerdown', halt);
    addEventListener('touchstart', () => { halt(); root.style.scrollSnapType = ''; }, { passive: true });
    let on = 0;
    addEventListener('scroll', () => { on = at(scrollY + 2); }, { passive: true });
    addEventListener('resize', () => { if (root.style.scrollSnapType) { halt(); scrollTo({ top: top(on), behavior: 'instant' }); } });
  }

  // Keyboard focus can land on a card that is underneath: bring that card back.
  deck.addEventListener('focusin', e => {
    const i = cards.indexOf(e.target.closest('.card'));
    const next = cards[i + 1];
    if (i < 0 || !next || !e.target.matches(':focus-visible')) return;
    if (next.getBoundingClientRect().top < e.target.getBoundingClientRect().bottom) {
      scrollTo(0, stops[i].offsetTop - bar + Math.max(0, cards[i].offsetHeight - view()));
    }
  });
})();
