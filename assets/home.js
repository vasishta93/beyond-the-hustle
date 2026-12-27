// Runs the homepage deck: pins each card, sinks it back as the next one covers it,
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
  const arrive = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    move(e.target, beats.indexOf(e.target));
    arrive.unobserve(e.target);
  }), { threshold: 0.55 });
  beats.forEach(b => arrive.observe(b));

  // A card taller than the screen scrolls to its end before it pins.
  const pin = () => cards.forEach(c => c.style.setProperty('--pin', `${Math.min(0, innerHeight - c.offsetHeight)}px`));
  const sizes = new ResizeObserver(pin);
  cards.forEach(c => sizes.observe(c));
  addEventListener('resize', pin);
  deck.classList.add('stacked');

  let waiting = false;
  const sink = () => {
    waiting = false;
    const tops = cards.map(c => c.offsetTop - scrollY);
    cards.slice(0, -1).forEach((c, i) => {
      const covered = Math.min(1, Math.max(0, 1 - tops[i + 1] / innerHeight));
      c.style.setProperty('--covered', covered.toFixed(3));
    });
  };
  if (!calm) {
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(sink); } }, { passive: true });
    sink();
  }

  // Keyboard focus can land on a card that is underneath: bring that card back.
  deck.addEventListener('focusin', e => {
    const i = cards.indexOf(e.target.closest('.card'));
    const next = cards[i + 1];
    if (i < 0 || !next || !e.target.matches(':focus-visible')) return;
    if (next.getBoundingClientRect().top < e.target.getBoundingClientRect().bottom) {
      const stops = deck.querySelectorAll('.stop');
      scrollTo(0, stops[i].offsetTop + Math.max(0, cards[i].offsetHeight - innerHeight));
    }
  });
})();
