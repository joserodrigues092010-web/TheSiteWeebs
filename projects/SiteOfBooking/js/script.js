(() => {
  'use strict';
  const cfg = window.SITE_CONFIG || {};
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);

  // Ano no rodapé
  $('#ano').textContent = new Date().getFullYear();

  // Menu hamburger
  const menuToggle = $('.menu-toggle');
  const menu = $('nav.menu');
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    menu.classList.toggle('open');
  });

  // Fechar menu ao clicar num link
  $$('nav.menu a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      menu.classList.remove('open');
    });
  });

  // Indicador de seção ativa na navegação
  const sections = $$('main > section[id]');
  const navLinks = $$('nav.menu a:not(.cta)');
  
  function updateActiveNav() {
    const scrollPos = window.scrollY + 100;
    let active = null;
    
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const sectionBottom = sectionTop + rect.height;
      
      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        active = section.id;
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (active && link.getAttribute('href') === `#${active}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // Botão voltar ao topo
  const btnTop = $('.btn-top');
  if (btnTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        btnTop.classList.add('visible');
      } else {
        btnTop.classList.remove('visible');
      }
    });

    btnTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Lightbox da galeria
  const dlg = $('#lb'), lbImg = dlg.querySelector('img');
  document.querySelectorAll('.gallery button').forEach(b => b.addEventListener('click', () => {
    const img = b.querySelector('img');
    lbImg.src = img.src; lbImg.alt = img.alt; dlg.showModal();
  }));
  dlg.addEventListener('click', () => dlg.close());

  // Destinos por época
  const SPOTS = {
    verao: ['Costa Amalfitana', 'Calvi', 'Córsega', 'Riviera Francesa', 'Sardenha'],
    inverno: ['Ilhas Virgens']
  };
  const epoca = $('#epoca'), destino = $('#destino'), form = $('#f'), msg = $('#msg');
  epoca.addEventListener('change', () => {
    destino.replaceChildren(new Option('Escolher…', ''), ...(SPOTS[epoca.value] || []).map(s => new Option(s, s)));
  });

  // Datas
  const hoje = new Date().toISOString().slice(0, 10);
  form.inicio.min = form.fim.min = hoje;
  form.inicio.addEventListener('change', () => { form.fim.min = form.inicio.value || hoje; });

  const say = (text, cls) => { msg.className = cls || ''; msg.textContent = text; };

  function validar(d) {
    const e = [];
    if (d.nome.length < 2) e.push('Indique o nome completo.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) e.push('Email inválido.');
    if (d.telefone.replace(/\D/g, '').length < 7) e.push('Telefone inválido.');
    const h = Number(d.hospedes);
    if (!Number.isInteger(h) || h < 1 || h > 8) e.push('Hóspedes: entre 1 e 8.');
    if (!SPOTS[d.epoca]) e.push('Escolha a época.');
    else if (!SPOTS[d.epoca].includes(d.destino)) e.push('Escolha um destino da época.');
    if (!d.inicio || !d.fim || d.inicio < hoje || d.fim <= d.inicio) e.push('Datas inválidas.');
    return e;
  }

  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    if (d.website) return;                       // honeypot anti-spam
    const erros = validar(d);
    if (erros.length) return say(erros.join(' '), 'bad');

    if (cfg.formEndpoint) {
      say('A enviar…');
      try {
        const r = await fetch(cfg.formEndpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(d)
        });
        if (!r.ok) throw new Error(r.status);
        form.reset(); destino.replaceChildren(new Option('Escolha primeiro a época', ''));
        say('Pedido enviado. Contactaremos em breve para confirmar a disponibilidade.', 'ok');
      } catch { say('Não foi possível enviar. Tente novamente.', 'bad'); }
    } else {                                     // alternativa sem servidor: email pré-preenchido
      const corpo = [`Nome: ${d.nome}`, `Email: ${d.email}`, `Telefone: ${d.telefone}`, `Hóspedes: ${d.hospedes}`,
        `Início: ${d.inicio}`, `Fim: ${d.fim}`, `Época: ${d.epoca}`, `Destino: ${d.destino}`, '', d.notas].join('\n');
      location.href = `mailto:${cfg.email}?subject=${encodeURIComponent('Pedido de reserva S7ETE MARES · ' + d.nome)}&body=${encodeURIComponent(corpo)}`;
      say('A abrir o seu programa de email para enviar o pedido…', 'ok');
    }
  });
})();
