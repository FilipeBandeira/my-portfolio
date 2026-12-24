/* Motion is progressive: the content remains readable if scripts are disabled. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const track = document.querySelector('.desk .steps');
  if (track) {
    const controls = track.nextElementSibling;
    const hint = controls?.querySelector('span');
    if (hint) hint.textContent = 'Etapas em movimento contínuo · passe o cursor para pausar';
    const cards = [...track.children];
    cards.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.inert = true;
      track.append(clone);
    });
    let cycleWidth = 0;
    let paused = false;
    let resumeTimer;
    let lastFrame = 0;
    const measure = () => {
      cycleWidth = track.children[cards.length].offsetLeft - cards[0].offsetLeft;
      if (cycleWidth && track.scrollLeft >= cycleWidth) track.scrollLeft -= cycleWidth;
    };
    const wrap = () => {
      if (cycleWidth && track.scrollLeft >= cycleWidth) track.scrollLeft -= cycleWidth;
    };
    const animate = (time) => {
      if (!lastFrame) lastFrame = time;
      const delta = Math.min(time - lastFrame, 64);
      lastFrame = time;
      if (!paused && !document.hidden && !reduced.matches && cycleWidth) {
        track.scrollLeft += delta * .038;
        wrap();
      }
      requestAnimationFrame(animate);
    };
    const stop = () => { paused = true; clearTimeout(resumeTimer); };
    const start = () => { paused = false; lastFrame = 0; };
    track.addEventListener('scroll', wrap, {passive: true});
    track.addEventListener('mouseenter', stop);
    track.addEventListener('mouseleave', start);
    track.addEventListener('focusin', stop);
    track.addEventListener('focusout', (event) => { if (!track.contains(event.relatedTarget)) start(); });
    track.addEventListener('pointerdown', stop);
    track.addEventListener('pointerup', () => { resumeTimer = setTimeout(start, 1800); });
    controls?.addEventListener('mouseenter', stop);
    controls?.addEventListener('mouseleave', start);
    controls?.addEventListener('click', () => { stop(); resumeTimer = setTimeout(start, 4500); });
    addEventListener('resize', measure);
    measure();
    requestAnimationFrame(animate);
  }

  const messages = {
    Natal: 'Uma missão para a região onde você está hoje.',
    Mossoró: 'Uma missão pensada para a economia local de Mossoró.',
    Caicó: 'Uma missão regional que valoriza o comércio de Caicó.'
  };
  document.querySelectorAll('.demo-cities button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.classList.contains('selected')));
    button.addEventListener('click', () => {
      document.querySelectorAll('.demo-cities button').forEach((other) => {
        other.classList.toggle('selected', other === button);
        other.setAttribute('aria-pressed', String(other === button));
      });
      document.querySelector('.demo-mission em').textContent = messages[button.dataset.city];
    });
  });

  document.querySelectorAll('.tech-tile').forEach((tile, i) => {
    tile.style.setProperty('--tile-index', i);
    tile.setAttribute('aria-label', tile.title);
  });
})();
