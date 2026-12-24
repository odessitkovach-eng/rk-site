// Собирает сайт из src/ в public/. Запуск: node tools/build.js [путь к новой версии kovach-site.html]
// Нужен Playwright: он заранее отрисовывает списки, картинки для соцсетей и иконки.
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto');
const { chromium } = require('playwright');
const { policy } = require('../src/privacy.js');
const patchForm = require('./patch-form.js');
const service = require('./service-page.js');

const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, 'public');
const LANGS = ['uk', 'en', 'ru', 'pl', 'de', 'fr', 'es'];
const LOCALE = { uk: 'uk_UA', en: 'en_US', ru: 'ru_RU', pl: 'pl_PL', de: 'de_DE', fr: 'fr_FR', es: 'es_ES' };
const POLICY_LANGS = ['uk', 'en', 'ru'];
const POLICY_NAME = { uk: 'Політика конфіденційності', en: 'Privacy policy', ru: 'Политика конфиденциальности', pl: 'Polityka prywatności', de: 'Datenschutzerklärung', fr: 'Politique de confidentialité', es: 'Política de privacidad' };
// строка под кнопкой каждой формы, {текст} становится ссылкой на политику
const CONSENT = {
  uk: 'Натискаючи кнопку, ви погоджуєтеся з {політикою конфіденційності}.',
  en: 'By pressing the button, you agree to the {privacy policy}.',
  ru: 'Нажимая кнопку, вы соглашаетесь с {политикой конфиденциальности}.',
  pl: 'Klikając przycisk, akceptujesz {politykę prywatności}.',
  de: 'Mit dem Klick auf den Button stimmen Sie der {Datenschutzerklärung} zu.',
  fr: 'En cliquant sur le bouton, vous acceptez la {politique de confidentialité}.',
  es: 'Al pulsar el botón, aceptas la {política de privacidad}.',
};
const NOT_FOUND = { uk: 'Такої сторінки немає. На головну', en: 'Page not found. Go to the home page' };
const SITE = '__SITE_URL__'; // адрес подставляет tools/set-url.js при публикации
const home = l => (l === 'uk' ? '/' : `/${l}/`);
const policyUrl = l => home(POLICY_LANGS.includes(l) ? l : 'en') + 'privacy/';
const svcUrl = (l, k) => home(l) + service.SLUG[k] + '/';
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function swap(html, from, to) {
  const hit = typeof from === 'string' ? html.includes(from) : from.test(html);
  if (!hit) throw new Error('В исходнике не найдено: ' + from);
  if (from instanceof RegExp) from.lastIndex = 0;
  return html.replace(from, to);
}
function write(file, data) {
  const f = path.join(OUT, file);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, data);
}
function asset(name, data) {
  const { name: n, ext } = path.parse(name);
  const file = `/assets/${n}.${crypto.createHash('sha256').update(data).digest('hex').slice(0, 10)}${ext}`;
  write(file, data);
  return file;
}

if (process.argv[2]) fs.copyFileSync(process.argv[2], path.join(SRC, 'site.html'));
for (const d of ['assets', 'privacy', ...Object.values(service.SLUG), ...LANGS]) fs.rmSync(path.join(OUT, d), { recursive: true, force: true });

let src = fs.readFileSync(path.join(SRC, 'site.html'), 'utf8');
const dictAt = src.indexOf('const T = {'), dictEnd = src.indexOf('</script>', dictAt);
const T = new Function(src.slice(dictAt, dictEnd) + ';return T')();
for (const l of LANGS) {
  if (!T[l]) throw new Error('Нет перевода: ' + l);
  delete T[l].cons;
}
src = src.slice(0, dictAt) + '/*DICT*/\n' + src.slice(dictEnd);

// цвета выбранного варианта
const variant = /<html[^>]*data-v="(\d)"/.exec(src)[1];
const vars = Object.fromEntries([...src.matchAll(new RegExp(`(?::root|\\[data-v="${variant}"\\])\\{([^}]*)\\}`, 'g'))].flatMap(m => [...m[1].matchAll(/--(\w+):([^;]+)/g)].map(x => [x[1], x[2]])));

// картинки, шрифты и иконка отдельными файлами
const images = [];
src = src.replace(/data:image\/webp;base64,([^"')]+)/g, (_, b) => { const f = asset(`img${images.length}.webp`, Buffer.from(b, 'base64')); images.push(f); return f; });
if (images.length !== 2) throw new Error('Ожидались 2 картинки, найдено ' + images.length);
const icon = decodeURIComponent(/<link rel="icon" href="data:image\/svg\+xml,([^"]+)"/.exec(src)[1]).replace(/#12343b/gi, vars.ink).replace(/#ffb595/gi, vars.peach);
write('favicon.svg', icon);
const fonts = {};
const fontCss = fs.readFileSync(path.join(SRC, 'fonts/geologica.css'), 'utf8').replace(/url\((geologica-([\w-]+)\.woff2)\)/g, (_, f, subset) => `url(${fonts[subset] = asset(f, fs.readFileSync(path.join(SRC, 'fonts', f)))})`);
src = swap(src, /<link rel="preconnect"[^\n]*\n<link rel="stylesheet" href="https:\/\/fonts[^\n]*\n<style>/, () => '<style>\n' + fontCss);
src = swap(src, /<meta name="claude:search"[^>]*>\n/, '');
src = swap(src, /(<meta name="theme-color" content=")[^"]*/, (_, a) => a + vars.sea);
const analytics = fs.readFileSync(path.join(SRC, 'analytics.js'), 'utf8');
// сервис без ID выключен и в политике не упоминается
const has = id => new RegExp(`const ${id} = "[^"]+"`).test(analytics);
const enabled = { ga: has('GA_ID'), clarity: has('CLARITY_ID'), ads: has('META_ID') };
const analyticsFile = asset('analytics.js', analytics), serviceFile = asset('service.js', fs.readFileSync(path.join(SRC, 'service.js'))), mailFile = asset('mail.js', fs.readFileSync(path.join(SRC, 'mail.js')));
src = swap(patchForm(src), '</body>', `<script defer src="${mailFile}"></script>\n<script defer src="${analyticsFile}"></script>\n</body>`);

// язык задаёт адрес страницы, переключатель ведёт на другую страницу и сохраняет метки
src = swap(src, /function pick\(\)\{[\s\S]*?\n(?=const lab=)/, 'const pick=()=>document.documentElement.lang;\n');
src = swap(src, /\$\('#lang'\)\.onchange=.*\n/, () => `$('#lang').onchange=e=>{const l=e.target.value;location.href=(l=='uk'?'/':'/'+l+'/')+location.search+location.hash};\n`);

src = src.replace(/<p class="cons"[^>]*>[^<]*<\/p>/g, '');
src = swap(src, '</style>', '.agree{margin:12px 0 0;font-size:13px;line-height:1.4;color:#1d1440}.agree a{color:inherit;text-underline-offset:3px}\n</style>');
// страницы услуг берут те же стили отдельным файлом
const cssFile = asset('site.css', /<style>([\s\S]*?)<\/style>/.exec(src)[1]);

const alternates = (list, url) => list.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${url(l)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${url('uk')}">`;
const ICONS = '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">';

// общие строки <head>: иконки, адреса на всех языках, карточка для соцсетей, шрифт
const meta = (l, addr, title, desc, og) => `${ICONS}
<link rel="canonical" href="${SITE}${addr(l)}">
${alternates(LANGS, addr)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kovach Corporation">
<meta property="og:locale" content="${LOCALE[l]}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${addr(l)}">
<meta property="og:image" content="${SITE}${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${fonts[l === 'uk' || l === 'ru' ? 'cyrillic' : 'latin']}">`;

function page(l, lists = {}, og = '') {
  const t = T[l], url = SITE + home(l);
  let h = src;
  h = swap(h, '<html lang="uk"', `<html lang="${l}"`);
  h = swap(h, '/*DICT*/', () => `const T = {${l}:${JSON.stringify(t).replace(/</g, '\\u003c')}};`);
  h = h.replace(/data-i="(\w+)"([^>]*)>[^<]*</g, (_, k, rest) => `data-i="${k}"${rest}>${t[k].replace(/&/g, '&amp;').replace(/</g, '&lt;')}<`);
  h = h.replace(/href="svc:(\w+)"/g, (_, k) => `href="${svcUrl(l, k)}"`);
  h = swap(h, /<title>[^<]*<\/title>/, () => `<title>${esc(t.title)}</title>`);
  h = swap(h, /<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(t.desc)}">`);
  h = swap(h, `<option value="${l}">`, `<option value="${l}" selected>`);
  const org = { '@context': 'https://schema.org', ...service.business({ l, t, site: SITE, home, svc: svcUrl, og }) };
  h = swap(h, /<link rel="icon"[^>]*>/, () => `${meta(l, home, t.title, t.desc, og)}
<link rel="preload" as="image" href="${images[0]}">
<script type="application/ld+json">${JSON.stringify(org).replace(/</g, '\\u003c')}</script>`);
  h = swap(h, /<img id="photo" alt=""/, `<img id="photo" loading="lazy" decoding="async" alt="${esc(t.f1)}"`);
  const link = `<a href="${policyUrl(l)}">${POLICY_NAME[l]}</a>`;
  let forms = 0;
  h = h.replace(/<form[^>]*>[\s\S]*?<\/form>/g, form => {
    if (!form.includes('class="btn send"')) return form;
    forms++;
    return swap(form, /<button class="btn send"[^>]*>[^<]*<\/button>/, b => `${b}<p class="agree">${esc(CONSENT[l]).replace(/\{(.+)\}/, `<a href="${policyUrl(l)}" target="_blank" rel="noopener">$1</a>`)}</p>`);
  });
  if (forms !== 1) throw new Error('Ожидалась одна форма с контактом, найдено ' + forms);
  h = swap(h, /(<div class="fin">[\s\S]*?)<\/div>/, (_, a) => `${a}${link}</div>`);
  for (const [id, html] of Object.entries(lists)) h = swap(h, new RegExp(`(<\\w+[^>]*id="${id}"[^>]*>)(?=</)`), (_, a) => a + html);
  return h;
}

function simple({ lang, title, body, head = '' }) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="theme-color" content="${vars.sea}">
${ICONS}
${head}<style>
${fontCss}
body{margin:0;background:${vars.sand};color:${vars.ink};font:400 17px/1.6 Geologica,system-ui,sans-serif}
main{max-width:760px;margin:0 auto;padding:32px 20px 80px}
h1{font-size:clamp(30px,6vw,46px);line-height:1.1;letter-spacing:-.03em;margin:36px 0 16px}h2{font-size:22px;line-height:1.25;margin:36px 0 8px}
a{color:inherit}nav{display:flex;flex-wrap:wrap;gap:8px 20px;font-weight:500}nav :first-child{margin-right:auto}
.lead{background:${vars.pale};border-radius:18px;padding:16px 20px}li{margin:6px 0}
</style>
</head>
<body><main>
${body}
</main></body>
</html>
`;
}

for (const l of POLICY_LANGS) {
  const { title, body } = policy(l, enabled);
  const nav = `<nav><a href="${home(l)}">Kovach Corporation</a>${POLICY_LANGS.filter(x => x !== l).map(x => `<a href="${policyUrl(x)}" hreflang="${x}">${{ uk: 'Українська', en: 'English', ru: 'Русский' }[x]}</a>`).join('')}</nav>`;
  const head = `<link rel="canonical" href="${SITE}${policyUrl(l)}">\n${alternates(POLICY_LANGS, policyUrl)}\n<meta name="robots" content="noindex,follow">\n`;
  write(policyUrl(l) + 'index.html', simple({ lang: l, title: `${title} | Kovach Corporation`, body: `${nav}\n${body}\n<script defer src="${mailFile}"></script>`, head }));
}
write('404.html', simple({ lang: 'uk', title: '404', body: `<h1>404</h1><p><a href="/">${NOT_FOUND.uk}</a></p><p lang="en"><a href="/en/">${NOT_FOUND.en}</a></p>`, head: '<meta name="robots" content="noindex">\n' }));
// ключ IndexNow: подтверждает Bing и другим поисковикам, что адреса прислал сам сайт (ключ открытый)
const INDEXNOW = 'a911aee3f0a899cc0abf1f0fb40bdc70';
write(INDEXNOW + '.txt', INDEXNOW);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const addresses = [home, ...Object.keys(service.SLUG).map(k => l => svcUrl(l, k))];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${addresses.flatMap(url => {
  const links = LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${url(l)}"/>`).join('\n') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${url('uk')}"/>`;
  return LANGS.map(l => `  <url>\n    <loc>${SITE}${url(l)}</loc>\n${links}\n  </url>`);
}).join('\n')}
</urlset>
`);

(async () => {
  for (const l of LANGS) write(home(l) + 'index.html', page(l));
  const TYPES = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.js': 'text/javascript' };
  const server = http.createServer((q, r) => {
    let f = path.join(OUT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (f.endsWith('/')) f += 'index.html';
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
  }).listen(0, '127.0.0.1');
  await new Promise(r => server.once('listening', r));
  const base = `http://127.0.0.1:${server.address().port}`, browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    await ctx.route(u => !u.href.startsWith(base), r => r.abort()); // без внешних запросов: ни заявок, ни отзывов
    const p = await ctx.newPage(), errors = [];
    p.on('pageerror', e => errors.push(e.message));
    const lists = {};
    for (const l of LANGS) {
      await p.goto(base + home(l), { waitUntil: 'load' });
      lists[l] = await p.evaluate(ids => Object.fromEntries(ids.map(i => [i, document.getElementById(i).innerHTML])), ['exp', 'vs', 'fo', 'fwl', 'steps', 'dep', 'own', 'nums', 'ideas']);
    }
    if (errors.length) throw new Error(errors.join('\n'));

    const shot = async (w, h, html, opts) => {
      await p.setViewportSize({ width: w, height: h });
      await p.goto(base + '/favicon.svg');
      await p.goto(base + '/404.html');
      await p.setContent(`<style>${fontCss}*{box-sizing:border-box;margin:0}body{width:${w}px;height:${h}px;font-family:Geologica;color:${vars.ink}}</style>${html}`, { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      return p.screenshot(opts);
    };
    const inline = icon.replace('<svg ', '<svg style="display:block;width:100%;height:100%" ');
    write('favicon-48.png', await shot(48, 48, inline, { type: 'png', omitBackground: true }));
    write('apple-touch-icon.png', await shot(180, 180, `<div style="background:${vars.ink};width:180px;height:180px;padding:12px">${inline}</div>`, { type: 'png' }));
    const badge = /<div class="badge">(<svg[\s\S]*?<\/svg>)/.exec(src)[1];
    const colors = `<style>:root{--ink:${vars.ink};--peach:${vars.peach}}.b svg{display:block;width:100%}</style>`;
    write('logo.png', await shot(512, 512, `${colors}<div class="b">${badge}</div>`, { type: 'png', omitBackground: true }));
    for (const l of LANGS) {
      const t = T[l], jpg = await shot(1200, 630, `${colors}<div style="display:flex;width:1200px;height:630px;background:linear-gradient(120deg,${vars.glA},${vars.sand} 55%,${vars.glB})">
<div style="flex:1;padding:52px 20px 52px 60px;display:flex;flex-direction:column;justify-content:space-between"><div style="display:flex;align-items:center;gap:22px"><div class="b" style="width:118px">${badge}</div><b style="font-size:34px;font-weight:600;letter-spacing:-.03em;line-height:1.05">Kovach<br>Corporation</b></div>
<div style="font-size:62px;font-weight:600;letter-spacing:-.045em;line-height:1.04">${esc(t.h1a)}</div>
<div><span style="display:inline-block;background:${vars.peach};border-radius:99px;padding:16px 30px;font-size:27px;font-weight:600">${esc(t.cta)}</span></div></div>
<img src="${images[1]}" style="width:500px;height:630px;object-fit:cover"></div>`, { type: 'jpeg', quality: 84 });
      const og = asset(`og-${l}.jpg`, jpg), html = page(l, lists[l], og);
      write(home(l) + 'index.html', html);
      for (const key of Object.keys(service.SLUG)) {
        const p = service.TEXT[l].pages[key];
        write(svcUrl(l, key) + 'index.html', service.page({ l, key, t, home: html,
          url: { site: SITE, home: home(l), svc: k => svcUrl(l, k) },
          business: service.business({ l, t, site: SITE, home, svc: svcUrl, og }),
          head: `<meta name="theme-color" content="${vars.sea}">\n${meta(l, x => svcUrl(x, key), p.title, p.desc, og)}`,
          assets: { css: cssFile, js: serviceFile, mail: mailFile, analytics: analyticsFile, img: images[0] } }));
      }
    }
  } finally { await browser.close(); server.close(); }
  console.log('Готово: public/');
})().catch(e => { console.error(e); process.exit(1); });
