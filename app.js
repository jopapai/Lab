const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const html = document.documentElement;
const header = $('#siteHeader');
const progress = $('#scrollProgress');
const navLinks = $('#navLinks');
const menuToggle = $('#menuToggle');
const themeToggle = $('#themeToggle');
const toast = $('#toast');

const products = [
  {
    id: 'fimatosan-mgs',
    name: 'Fimatosan MGS',
    category: 'fitoterapico',
    label: 'Fitoterápico',
    tags: ['Respiratório', 'Guaco', 'Uso responsável'],
    summary: 'Apresentado como xarope fitoterápico auxiliar em afecções do aparelho respiratório e manifestações como tosse.',
    details: [
      'Linha com comunicação focada em orientação profissional e leitura de bula.',
      'No site original, o guaco é citado como princípio ativo.',
      'Ideal para página com bula, perguntas frequentes, orientação de segurança e materiais técnicos.'
    ],
    warning: 'Medicamento: seu uso pode trazer riscos. Procure o médico e o farmacêutico. Leia a bula.'
  },
  {
    id: 'pilogenio',
    name: 'Pilogenio',
    category: 'cosmetico',
    label: 'Cosmético',
    tags: ['Capilar', 'Tradição', 'Cuidado diário'],
    summary: 'Produto associado à linha capilar da marca, com apelo visual forte para vitrine de cosméticos.',
    details: [
      'Pode receber página própria com foto da embalagem, modo de uso e variações de linha.',
      'Nesta demonstração, a embalagem é representada por ilustração CSS, sem uso de imagem oficial.',
      'Boa linha para campanhas digitais e destaque em farmácias parceiras.'
    ],
    warning: 'Para produção, valide textos, imagens oficiais, regularização e claims permitidos.'
  },
  {
    id: 'talco-alivio',
    name: 'Talco Alívio',
    category: 'cosmetico',
    label: 'Cosmético',
    tags: ['Higiene', 'Bem-estar', 'Uso cotidiano'],
    summary: 'Linha citada no site original e convertida aqui em card com linguagem de cuidado e praticidade.',
    details: [
      'A página pode destacar apresentação, orientações de uso e diferenciais sensoriais.',
      'O card funciona como entrada para materiais comerciais e campanhas sazonais.',
      'Evita alegações técnicas não confirmadas em fontes oficiais.'
    ],
    warning: 'Use sempre textos aprovados pela área regulatória da empresa.'
  },
  {
    id: 'matricaria',
    name: 'Matricária',
    category: 'classico',
    label: 'Clássico',
    tags: ['Memória', 'Botica', 'Portfólio histórico'],
    summary: 'Um dos clássicos citados na história institucional, ideal para a área de memória da marca.',
    details: [
      'Pode compor uma galeria de embalagens antigas e evolução visual.',
      'Ajuda a reforçar o vínculo entre tradição, botica e inovação.',
      'Nesta versão, aparece como item editorial, não como recomendação de uso.'
    ],
    warning: 'Conteúdo histórico não substitui informações atualizadas de registro ou comercialização.'
  },
  {
    id: 'elixir-914',
    name: 'Elixir 914',
    category: 'classico',
    label: 'Clássico',
    tags: ['História', 'Tradição', 'Institucional'],
    summary: 'Outro produto clássico mencionado na trajetória pública do Laboratório Simões.',
    details: [
      'Recomendado para seção de storytelling e memória da empresa.',
      'Pode ganhar linha do tempo de campanhas, rótulos e presença em farmácias.',
      'A demonstração não adiciona indicações terapêuticas.'
    ],
    warning: 'Confirme disponibilidade e textos oficiais antes de publicar.'
  },
  {
    id: 'homeopaticos',
    name: 'Linha Homeopática',
    category: 'homeopatico',
    label: 'Homeopático',
    tags: ['Origem', 'Farmácia', 'Tradição'],
    summary: 'Referência direta à origem da empresa como Farmácia Homeopática Simões, fundada em 1916.',
    details: [
      'A área pode apresentar categorias, formas farmacêuticas e orientação para profissionais.',
      'Também funciona como ponte narrativa entre a fundação em Minas Gerais e a fase industrial no Rio.',
      'Para produção, inclua somente conteúdo autorizado e atualizado.'
    ],
    warning: 'Informações sobre medicamentos devem seguir bula, legislação e orientação profissional.'
  }
];

const processContent = {
  cultivo: {
    number: '01',
    title: 'Bens naturais selecionados',
    text: 'Uma comunicação focada em origem, rastreabilidade e responsabilidade ambiental, conectando natureza e processo industrial.'
  },
  pesquisa: {
    number: '02',
    title: 'Pesquisa e qualificação',
    text: 'A narrativa valoriza parcerias, pesquisa e qualificação de equipes, pontos mencionados na história institucional.'
  },
  manipulacao: {
    number: '03',
    title: 'Manipulação e transformação',
    text: 'A etapa traduz a transformação de ativos e insumos em produtos com linguagem visual clara para o visitante.'
  },
  controle: {
    number: '04',
    title: 'Controle de qualidade',
    text: 'O site apresenta a qualidade como eixo da marca, com espaço para documentos, processos, certificações e orientações.'
  }
};

const advisorMap = {
  respiratorio: 'Destaque recomendado: Fimatosan MGS, com página técnica, aviso de medicamento, bula e orientação de uso responsável.',
  capilar: 'Destaque recomendado: Pilogenio, com vitrine visual de cosméticos, embalagens, modo de uso e campanha capilar.',
  tradicao: 'Destaque recomendado: Matricária e Elixir 914, em uma área de memória com linha do tempo e embalagens históricas.',
  natural: 'Destaque recomendado: Homeopáticos e fitoterápicos, conectando bens naturais, pesquisa e controle de qualidade.'
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function setTheme(theme) {
  html.dataset.theme = theme;
  localStorage.setItem('labsimoes-theme', theme);
}

function initTheme() {
  const saved = localStorage.getItem('labsimoes-theme');
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  setTheme(saved || preferred);
}

function handleScroll() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const value = total > 0 ? (window.scrollY / total) * 100 : 0;
  progress.style.width = `${value}%`;
  header.classList.toggle('scrolled', window.scrollY > 40);

  const sections = $$('main section[id]');
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 180;
    if (window.scrollY >= top) current = section.id;
  });

  $$('.nav-links a').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

function initMenu() {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  $$('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initReveal() {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  $$('[data-reveal]').forEach(el => revealObserver.observe(el));
}

function initCounters() {
  const formatter = new Intl.NumberFormat('pt-BR');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 1450;
      const start = performance.now();

      function tick(now) {
        const progressValue = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progressValue, 3);
        const value = Math.round(target * eased);
        el.textContent = `${formatter.format(value)}${suffix}`;
        if (progressValue < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.55 });

  $$('.stat-number').forEach(el => counterObserver.observe(el));
}

function initTilt() {
  const canHover = window.matchMedia('(hover: hover)').matches;
  if (!canHover) return;

  $$('.tilt').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((0.5 - y / rect.height)) * 10;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function initMagnet() {
  const canHover = window.matchMedia('(hover: hover)').matches;
  if (!canHover) return;

  $$('.magnet').forEach(item => {
    item.addEventListener('pointermove', event => {
      const rect = item.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.20;
      item.style.transform = `translate(${x}px, ${y}px)`;
    });

    item.addEventListener('pointerleave', () => {
      item.style.transform = '';
    });
  });
}

function renderProducts() {
  const grid = $('#productGrid');
  const activeFilter = $('.pill.active')?.dataset.filter || 'todos';
  const search = $('#productSearch').value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const matchesFilter = activeFilter === 'todos' || product.category === activeFilter;
    const haystack = `${product.name} ${product.label} ${product.tags.join(' ')} ${product.summary}`.toLowerCase();
    const matchesSearch = !search || haystack.includes(search);
    return matchesFilter && matchesSearch;
  });

  grid.innerHTML = filtered.length ? filtered.map(product => `
    <article class="product-card tilt" data-category="${product.category}">
      <div class="product-top">
        <span class="product-badge">${product.label}</span>
        <span class="product-shape" aria-hidden="true"></span>
      </div>
      <h3>${product.name}</h3>
      <p>${product.summary}</p>
      <div class="product-meta">
        ${product.tags.map(tag => `<span>${tag}</span>`).join('')}
      </div>
      <button type="button" data-product="${product.id}">Abrir detalhes</button>
    </article>
  `).join('') : `
    <article class="product-card">
      <h3>Nenhum produto encontrado</h3>
      <p>Experimente limpar a busca ou selecionar outro filtro.</p>
    </article>
  `;

  initTilt();

  $$('[data-product]', grid).forEach(button => {
    button.addEventListener('click', () => openProductModal(button.dataset.product));
  });
}

function openProductModal(id) {
  const modal = $('#productModal');
  const content = $('#modalContent');
  const product = products.find(item => item.id === id);
  if (!product) return;

  content.innerHTML = `
    <div class="modal-inner">
      <div class="modal-hero">
        <div>
          <span class="product-badge">${product.label}</span>
          <h3 id="modalTitle">${product.name}</h3>
          <p>${product.summary}</p>
        </div>
        <span class="product-shape" aria-hidden="true"></span>
      </div>
      <ul class="modal-list">
        ${product.details.map(detail => `<li>${detail}</li>`).join('')}
        <li><strong>Aviso:</strong> ${product.warning}</li>
      </ul>
    </div>
  `;

  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
}

function initProducts() {
  renderProducts();

  $$('.pill').forEach(pill => {
    pill.addEventListener('click', () => {
      $$('.pill').forEach(item => item.classList.remove('active'));
      pill.classList.add('active');
      renderProducts();
    });
  });

  $('#productSearch').addEventListener('input', renderProducts);

  $$('.advisor-actions button').forEach(button => {
    button.addEventListener('click', () => {
      $('#advisorOutput').textContent = advisorMap[button.dataset.advisor];
      showToast('Sugestão de vitrine atualizada.');
    });
  });

  $('#modalClose').addEventListener('click', () => $('#productModal').close());
  $('#productModal').addEventListener('click', event => {
    const dialog = event.currentTarget;
    if (event.target === dialog) dialog.close();
  });
}

function initTimeline() {
  const track = $('#timelineTrack');
  $('#timelinePrev').addEventListener('click', () => track.scrollBy({ left: -390, behavior: 'smooth' }));
  $('#timelineNext').addEventListener('click', () => track.scrollBy({ left: 390, behavior: 'smooth' }));
}

function initProcessTabs() {
  const panel = $('#processPanel');
  $$('.process-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.process-tab').forEach(item => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const content = processContent[tab.dataset.process];
      panel.innerHTML = `
        <span>${content.number}</span>
        <h3>${content.title}</h3>
        <p>${content.text}</p>
      `;
    });
  });
}

function initAccordion() {
  $$('.accordion-item button').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.accordion-item');
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

function initForm() {
  const form = $('#contactForm');
  const validators = {
    nome: value => value.trim().length >= 3 || 'Digite um nome com pelo menos 3 caracteres.',
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Digite um e-mail válido.',
    telefone: value => value.replace(/\D/g, '').length >= 10 || 'Digite um telefone válido com DDD.',
    assunto: value => value.trim().length > 0 || 'Selecione um assunto.',
    mensagem: value => value.trim().length >= 10 || 'Digite uma mensagem com pelo menos 10 caracteres.'
  };

  function validateField(field) {
    const result = validators[field.name]?.(field.value) ?? true;
    const error = field.parentElement.querySelector('.field-error');
    const isValid = result === true;
    field.classList.toggle('invalid', !isValid);
    if (error) error.textContent = isValid ? '' : result;
    return isValid;
  }

  $$('input, textarea, select', form).forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = $$('input, textarea, select', form);
    const isValid = fields.map(validateField).every(Boolean);

    if (!isValid) {
      showToast('Revise os campos destacados antes de continuar.');
      return;
    }

    form.reset();
    showToast('Mensagem validada. Conecte um backend para envio real.');
  });
}

function initCopyActions() {
  $$('.copy-action').forEach(button => {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        showToast('Informação copiada para a área de transferência.');
      } catch {
        showToast(button.dataset.copy);
      }
    });
  });
}

function initBackToTop() {
  $('#backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initParticles() {
  const canvas = $('#particleCanvas');
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let particles = [];
  let width = 0;
  let height = 0;
  let raf = null;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    createParticles();
  }

  function createParticles() {
    const count = Math.min(90, Math.floor(width / 18));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isDark = html.dataset.theme === 'dark';
    ctx.fillStyle = isDark ? 'rgba(102, 211, 162, 0.58)' : 'rgba(12, 107, 85, 0.42)';
    ctx.strokeStyle = isDark ? 'rgba(102, 211, 162, 0.12)' : 'rgba(12, 107, 85, 0.10)';

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = index + 1; j < particles.length; j++) {
        const other = particles[j];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance < 118) {
          ctx.globalAlpha = 1 - distance / 118;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    });

    raf = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);

  if (!reduceMotion) {
    draw();
  }
}

function boot() {
  initTheme();
  $('#currentYear').textContent = new Date().getFullYear();

  themeToggle.addEventListener('click', () => {
    setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
    showToast(`Tema ${html.dataset.theme === 'dark' ? 'escuro' : 'claro'} ativado.`);
  });

  initMenu();
  initReveal();
  initCounters();
  initTilt();
  initMagnet();
  initProducts();
  initTimeline();
  initProcessTabs();
  initAccordion();
  initForm();
  initCopyActions();
  initBackToTop();
  initParticles();

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

document.addEventListener('DOMContentLoaded', boot);
