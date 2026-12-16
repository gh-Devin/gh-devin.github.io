#!/usr/bin/env node
/**
 * 给 index.html 里的本地资源引用打上内容哈希版本戳（?v=xxxx）。
 *
 * 背景：静态站点在浏览器里会缓存 css/js，改完文件后预览面板常常还显示旧版。
 * 本脚本根据文件内容算出短哈希并写回 index.html，内容一变哈希就变，
 * 浏览器随之重新拉取，不需要手动清缓存。
 *
 * 用法：node scripts/version-assets.mjs
 */

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = join(root, 'index.html');

// 本地资源引用（相对 index.html 的路径）
const ASSETS = [
  'assets/css/style.css',
  'assets/js/i18n.js',
  'assets/js/data.js',
  'assets/js/repos.js',
  'assets/js/main.js',
  'assets/favicon.svg',
  'assets/avatar-cartoon.png'
];

const hashOf = (file) =>
  createHash('sha256').update(readFileSync(join(root, file))).digest('hex').slice(0, 8);

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let html = readFileSync(htmlPath, 'utf-8');
let changed = 0;

for (const file of ASSETS) {
  const v = hashOf(file);
  // 四组：①属性名+开引号  ②路径  ③可选旧版本戳  ④闭引号
  const re = new RegExp(
    '((?:href|src)=")(' + escapeRe(file) + ')(\\?v=[0-9a-f]+)?(")',
    'g'
  );
  html = html.replace(re, (_m, head, path, old, tail) => {
    if (old !== `?v=${v}`) changed++;
    return `${head}${path}?v=${v}${tail}`;
  });
}

writeFileSync(htmlPath, html);
console.log(`版本戳已更新：${ASSETS.length} 个资源，${changed} 处变更`);
for (const file of ASSETS) console.log(`  ${file}  ?v=${hashOf(file)}`);
