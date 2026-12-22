// Запускает Netlify при публикации: вписывает основной адрес сайта (переменная URL) в canonical, hreflang, sitemap и картинки для соцсетей.
const fs = require('fs'), path = require('path');
const url = (process.env.URL || '').replace(/\/+$/, '');
if (!/^https?:\/\/[^/]+$/.test(url)) { console.error('Не задана переменная URL'); process.exit(1); }
let n = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(html|xml|txt)$/.test(e.name)) {
      const s = fs.readFileSync(f, 'utf8');
      if (s.includes('__SITE_URL__')) { fs.writeFileSync(f, s.replaceAll('__SITE_URL__', url)); n++; }
    }
  }
})(path.join(__dirname, '..', 'public'));
if (!n) { console.error('Метка __SITE_URL__ не найдена'); process.exit(1); }
console.log(`Адрес ${url} вписан в файлы: ${n}`);
