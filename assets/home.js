// Moves the ten lights and changes the time of day as each part of the story scrolls in.
(() => {
  const journey = document.querySelector('.journey');
  const dots = [...journey.querySelectorAll('.dot')];
  const beats = [...journey.querySelectorAll('.beat')];
  const circle = (rx, ry, cy) => dots.map((_, i) => {
    const a = (i / dots.length) * Math.PI * 2;
    return [1100 + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });
  // One [x, y] per light for each beat. Phones show x from about 900 to 1300, so key moments stay inside that.
  const places = [
    [[1100, 772], [905, 598], [1262, 566], [1010, 622], [1175, 612], [850, 622], [1420, 552], [1350, 590], [1090, 598], [1530, 540]],
    dots.map((_, i) => [1262 - i * 36, 768 + Math.sin(i / 1.6) * 9]),
    dots.map((_, i) => [922 + i * 39.5, 764 + (i % 2) * 5]),
    dots.map((_, i) => [990 + (i % 5) * 55, i < 5 ? 758 : 822]),
    circle(165, 48, 806),
    [[1100, 640], [1010, 560], [925, 625], [950, 735], [1040, 790], [1130, 745], [1215, 800], [1285, 700], [1235, 590], [1140, 530]]
  ];
  const go = phase => {
    journey.dataset.phase = phase;
    dots.forEach((d, i) => { d.style.transform = `translate(${places[phase][i][0]}px, ${places[phase][i][1]}px)`; });
  };
  go(0);
  const watch = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) go(beats.indexOf(e.target));
  }), { rootMargin: '-50% 0px -50% 0px' });
  beats.forEach(b => watch.observe(b));
})();
