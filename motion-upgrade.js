/* Progressive enhancement for the approved portfolio concept. */
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const observeOnce = (selector, onEnter, threshold = .16) => {
    const elements = document.querySelectorAll(selector);
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      elements.forEach(onEnter);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        onEnter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold });
    elements.forEach((element) => observer.observe(element));
  };

  // Preserve inline emphasis and existing line breaks while masking each word.
  document.querySelectorAll('.section-title').forEach((heading) => {
    let index = 0;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part || /^\s+$/.test(part)) {
          fragment.append(document.createTextNode(part));
          return;
        }
        const mask = document.createElement('span');
        mask.className = 'word-mask';
        const inner = document.createElement('span');
        inner.className = 'word-inner';
        inner.style.setProperty('--word-delay', String(index++ * 35) + 'ms');
        inner.textContent = part;
        mask.append(inner);
        fragment.append(mask);
      });
      node.replaceWith(fragment);
    });
    heading.classList.add('word-reveal');
  });
  observeOnce('.word-reveal', (element) => element.classList.add('is-visible'), .35);

  // The stickers are decorative; dragging works only with a precise pointer.
  if (matchMedia('(pointer: fine)').matches && !reduceMotion.matches) {
    let topZ = 10;
    document.querySelectorAll('.desk .hero-visual .doodle').forEach((sticker) => {
      const face = document.createElement('span');
      face.className = 'doodle-face';
      while (sticker.firstChild) face.append(sticker.firstChild);
      sticker.append(face);
      let x = 0, y = 0, startX = 0, startY = 0, baseX = 0, baseY = 0;
      sticker.addEventListener('pointerdown', (event) => {
        sticker.setPointerCapture(event.pointerId);
        sticker.classList.add('is-dragging');
        sticker.style.zIndex = String(++topZ);
        startX = event.clientX; startY = event.clientY;
        baseX = x; baseY = y;
      });
      sticker.addEventListener('pointermove', (event) => {
        if (!sticker.hasPointerCapture(event.pointerId)) return;
        x = baseX + event.clientX - startX;
        y = baseY + event.clientY - startY;
        sticker.style.setProperty('--drag-x', String(x) + 'px');
        sticker.style.setProperty('--drag-y', String(y) + 'px');
      });
      const release = (event) => {
        if (sticker.hasPointerCapture(event.pointerId)) sticker.releasePointerCapture(event.pointerId);
        sticker.classList.remove('is-dragging');
      };
      sticker.addEventListener('pointerup', release);
      sticker.addEventListener('pointercancel', release);
    });
  }

  // A pair of identical ribbons loops without a visual jump.
  document.querySelectorAll('.ticker, .p-ticker').forEach((ribbon) => {
    const group = document.createElement('div');
    group.className = 'ticker-group';
    if (ribbon.classList.contains('ticker')) {
      while (ribbon.firstChild) group.append(ribbon.firstChild);
    } else {
      const label = document.createElement('span');
      label.textContent = ribbon.textContent.replace(/\s+/g, ' ').trim();
      ribbon.replaceChildren();
      group.append(label);
    }
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    const track = document.createElement('div');
    track.className = 'ticker-track';
    track.append(group, clone);
    ribbon.append(track);
  });

  const addControls = (track) => {
    const controls = document.createElement('div');
    controls.className = 'carousel-controls';
    const hint = document.createElement('span');
    hint.textContent = 'Deslize para explorar as etapas';
    controls.append(hint);
    [['-1','‹','Etapa anterior'],['1','›','Próxima etapa']].forEach(([direction, glyph, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${direction === '-1' ? 'M14 6 8 12l6 6' : 'M10 6l6 6-6 6'}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      button.setAttribute('aria-label', label);
      button.addEventListener('click', () => {
        track.scrollBy({ left: Number(direction) * track.clientWidth * .8,
          behavior: reduceMotion.matches ? 'instant' : 'smooth' });
      });
      controls.append(button);
    });
    track.after(controls);
  };
  const desktopTrack = document.querySelector('.desk .steps');
  if (desktopTrack) { desktopTrack.setAttribute('aria-label','Etapas do processo'); desktopTrack.tabIndex = 0; addControls(desktopTrack); }
  const mobileProcess = [...document.querySelectorAll('.phone section')].find((section) =>
    section.textContent.includes('02 / COMO TRABALHO'));
  if (mobileProcess) {
    const mobileTrack = document.createElement('div');
    mobileTrack.className = 'mobile-step-track';
    mobileTrack.setAttribute('aria-label','Etapas do processo; deslize para ver mais');
    mobileTrack.tabIndex = 0;
    mobileProcess.querySelectorAll(':scope > .step').forEach((card) => mobileTrack.append(card));
    mobileProcess.append(mobileTrack);
    addControls(mobileTrack);
  }

  // Two label copies exchange places inside a mask on hover and keyboard focus.
  document.querySelectorAll('.button, .case-link, .labelpill').forEach((element) => {
    if (element.querySelector('.roll-mask')) return;
    const raw = element.textContent.trim();
    const arrow = raw.endsWith('↗') ? ' ↗' : '';
    const label = arrow ? raw.slice(0,-1).trim() : raw;
    const mask = document.createElement('span');
    mask.className = 'roll-mask';
    [false,true].forEach((hidden) => {
      const line = document.createElement('span');
      line.className = 'roll-line';
      line.textContent = label;
      if (hidden) line.setAttribute('aria-hidden','true');
      mask.append(line);
    });
    element.replaceChildren(mask);
    if (arrow) {
      const icon = document.createElement('span');
      icon.className = 'direction-icon';
      icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="M5 19 19 5M8 5h11v11" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      icon.setAttribute('aria-hidden','true');
      element.append(icon);
    }
    element.classList.add('rolling');
  });

  const cases = {
  "App Auditor": {
    "category": "SEFAZ-RN · MOBILE E BACKEND · EQUIPE",
    "intro": "Aplicativo da SEFAZ-RN voltado ao apoio às atividades dos auditores fiscais. Reúne consultas fiscais e procedimentos que conectam o trabalho em campo aos serviços da Secretaria.",
    "role": "Participei da análise, implementação, testes e evolução de funcionalidades no frontend mobile e no backend, conectando interfaces, APIs, dados e regras de negócio e acesso. Minha atuação Full Stack acompanhou o ciclo de desenvolvimento da solução em equipe.",
    "sections": [
      {
        "title": "Funcionalidades do projeto",
        "text": "Consultas de contribuintes, documentos fiscais, placas e extrato fiscal; retenção e liberação de mercadorias, lavratura de termos e geração de documentos. O aplicativo também contempla leitura de códigos e recursos de biometria."
      },
      {
        "title": "Mobile e arquitetura",
        "text": "C# e XAML com .NET 9 e .NET MAUI, arquitetura MVVM, CommunityToolkit, navegação com MAUI Shell e injeção de dependência. A solução separa domínio, infraestrutura e apresentação, com alvos configurados para Android, iOS e Windows."
      },
      {
        "title": "Backend e persistência",
        "text": "Serviços em C#, .NET Framework 4.8 e ASP.NET Web API 2, organizados em módulos, serviços e repositórios, com separação entre comandos e consultas. A persistência utiliza Oracle; o aplicativo acessa os dados por meio das APIs."
      },
      {
        "title": "APIs e integrações",
        "text": "Comunicação REST/JSON com Refit e HttpClient, políticas de resiliência com Polly e tratamento de sessão, erros e logs. Integrações com serviços de fiscalização, cadastros, documentos fiscais, arrecadação e extrato fiscal."
      },
      {
        "title": "Qualidade e colaboração",
        "text": "O projeto utiliza Maestro para testes de interface mobile e MSTest no backend, além de análise estática com Qodana e SonarAnalyzer. O trabalho é apoiado por Git, revisão de Pull Requests no Azure DevOps/TFS e builds com .NET SDK/MSBuild."
      }
    ],
    "tags": [
      "C#",
      ".NET MAUI",
      "XAML",
      "MVVM",
      "ASP.NET Web API",
      "REST/JSON",
      "Oracle",
      "Refit",
      "Polly",
      "Maestro",
      "MSTest"
    ]
  },
  "Nota Potiguar": {
    "category": "SEFAZ-RN · CIDADANIA FISCAL · EQUIPE",
    "intro": "Programa de cidadania fiscal da SEFAZ do Rio Grande do Norte. O aplicativo aproxima o cidadão dos serviços ligados às notas fiscais, aos sorteios e aos benefícios do programa.",
    "role": "Participei do redesenvolvimento do aplicativo em equipe, atuando em interfaces, frontend mobile, backend, integrações, validações e regras de negócio. Contribuí para funcionalidades e fluxos da experiência do usuário, desde a implementação até os testes e a evolução da solução.",
    "sections": [
      {
        "title": "Funcionalidades do projeto",
        "text": "Consulta de notas fiscais vinculadas ao CPF, leitura de QR Codes e acesso ao DANFE. A solução permite acompanhar sorteios, bilhetes, prêmios e descontos de IPVA, escolher uma instituição favorita e registrar reclamações."
      },
      {
        "title": "Migração e arquitetura mobile",
        "text": "Migração de uma solução legada em Ionic, AngularJS e Cordova para C# e .NET MAUI sobre .NET 9. O novo app utiliza C# Fluent Markup, CommunityToolkit, MVVM e MAUI Shell, com camadas de aplicação, domínio e infraestrutura. Os alvos configurados incluem Android, iOS, Windows e Mac Catalyst."
      },
      {
        "title": "Backend e dados",
        "text": "Backend em C#, .NET Framework 4.8 e ASP.NET Web API 2, organizado em comandos, consultas, contratos, serviços e repositórios. Utiliza Oracle e SQL Server via ADO.NET e MongoDB em funcionalidades específicas, além de tarefas em segundo plano com Hangfire. O app consulta os dados pelas APIs."
      },
      {
        "title": "APIs e integrações",
        "text": "Consumo de APIs REST/JSON com Refit e IHttpClientFactory, serialização com System.Text.Json e resiliência com Polly. O projeto contempla integração de login com gov.br e gerenciamento de sessão no aplicativo."
      },
      {
        "title": "Design, testes e colaboração",
        "text": "Figma para design; xUnit e Maestro no app, MSTest e Moq no backend. O projeto utiliza ILogger e Sentry no mobile, Git e Azure DevOps/TFS para tarefas e revisão de código, além de Visual Studio e ferramentas .NET para build."
      }
    ],
    "tags": [
      "C#",
      ".NET MAUI",
      "MVVM",
      "ASP.NET Web API",
      "APIs REST",
      "Oracle",
      "SQL Server",
      "MongoDB",
      "Refit",
      "Polly",
      "xUnit",
      "Maestro",
      "MSTest",
      "Figma"
    ]
  },
  "Extranet": {
    "category": "SEFAZ-RN · WEB · EQUIPE",
    "intro": "Aplicação web associada ao App Auditor, apresentada aqui sem telas internas ou código institucional.",
    "role": "Participei da manutenção e evolução de funcionalidades no frontend e backend, com atenção a integrações, correções e regras de acesso.",
    "tags": [
      "C#",
      "ASP.NET",
      "SQL",
      "Web"
    ]
  }
};
  const dialog = document.createElement('dialog');
  dialog.className = 'project-dialog';
  dialog.setAttribute('aria-labelledby','project-dialog-title');
  dialog.innerHTML = '<div class="project-dialog__inner"><button class="project-dialog__close" type="button" aria-label="Fechar detalhes">×</button><div class="project-dialog__meta"></div><h2 id="project-dialog-title"></h2><p class="project-dialog__intro"></p><h3>Minha atuação na equipe</h3><p class="project-dialog__role"></p><div class="project-dialog__sections"></div><h3>Tecnologias do projeto</h3><ul class="project-dialog__tags"></ul><p class="project-dialog__note">Projeto institucional descrito sem código ou capturas internas. As marcas públicas exibidas não representam telas dos sistemas.</p></div>';
  document.body.append(dialog);
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  document.querySelectorAll('.case-link').forEach((old) => {
    const card = old.closest('.case, .p-case');
    const title = card?.querySelector('h3')?.textContent.trim();
    const data = cases[title];
    if (!data) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = old.className;
    button.innerHTML = old.innerHTML;
    old.replaceWith(button); // Removes the draft's old scroll-to-trajectory handler.
    button.addEventListener('click', () => {
      dialog.querySelector('.project-dialog__meta').textContent = data.category;
      dialog.querySelector('h2').textContent = title;
      dialog.querySelector('.project-dialog__intro').textContent = data.intro;
      dialog.querySelector('.project-dialog__role').textContent = data.role;
      dialog.querySelector('.project-dialog__sections').replaceChildren(...(data.sections || []).map((section) => {
        const block = document.createElement('section');
        const heading = document.createElement('h3');
        const paragraph = document.createElement('p');
        heading.textContent = section.title;
        paragraph.textContent = section.text;
        block.append(heading, paragraph);
        return block;
      }));
      dialog.querySelector('ul').replaceChildren(...data.tags.map((tag) => {
        const item = document.createElement('li');
        item.textContent = tag;
        return item;
      }));
      dialog.showModal();
      dialog.querySelector('.project-dialog__inner').scrollTop = 0;
    });
  });
  observeOnce('.case, .p-case', (element) => element.classList.add('is-visible'), .12);

  // Conceptual flow, with no suggestion that Gamificação 2.0 is in production.
  document.querySelectorAll('.proposal').forEach((proposal) => {
    const flow = document.createElement('div');
    flow.className = 'concept-flow';
    ['Cidadania fiscal','→','Missão','→','Recompensa'].forEach((part) => {
      const child = document.createElement(part === '→' ? 'b' : 'span');
      child.textContent = part;
      if (part === '→') { child.setAttribute('aria-hidden','true'); child.innerHTML = '<svg viewBox="0 0 24 24" focusable="false"><path d="M4 12h16m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
      flow.append(child);
    });
    flow.setAttribute('aria-label','Fluxo conceitual: cidadania fiscal, missão e recompensa');
    (proposal.querySelector('.proposal-copy') || proposal).append(flow);
  });
  observeOnce('.proposal', (element) => element.classList.add('is-visible'), .2);

  // Progress is based on actual scroll position and never implies dates/results.
  const timelines = [...document.querySelectorAll('.events')];
  let ticking = false;
  const updateProgress = () => {
    timelines.forEach((list) => {
      const rect = list.getBoundingClientRect();
      const entries = [...list.querySelectorAll('.event')];
      const first = entries[0]?.getBoundingClientRect();
      const last = entries.at(-1)?.getBoundingClientRect();
      const railTop = first ? first.top - rect.top + 15 : 0;
      const railHeight = last ? Math.max(0, last.top - first.top) : 0;
      list.style.setProperty('--rail-top', `${railTop}px`);
      list.style.setProperty('--rail-height', `${railHeight}px`);
      const progress = Math.max(0,Math.min(1,(innerHeight*.65 - rect.top - railTop) / Math.max(1,railHeight)));
      list.style.setProperty('--rail-progress', `${railHeight * progress}px`);
      list.querySelectorAll('.event').forEach((item) =>
        item.classList.toggle('is-active',item.getBoundingClientRect().top < innerHeight*.7));
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); } }, {passive:true});
  addEventListener('resize', updateProgress);
  updateProgress();

  observeOnce('.footer, .p-footer', (element) => element.classList.add('is-visible'), .1);

  const stage = document.querySelector('.desk .hero-visual');
  if (stage && !reduceMotion.matches && matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - .5) * 12;
      const y = ((event.clientY - rect.top) / rect.height - .5) * 12;
      stage.style.setProperty('--parallax-x', String(x) + 'px');
      stage.style.setProperty('--parallax-y', String(y) + 'px');
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.setProperty('--parallax-x','0px');
      stage.style.setProperty('--parallax-y','0px');
    });
  }

  // The mockup number was placeholder data; avoid implying a real metric.
  document.querySelectorAll('.phone-stat b').forEach((number) => {
    if (number.textContent.trim() === '12') number.textContent = '→';
  });

})();
