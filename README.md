# 个人主页

**耿航 · Geng Hang** — 腾讯开源专家，Ceph 中国社区联合创始人。

一个零依赖的个人主页：原生 HTML + CSS + JavaScript，部署在 GitHub Pages。
仓库数据通过 GitHub API 自动同步，新仓库会在 24 小时内自动出现在页面上。

## 快速开始

```bash
# 本地预览（自带禁用缓存响应头，改完刷新即生效）
node scripts/serve.mjs 8899
# 打开 http://localhost:8899
```

直接双击 `index.html` 也能打开，但浏览器会限制 `fetch` 读取本地 JSON，
所以推荐用上面的本地服务器方式预览。

> ⚠️ 不要用 `python3 -m http.server`：它不发送 `Cache-Control` 头，
> 浏览器会缓存 css/js，改完文件预览面板常常还显示旧版。

### 改完内容后

```bash
# 重新生成资源版本戳（?v=hash），强制浏览器拉取新文件
node scripts/version-assets.mjs
```

脚本按文件内容算哈希写回 `index.html`，内容不变则不改动，可随时重复执行。

## 需要你修改的内容

绝大部分个性化内容集中在 **`assets/js/data.js`** 一个文件里：

| 字段 | 说明 |
|---|---|
| `githubUsername` | 你的 GitHub 用户名，仓库数据靠它拉取 |
| `email` | 展示在联系区的邮箱 |
| `role` / `tagline` | Hero 区的一行身份描述与介绍（中英各一份） |
| `heroTags` | Hero 区的身份标签组，如「BuilderX 创始人 / 青年作家 / 开源专家」 |
| `focusAreas` | Hero 区的「当前关注」领域标签 |
| `links` | 社交链接，`icon` 可选 `github` / `linkedin` / `x` / `globe` / `mail` |
| `heroTags` | Hero 区的身份标签组（已废除 `hero.role`） |
| `focusAreas` | Hero 区的「当前关注」领域标签 |
| `now` | "最近在做"列表 |
| `roles` | 社区与社会职务 |
| `books` | 著作。`cover` 字段填书封路径（`assets/books/*.jpg`），有封面显示为卡片，无封面降级为紧凑条目 |
| `standards` | 参定标准。`code` 为标准号，`category` 为标准类别（如「金融行业标准」） |
| `papers` / `researchProjects` | 论文与参与的科研项目 |
| `tencentProjects` | 腾讯内部负责的开源项目，`url` 填项目官方仓库地址 |
| `honors` | 荣誉奖项 |
| `stack` | 技术栈分类展示 |
| `timeline` | 经历时间线 |
| `talks` | 公开分享与行业活动 |
| `langColors` | 语言配色（已含 GitHub 官方配色，可自行调整） |

文案翻译在 **`assets/js/i18n.js`** 的 `I18N` 字典中，`zh` 为中文，`en` 为英文。

## 部署到 GitHub Pages

1. 新建仓库 `gh-Devin.github.io`（或任意仓库名）
2. 把本目录内容推上去：
   ```bash
   git init
   git add .
   git commit -m "init"
   git branch -M main
   git remote add origin git@github.com:gh-Devin/gh-Devin.github.io.git
   git push -u origin main
   ```
3. 仓库 **Settings → Pages → Source** 选择 **GitHub Actions**
4. 部署完成后访问 `https://gh-devin.github.io/`

> 账号下已存在 `gh-devin.github.io` 仓库（见全部仓库列表），
> 直接把内容推到那个仓库即可，无需新建。

### 绑定自定义域名

在仓库根目录新建 `CNAME` 文件，写入你的域名（如 `example.com`），
然后在域名服务商处添加 CNAME 记录指向 `gh-Devin.github.io`。
开启 HTTPS 需在 Pages 设置中勾选 "Enforce HTTPS"。

## 数据同步

两个自动化工作流：

| 工作流 | 触发时机 | 作用 |
|---|---|---|
| `sync-repos.yml` | 每日 03:17 UTC + 手动 | 拉取 GitHub 仓库数据，写入 `assets/data/repos.json` |
| `deploy.yml` | 每次 push 到 main | 部署到 GitHub Pages |

页面加载时会优先请求 GitHub API 获取实时数据；若请求失败（离线或触发限流），
自动回退到本地快照，站点始终可用。

仓库选择规则：收录**全部未归档的公开仓库**，包含 fork —— 因为对开源社区参与者而言，
参与贡献的上游项目本身就是履历的一部分。fork 仓库会标注 `Fork` 徽章。

### 调整同步频率

编辑 `.github/workflows/sync-repos.yml` 中的 `cron` 表达式即可。
GitHub 最短支持 5 分钟一次，但建议不低于每小时一次，避免浪费 Actions 配额。

## 目录结构

```
├── index.html                  页面结构
├── assets/
│   ├── css/style.css           设计系统（含深色主题变量）
│   ├── js/
│   │   ├── i18n.js             中英字典与切换逻辑
│   │   ├── data.js             ← 你的个人信息，改这里
│   │   ├── repos.js            仓库拉取与渲染
│   │   └── main.js             主题、命令面板、终端动画等交互
│   ├── data/repos.json         自动生成的仓库快照
│   └── favicon.svg
├── scripts/fetch-repos.mjs     构建期仓库同步脚本
└── .github/workflows/          同步 + 部署工作流
```

## 特性

- **中英双语切换**，记忆用户偏好于 localStorage
- **深色 / 浅色主题**，跟随系统，可手动切换
- **⌘K / Ctrl+K 命令面板**，搜索仓库、跳转区块
- **仓库自动同步**，零手工维护
- **响应式布局**，移动端适配
- **无障碍支持**：跳过链接、键盘导航、`aria` 标注、减少动画偏好
- **零运行时依赖**，首屏无 JS 也能读到主要内容

## 浏览器支持

现代浏览器（Chrome / Firefox / Safari / Edge 近两年版本）。
使用了 CSS `color-mix()`、`:focus-visible`、`backdrop-filter`，
在不支持的浏览器上会优雅降级为稍朴素但完全可用的样式。

