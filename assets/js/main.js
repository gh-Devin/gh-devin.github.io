/* ============================================================
   主控制器
   ============================================================ */

const ICONS = {
  github:   '<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  linkedin: '<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M3.4 14H.5V5.3h2.9V14zM1.9 4A1.7 1.7 0 113.6 2.3 1.7 1.7 0 011.9 4zM14 14h-2.9V9.6c0-1.1 0-2.5-1.5-2.5S7.9 8.3 7.9 9.5V14H5V5.3h2.8v1.2h.04a3 3 0 012.7-1.5c2.9 0 3.5 1.9 3.5 4.4V14z"/></svg>',
  x:        '<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M9.5 6.8L15.3 0h-1.4L8.9 5.9 4.9 0H0l6.1 8.9L0 16h1.4l5.3-6.2 4.3 6.2H16L9.5 6.8zM7.7 8.8l-.6-.9L2.3 1h2.1l4 5.7.6.9 5.1 7.3h-2.1L7.7 8.8z"/></svg>',
  globe:    '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path d="M1.8 8h12.4M8 1.8c1.6 1.7 2.5 3.9 2.5 6.2S9.6 12.5 8 14.2C6.4 12.5 5.5 10.3 5.5 8s.9-4.5 2.5-6.2z"/></svg>',
  mail:     '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="1.4" y="3.2" width="13.2" height="9.6" rx="1.4"/><path d="M1.8 4l6.2 4.4L14.2 4"/></svg>',
  link:     '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M6.6 9.4a3 3 0 004.3 0l2-2a3 3 0 00-4.3-4.3l-1 1"/><path d="M9.4 6.6a3 3 0 00-4.3 0l-2 2a3 3 0 004.3 4.3l1-1"/></svg>',
  folder:   '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M1.8 4.2c0-.7.6-1.2 1.2-1.2h2.9l1.4 1.7h6.7c.7 0 1.2.5 1.2 1.2v6.1c0 .7-.5 1.2-1.2 1.2H3c-.6 0-1.2-.5-1.2-1.2V4.2z"/></svg>',
  arrow:    '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

const App = {
  init() {
    this.initTheme();
    this.initLang();
    this.renderStaticContent();
    this.initTerminal();
    this.initReveal();
    this.initHeader();
    this.initMobileNav();
    this.initPalette();
    this.initCopyEmail();
    this.initStatusBar();
    this.initScrollProgress();
    Repos.init();
  },

  /* ---------- Hero 状态条（实时时间） ---------- */
  initStatusBar() {
    const render = () => {
      const el = document.getElementById('heroStatusTime');
      if (!el) return;
      const now = new Date();
      const zh = I18n.current === 'zh';
      try {
        el.textContent = zh
          ? now.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
          : now.toLocaleString('en-US', { timeZone: 'Asia/Shanghai', weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
      } catch (e) {
        el.textContent = now.toLocaleDateString();
      }
      const badge = document.getElementById('terminalBadge');
      if (badge) badge.textContent = 'zsh';
    };
    render();
    setInterval(render, 30000);
    document.addEventListener('langchange', render);
  },

  /* ---------- 顶部滚动进度条 ---------- */
  initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.transform = `scaleX(${p})`;
      // 让网格纹理跟随内容滚动，避免背景"钉死"在屏幕上
      document.body.style.setProperty('--grid-offset', `${window.scrollY * 0.35}px`);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  },

  /* ---------- 主题 ---------- */
  initTheme() {
    const saved = localStorage.getItem('site-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);

    document.getElementById('themeToggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('site-theme', next);
    });
  },

  /* ---------- 语言 ---------- */
  initLang() {
    I18n.init();
    document.getElementById('langToggle').addEventListener('click', () => I18n.toggle());
    document.addEventListener('langchange', () => {
      this.renderStaticContent();
      this.renderTerminal();
      if (Repos.repos.length) {
        Repos.renderLangBar();
      }
    });  },

  /* ---------- 静态区块渲染 ---------- */
  renderStaticContent() {
    const zh = I18n.current === 'zh';

    // Hero 身份标签组
    const heroTags = document.getElementById('heroTags');
    if (heroTags) {
      heroTags.innerHTML = SITE.heroTags.map(t => `
        <li class="hero-tag">${zh ? t.zh : t.en}</li>
      `).join('');
    }

    // Hero 当前关注领域
    const heroFocus = document.getElementById('heroFocus');
    if (heroFocus) {
      const label = zh ? '当前关注' : 'Focusing on';
      heroFocus.innerHTML =
        `<span class="hero-focus-label">${label}</span>` +
        SITE.focusAreas.map(f => `<span class="hero-focus-item">${zh ? f.zh : f.en}</span>`).join('');
    }

    // Hero 链接
    const heroLinks = document.getElementById('heroLinks');
    if (heroLinks) {
      heroLinks.innerHTML = SITE.links.map(l => `
        <a href="${l.href}" target="_blank" rel="noopener noreferrer">
          ${ICONS[l.icon] || ICONS.link}<span>${l.label}</span>
        </a>
      `).join('');
    }

    // 联系链接
    const contactLinks = document.getElementById('contactLinks');
    if (contactLinks) {
      contactLinks.innerHTML = SITE.links.map(l => `
        <a href="${l.href}" target="_blank" rel="noopener noreferrer">
          ${ICONS[l.icon] || ICONS.link}<span>${l.label}</span>
        </a>
      `).join('');
    }

    // 邮箱
    const emailLink = document.getElementById('emailLink');
    if (emailLink) {
      emailLink.href = 'mailto:' + SITE.email;
      emailLink.textContent = SITE.email;
    }

    // 年份
    const year = document.getElementById('footerYear');
    if (year) year.textContent = new Date().getFullYear();

    this.renderNow();
    this.renderRoles();
    this.renderIdentity();
    this.renderIncubation();
    this.renderStack();
    this.renderWorks();
    this.renderHonors();
  },

  renderNow() {
    const list = document.getElementById('nowList');
    if (!list) return;
    list.innerHTML = SITE.now.map(n => `<li>${I18n.current === 'zh' ? n.zh : n.en}</li>`).join('');
  },

  /* ---------- 身份与教育背景 ---------- */
  renderIdentity() {
    const box = document.getElementById('identityBlock');
    if (!box) return;
    const zh = I18n.current === 'zh';

    const edu = `
      <div class="identity-item">
        <span class="identity-label">${zh ? '学术身份' : 'Academic'}</span>
        <span class="identity-value">${zh ? SITE.education.degree.zh : SITE.education.degree.en}</span>
        <span class="identity-org">${zh ? SITE.education.school.zh : SITE.education.school.en} · ${zh ? SITE.education.status.zh : SITE.education.status.en}</span>
      </div>
    `;

    const ids = SITE.identities.map(i => `
      <div class="identity-item">
        <span class="identity-value">${zh ? i.zh : i.en}</span>
        ${i.sub ? `<span class="identity-org">${zh ? i.sub.zh : i.sub.en}</span>` : ''}
      </div>
    `).join('');

    box.innerHTML = edu + ids;
  },

  /* ---------- 参与孵化指导的开源项目 ---------- */
  renderIncubation() {
    const grid = document.getElementById('projectGrid');
    if (!grid) return;
    const zh = I18n.current === 'zh';

    grid.innerHTML = SITE.tencentProjects.items.map(p => {
      // 优先链接到项目官方仓库；没有官方地址时回退到个人仓库中的对应 fork
      const repo = Repos.repos.find(r => r.name.toLowerCase() === (p.repo || '').toLowerCase());
      const href = p.url || (repo ? repo.url : '');
      const badge = p.badge
        ? `<span class="proj-badge">${zh ? p.badge.zh : p.badge.en}</span>`
        : '';
      const inner = `
        <div class="proj-name">${p.name}</div>
        <div class="proj-meta">${badge}</div>
        <div class="proj-desc">${zh ? p.desc.zh : p.desc.en}</div>
        ${href ? `<span class="proj-repo">${ICONS.github}<span>GitHub</span></span>` : ''}
      `;
      return href
        ? `<a class="project-card" href="${href}" target="_blank" rel="noopener noreferrer">${inner}</a>`
        : `<div class="project-card">${inner}</div>`;
    }).join('');
    grid.classList.add('visible');
  },

  /* ---------- 仓库数据就绪后补链 ---------- */
  onReposReady() {
    this.renderIncubation();
  },

  renderRoles() {
    const grid = document.getElementById('roleGrid');
    if (!grid) return;
    const extIcon = '<svg class="role-link-icon" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M4.5 2.5h5v5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.5 2.5L3 9" stroke-linecap="round"/><path d="M8 7.2V9.5H2.5V4h2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    grid.innerHTML = SITE.roles.map(r => {
      const text = I18n.current === 'zh' ? r.zh : r.en;
      const body = r.href
        ? `<a class="role-text role-link" href="${r.href}" target="_blank" rel="noopener noreferrer">${text}${extIcon}</a>`
        : `<span class="role-text">${text}</span>`;
      return `
        <div class="role-card ${r.highlight ? 'highlight' : ''}">
          <span class="role-mark" aria-hidden="true"></span>
          ${body}
        </div>
      `;
    }).join('');
    grid.classList.add('visible');
  },

  /* ---------- 著作、论文、标准与科研项目 ---------- */
  renderWorks() {
    const zh = I18n.current === 'zh';

    // 图书：有封面的放大成卡片，无封面的降级为紧凑条目
    const bookGrid = document.getElementById('bookGrid');
    if (bookGrid) {
      const withCover = SITE.books.filter(b => b.cover);
      const noCover = SITE.books.filter(b => !b.cover);

      const cards = withCover.map(b => `
        <article class="book-card">
          <div class="book-cover">
            <img src="${b.cover}" alt="${zh ? b.title.zh : b.title.en}" loading="lazy" width="480" height="640">
          </div>
          <div class="book-info">
            <h4 class="book-title">${zh ? b.title.zh : b.title.en}</h4>
            <p class="book-detail">${zh ? b.detail.zh : b.detail.en}</p>
          </div>
        </article>
      `).join('');

      const compact = noCover.map(b => `
        <li class="book-compact">
          <span class="book-compact-title">${zh ? b.title.zh : b.title.en}</span>
          <span class="book-compact-detail">${zh ? b.detail.zh : b.detail.en}</span>
        </li>
      `).join('');

      bookGrid.innerHTML = cards +
        (compact ? `<ul class="book-compact-list">${compact}</ul>` : '');
      bookGrid.classList.add('visible');
    }

    // 标准
    const stdList = document.getElementById('stdList');
    if (stdList) {
      stdList.innerHTML = SITE.standards.map(s => `
        <li class="std-item">
          <div class="std-code">${s.code}</div>
          <div class="std-body">
            <div class="std-title">${zh ? s.title.zh : s.title.en}</div>
            <div class="std-meta">
              <span class="std-role">${zh ? s.role.zh : s.role.en}</span>
              <span class="std-sep" aria-hidden="true">·</span>
              <span>${zh ? s.date.zh : s.date.en}</span>
              ${s.category ? `<span class="std-tag">${zh ? s.category.zh : s.category.en}</span>` : ''}
            </div>
          </div>
        </li>
      `).join('');
      stdList.classList.add('visible');
    }

    // 论文
    const paperList = document.getElementById('paperList');
    if (paperList) {
      paperList.innerHTML = SITE.papers.map(p => `
        <li class="paper-item">
          <div class="paper-title">${zh ? p.title.zh : p.title.en}</div>
          <div class="paper-detail">${zh ? p.detail.zh : p.detail.en}</div>
        </li>
      `).join('');
      paperList.classList.add('visible');
    }

    // 科研项目
    const researchList = document.getElementById('researchList');
    if (researchList) {
      researchList.innerHTML = SITE.researchProjects.map(r => `
        <li class="research-item">
          <span class="research-mark" aria-hidden="true"></span>
          <span class="research-name">${zh ? r.name.zh : r.name.en}</span>
          <span class="research-role">${zh ? r.role.zh : r.role.en}</span>
        </li>
      `).join('');
      researchList.classList.add('visible');
    }
  },

  renderHonors() {
    const list = document.getElementById('honorList');
    if (!list) return;
    const zh = I18n.current === 'zh';
    list.innerHTML = SITE.honors.map(h => `
      <li class="honor-item">
        <span class="honor-year">${h.year}</span>
        <span class="honor-title">${zh ? h.title.zh : h.title.en}</span>
      </li>
    `).join('');
    list.classList.add('visible');
  },

  renderStack() {
    const grid = document.getElementById('stackGrid');
    if (!grid) return;
    grid.innerHTML = SITE.stack.map(g => `
      <div class="stack-card">
        <h3>${I18n.current === 'zh' ? g.title.zh : g.title.en}</h3>
        <div class="stack-tags">
          ${g.items.map(i => `<span class="stack-tag">${i}</span>`).join('')}
        </div>
      </div>
    `).join('');
    grid.classList.add('visible');
  },

  /* ---------- 终端动画 ---------- */
  initTerminal() {
    this.renderTerminal();
  },

  renderTerminal() {
    const body = document.getElementById('terminalBody');
    if (!body) return;

    const zh = I18n.current === 'zh';
    const lines = zh ? [
      { t: 'prompt', text: '~/about $ ' },
      { t: 'cmd', text: 'cat intro.md' },
      { t: 'plain', text: '' },
      { t: 'key', text: '十几年，把开源过成了日子。' },
      { t: 'plain', text: '' },
      { t: 'plain', text: '从 Ceph、OpenStack 源码里啃出来，' },
      { t: 'plain', text: '攒起中国社区，把踩过的云计算、存储、' },
      { t: 'plain', text: '边缘计算、AI 坑写成文章，写成书，' },
      { t: 'plain', text: '写成国家标准；' },
      { t: 'plain', text: '在腾讯给开源项目做治理与孵化，' },
      { t: 'plain', text: '陪它们跑得久一点；' },
      { t: 'plain', text: '也在折腾 BuilderX 和出海国际化，' },
      { t: 'plain', text: '把好想法和 AI 带到更远的地方。' },
      { t: 'plain', text: '' },
      { t: 'plain', text: '写代码，也写路上的风景。' }
    ] : [
      { t: 'prompt', text: '~/about $ ' },
      { t: 'cmd', text: 'cat intro.md' },
      { t: 'plain', text: '' },
      { t: 'key', text: 'Over a decade of living in open source.' },
      { t: 'plain', text: '' },
      { t: 'plain', text: 'Came up through Ceph and OpenStack source code,' },
      { t: 'plain', text: 'built the China community, and turned every trap' },
      { t: 'plain', text: 'in cloud, storage, edge computing and AI into articles,' },
      { t: 'plain', text: 'into books, into national standards.' },
      { t: 'plain', text: 'Now I do governance and incubation at Tencent,' },
      { t: 'plain', text: 'helping projects run a little longer.' },
      { t: 'plain', text: 'And I am building BuilderX and going global —' },
      { t: 'plain', text: 'taking good ideas and AI further out into the world.' },
      { t: 'plain', text: '' },
      { t: 'plain', text: 'I write code, and I collect landscapes on the way.' }
    ];

    // 每行末尾补换行符——空行也必须产生 \n，否则 pre-wrap 下会挤成一行
    // 最后一行不加 \n，让光标停在文字末尾而不是独占一行
    body.innerHTML = lines.map((l, i) => {
      const cls = 't-' + l.t;
      const isLast = i === lines.length - 1;
      const nl = isLast ? '' : '\n';
      return `<span class="${cls}"${isLast ? ' data-typeable="1"' : ''}>${escapeHtml(l.text)}${nl}</span>`;
    }).join('') + '<span class="terminal-cursor"></span>';

    // 打字效果：最后一行逐字显示。用 data-typeable 精确定位，避免选择器误伤
    const target = body.querySelector('[data-typeable]');
    if (target && !window.__termTyped) {
      const full = target.textContent;
      target.textContent = '';
      const cursor = body.querySelector('.terminal-cursor');
      let i = 0;
      const type = () => {
        if (i < full.length) {
          target.textContent = full.slice(0, ++i);
          body.appendChild(cursor);
          setTimeout(type, 55);
        } else {
          window.__termTyped = true;
          target.textContent = full;
          body.appendChild(cursor);
        }
      };
      setTimeout(type, 400);
    }
  },

  /* ---------- 滚动进场 ---------- */
  initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = Math.min(i * 60, 240);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  },

  /* ---------- 顶栏状态 ---------- */
  initHeader() {
    const header = document.getElementById('siteHeader');
    const hero = document.getElementById('top');
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 8);
      // 首屏是深色区块，导航在首屏范围内跟随深色，离开后切回浅色
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      header.classList.toggle('on-hero', heroBottom > header.offsetHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  },

  /* ---------- 移动端导航 ---------- */
  initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const nav = document.querySelector('.site-nav');
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  },

  /* ---------- 命令面板 ---------- */
  initPalette() {
    this.palette = document.getElementById('palette');
    this.paletteBackdrop = document.getElementById('paletteBackdrop');
    this.paletteInput = document.getElementById('paletteInput');
    this.paletteList = document.getElementById('paletteList');
    this.paletteItems = [];
    this.paletteIndex = 0;

    document.getElementById('searchBtn').addEventListener('click', () => this.openPalette());
    this.paletteBackdrop.addEventListener('click', () => this.closePalette());

    this.paletteInput.addEventListener('input', () => this.renderPaletteResults(this.paletteInput.value));
    this.paletteInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); this.movePalette(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.movePalette(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); this.runPaletteItem(this.paletteItems[this.paletteIndex]); }
      else if (e.key === 'Escape') { this.closePalette(); }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.palette.hidden ? this.openPalette() : this.closePalette();
      }
      if (e.key === 'Escape' && !this.palette.hidden) this.closePalette();
    });

    this.buildPaletteItems();
  },

  buildPaletteItems() {
    const nav = [
      { group: I18n.t('palette.group.nav'), label: I18n.t('nav.about'),     icon: '→', run: () => goto('#about') },
      { group: I18n.t('palette.group.nav'), label: I18n.t('nav.community'), icon: '→', run: () => goto('#community') },
      { group: I18n.t('palette.group.nav'), label: I18n.t('nav.stack'),     icon: '→', run: () => goto('#stack') },
      { group: I18n.t('palette.group.nav'), label: I18n.t('nav.works'),     icon: '→', run: () => goto('#works') },
      { group: I18n.t('palette.group.nav'), label: I18n.t('nav.honors'),    icon: '→', run: () => goto('#honors') },
      { group: I18n.t('palette.group.nav'), label: I18n.t('nav.contact'),   icon: '→', run: () => goto('#contact') }
    ];

    const actions = [
      { group: I18n.t('palette.group.action'), label: I18n.t('palette.action.theme'), icon: '◐',
        run: () => document.getElementById('themeToggle').click() },
      { group: I18n.t('palette.group.action'), label: I18n.t('palette.action.lang'), icon: '文',
        run: () => I18n.toggle() },
      { group: I18n.t('palette.group.action'), label: I18n.t('palette.action.copy'), icon: '✉',
        run: () => this.copyEmail() },
      { group: I18n.t('palette.group.action'), label: I18n.t('palette.action.top'), icon: '↑',
        run: () => goto('#top') }
    ];

    const repos = Repos.repos.map(r => ({
      group: I18n.t('palette.group.repos'),
      label: r.name,
      hint: r.language || I18n.t('palette.repoHint'),
      icon: '◈',
      run: () => window.open(r.url, '_blank', 'noopener')
    }));

    this.allPaletteItems = [...nav, ...repos, ...actions];
  },

  openPalette() {
    this.buildPaletteItems();
    this.palette.hidden = false;
    this.paletteBackdrop.hidden = false;
    this.paletteInput.value = '';
    this.renderPaletteResults('');
    setTimeout(() => this.paletteInput.focus(), 30);
  },

  closePalette() {
    this.palette.hidden = true;
    this.paletteBackdrop.hidden = true;
  },

  renderPaletteResults(query) {
    const q = query.trim().toLowerCase();
    let items = this.allPaletteItems;

    if (q) {
      items = items.filter(i => i.label.toLowerCase().includes(q));
    }

    if (!items.length) {
      this.paletteList.innerHTML = `<li class="palette-empty">${I18n.t('palette.noResult')}</li>`;
      this.paletteItems = [];
      return;
    }

    let html = '';
    let lastGroup = '';
    items.forEach((item, i) => {
      if (item.group !== lastGroup) {
        html += `<li class="palette-item-group">${item.group}</li>`;
        lastGroup = item.group;
      }
      html += `
        <li class="palette-item" role="option" data-index="${i}">
          <span class="palette-item-icon">${item.icon}</span>
          <span class="palette-item-label">${item.label}</span>
          ${item.hint ? `<span class="palette-item-hint">${item.hint}</span>` : ''}
        </li>`;
    });
    this.paletteList.innerHTML = html;
    this.paletteItems = items;
    this.paletteIndex = 0;
    this.highlightPalette();
    // 内容超出时给列表底部加渐隐，滚动边界不突兀
    requestAnimationFrame(() => {
      this.paletteList.classList.toggle(
        'scrollable',
        this.paletteList.scrollHeight > this.paletteList.clientHeight + 1
      );
    });

    this.paletteList.querySelectorAll('.palette-item').forEach(el => {
      el.addEventListener('click', () => this.runPaletteItem(this.paletteItems[+el.dataset.index]));
      el.addEventListener('mouseenter', () => {
        this.paletteIndex = +el.dataset.index;
        this.highlightPalette();
      });
    });
  },

  highlightPalette() {
    this.paletteList.querySelectorAll('.palette-item').forEach((el, i) => {
      el.classList.toggle('active', i === this.paletteIndex);
    });
    const active = this.paletteList.querySelector('.palette-item.active');
    if (active) active.scrollIntoView({ block: 'nearest' });
  },

  movePalette(delta) {
    if (!this.paletteItems.length) return;
    this.paletteIndex = (this.paletteIndex + delta + this.paletteItems.length) % this.paletteItems.length;
    this.highlightPalette();
  },

  runPaletteItem(item) {
    if (!item) return;
    this.closePalette();
    setTimeout(() => item.run(), 60);
  },

  /* ---------- 复制邮箱 ---------- */
  initCopyEmail() {
    document.getElementById('copyEmail').addEventListener('click', () => this.copyEmail());
  },

  async copyEmail() {
    const btn = document.getElementById('copyEmail');
    try {
      await navigator.clipboard.writeText(SITE.email);
      const original = I18n.t('contact.copy');
      btn.textContent = I18n.t('contact.copied');
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 1600);
    } catch (e) {
      // 降级：选中邮箱文本
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('emailLink'));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }
};

/* ---------- 工具函数 ---------- */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function goto(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('DOMContentLoaded', () => App.init());
