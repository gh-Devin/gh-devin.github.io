/* ============================================================
   个人数据配置 —— 需要你填写 / 修改的唯一文件
   内容来源：百度百科「耿航」词条、腾讯云 TVP 主页、GitHub @gh-Devin
   ============================================================ */

const SITE = {
  /* ---------- 基础信息 ---------- */
  githubUsername: 'gh-Devin',        // GitHub 用户名
  githubDisplay: 'DevinGeng',        // GitHub 显示名
  email: 'genghang888@gmail.com',       // 公开联络邮箱
  displayName: '耿航航',
  displayNameEn: 'Devin Geng',
  location: 'Beijing',
  role: {
    zh: '腾讯开源专家 · 民盟盟员 · Ceph 中国社区联合创始人',
    en: 'Open Source Expert at Tencent · Member of the China Democratic League · Co-founder of Ceph China Community'
  },

  /* ---------- Hero 身份标签（多身份并列） ---------- */
  heroTags: [
    { zh: '全球 AI Builders 共创社区 BuilderX 创始人', en: 'Founder of BuilderX, the global AI Builders community' },
    { zh: '青年作家', en: 'Young Author' },
    { zh: '开源专家', en: 'Open Source Expert' },
    { zh: 'AI 管理学倡导者', en: 'Advocate for AI Management' },
    { zh: '智能体社会探索者', en: 'Explorer of the Agent Society' }
  ],

  /* ---------- 当前关注的领域 ---------- */
  focusAreas: [
    { zh: '开源', en: 'Open Source' },
    { zh: '人工智能', en: 'AI' },
    { zh: '出海', en: 'Going Global' }
  ],

  /* ---------- 学术身份与教育背景 ---------- */
  education: {
    degree: { zh: '电子信息博士（开源方向）', en: 'Ph.D. in Electronic Information (Open Source)' },
    school: { zh: '华东师范大学', en: 'East China Normal University' },
    status: { zh: '在读', en: 'In progress' }
  },

  /* ---------- 身份与党派关系 ---------- */
  identities: [
    { zh: 'ENFJ · 主人公', en: 'ENFJ · Protagonist', sub: { zh: '见不得好想法被埋没，总想把对的人凑到一张桌子上', en: 'Cannot stand a good idea going to waste — always pulling the right people to the same table' } },
    { zh: '民盟盟员', en: 'Member of the China Democratic League' },
    { zh: '中央统战部、中国科协「科技界党外代表人士」培训班首批学员', en: 'First cohort, Training Program for Non-CPC Representatives in Science & Technology (All-China Federation of Industry and Commerce / CAST)' }
  ],

  /* ---------- 社交链接 ---------- */
  links: [
    { label: 'GitHub',    href: 'https://github.com/gh-Devin',                    icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devin-geng-2a8759b6/', icon: 'linkedin' },
    { label: 'BuilderX',  href: 'https://www.builderx.club/',                      icon: 'globe' },
    { label: 'X',         href: 'https://x.com/geng_hang',                        icon: 'x' }
  ],

  /* ---------- 一句话介绍（Hero 区） ---------- */
  /* ---------- 精选项目（手写说明，展示在最前面） ---------- */

  /* ---------- 正在做的事 ---------- */
  now: [
    { zh: '运营全球 AI Builders 共创社区 BuilderX，把想法做成被真实世界检验的作品', en: 'Running BuilderX, the global AI Builders community, turning ideas into work tested by the real world' },
    { zh: '把社区生态带向海外：东南亚校园黑客松与俄语区高校 AI 科研合作', en: 'Taking the community global: campus hackathons in Southeast Asia and AI research with universities in Russia' },
    { zh: '推动腾讯开源摘星计划，培养更多中国开源贡献者', en: 'Driving Tencent\'s Open Source Star Program to grow more contributors in China' },
    { zh: '运营木兰开源社区与 OpenCloudOS 社区生态',        en: 'Operating the Mulan and OpenCloudOS community ecosystems' },
    { zh: '推进 OpenTenBase 与信创数据库生态落地',            en: 'Driving OpenTenBase adoption in the domestic IT database ecosystem' }
  ],

  /* ---------- 技术栈（按类别分组） ---------- */
  stack: [
    {
      title: { zh: '分布式存储', en: 'Distributed Storage' },
      items: ['Ceph', 'RADOS', 'RGW', 'CephFS', '对象存储']
    },
    {
      title: { zh: '数据库', en: 'Databases' },
      items: ['OpenTenBase', 'TDSQL PG', 'PostgreSQL', 'HTAP', '信创数据库']
    },
    {
      title: { zh: '操作系统', en: 'Operating Systems' },
      items: ['OpenCloudOS', 'Linux', 'TinyOS']
    },
    {
      title: { zh: '云计算', en: 'Cloud Computing' },
      items: ['Kubernetes', '云原生', 'OpenStack', 'TKEStack', '边缘计算']
    },
    {
      title: { zh: 'AI 与智能体', en: 'AI & Agents' },
      items: ['OpenClaw', 'Hermes', 'Octop', 'GPUStack', '大模型推理', 'MCP']
    },
    {
      title: { zh: '社区与生态', en: 'Community & Ecosystem' },
      items: ['社区运营', '开源治理', '标准化', '人才培养', '技术布道']
    }
  ],

  /* ---------- 荣誉奖项 ---------- */
  honors: [
    { year: '2025', title: { zh: '腾讯集团卓越运营奖（开源软件供应链安全）', en: 'Tencent Group Outstanding Operations Award (Open Source Software Supply Chain Security)' } },
    { year: '2025', title: { zh: '腾讯集团业务突破奖', en: 'Tencent Group Business Breakthrough Award' } },
    { year: '2023', title: { zh: '腾讯集团技术突破奖', en: 'Tencent Group Technology Breakthrough Award' } },
    { year: '2023', title: { zh: '腾讯开源协同卓越奖', en: 'Tencent Open Source Collaboration Excellence Award' } },
    { year: '2022', title: { zh: '腾讯开源贡献个人奖', en: 'Tencent Open Source Individual Contribution Award' } },
    { year: '2021', title: { zh: '中国开源优秀人物', en: 'China Open Source Outstanding Figure' } },
    { year: '2021', title: { zh: '中国开源 33 人', en: 'China Open Source Top 33' } },
    { year: '2020', title: { zh: '中国开源杰出贡献人物（COPU）', en: 'China Open Source Outstanding Contributor (COPU)' } },
    { year: '2019—2020', title: { zh: '年度社区贡献奖（OpenInfra 基金会国际社区个人贡献）', en: 'International Community Individual Contribution Award, OpenInfra Foundation' } },
    { year: '2019—2020', title: { zh: '年度社区贡献奖', en: 'Annual Community Contribution Award' } },
    { year: '2018', title: { zh: 'OSCAR 尖峰开源人物奖', en: 'OSCAR Open Source Pioneer Award' } },
    { year: '2018', title: { zh: '中国开源云超级人物奖', en: 'Super Open Source Figure Award, China Open Source Cloud Alliance' } },
    { year: '2016', title: { zh: '中国开源云联盟年度杰出个人', en: 'Annual Outstanding Individual, China Open Source Cloud Alliance' } }
  ],

  /* ---------- 在腾讯负责的开源项目（治理与孵化指导） ---------- */
  tencentProjects: {
    items: [
      { name: 'SRS',                desc: { zh: '开源实时音视频服务器，支持 RTMP / WebRTC / HLS / SRT 等协议', en: 'Open-source real-time media server supporting RTMP, WebRTC, HLS and SRT' }, badge: { zh: '全球活跃度第一', en: 'Most active globally' }, url: 'https://github.com/ossrs/srs' },
      { name: 'TencentDB Agent Memory', desc: { zh: '面向 AI 团队的共享记忆中心，沉淀对话、技能、Wiki 与代码图谱', en: 'A shared memory hub for AI agent teams: chats, skills, wiki and code graph' }, url: 'https://github.com/TencentCloud/TencentDB-Agent-Memory' },
      { name: 'Octop',           desc: { zh: '自托管的多用户多智能体 AI 助手', en: 'A self-hosted, multi-user, multi-agent AI assistant' }, repo: 'Octop', url: 'https://github.com/TencentCloud/Octop' },
      { name: 'CubeSandBox',    desc: { zh: '面向 AI 智能体的安全轻量沙箱', en: 'A secure, lightweight sandbox for AI agents' }, repo: 'CubeSandbox', url: 'https://github.com/TencentCloud/CubeSandbox' },
      { name: 'OpenTenBase',    desc: { zh: '企业级分布式 HTAP 开源数据库', en: 'Enterprise-grade distributed HTAP database' }, repo: 'OpenTenBase', url: 'https://github.com/opentenbase/opentenbase' },
      { name: 'OpenCloudOS',    desc: { zh: '腾讯开源的社区操作系统生态', en: 'The community operating system ecosystem led by Tencent' }, url: 'https://github.com/OpenCloudOS' },
      { name: 'ClusterNet',     desc: { zh: '云原生网络与集群能力', en: 'Cloud-native networking and cluster capabilities' }, url: 'https://github.com/clusternet/clusternet' },
      { name: '北极星 Polaris', desc: { zh: '服务治理与注册发现中心', en: 'Service mesh governance and registry/discovery' }, url: 'https://github.com/polarismesh/polaris' },
      { name: 'TKEStack',       desc: { zh: '容器与 Kubernetes 技术栈', en: 'Container and Kubernetes technology stack' }, url: 'https://github.com/tkestack/tke' },
      { name: 'TinyOS',         desc: { zh: '面向物联网的轻量操作系统', en: 'A lightweight operating system for the IoT' }, url: 'https://github.com/OpenAtomFoundation/TencentOS-tiny' }
    ]
  },

  /* ---------- 著作、论文与标准 ---------- */
  /* ---------- 著作、论文、标准与科研项目 ---------- */
  books: [
    {
      title: { zh: 'Ceph 分布式存储实战', en: 'Ceph Distributed Storage in Practice' },
      cover: 'assets/books/ceph.jpg',
      detail: {
        zh: '2016 年 12 月出版。作者：耿航、郭峰、郭华星、程鹏、沈志伟、赵威',
        en: 'Published December 2016. Authors: Geng Hang, Guo Feng, Guo Huaxing, Cheng Peng, Shen Zhiwei, Zhao Wei'
      }
    },
    {
      title: { zh: '开源之声与开放之路', en: 'Voices of Open Source and the Path of Openness' },
      cover: 'assets/books/kaiyuan.jpg',
      detail: {
        zh: '中国科协科学技术传播中心 编著 · 中国华侨出版社',
        en: 'Edited by the China Association for Science and Technology Communication Center · China Overseas Chinese Publishing House'
      }
    },
    {
      title: { zh: '中国科研信息化蓝皮书 2022', en: 'China E-Science Blue Book 2022' },
      cover: 'assets/books/lanpi.jpg',
      detail: {
        zh: '参与编写，中英文双语版本',
        en: 'Co-authored, published in Chinese and English'
      }
    },
    {
      title: { zh: 'Ceph Cookbook 中文版', en: 'Ceph Cookbook (Chinese Edition)' },
      cover: 'assets/books/cookbook.jpg',
      detail: {
        zh: 'Karan Singh 著 · Wolfgang Schulz 等译 · 国内 Ceph 社区权威实践手册',
        en: 'By Karan Singh, translated by Wolfgang Schulz et al. — the authoritative practical handbook of the Chinese Ceph community'
      }
    },
    {
      title: { zh: 'How Open Source Ate Software', en: 'How Open Source Ate Software' },
      cover: 'assets/books/huguan.jpg',
      detail: {
        zh: '中译名《拥抱开源（第 2 版）》· Gordon Haff 著 · 人民邮电出版社',
        en: 'Chinese edition: "Embracing Open Source (2nd ed.)" by Gordon Haff · Posts & Telecom Press'
      }
    },
    {
      title: { zh: '开源法律、政策与实践（第 2 版）', en: 'Open Source Law, Policy and Practice (2nd Edition)' },
      cover: 'assets/books/law.jpg',
      detail: {
        zh: 'Amanda Brock 著 · 木兰开源社区译（本人任翻译工作组副组长）· 人民邮电出版社',
        en: 'By Amanda Brock, translated by the Mulan Open Source Community (deputy team lead) · Posts & Telecom Press'
      }
    },
    {
      title: { zh: '赋能 OPC：AI 时代数字员工的管理艺术', en: 'Empowering OPC: The Management Art of Digital Workers in the AI Era' },
      cover: 'assets/books/opc.jpg',
      detail: {
        zh: '从亲力亲为到管理 AI 员工的思维革命 · 人民邮电出版社',
        en: 'A revolution in thinking — from doing it yourself to managing AI workers · Posts & Telecom Press'
      }
    }
  ],

  standards: [
    {
      code: 'GB/T 37732-2019',
      title: {
        zh: '信息技术 云计算 云存储系统服务接口功能',
        en: 'Information Technology — Cloud Computing — Cloud Storage System Service Interface Functions'
      },
      role: { zh: '主要起草人', en: 'Primary drafter' },
      date: { zh: '2020 年 3 月 1 日实施', en: 'Effective March 1, 2020' }
    },
    {
      code: 'GB/T 37737-2019',
      title: {
        zh: '信息技术 云计算 分布式块存储系统总体技术要求',
        en: 'Information Technology — Cloud Computing — General Technical Requirements for Distributed Block Storage Systems'
      },
      role: { zh: '参与起草', en: 'Co-drafter' },
      date: { zh: '2020 年 3 月 1 日实施', en: 'Effective March 1, 2020' }
    },
    {
      code: 'JR/T 0289-2024',
      title: { zh: '金融业开源技术术语', en: 'Open Source Technology Terminology for the Financial Industry' },
      role: { zh: '参与起草', en: 'Co-drafter' },
      date: { zh: '2024 年发布', en: 'Released 2024' },
      category: { zh: '金融行业标准', en: 'Financial industry standard' }
    },
    {
      code: 'JR/T 0290-2024',
      title: { zh: '金融业开源软件应用管理指南', en: 'Guidelines for Open Source Software Application Management in the Financial Industry' },
      role: { zh: '参与起草', en: 'Co-drafter' },
      date: { zh: '2024 年发布', en: 'Released 2024' },
      category: { zh: '金融行业标准', en: 'Financial industry standard' }
    },
    {
      code: 'JR/T 0291-2024',
      title: { zh: '金融业开源软件应用评估规范', en: 'Evaluation Specification for Open Source Software Applications in the Financial Industry' },
      role: { zh: '参与起草', en: 'Co-drafter' },
      date: { zh: '2024 年发布', en: 'Released 2024' },
      category: { zh: '金融行业标准', en: 'Financial industry standard' }
    }
  ],

  papers: [
    {
      title: { zh: '云智能时代，开源软件的演进历程', en: 'The Evolution of Open Source Software in the Cloud Intelligence Era' },
      detail: {
        zh: '《软件和集成电路》2019 年第 06 期，18–24 页',
        en: 'Software and Integrated Circuits, 2019(06), pp. 18–24'
      }
    },
    {
      title: { zh: '多云时代数据如何高效管理', en: 'Efficient Data Management in the Multi-Cloud Era' },
      detail: {
        zh: '《软件和集成电路》2020 年第 05 期，30–31 页',
        en: 'Software and Integrated Circuits, 2020(05), pp. 30–31'
      }
    }
  ],

  /* ---------- 参与的科研项目 ---------- */
  researchProjects: [
    {
      name: { zh: '科技部重点研发计划「云计算大数据」重点专项', en: 'Key R&D Program of the Ministry of Science and Technology — "Cloud Computing & Big Data"' },
      role: { zh: '参与', en: 'Participant' }
    },
    {
      name: { zh: '中国科研信息化建设项目 2022', en: 'China E-Science Informatization Project 2022' },
      role: { zh: '参与（中英文双语）', en: 'Participant (bilingual Chinese–English)' }
    }
  ],

  /* ---------- 社区与社会职务 ---------- */
  roles: [
    { zh: '全球 AI Builders 共创社区 BuilderX 发起人', en: 'Founder, BuilderX — the global AI Builders community', href: 'https://www.builderx.club/' },
    { zh: 'Ceph 中国社区联合创始人', en: 'Co-founder, Ceph China Community', href: 'https://github.com/CephChinaCommunity' },
    { zh: 'Ceph 基金会全球大使', en: 'Global Ambassador, Ceph Foundation', href: 'https://ceph.com/en/community/ambassadors/' },
    { zh: '工信部电子四院木兰开源社区运营负责人', en: 'Operations Lead, Mulan Open Source Community (CESI, MIIT)' },
    { zh: '中国计算机学会开源发展委员会首批执委', en: 'Founding Executive Member, CCF Open Source Development Committee' },
    { zh: '中国科协「科创中国」开源创新联合体开源技术传播工委会秘书长', en: 'Secretary-General, CAST "Innovation China" Open Source Technology Communication Committee' },
    { zh: '开源原子开源基金会 OpenTenBase 工委会副秘书长', en: 'Deputy Secretary-General, OpenTenBase Committee, OpenAtom Foundation' },
    { zh: '中国开源软件推进联盟专家委员会成员', en: 'Member, Expert Committee, Open Source Software Promotion Alliance (COPU)' },
    { zh: '中国电子节能技术协会科安工委会副秘书长兼数字经济专家组副组长', en: 'Deputy Secretary-General, Security Committee (CEECA) & Deputy Director, Digital Economy Expert Group, China Electronic Energy Conservation Technology Association' },
    { zh: '北京金融科技产业联盟智库专家', en: 'Think Tank Expert, Beijing FinTech Industry Alliance' },
    { zh: '中国开源云联盟副秘书长', en: 'Deputy Secretary-General, China Open Source Cloud Alliance' },
    { zh: 'OpenCloudOS 社区副秘书长', en: 'Deputy Secretary-General, OpenCloudOS Community' },
    { zh: 'SODA 存储开源基金会外联委员会成员', en: 'Member, Outreach Committee, SODA Storage Foundation' },
    { zh: 'NextArch 下一代技术基金会技术监督委员会成员', en: 'Member, Technical Oversight Committee, NextArch Foundation' },
    { zh: '马来西亚泰莱大学中国校友会主席', en: 'Chairman, Taylor’s University Chinese Alumni Association (Malaysia)' },
    { zh: '民盟盟员', en: 'Member, China Democratic League' },
    { zh: '中央统战部、中国科协首批「科技界党外代表人士」培训班成员', en: 'First cohort, Training Program for Non-CPC Representatives in Science & Technology (All-China Federation of Industry and Commerce / CAST)' }
  ],

  /* ---------- 经历时间线 ---------- */

  /* ---------- 公开分享与活动 ---------- */

  /* ---------- GitHub 语言配色 ---------- */
  langColors: {
    JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
    Go: '#00ADD8', Rust: '#dea584', Java: '#b07219', 'C++': '#f34b7d',
    C: '#555555', 'C#': '#178600', Ruby: '#701516', PHP: '#4F5D95',
    Swift: '#F05138', Kotlin: '#A97BFF', Dart: '#00B4AB', Shell: '#89e051',
    Vue: '#41b883', Svelte: '#ff3e00', HTML: '#e34c26', CSS: '#563d7c',
    SCSS: '#c6538c', 'Jupyter Notebook': '#DA5B0B', Lua: '#000080',
    R: '#198CE7', Scala: '#c22d40', Go: '#00ADD8', Makefile: '#427819',
    Dockerfile: '#384d54', 'CMake': '#DA3434', 'Vim Script': '#199f4b',
    Markdown: '#083fa1', 'Objective-C': '#438eff', 'Vue SFC': '#41b883',
    'Jinja': '#a52a22', 'EJS': '#a91e50', 'TeX': '#3D6117'
  }
};
