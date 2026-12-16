/* ============================================================
   i18n —— 中英双语切换
   文案全部集中在 I18N 字典中，切换时同步更新：
   · 文本节点     data-i18n="key"
   · HTML 内容    data-i18n-html="key"
   · 属性         data-i18n-attr="content:key,aria-label:key2"
   ============================================================ */

const I18N = {
  zh: {
    'meta.title': '耿航航 · 个人主页',
    'meta.description': '耿航航（Devin Geng）——腾讯开源专家，Ceph 中国社区联合创始人，工信部木兰开源社区运营负责人。开源生态、社区治理与分布式存储实践。',

    'brand.name': '耿航航',
    'a11y.skip': '跳到主要内容',
    'a11y.search': '打开命令面板',
    'a11y.theme': '切换主题',
    'a11y.menu': '菜单',
    'a11y.palettePlaceholder': '搜索项目、跳转区块…',
    'a11y.paletteMove': '移动',
    'a11y.paletteEnter': '选择',
    'a11y.paletteClose': '关闭',

    'nav.about': '关于',
    'nav.community': '社区',
    'nav.stack': '技术栈',
    'nav.incubation': '孵化',
    'nav.works': '著作',
    'nav.honors': '荣誉',
    'nav.contact': '联系',

    'hero.eyebrow': '你好，我是',
    'hero.name': '耿航航',
    'hero.statusLive': '开放协作中',
    'hero.statusSince': '2014 → 2026 · 十几年，把开源过成了日子',
    'hero.ctaWork': '看看项目',
    'hero.ctaContact': '联系我',

    'about.title': '关于我',
    'about.subtitle': '开源打底 · 出海破局 · AI 加速',
    'about.p1': '2014 年，我一头扎进 Ceph。那时国内几乎找不到一份像样的中文资料，只有源码、邮件列表和一台随时可能挂掉的测试机。CRUSH 算法、RGW 对象网关、CephFS 元数据服务，一个坑都没绕过去。后来索性把踩过的坑写下来——写成书，写成文档，也顺手把 Ceph 中国社区攒了起来：十余座城市的线下沙龙，国内第一批 Ceph 书籍和云存储国家标准。再往后，我们把全球首个 Ceph 用户与开发者峰会搬到了中国——几百位海外开发者专程飞来，在此之前，还没有哪个全球知名开源软件的首届峰会放在中国办过。回头看，那是我第一次明白开源这件事：你从它那儿拿走多少，就该往里放回多少。',
    'about.p2': '现在在腾讯，给对外开源项目做治理与孵化指导。换个说法，是给项目做「架构 + 社区」的双重体检：代码怎么长、社区怎么活、供应链怎么守。我更愿意把这件事理解成陪跑——让项目不只是能跑起来，还能跑得久一点。',
    'about.p3': '除了给项目做体检，我还在折腾另一件事——BuilderX，一个全球 AI Builders 共创社区。独立开发者、技术爱好者、产品经理、创业者聚在一起，把人和技术，接到真实的产业场景里。在这里，想法会被认真对待，作品会被真实世界检验，每一位创造者彼此成就。我们给它写了句口号：Where Ideas Become Real——让世界上每一个好想法，都不止于想法。如果非要给自己贴个标签，我是 ENFJ——天生的「主人公」，见不得好想法被埋没，总想把对的人凑到一张桌子上。',
    'about.p4': '后来，这些事长出了海外的枝丫。10 月，BuilderX 作为核心社区伙伴，把 WorkBuddy 带进了东南亚——马来西亚 DORMATHON 2026 黑客松，泰莱、博特拉、斯威本三所大学的会场，24 小时不熄灯，18 支队伍一路杀进全球总决赛。同一个月，我们隔着 6000 公里，和俄罗斯楚瓦什国立师范大学的心理学教授连了一次线，启动社区第一个国际科研项目：给大语言模型出一份「心理学试卷」，做一套 AI 心理状态识别的双语评测基准。出海不是一句口号，它最后总会落到具体的人、具体的深夜里。',
    'about.p5': '写代码之外，我的另一种「调试」是上路。旅行、露营、骑马，先后多次自驾青海大环线、新疆、内蒙，也跑过越南、马来西亚、泰国、新加坡。经历过车没油的「油慌」，也见过草原和戈壁里极致的风光。我很喜欢这种状态：计划永远赶不上变化，但只要踩下油门，路自己会长出来。大概写代码也是这样——不知道下一行会不会报错，但总得先写下去。',
    'about.nowTitle': '最近在做',

    'community.title': '社区与职务',
    'community.subtitle': '在多个开源基金会与行业组织中承担的角色',


    'incubation.title': '参与孵化指导的开源项目',
    'incubation.subtitle': '覆盖 AI 沙箱、操作系统、云原生底座、数据库、音视频与 Agent 记忆等方向',

    'stack.title': '技术栈',
    'stack.subtitle': '从公开仓库统计出的语言构成，以及日常关注的技术领域',
    'stack.langLabel': '仓库语言构成占比',
    'stack.langEmpty': '暂无语言数据',

    'works.title': '著作与标准',
    'works.subtitle': '图书、标准、论文，以及参与的科研项目',
    'works.booksTitle': '图书与专著',
    'works.standardsTitle': '标准与规范',
    'works.papersTitle': '学术论文',
    'works.projectsTitle': '参与的科研项目',

    'honors.title': '荣誉',
    'honors.subtitle': '开源领域的一些认可',



    'contact.title': '联系',
    'contact.subtitle': '欢迎交流开源、AI 与出海',
    'contact.lead': '有想法、有项目，或者只是想聊聊——直接写信给我，我会尽快回复。',
    'contact.copy': '复制',
    'contact.copied': '已复制',

    'footer.built': '使用原生 HTML、CSS 与 JavaScript 构建',
    'footer.top': '回到顶部',

    'palette.group.nav': '跳转',
    'palette.group.repos': '仓库',
    'palette.group.action': '操作',
    'palette.action.theme': '切换深色 / 浅色主题',
    'palette.action.lang': '切换语言',
    'palette.action.copy': '复制邮箱地址',
    'palette.action.top': '回到顶部',
    'palette.noResult': '没有匹配的结果',
    'palette.repoHint': '仓库'
  },

  en: {
    'meta.title': 'Devin Geng · Personal Homepage',
    'meta.description': 'Devin Geng (Geng Hang) — Open Source Expert at Tencent, Co-founder of the Ceph China Community, Operations Lead of the Mulan Open Source Community. Open source ecosystem, community governance and distributed storage.',

    'brand.name': 'Devin Geng',
    'a11y.skip': 'Skip to main content',
    'a11y.search': 'Open command palette',
    'a11y.theme': 'Toggle theme',
    'a11y.menu': 'Menu',
    'a11y.palettePlaceholder': 'Search projects, jump to section…',
    'a11y.paletteMove': 'move',
    'a11y.paletteEnter': 'select',
    'a11y.paletteClose': 'close',

    'nav.about': 'About',
    'nav.community': 'Community',
    'nav.stack': 'Stack',
    'nav.incubation': 'Incubation',
    'nav.works': 'Works',
    'nav.honors': 'Honors',
    'nav.contact': 'Contact',

    'hero.eyebrow': "Hi, I'm",
    'hero.name': 'Devin Geng',
    'hero.statusLive': 'Open to collaboration',
    'hero.statusSince': '2014 → 2026 · over a decade, still committing',
    'hero.ctaWork': 'See the work',
    'hero.ctaContact': 'Get in touch',

    'about.title': 'About me',
    'about.subtitle': 'Open source at the core · going global · powered by AI',
    'about.p1': 'In 2014 I fell headfirst into Ceph. Back then there was barely a decent Chinese document anywhere — only source code, mailing lists and a test machine that could die at any moment. CRUSH, the RGW object gateway, the CephFS metadata service: I walked into every single trap. Eventually I started writing it all down — into books, into docs — and along the way pulled together the Ceph China community: salons in a dozen cities and the first batch of Chinese Ceph books and cloud storage national standards. Later we brought the world\'s first Ceph user and developer summit to China — hundreds of developers flew in from overseas; before that, no globally known open-source software had ever held its inaugural summit in China. Looking back, that was the first time I understood something about open source: whatever you take out of it, you owe back.',
    'about.p2': 'These days I do governance and incubation for external open-source projects at Tencent. Put another way, I give each project a double check-up — architecture and community: how the code grows, how the community stays alive, how the supply chain stays secure. I prefer to think of it as running alongside them — not just getting a project to run, but helping it run for a long time.',
    'about.p3': 'Besides the check-ups, I am building something else — BuilderX, the global AI Builders community. Independent developers, tech enthusiasts, product managers and founders gather here, connecting people and technology with real industry scenarios. Ideas here are taken seriously, work is tested by the real world, and every creator helps the others rise. We gave it a tagline: Where Ideas Become Real — so that no good idea in the world stays just an idea. If I had to put a label on myself, it would be ENFJ — the born protagonist who cannot stand a good idea going to waste, and always wants to pull the right people to the same table.',
    'about.p4': 'Over time, this work grew branches overseas. In October, BuilderX joined DORMATHON 2026 in Malaysia as a core community partner to bring WorkBuddy to Southeast Asia — three university venues, 24 hours with the lights on, 18 teams fighting their way into the global finals. The same month, across 6,000 km, we connected with psychology professors at Chuvash State Pedagogical University in Russia and launched the community\'s first international research project: handing large language models a psychology exam, and building a bilingual benchmark for AI mental-state recognition. Going global is not a slogan; in the end it always lands on specific people and specific late nights.',
    'about.p5': 'Beyond code, my other way of debugging is hitting the road: travel, camping, horseback riding. I have driven the Qinghai Grand Loop, Xinjiang and Inner Mongolia more than once, and travelled through Vietnam, Malaysia, Thailand and Singapore. I have run out of fuel and felt that cold sweat, and seen some of the most breathtaking landscapes the grasslands and the Gobi have to offer. I quite like that state of mind: plans never hold, but once you step on the gas, the road makes itself. Writing code is probably the same — you never know if the next line will throw, but you have to write it anyway.',
    'about.nowTitle': 'Currently',

    'community.title': 'Community & roles',
    'community.subtitle': 'Positions held across open source foundations and industry bodies',


    'incubation.title': 'Open-source projects I helped incubate',
    'incubation.subtitle': 'Across AI sandboxes, operating systems, cloud-native platforms, databases, media streaming and agent memory',

    'stack.title': 'Stack',
    'stack.subtitle': 'Language composition across public repositories, and the areas I work on',
    'stack.langLabel': 'Repository language composition percentage',
    'stack.langEmpty': 'No language data yet',

    'works.title': 'Works & standards',
    'works.subtitle': 'Books, standards, papers, and research projects I contributed to',
    'works.booksTitle': 'Books',
    'works.standardsTitle': 'Standards',
    'works.papersTitle': 'Papers',
    'works.projectsTitle': 'Research projects',

    'honors.title': 'Honors',
    'honors.subtitle': 'Recognition across the open source community',



    'contact.title': 'Contact',
    'contact.subtitle': 'Happy to talk about open source, AI and going global',
    'contact.lead': 'Have an idea, a project, or just want to say hi — write me a note and I will reply as soon as I can.',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',

    'footer.built': 'Built with plain HTML, CSS & JavaScript',
    'footer.top': 'Back to top',

    'palette.group.nav': 'Navigate',
    'palette.group.repos': 'Repositories',
    'palette.group.action': 'Actions',
    'palette.action.theme': 'Toggle dark / light theme',
    'palette.action.lang': 'Switch language',
    'palette.action.copy': 'Copy email address',
    'palette.action.top': 'Back to top',
    'palette.noResult': 'No matching results',
    'palette.repoHint': 'repository'
  }
};

const I18n = {
  current: 'zh',
  langs: ['zh', 'en'],

  init() {
    const saved = localStorage.getItem('site-lang');
    const browser = (navigator.language || 'zh').toLowerCase().startsWith('zh') ? 'zh' : 'en';
    this.current = I18N[saved] ? saved : browser;
    this.apply();
  },

  t(key, vars) {
    let str = (I18N[this.current] && I18N[this.current][key]) ?? I18N.zh[key] ?? key;
    if (vars) {
      for (const k in vars) str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
    }
    return str;
  },

  set(lang) {
    if (!I18N[lang] || lang === this.current) return;
    this.current = lang;
    localStorage.setItem('site-lang', lang);
    this.apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  },

  toggle() {
    this.set(this.current === 'zh' ? 'en' : 'zh');
  },

  apply() {
    const lang = this.current;

    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = this.t(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = this.t(el.dataset.i18nHtml);
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(',').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => s.trim());
        if (attr && key) el.setAttribute(attr, this.t(key));
      });
    });

    document.querySelectorAll('.lang-opt').forEach(el => {
      el.classList.toggle('active', el.dataset.lang === lang);
    });

    // 更新页面标题与描述
    document.title = this.t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', this.t('meta.description'));
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', this.t('meta.title'));
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', this.t('meta.description'));
  }
};
