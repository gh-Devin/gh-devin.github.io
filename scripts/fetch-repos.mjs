#!/usr/bin/env node
/* ============================================================
   从 GitHub API 拉取公开仓库，写入 assets/data/repos.json
   由 .github/workflows/sync-repos.yml 定时调用
   ============================================================ */

import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '../assets/data/repos.json');

const USER = process.env.GITHUB_USER || 'gh-Devin';
const TOKEN = process.env.GITHUB_TOKEN || '';

const headers = {
  'Accept': 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'homepage-repo-sync'
};
if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;

async function get(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} ${res.statusText} — ${path}`);
  }
  return res.json();
}

async function main() {
  console.log(`[sync] fetching repos for user: ${USER}`);

  const all = [];
  let page = 1;
  while (true) {
    const batch = await get(`/users/${USER}/repos?per_page=100&page=${page}&sort=updated`);
    if (!batch.length) break;
    all.push(...batch);
    if (batch.length < 100) break;
    page += 1;
    if (page > 10) break;   // 安全上限，避免异常分页
  }

  const repos = all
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
      // fork 的上游仓库名：优先用 parent.full_name（GitHub API 的 fork 字段），source 为 null
      parentName: r.parent?.full_name
        ? r.parent.full_name.split('/').pop()
        : (r.source ? r.source.split('/').pop() : null)
    }));

  // GitHub API 对多数 fork 返回 language: null，用 /languages 端点补齐
  // 带 GITHUB_TOKEN 时配额 5000 次/小时，可全部补齐；未认证时上限 40 次
  const limit = TOKEN ? 200 : 40;
  const needLang = repos.filter(r => !r.language).slice(0, limit);
  let filled = 0;
  for (const r of needLang) {
    try {
      const langs = await get(`/repos/${r.fullName}/languages`);
      const keys = Object.keys(langs || {});
      if (keys.length) {
        // 取字节数最多的语言作为主语言
        r.language = keys.sort((a, b) => langs[b] - langs[a])[0];
        filled += 1;
      }
    } catch {
      // 端点失败（限流或权限）时静默跳过，保持主语言为空
    }
  }
  console.log(`[sync] filled language for ${filled}/${needLang.length} repos (${TOKEN ? 'authenticated' : 'anonymous'})`);

  // 语言构成聚合
  const languages = {};
  repos.forEach(r => {
    if (!r.language) return;
    languages[r.language] = (languages[r.language] || 0) + 1;
  });

  const payload = {
    user: USER,
    syncedAt: new Date().toISOString(),
    count: repos.length,
    languages,
    repos
  };

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  const totalStars = repos.reduce((s, r) => s + r.stars, 0);
  console.log(`[sync] wrote ${repos.length} repos (${totalStars} stars, ${Object.keys(languages).length} languages) → ${OUT}`);
}

main().catch(err => {
  console.error('[sync] failed:', err.message);
  process.exit(1);
});
