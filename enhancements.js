/* Motion is progressive: the content remains readable if scripts are disabled. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const track = document.querySelector('.desk .steps');
  if (track) {
    const controls = track.nextElementSibling;
    const hint = controls?.querySelector('span');
    if (hint) hint.textContent = 'Etapas em movimento · passe o cursor para pausar';
    const progress = document.createElement('span');
    progress.className = 'carousel-progress';
    progress.setAttribute('aria-hidden', 'true');
    controls?.insertBefore(progress, controls.querySelector('button'));
    const cards = [...track.children];
    let timer;
    let paused = false;
    const cardPosition = (card) => card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    const currentIndex = () => cards.reduce((best, card, i) =>
      Math.abs(cardPosition(card) - track.scrollLeft) < Math.abs(cardPosition(cards[best]) - track.scrollLeft) ? i : best, 0);
    const refresh = () => progress.style.setProperty('--step-progress', `${(currentIndex() + 1) / cards.length * 100}%`);
    const next = () => {
      if (paused || document.hidden || reduced.matches) return;
      const index = currentIndex();
      track.scrollTo({left: index >= cards.length - 3 ? 0 : cardPosition(cards[index + 1]), behavior: 'smooth'});
      setTimeout(refresh, 500);
    };
    const stop = () => { paused = true; clearInterval(timer); };
    const start = () => { paused = false; clearInterval(timer); if (!reduced.matches) timer = setInterval(next, 3200); };
    track.addEventListener('scroll', refresh, {passive: true});
    track.addEventListener('mouseenter', stop);
    track.addEventListener('mouseleave', start);
    track.addEventListener('focusin', stop);
    track.addEventListener('focusout', (event) => { if (!track.contains(event.relatedTarget)) start(); });
    controls?.addEventListener('mouseenter', stop);
    controls?.addEventListener('mouseleave', start);
    controls?.addEventListener('click', () => { stop(); setTimeout(start, 4500); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
    reduced.addEventListener('change', () => reduced.matches ? stop() : start());
    refresh(); start();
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
