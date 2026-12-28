/* Motion is progressive: the content remains readable if scripts are disabled. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const track = document.querySelector('.desk .steps');
  if (track) {
    const controls = track.nextElementSibling;
    const hint = controls?.querySelector('span');
    if (hint) hint.textContent = 'Deslize para explorar as etapas';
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
      if (!paused && !document.hidden && !document.documentElement.classList.contains('motion-paused') && cycleWidth) {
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

  const motionButton = document.querySelector('.motion-toggle');
  motionButton?.addEventListener('click', () => {
    const paused = document.documentElement.classList.toggle('motion-paused');
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.textContent = paused ? 'Retomar movimento automático' : 'Pausar movimento automático';
  });

  const art = document.querySelector('#proposal-art');
  const artOpen = document.querySelector('.art-open');
  const names = {'6':'Missões', '9':'Carteira', '10':'Recompensas'};
  let selectedArt = '6';
  document.querySelectorAll('[data-art]').forEach(button => {
    button.addEventListener('click', () => {
      selectedArt = button.dataset.art;
      document.querySelectorAll('[data-art]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      art.src = `assets/inovafaz/slide-${selectedArt}.webp`;
      art.alt = `Arte original de ${names[selectedArt]}, apresentada por Filipe no InovaFAZ`;
      artOpen.setAttribute('aria-label', `Ampliar arte de ${names[selectedArt]}`);
    });
  });
  if (artOpen) {
    const dialog = document.createElement('dialog');
    dialog.className = 'art-dialog';
    dialog.setAttribute('aria-label', 'Arte original do InovaFAZ ampliada');
    dialog.innerHTML = '<button class="art-close" type="button" aria-label="Fechar arte ampliada">Fechar</button><img alt="">';
    document.body.append(dialog);
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    artOpen.addEventListener('click', () => {
      const image = dialog.querySelector('img');
      image.src = art.src; image.alt = art.alt;
      dialog.showModal();
    });
  }

  document.querySelectorAll('.tech-tile').forEach((tile, i) => {
    tile.style.setProperty('--tile-index', i);
    tile.setAttribute('aria-label', tile.title);
  });
})();
