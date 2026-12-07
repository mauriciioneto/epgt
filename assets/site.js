const root = document.body.dataset.base || '';
const page = document.body.dataset.page || '';
const favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.href = `${root}assets/favicon.svg`;
document.head.append(favicon);

const icons = {
  menu: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  user: '<svg class="icon" viewBox="0 0 24 24"><path d="M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10"/></svg>',
};

const courses = [
  ['Administração', 'administracao'],
  ['Guia de Turismo', 'guia-de-turismo'],
  ['Segurança Cibernética', 'seguranca-cibernetica'],
  ['Segurança do Trabalho', 'seguranca-do-trabalho'],
];

const active = (id) => (page === id || (id === 'emt' && page === 'cursos')) ? ' active' : '';
const courseLinks = `<a class="dropdown-overview" href="${root}ensino-medio-tecnico/">Visão geral do Ensino Médio Técnico</a>${courses.map(([name, slug]) => `<a href="${root}cursos/${slug}/">${name}</a>`).join('')}`;

document.querySelector('[data-site-header]').innerHTML = `
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${root}" aria-label="EPGT — página inicial">
        <img class="brand-logo" src="${root}assets/logos/eeep-giselda-colorida.svg" alt="EEEP Giselda Teixeira" width="160" height="42">
      </a>
      <nav class="main-nav" aria-label="Navegação principal">
        <ul class="nav-list">
          <li><a class="nav-link${active('inicio')}" href="${root}">Início</a></li>
          <li><a class="nav-link${active('escola')}" href="${root}#a-escola">A escola</a></li>
          <li class="nav-item"><a class="nav-link${active('emt')}" href="${root}ensino-medio-tecnico/">Ensino Médio Técnico <span aria-hidden="true">+</span></a><div class="dropdown">${courseLinks}</div></li>
          <li><a class="nav-link${active('selecao')}" href="${root}processo-seletivo/">Processo seletivo</a></li>
          <li><a class="nav-link${active('vida')}" href="${root}vida-na-epgt/">Vida na EPGT</a></li>
          <li><a class="nav-link${active('contato')}" href="${root}contato/">Contato</a></li>
        </ul>
      </nav>
      <a class="quick-link" href="https://aluno.seduc.ce.gov.br/" target="_blank" rel="noopener">${icons.user} Aluno Online</a>
      <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false">${icons.menu}</button>
    </div>
  </header>`;

const footerIcons = {
  instagram: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  cap: '<svg class="icon" viewBox="0 0 24 24"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/></svg>',
  board: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  external: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M14 5h5v5M10 14 19 5M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/></svg>',
  pin: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone: '<svg class="icon" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6.2 6.2l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
  mail: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
};

document.querySelector('[data-site-footer]').innerHTML = `
  <footer class="site-footer">
    <div class="footer-spectrum" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand-col">
          <a class="footer-brand-link" href="${root}"><img class="footer-school-logo" src="${root}assets/logos/eeep-giselda-branca.svg" alt="EEEP Giselda Teixeira" width="176" height="58"></a>
          <p class="footer-desc">Ensino médio integrado à educação profissional, formando estudantes para o mundo do trabalho e para a vida.</p>
          <a class="footer-social" href="https://www.instagram.com/eeepgiseldateixeira/" target="_blank" rel="noopener">${footerIcons.instagram}<span>@eeepgiseldateixeira</span></a>
        </div>
        <div class="footer-col">
          <h3>Navegação</h3>
          <nav class="footer-nav" aria-label="Navegação do rodapé">
            <a href="${root}#a-escola">A escola</a>
            <a href="${root}ensino-medio-tecnico/">Ensino Médio Técnico</a>
            <a href="${root}vida-na-epgt/">Vida na EPGT</a>
            <a href="${root}processo-seletivo/">Processo seletivo</a>
          </nav>
        </div>
        <div class="footer-col">
          <h3>Acessos rápidos</h3>
          <div class="footer-quick-links">
            <a class="footer-quick-card" href="https://aluno.seduc.ce.gov.br/" target="_blank" rel="noopener"><span class="footer-icon-box">${footerIcons.cap}</span><span>Aluno Online</span>${footerIcons.external}</a>
            <a class="footer-quick-card" href="https://professor.seduc.ce.gov.br/" target="_blank" rel="noopener"><span class="footer-icon-box">${footerIcons.board}</span><span>Professor Online</span>${footerIcons.external}</a>
          </div>
        </div>
        <div class="footer-col">
          <h3>Fale com a escola</h3>
          <div class="footer-contact-list">
            <div class="footer-contact-item"><span class="footer-icon-box">${footerIcons.pin}</span><div><strong>Endereço</strong><span>CE-065, km 58, Comunidade de Basílio<br>Palmácia – CE, CEP 62780-000</span></div></div>
            <div class="footer-contact-item"><span class="footer-icon-box">${footerIcons.phone}</span><div><strong>Telefone</strong><a href="tel:+558531067583">(85) 3106-7583</a></div></div>
            <div class="footer-contact-item"><span class="footer-icon-box">${footerIcons.mail}</span><div><strong>E-mail</strong><a href="mailto:eeepgiseldateixeira@escola.ce.gov.br">eeepgiseldateixeira@escola.ce.gov.br</a></div></div>
          </div>
        </div>
      </div>
      <div class="footer-gov-bar">
        <div class="footer-gov-logos" aria-label="Instituições vinculadas">
          <img src="${root}assets/logos/crede-8-branca.svg" alt="CREDE 8 — Coordenadoria Regional de Desenvolvimento da Educação" height="36">
          <span class="footer-gov-divider" aria-hidden="true"></span>
          <img src="${root}assets/logos/seduc-branca.svg" alt="Governo do Estado do Ceará — Secretaria da Educação" height="40">
        </div>
        <button class="footer-top-btn" type="button" data-scroll-top>Voltar ao início</button>
      </div>
      <div class="footer-bottom">
        <span>© 2017–2027 EEEP Maria Giselda Coelho Teixeira</span>
      </div>
    </div>
  </footer>`;

document.querySelector('[data-scroll-top]')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const header = document.querySelector('.site-header');
const menu = document.querySelector('.main-nav');
const toggle = document.querySelector('.menu-toggle');
const setMenuOpen = (open) => {
  menu.classList.toggle('open', open);
  toggle?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
};

toggle?.addEventListener('click', () => setMenuOpen(!menu.classList.contains('open')));
menu?.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.classList.contains('open')) {
    setMenuOpen(false);
    toggle?.focus();
  }
});
document.addEventListener('click', (event) => {
  if (menu?.classList.contains('open') && !header.contains(event.target)) setMenuOpen(false);
});
window.addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 12), { passive: true });

document.querySelectorAll('.pillar, .value, .step, .quick-card').forEach((element, index) => {
  if (!element.hasAttribute('data-reveal')) element.setAttribute('data-reveal', '');
  element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
});
const revealNodes = [...document.querySelectorAll('[data-reveal]')];
const revealVisible = () => {
  const limit = window.innerHeight + 40;
  revealNodes.forEach((element) => {
    if (!element.classList.contains('visible') && element.getBoundingClientRect().top <= limit) {
      element.classList.add('visible');
    }
  });
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.01, rootMargin: '0px 0px 40px 0px' });
  revealNodes.forEach((element) => observer.observe(element));
}
window.addEventListener('scroll', revealVisible, { passive: true });
window.addEventListener('resize', revealVisible, { passive: true });
revealVisible();

const instagramViewport = document.querySelector('[data-instagram-viewport]');
const instagramTrack = document.querySelector('[data-instagram-track]');
const instagramPrevious = document.querySelector('[data-instagram-prev]');
const instagramNext = document.querySelector('[data-instagram-next]');
const updateInstagramControls = () => {
  if (!instagramViewport || !instagramTrack) return;
  const maxScroll = instagramViewport.scrollWidth - instagramViewport.clientWidth;
  instagramViewport.classList.toggle('is-centered', maxScroll <= 1);
  instagramViewport.closest('.instagram-mural')?.classList.toggle('is-static', maxScroll <= 1);
  if (instagramPrevious) instagramPrevious.disabled = maxScroll <= 1 || instagramViewport.scrollLeft <= 1;
  if (instagramNext) instagramNext.disabled = maxScroll <= 1 || instagramViewport.scrollLeft >= maxScroll - 1;
};
const scrollInstagram = (direction) => {
  const card = instagramTrack?.querySelector('.instagram-card');
  if (!instagramViewport || !card) return;
  const gap = Number.parseFloat(getComputedStyle(instagramTrack).gap) || 0;
  instagramViewport.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
instagramPrevious?.addEventListener('click', () => scrollInstagram(-1));
instagramNext?.addEventListener('click', () => scrollInstagram(1));
instagramViewport?.addEventListener('scroll', updateInstagramControls, { passive: true });
instagramViewport?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    scrollInstagram(event.key === 'ArrowRight' ? 1 : -1);
  }
});
if (instagramViewport && 'PointerEvent' in window) {
  let dragStart = null;
  let suppressPostClick = false;
  let clickResetTimer = 0;
  instagramViewport.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    dragStart = { x: event.clientX, scrollLeft: instagramViewport.scrollLeft, moved: false, pointerId: event.pointerId };
  });
  window.addEventListener('pointermove', (event) => {
    if (!dragStart || dragStart.pointerId !== event.pointerId) return;
    const delta = event.clientX - dragStart.x;
    if (!dragStart.moved && Math.abs(delta) > 5) {
      dragStart.moved = true;
      instagramViewport.classList.add('is-dragging');
    }
    if (dragStart.moved) {
      instagramViewport.scrollLeft = dragStart.scrollLeft - delta;
      event.preventDefault();
    }
  });
  const endInstagramDrag = (event) => {
    if (!dragStart || dragStart.pointerId !== event.pointerId) return;
    suppressPostClick = dragStart.moved;
    dragStart = null;
    instagramViewport.classList.remove('is-dragging');
    window.clearTimeout(clickResetTimer);
    clickResetTimer = window.setTimeout(() => { suppressPostClick = false; }, 0);
  };
  window.addEventListener('pointerup', endInstagramDrag);
  window.addEventListener('pointercancel', endInstagramDrag);
  instagramViewport.addEventListener('click', (event) => {
    if (!suppressPostClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressPostClick = false;
  }, true);
}
window.addEventListener('resize', updateInstagramControls, { passive: true });
updateInstagramControls();

const instagramSection = document.querySelector('[data-instagram-endpoint]');
const instagramEndpoint = instagramSection?.dataset.instagramEndpoint;
const instagramStatus = document.querySelector('[data-instagram-status]');
const instagramFallback = document.querySelector('[data-instagram-fallback]');
const instagramProfile = document.querySelector('.instagram-profile span');
const instagramCacheKey = 'epgt-instagram-feed-v2';
const instagramCacheTtl = 10 * 60 * 1000;
const instagramLimit = 9;
const hiddenInstagramPostId = '4045003562777064277';
const hiddenInstagramPostUrl = 'https://www.instagram.com/p/DgivU8ahDNV/';

const safeInstagramImage = (value) => {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && (url.hostname.endsWith('cdninstagram.com') || url.hostname.endsWith('fbcdn.net')) ? url.href : null;
  } catch { return null; }
};

const safeInstagramPost = (value) => {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && (url.hostname === 'instagram.com' || url.hostname === 'www.instagram.com') ? url.href : null;
  } catch { return null; }
};

const buildInstagramCard = (post) => {
  const imageUrl = safeInstagramImage(post?.imagem);
  const postUrl = safeInstagramPost(post?.link);
  if (!imageUrl || !postUrl) return null;

  const caption = typeof post.legenda === 'string' ? post.legenda.trim() : '';
  const card = document.createElement('a');
  card.className = 'instagram-card';
  card.href = postUrl;
  card.target = '_blank';
  card.rel = 'noopener noreferrer';
  card.setAttribute('role', 'listitem');
  card.setAttribute('aria-label', caption ? `${caption.slice(0, 100)} — abrir publicação no Instagram` : 'Abrir publicação no Instagram');

  const frame = document.createElement('span');
  frame.className = 'instagram-frame';
  const image = document.createElement('img');
  image.src = imageUrl;
  image.alt = caption ? caption.slice(0, 120) : 'Publicação recente da EPGT no Instagram';
  image.loading = 'lazy';
  image.decoding = 'async';
  image.addEventListener('load', () => image.classList.add('is-loaded'), { once: true });
  image.addEventListener('error', () => {
    card.remove();
    updateInstagramControls();
    if (instagramTrack && !instagramTrack.querySelector('.instagram-card')) showInstagramFallback();
  }, { once: true });
  if (image.complete && image.naturalWidth) image.classList.add('is-loaded');
  frame.append(image);

  if (post.tipo === 'Video') {
    const videoTag = document.createElement('span');
    videoTag.className = 'instagram-video-tag';
    videoTag.setAttribute('aria-hidden', 'true');
    videoTag.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>';
    frame.append(videoTag);
  }

  const arrow = document.createElement('span');
  arrow.className = 'instagram-post-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  frame.append(arrow);
  card.append(frame);
  return card;
};

const showInstagramFallback = () => {
  if (instagramTrack) instagramTrack.replaceChildren();
  if (instagramFallback) instagramFallback.hidden = false;
  if (instagramStatus) instagramStatus.textContent = 'O feed não está disponível agora. Você ainda pode acompanhar o perfil oficial.';
  instagramViewport?.setAttribute('aria-busy', 'false');
  updateInstagramControls();
};

const renderInstagramPosts = (data) => {
  if (!instagramTrack) return false;
  const username = data?.perfil?.usuario || data?.usuario;
  if (typeof username === 'string' && instagramProfile) instagramProfile.textContent = username.startsWith('@') ? username : `@${username}`;
  const posts = Array.isArray(data?.posts)
    ? data.posts
      .filter((post) => String(post?.id) !== hiddenInstagramPostId && post?.link !== hiddenInstagramPostUrl)
      .slice(0, instagramLimit)
    : [];
  const cards = posts.map(buildInstagramCard).filter(Boolean);
  if (!cards.length) return false;
  instagramTrack.replaceChildren(...cards);
  instagramViewport?.setAttribute('aria-busy', 'false');
  if (instagramFallback) instagramFallback.hidden = true;
  if (instagramStatus) instagramStatus.textContent = `${cards.length} publicações recentes carregadas do perfil oficial.`;
  updateInstagramControls();
  return true;
};

const readInstagramCache = () => {
  try {
    const cache = JSON.parse(sessionStorage.getItem(instagramCacheKey) || 'null');
    return cache && typeof cache.savedAt === 'number' && cache.data ? cache : null;
  } catch { return null; }
};

const loadInstagramPosts = async () => {
  if (!instagramEndpoint || !instagramTrack) return showInstagramFallback();
  const cache = readInstagramCache();
  if (cache && Date.now() - cache.savedAt < instagramCacheTtl && renderInstagramPosts(cache.data)) return;
  if (!navigator.onLine) {
    if (!(cache && renderInstagramPosts(cache.data))) showInstagramFallback();
    return;
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(instagramEndpoint, { headers: { Accept: 'application/json' }, signal: controller.signal });
    if (!response.ok) throw new Error(`Instagram feed HTTP ${response.status}`);
    const data = await response.json();
    if (!renderInstagramPosts(data)) throw new Error('O feed não retornou publicações válidas.');
    try { sessionStorage.setItem(instagramCacheKey, JSON.stringify({ savedAt: Date.now(), data })); } catch { /* cache opcional */ }
  } catch {
    if (!(cache && renderInstagramPosts(cache.data))) showInstagramFallback();
  } finally {
    window.clearTimeout(timeout);
  }
};

if (instagramSection && 'IntersectionObserver' in window) {
  const instagramObserver = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    instagramObserver.disconnect();
    loadInstagramPosts();
  }, { rootMargin: '600px 0px' });
  instagramObserver.observe(instagramSection);
} else if (instagramSection) {
  loadInstagramPosts();
}

const impactMosaic = document.querySelector('[data-impact-parallax]');
const impactPhotos = impactMosaic ? [...impactMosaic.querySelectorAll('.impact-photo')] : [];
const reduceImpactMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let impactInView = false;
let impactFrame = 0;
let impactLayoutFrame = 0;

const impactHash = (value) => {
  let hash = 1779033703 ^ value.length;
  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), 3432918353);
    hash = (hash << 13) | (hash >>> 19);
  }
  return hash >>> 0 || 1;
};

const impactRandom = (seed) => () => {
  let value = seed += 1831565813;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
};

const layoutImpactPhotos = () => {
  if (!impactMosaic || !impactPhotos.length) return;
  const width = impactMosaic.clientWidth;
  const height = impactMosaic.clientHeight;
  if (!width || !height) return;
  const mobile = window.innerWidth < 1024;
  const mobileLayout = [
    { x: .22, y: .10, size: 88, speed: 38 },
    { x: .78, y: .15, size: 76, speed: -34 },
    { x: .50, y: .24, size: 84, speed: 28 },
    { x: .20, y: .79, size: 82, speed: -40 },
    { x: .50, y: .85, size: 92, speed: 36 },
    { x: .80, y: .79, size: 76, speed: -30 },
  ];
  const ring = mobile ? [.45, .75] : [.5, .6];
  const minSize = mobile ? 56 : 208;
  const maxSize = mobile ? 112 : 208;
  const shortSide = Math.min(width, height);
  const sources = impactPhotos.map((photo) => photo.querySelector('img')?.getAttribute('src') || '').join('|');
  const random = impactRandom(impactHash(`${sources}::${mobile ? 1 : 1200}`));
  const between = (min, max) => min + random() * (max - min);
  const positions = [];
  const angleStep = Math.PI * 2 / impactPhotos.length;

  impactPhotos.forEach((photo, index) => {
    const mobileItem = mobileLayout[index % mobileLayout.length];
    const size = mobile ? mobileItem.size : Math.round(between(minSize, maxSize) / 8) * 8;
    let x;
    let y;
    if (mobile) {
      x = width * mobileItem.x - width / 2;
      y = height * mobileItem.y - height / 2;
    } else {
      const maxRadius = Math.max(0, shortSide / 2 + 200 - size / 2);
      const angle = index * angleStep + between(-.3, .3);
      const radius = between(Math.max(0, ring[0]), Math.min(1, ring[1])) * maxRadius;
      x = Math.cos(angle) * radius;
      y = Math.sin(angle) * radius;
      let attempts = 0;
      const overlaps = (candidateX, candidateY) => positions.some((other) => {
        const dx = candidateX - other.x;
        const dy = candidateY - other.y;
        return Math.sqrt(dx * dx + dy * dy) < (size + other.size) / 2 + 20;
      });
      const img = photo.querySelector('img');
      const imageRatio = Number(img?.getAttribute('height')) / Number(img?.getAttribute('width')) || 1;
      const overlapsImpactCopy = (candidateX, candidateY) =>
        Math.abs(candidateX) < 296 + size / 2 + 8 &&
        Math.abs(candidateY) < 130 + size * imageRatio / 2 + 8;
      while (attempts < 40 && (overlaps(x, y) || overlapsImpactCopy(x, y))) {
        attempts += 1;
        const retryAngle = angle + between(-.5, .5);
        const retryRadius = radius * between(.85, 1.15);
        x = Math.cos(retryAngle) * retryRadius;
        y = Math.sin(retryAngle) * retryRadius;
      }
    }

    const photoMotion = {
      x,
      y,
      size,
      depth: index % 2 === 0 ? 1 : 20,
      speed: mobile ? mobileItem.speed : between(-600, 600),
    };
    positions.push(photoMotion);
    photo.style.setProperty('--impact-size', `${size}px`);
    photo.style.setProperty('--impact-x', `${x.toFixed(2)}px`);
    photo.style.setProperty('--impact-y', `${y.toFixed(2)}px`);
    photo.style.setProperty('--impact-z', photoMotion.depth);
    photo.dataset.impactSpeed = photoMotion.speed.toFixed(3);
  });
};

const updateImpactParallax = () => {
  impactFrame = 0;
  if (!impactMosaic || reduceImpactMotion) return;
  const bounds = impactMosaic.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
  impactPhotos.forEach((photo) => {
    const speed = Number(photo.dataset.impactSpeed) || 0;
    photo.style.setProperty('--impact-photo-y', `${(speed - 2 * speed * progress).toFixed(2)}px`);
    photo.style.setProperty('--impact-scale', (1 + .02 * progress).toFixed(4));
  });
};

const requestImpactParallax = () => {
  if (impactInView && !impactFrame) impactFrame = window.requestAnimationFrame(updateImpactParallax);
};

const requestImpactLayout = () => {
  if (impactLayoutFrame) return;
  impactLayoutFrame = window.requestAnimationFrame(() => {
    impactLayoutFrame = 0;
    layoutImpactPhotos();
    updateImpactParallax();
  });
};

if (impactMosaic) {
  layoutImpactPhotos();
  updateImpactParallax();
  if (!reduceImpactMotion) {
    window.addEventListener('scroll', requestImpactParallax, { passive: true });
    window.addEventListener('resize', requestImpactLayout, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(requestImpactLayout).observe(impactMosaic);
    if ('IntersectionObserver' in window) {
      const parallaxObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
        impactInView = entry.isIntersecting;
        if (impactInView) updateImpactParallax();
      }), { threshold: 0 });
      parallaxObserver.observe(impactMosaic);
    } else {
      impactInView = true;
    }
  }
}

document.querySelectorAll('.button').forEach((btn) => {
  if (btn.querySelector('[data-text]') || btn.children.length) return;
  const text = btn.textContent.trim();
  btn.textContent = '';
  const span = document.createElement('span');
  span.dataset.text = text;
  span.textContent = text;
  btn.append(span);
});

document.querySelector('[data-contact-form]')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = event.currentTarget.querySelector('[role="status"]');
  status.textContent = 'Mensagem preparada. Em uma publicação real, conecte este formulário ao serviço de e-mail da escola.';
});
