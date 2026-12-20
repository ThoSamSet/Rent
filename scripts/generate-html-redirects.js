#!/usr/bin/env node
/**
 * Generate .html redirect stubs for GitHub Pages (static export has no server redirects).
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const publicDir = path.join(root, 'public');

/** Old pages from the previous site: each now sends visitors to the home page. */
const OLD_PAGES = [
  'about',
  'equipment',
  'options',
  'pricing',
  'schedule',
  'dat-lich',
  'calculator',
  'locations',
  'Notes',
  'contact',
  'film',
  'blog',
  'blog/chonbaicamtraimuachen',
  'blog/checklistcampingnhatban',
  'blog/campingnhatban',
  'blog/campingsakura2026',
];

/** Pages that moved to a new address. */
const MOVED_PAGES = { 'bai-cam-trai': '/campsites' };

const redirects = [
  ...OLD_PAGES.map((page) => ({ file: `${page}.html`, target: '/' })),
  ...Object.entries(MOVED_PAGES).map(([page, target]) => ({ file: `${page}.html`, target })),
];

function html(target) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${target}">
<script>window.location.replace('${target}');</script>
</head>
<body>
<p>Đang chuyển hướng… <a href="${target}">Nhấn vào đây</a> nếu không tự chuyển.</p>
</body>
</html>
`;
}

for (const { file, target } of redirects) {
  const outPath = path.join(publicDir, file);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html(target));
}

console.log(`✅ HTML redirects — ${redirects.length} files in public/`);
