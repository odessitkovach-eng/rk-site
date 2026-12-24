// Страницы услуг: отдельный адрес у каждой, шапка, форма и подвал берутся из готовой главной.
const TEXT = require('../src/pages.js');
const SLUG = { calls: 'kontrol-dzvinkiv', crm: 'vprovadzhennia-crm', bots: 'ai-boty', sales: 'kontrol-prodazhiv', hr: 'rekrutynh' };
const FROM = { crm: [300], bots: [400, 250], sales: [350], hr: [500] }; // минимальные цены, $
const CALLS = [750, 1000, 20]; // мессенджер, мессенджер с CRM, поддержка за менеджера в месяц
const NEAR = { calls: ['sales', 'crm'], crm: ['bots', 'calls'], bots: ['crm', 'calls'], sales: ['calls', 'hr'], hr: ['sales', 'crm'] };
const PILOT = ['calls', 'crm', 'bots'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const li = (a, f) => a.map(f).join('');

// данные для поисковиков: минимальная цена в долларах
const offer = (name, min, url, unit) => ({ '@type': 'Offer', ...(name && { name }), ...(url && { url }), priceSpecification: { '@type': unit ? 'UnitPriceSpecification' : 'PriceSpecification', priceCurrency: 'USD', ...(unit ? { price: min, unitText: unit } : { minPrice: min }) } });
const offers = (l, key) => {
  const p = TEXT[l].pages[key];
  return key === 'calls' ? p.price.map((r, i) => offer(r[0], CALLS[i], '', i === 2 && r[1])) : p.from.map((n, i) => offer(n, FROM[key][i]));
};
// агентство: одна запись с постоянным @id на всех страницах
function business({ l, t, site, home, svc, og }) {
  const catalog = Object.keys(SLUG).map(k => ({ '@type': 'Service', '@id': `${site}${svc(l, k)}#service`, name: TEXT[l].pages[k].name, url: site + svc(l, k), offers: offers(l, k) }));
  catalog.push({ '@type': 'Service', name: t.s5t, url: `${site}${home(l)}#topic-marketing`, offers: [offer('', 400)] });
  return { '@type': 'ProfessionalService', '@id': site + '/#business', name: 'Kovach Corporation', alternateName: 'Ko&Co', url: site + home(l), description: t.desc, logo: site + '/logo.png', image: site + og,
    email: 'info@kovachcorp.com', telephone: '+380985026893', address: { '@type': 'PostalAddress', addressLocality: { uk: 'Одеса', ru: 'Одесса' }[l] || 'Odesa', addressCountry: 'UA' },
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: 'assistant@kovachcorp.com', url: 'https://t.me/assistant_kovachcorp', availableLanguage: Object.keys(TEXT) },
    sameAs: ['https://t.me/assistant_kovachcorp'], founder: { '@type': 'Person', name: t.f1, jobTitle: t.r1, sameAs: 'https://t.me/kovach_rodion' }, priceRange: '$250+',
    hasOfferCatalog: { '@type': 'OfferCatalog', name: t.pg2, itemListElement: catalog } };
}

const VIZ = {
  calls: v => `<div class="v-call"><header><b>${v[0]}</b><span>${v[1]}</span></header>
<ul>${li(v.slice(2, 5), x => `<li>${x}</li>`)}<li class="n">${v[5]}</li></ul><p><b>${v[6]}</b>${v[7]}</p></div>`,
  crm: v => { const c = (n, s) => `<i>${n}<s>${s}</s></i>`; return `<div class="v-kan"><div><b>${v[0]}</b>${c(v[3], v[4])}${c(v[5], 'Instagram')}${c(v[6], 'Telegram')}</div><div><b>${v[1]}</b>${c(v[7], v[8])}${c(v[9], v[4])}</div><div><b>${v[2]}</b><i class="ok">${v[10]}<s>${v[11]}</s></i></div></div>`; },
  bots: v => `<div class="v-chat">${li(v, (x, i) => `<span${i % 2 ? '' : ' class="me"'}>${x}</span>`)}</div>`,
  sales: v => `<div class="v-rep"><header><b>${v[0]}</b><span>08:00</span></header><dl>${li([24, 3, 5, 7], (n, i) => `<div><dt>${v[i + 1]}</dt><dd${i == 1 || i == 2 ? ' class="w"' : ''}>${n}</dd></div>`)}</dl><p><b>${v[5]}</b>${v[6]}</p></div>`,
  hr: v => `<div class="v-fun"><b>${v[0]}</b><ol>${li([[100, 46], [72, 14], [50, 4], [32, 1]], (n, i) => `<li style="--w:${n[0]}%"${i == 3 ? ' class="ok"' : ''}><span>${v[i + 1]}</span><b>${n[1]}</b></li>`)}</ol></div>`,
};

function main(l, key, t, url, pilot) {
  const { ui, pages } = TEXT[l], p = pages[key], cta = `<button type="button" class="btn" data-form>${esc(t.cta)}</button>`;
  const from = n => `<small>${esc(t.frm)}</small> $${n}`, thesis = `<section class="ths"><div class="in"><h2>${esc(t.thH)}</h2><div><p>${esc(t.thA)}</p><p>${esc(t.thB)}</p></div></div></section>\n`;
  const price = key === 'calls'
    ? `<h2>${esc(p.priceH)}</h2><ul class="prc">${li(p.price, (r, i) => `<li><h3>${esc(r[0])}</h3><strong>${i < 2 ? from(CALLS[i]) : '$' + CALLS[i]}</strong><span>${esc(r[1])}</span><p>${esc(r[2])}</p></li>`)}</ul><p class="prn">${esc(ui.prL)}</p>`
    : `<div class="prz"><div>${li(p.from, (f, i) => `<h2><small>${esc(f)}</small>${esc(t.frm)} $${FROM[key][i]}</h2>`)}</div><div><p>${esc(ui.prL)}</p>${cta}</div></div>`;
  const cs = (c, rows, cls = '') => `<div class="case${cls}"><div><b>${esc(c[0] || ui.ob)}</b><h3>${esc(c[1])}</h3></div><div><p>${esc(c[2])}</p></div>${rows ? `<ul class="spr">${li(rows, r => `<li><span>${esc(r[0])}</span><s>${esc(r[1])}</s><strong>${esc(r[2])}</strong></li>`)}</ul>` : ''}</div>`;
  return `<main>
<section class="sp1" id="service" data-first><div class="in"><p class="crumb"><a href="${url.home}#solutions">${esc(t.pg2)}</a><span>${esc(p.name)}</span></p>
 <div class="sph"><div><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>${cta}</div><div class="spv">${VIZ[key](p.viz.map(esc))}<small class="exm">${esc(ui.ex)}</small></div></div>
 ${p.facts ? `<ul class="spf">${li(p.facts, f => `<li><strong>${esc(f[0])}</strong>${esc(f[1])}</li>`)}</ul>` : ''}</div></section>
<section class="own" id="problems"><div class="in"><h2>${esc(p.painH)}</h2><ul>${li(p.pains, x => `<li><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></li>`)}</ul></div></section>
<section class="spl" id="included"><div class="in two"><div><h2>${esc(p.listH)}</h2><p class="lead">${esc(p.listP)}</p>${p.extra ? `<div class="spx"><h3>${esc(p.extra[0])}</h3><p>${esc(p.extra[1])}</p></div>` : ''}</div><ul>${li(p.list, x => `<li>${esc(x)}</li>`)}</ul></div></section>
${key === 'crm' ? thesis : ''}<section class="spp" id="price"><div class="in">${price}${PILOT.includes(key) ? pilot : ''}</div></section>
<section class="spc" id="case"><div class="in">${cs(p.cs, p.rows)}${p.cs2 ? cs(p.cs2, null, ' c2') : ''}</div></section>
<section class="spa" id="faq"><div class="in"><h2>${esc(ui.faqH)}</h2>${li(p.faq, q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`)}</div></section>
<section class="spe" id="more"><div class="in"><h2>${esc(t.foH)}</h2><p class="lead">${esc(ui.auP)}</p>${cta}<div class="spn"><h3>${esc(ui.alH)}</h3>${li(NEAR[key], k => `<a href="${url.svc(k)}">${esc(pages[k].name)}</a>`)}<a href="${url.home}#solutions">${esc(ui.alS)}</a></div></div></section>
</main>`;
}

// home: готовая главная на этом языке; head: общие строки <head>; assets: {css, js, analytics, img}
module.exports = { SLUG, TEXT, business, page({ l, key, t, home, url, head, assets, business }) {
  const cut = re => { const m = re.exec(home); if (!m) throw new Error('На главной не найдено: ' + re); return m[0]; };
  const p = TEXT[l].pages[key];
  const toHome = s => s.replace(/href="#(?!contacts|start)([\w-]*)"/g, (_, id) => `href="${url.home}${id === 'top' ? '' : '#' + id}"`).replace(/href="#start"/g, `href="${url.home}#start"`);
  const nav = toHome(cut(/<nav class="nav">[\s\S]*?<\/nav>/)).replace('<div class="lang">', `<div class="lang" data-c="${l === 'uk' ? 'UA' : l.toUpperCase()}">`).replace('aria-label="Language"', `aria-label="${esc(t.menu)}"`);
  const menu = toHome(cut(/<nav class="menu"[\s\S]*?<\/nav>/)).replace('data-i="pg2"', 'aria-current="page" data-i="pg2"');
  const fab = toHome(cut(/<div class="fab" id="fab">[\s\S]*?<\/div>/)).replace('id="fabT"', `id="fabT" aria-label="${esc(t.write)}" title="${esc(t.write)}"`).replace('id="fabC"', `id="fabC" aria-label="${esc(t.call)}" title="${esc(t.call)}"`);
  const footer = toHome(cut(/<footer class="end">[\s\S]*?<\/footer>/)).replace(/(<div class="metal" data-metal="end"[^>]*>)<\/div>/, `$1<img alt="" loading="lazy" src="${assets.img}"></div>`);
  const form = cut(/<form id="lead"[\s\S]*?<\/form>/).replace(/(id="send">)/, `$1${esc(t.s1)}`).replace(/(id="tip">)/, `$1${esc(t.tp1)}`).replace('<textarea ', `<textarea placeholder="${esc(t.fCp)}" `);
  const ok = cut(/<p class="done" id="leadOk"[\s\S]*?<\/p>/), top = cut(/<dialog id="ideaD"[\s\S]*?<\/div>/);
  const self = `${url.site}${url.svc(key)}`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': self + '#service', name: p.name, description: p.desc, url: self, offers: offers(l, key), provider: { '@id': business['@id'] } },
    { ...business, hasOfferCatalog: undefined },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Kovach Corporation', item: url.site + url.home }, { '@type': 'ListItem', position: 2, name: p.name, item: self }] },
    { '@type': 'FAQPage', mainEntity: p.faq.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }] };
  const data = { slug: SLUG[key], name: p.name, uk: TEXT.uk.pages[key].name, hello: t.mA, need: t.need, sending: t.sending, err: t.err };
  const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="${l}" data-v="2" data-view="service">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="color-scheme" content="only light">
${head}
<link rel="stylesheet" href="${assets.css}">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
${nav}
${menu}
${main(l, key, t, url, cut(/<!--pilot-->[\s\S]*?<!--\/pilot-->/).replace(/<!--\/?pilot-->/g, ''))}
${fab}
${footer}
${top}
 ${form}
 ${ok}
</dialog>
<script type="application/json" id="svc">${json(data)}</script>
<script defer src="${assets.js}"></script>
<script defer src="${assets.analytics}"></script>
</body>
</html>
`;
} };
