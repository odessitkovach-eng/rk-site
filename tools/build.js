// Собирает сайт из src/ в public/. Запуск: node tools/build.js [путь к новой версии kovach-site.html]
// Нужен Playwright: он заранее отрисовывает списки, картинки для соцсетей и иконки.
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto');
const { chromium } = require('playwright');
const { policy } = require('../src/privacy.js');
const patchForm = require('./patch-form.js');
const SEO = require('../src/seo.js'), PAGES = require('../src/pages.js');
const renderPage = require('./solution-page.js');

const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, 'public');
const LANGS = ['uk', 'en', 'ru', 'pl', 'de', 'fr', 'es'];
const LOCALE = { uk: 'uk_UA', en: 'en_US', ru: 'ru_RU', pl: 'pl_PL', de: 'de_DE', fr: 'fr_FR', es: 'es_ES' };
const POLICY_LANGS = ['uk', 'en', 'ru'];
const POLICY_NAME = { uk: 'Політика конфіденційності', en: 'Privacy policy', ru: 'Политика конфиденциальности', pl: 'Polityka prywatności', de: 'Datenschutzerklärung', fr: 'Politique de confidentialité', es: 'Política de privacidad' };
// галочка согласия под каждой формой: [текст, подсказка, если не отмечена]
const AGREE = {
  uk: ['Погоджуюся на обробку моїх даних, щоб зі мною зв’язалися.', 'Поставте позначку про згоду, щоб ми могли вам відповісти'],
  en: ['I agree to the use of my data so you can contact me.', 'Please tick the consent box so we can reply to you'],
  ru: ['Даю согласие на обработку моих данных, чтобы со мной связались.', 'Отметьте согласие, чтобы мы могли вам ответить'],
  pl: ['Zgadzam się na przetwarzanie moich danych w celu kontaktu ze mną.', 'Zaznacz zgodę, abyśmy mogli odpowiedzieć'],
  de: ['Ich stimme der Verarbeitung meiner Daten zur Kontaktaufnahme zu.', 'Bitte stimmen Sie zu, damit wir Ihnen antworten können'],
  fr: ['J’accepte que mes données soient utilisées pour me contacter.', 'Cochez la case de consentement pour que nous puissions vous répondre'],
  es: ['Acepto el uso de mis datos para que se pongan en contacto conmigo.', 'Marca la casilla de consentimiento para que podamos responderte'],
};
const NOT_FOUND = { uk: 'Такої сторінки немає. На головну', en: 'Page not found. Go to the home page' };
const SITE = '__SITE_URL__'; // адрес подставляет tools/set-url.js при публикации
const home = l => (l === 'uk' ? '/' : `/${l}/`);
const policyUrl = l => home(POLICY_LANGS.includes(l) ? l : 'en') + 'privacy/';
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
for (const d of ['assets', 'privacy', 'solutions', ...LANGS]) fs.rmSync(path.join(OUT, d), { recursive: true, force: true });

let src = fs.readFileSync(path.join(SRC, 'site.html'), 'utf8');
const dictAt = src.indexOf('const T = {'), dictEnd = src.indexOf('</script>', dictAt);
const T = new Function(src.slice(dictAt, dictEnd) + ';return T')();
for (const l of LANGS) {
  if (!T[l]) throw new Error('Нет перевода: ' + l);
  [T[l].cons, T[l].agree] = AGREE[l];
  const { title, desc, tail, tick, crm } = SEO[l], t = T[l];
  t.title = title; t.desc = desc;
  t.sub = swap(t.sub, /[^.]+\.$/, () => ' ' + tail);
  t.tick = [...tick, ...t.tick.slice(2)];
  t.crmP = `${crm} ${t.crmP}`;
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
src = swap(patchForm(src), '</body>', `<script defer src="${asset('analytics.js', analytics)}"></script>\n</body>`);

// язык задаёт адрес страницы, переключатель ведёт на другую страницу и сохраняет метки
src = swap(src, /function pick\(\)\{[\s\S]*?\n(?=const lab=)/, 'const pick=()=>document.documentElement.lang;\n');
src = swap(src, /\$\('#lang'\)\.onchange=.*\n/, () => `$('#lang').onchange=e=>{const l=e.target.value;document.cookie='nf_lang='+l+';path=/;max-age=31536000;samesite=lax';location.href=(l=='uk'?'/':'/'+l+'/')+location.search+location.hash};\n`);

// без галочки форма не отправляется
src = swap(src, 'async function post(form,data,ok,url=WEBHOOK){', "async function post(form,data,ok,url=WEBHOOK){\n if(!form.agree.checked){form.querySelector('.msg').textContent=t.agree;form.agree.focus();return}");
src = swap(src, '</style>', `.agree{display:flex;gap:12px;align-items:flex-start;margin-top:16px;font-size:14px;line-height:1.4;color:#1d1440;cursor:pointer}.agree input{flex:none;width:24px;height:24px;margin:0;accent-color:var(--ink);cursor:pointer}.agree a{color:#1d1440;text-underline-offset:3px}
.sols{margin-top:clamp(36px,4vw,60px)}.sols ul{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.sols a{display:inline-flex;align-items:center;min-height:48px;padding:10px 20px;border-radius:99px;background:var(--pal2);color:var(--ink);text-decoration:none;font-weight:500;line-height:1.2}.sols a:hover{background:var(--peach)}
.solf{display:flex;flex-wrap:wrap;gap:4px 26px;margin-top:clamp(28px,3.4vw,50px);font-size:15px;color:var(--mut)}.solf a{display:inline-block;padding:6px 0;text-decoration:none}.solf a:hover{color:#fff}.solf+.fin{margin-top:14px}
.case .more{margin-top:16px}.case .more a{color:#fff;text-underline-offset:5px}
</style>`);
const siteCss = /<style>([\s\S]*?)<\/style>/.exec(src)[1];

const alternates = (list, url) => list.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${url(l)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${url('en')}">`;
const ICONS = '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">';

function page(l, lists = {}, og = '') {
  const t = T[l], url = SITE + home(l);
  let h = src;
  h = swap(h, '<html lang="uk"', `<html lang="${l}"`);
  h = swap(h, '/*DICT*/', () => `const T = {${l}:${JSON.stringify(t).replace(/</g, '\\u003c')}};`);
  h = h.replace(/data-i="(\w+)"([^>]*)>[^<]*</g, (_, k, rest) => `data-i="${k}"${rest}>${t[k].replace(/&/g, '&amp;').replace(/</g, '&lt;')}<`);
  h = swap(h, /<title>[^<]*<\/title>/, () => `<title>${esc(t.title)}</title>`);
  h = swap(h, /<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(t.desc)}">`);
  h = swap(h, `<option value="${l}">`, `<option value="${l}" selected>`);
  const org = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Kovach Corporation', alternateName: 'Ko&Co', url, description: t.desc, logo: SITE + '/logo.png', image: SITE + og, telephone: '+380985026893', sameAs: ['https://t.me/kovach_rodion'], founder: { '@type': 'Person', name: t.f1 }, availableLanguage: LANGS };
  h = swap(h, /<link rel="icon"[^>]*>/, () => `${ICONS}
<link rel="canonical" href="${url}">
${alternates(LANGS, home)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kovach Corporation">
<meta property="og:locale" content="${LOCALE[l]}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${fonts[l === 'uk' || l === 'ru' ? 'cyrillic' : 'latin']}">
<link rel="preload" as="image" href="${images[0]}">
<script type="application/ld+json">${JSON.stringify(org).replace(/</g, '\\u003c')}</script>`);
  h = swap(h, /<img id="photo" alt=""/, `<img id="photo" loading="lazy" decoding="async" alt="${esc(t.f1)}"`);
  const link = `<a href="${policyUrl(l)}">${POLICY_NAME[l]}</a>`;
  let forms = 0;
  h = h.replace(/<form[^>]*>[\s\S]*?<\/form>/g, form => {
    if (!form.includes('class="btn send"')) return form;
    forms++;
    form = swap(form, /<p class="cons"[^>]*>[^<]*<\/p>/, '');
    return swap(form, '<button class="btn send"', () => `<label class="agree"><input type="checkbox" name="agree" required><span><span data-i="cons">${esc(t.cons)}</span> ${link}</span></label>\n   <button class="btn send"`);
  });
  if (forms !== 3) throw new Error('Ожидались 3 формы с контактом, найдено ' + forms);
  h = swap(h, /(<div class="fin">[\s\S]*?)<\/div>/, (_, a) => `${a}${link}</div>`);
  if (l === 'uk') { // страницы услуг пока только на украинском
    const list = PAGES.map(p => `<li><a href="/solutions/${p.slug}/">${esc(p.short)}</a></li>`).join('');
    h = swap(h, /(<p data-i="cP">[^<]*<\/p>)/, (_, a) => `${a}<p class="more"><a href="/kontrol-dzvinkiv/">Докладніше про контроль дзвінків у Viber</a></p>`);
    h = swap(h, /(\n <a class="btn go"[^>]*data-i="b5")/, (_, a) => `\n <div class="sols"><h3>Рішення для вашої задачі</h3><ul>${list}</ul></div>${a}`);
    h = swap(h, '<div class="fin">', `<ul class="solf">${list}</ul><div class="fin">`);
  }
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
  write(policyUrl(l) + 'index.html', simple({ lang: l, title: `${title} | Kovach Corporation`, body: `${nav}\n${body}`, head }));
}
write('404.html', simple({ lang: 'uk', title: '404', body: `<h1>404</h1><p><a href="/">${NOT_FOUND.uk}</a></p><p lang="en"><a href="/en/">${NOT_FOUND.en}</a></p>`, head: '<meta name="robots" content="noindex">\n' }));
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const links = LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${home(l)}"/>`).join('\n') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/en/"/>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(l => `  <url>\n    <loc>${SITE}${home(l)}</loc>\n${links}\n  </url>`).join('\n')}
${['/kontrol-dzvinkiv/', ...PAGES.map(p => `/solutions/${p.slug}/`)].map(u => `  <url>\n    <loc>${SITE}${u}</loc>\n  </url>`).join('\n')}
</urlset>
`);

(async () => {
  for (const l of LANGS) write(home(l) + 'index.html', page(l));
  const css = asset('site.css', siteCss + renderPage.css), analyticsJs = /<script defer src="([^"]+)"/.exec(src)[1];
  const solutions = og => PAGES.forEach(p => write(`/solutions/${p.slug}/index.html`, renderPage({
    p, all: PAGES, t: T.uk, src, css, analyticsJs, og, esc, SITE, ICONS, theme: vars.sea, font: fonts.cyrillic,
    policy: `<a href="${policyUrl('uk')}">${POLICY_NAME.uk}</a>`,
  })));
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
      const og = asset(`og-${l}.jpg`, jpg);
      write(home(l) + 'index.html', page(l, lists[l], og));
      if (l === 'uk') solutions(og);
    }
  } finally { await browser.close(); server.close(); }
  console.log('Готово: public/');
})().catch(e => { console.error(e); process.exit(1); });
