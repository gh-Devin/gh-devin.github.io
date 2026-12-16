/* ============================================================
   仓库同步 —— 从 GitHub 拉取公开仓库并渲染
   策略：
   1) 优先请求 GitHub REST API（实时数据）
   2) 请求失败（离线 / 限流）→ 回退到 assets/data/repos.json 快照
   3) 快照由 .github/workflows/sync-repos.yml 定时更新
   ============================================================ */

const Repos = {
  repos: [],
  languages: {},
  source: 'snapshot',   // 'api' | 'snapshot'
  syncedAt: null,
  activeFilter: 'all',

  async init() {
    const user = SITE.githubUsername;
    let data = null;

    // 先取本地快照作为基准：它的 language 字段由构建期脚本用 /languages 端点补全过，
    // 而 GitHub API 对 fork 一律返回 language: null，直接用 API 会让语言构成失真。
    let snapshot = null;
    try {
      snapshot = await this.fetchFromSnapshot();
    } catch (e) { /* 快照缺失 */ }

    try {
      data = await this.fetchFromApi(user);
      this.source = 'api';
      // 用快照补齐 API 未返回的语言
      if (snapshot) {
        const langMap = new Map((snapshot.repos || []).map(r => [r.name, r.language]));
        data.repos.forEach(r => {
          if (!r.language && langMap.get(r.name)) r.language = langMap.get(r.name);
        });
        data.languages = this.aggregateLanguages(data.repos);
      }
    } catch (err) {
      data = snapshot;
      this.source = 'snapshot';
    }

    if (!data || !data.repos || !data.repos.length) {
      return;
    }

    this.repos = data.repos;
    this.languages = data.languages || {};
    this.syncedAt = data.syncedAt || new Date().toISOString();

    this.renderLangBar();

    // 通知外部：依赖仓库数据的区块可据此补链
    if (typeof App !== 'undefined' && App.onReposReady) App.onReposReady();
  },

  /* ---------- 数据源 1：GitHub REST API ---------- */
  async fetchFromApi(user) {
    const headers = { 'Accept': 'application/vnd.github+json' };
    // 若站点部署在 GitHub Pages 且配了公开 token，可取消注释以提高限额
    // headers.Authorization = 'Bearer ' + window.__GH_TOKEN__;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);

    try {
      const res = await fetch(
        `https://api.github.com/users/${user}/repos?per_page=100&sort=updated`,
        { headers, signal: ctrl.signal }
      );
      if (!res.ok) throw new Error('GitHub API ' + res.status);
      const list = await res.json();

      const repos = list
        .filter(r => !r.archived)
        .map(r => ({
          name: r.name,
          fullName: r.full_name,
          description: r.description || '',
          url: r.html_url,
          homepage: r.homepage || '',
          language: r.language || '',
          stars: r.stargazers_count || 0,
          forks: r.forks_count || 0,
          issues: r.open_issues_count || 0,
          topics: r.topics || [],
          updatedAt: r.updated_at,
          pushedAt: r.pushed_at,
          isFork: r.fork,
          // fork 的上游仓库名：GitHub API 用 parent.full_name，source 恒为 null
          parentName: r.parent?.full_name
            ? r.parent.full_name.split('/').pop()
            : (r.source ? r.source.split('/').pop() : null)
        }));

      // 语言的补齐交给本地快照（构建期已用 /languages 端点取过真实数据），
      // 这里不再逐个请求，避免消耗未认证 API 的 60 次/小时限额。

      return { repos, languages: this.aggregateLanguages(repos), syncedAt: new Date().toISOString() };
    } finally {
      clearTimeout(timer);
    }
  },

  /* ---------- 数据源 2：本地快照 ---------- */
  async fetchFromSnapshot() {
    const res = await fetch('assets/data/repos.json');
    if (!res.ok) throw new Error('snapshot missing');
    const json = await res.json();
    return {
      repos: json.repos || [],
      languages: json.languages || this.aggregateLanguages(json.repos || []),
      syncedAt: json.syncedAt
    };
  },

  /* ---------- 语言聚合 ---------- */
  aggregateLanguages(repos) {
    const counts = {};
    repos.forEach(r => {
      if (!r.language) return;
      counts[r.language] = (counts[r.language] || 0) + 1;
    });
    return counts;
  },

  /* ---------- 语言构成条 ---------- */
  renderLangBar() {
    const bar = document.getElementById('langBar');
    const legend = document.getElementById('langLegend');
    if (!bar || !legend) return;

    const entries = Object.entries(this.languages).sort((a, b) => b[1] - a[1]);
    if (!entries.length) {
      legend.innerHTML = `<li>${I18n.t('stack.langEmpty')}</li>`;
      return;
    }

    const total = entries.reduce((s, [, c]) => s + c, 0);

    bar.innerHTML = entries.map(([name, count]) => {
      const pct = (count / total * 100).toFixed(2);
      const color = SITE.langColors[name] || '#8e8e85';
      return `<span style="width:${pct}%;background:${color}" title="${name} ${pct}%"></span>`;
    }).join('');

    legend.innerHTML = entries.map(([name, count]) => {
      const pct = (count / total * 100).toFixed(1);
      const color = SITE.langColors[name] || '#8e8e85';
      return `<li>
        <span class="lang-dot" style="background:${color}"></span>
        <span>${name}</span>
        <span class="lang-pct">${pct}%</span>
      </li>`;
    }).join('');
  },

  escape(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }
};
