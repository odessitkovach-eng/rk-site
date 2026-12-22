// Шаблон страницы услуги или ниши. Стили, логотип и кнопки берёт с главной, тексты из src/pages.js.
const css = `
.s-hero{background:linear-gradient(115deg,var(--sea),var(--sand) 45%,var(--hB));padding-top:clamp(104px,10vw,150px)}
.crumbs{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:15px;color:var(--soft);margin-bottom:22px}.crumbs li+li::before{content:"/";margin-right:10px}
.s-hero h1{font-size:clamp(35px,5vw,74px);line-height:1.02;letter-spacing:-.045em;max-width:15em;hyphens:manual;overflow-wrap:break-word}
.s-hero .acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.s-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:clamp(36px,4.4vw,64px)}
.s-facts li{background:#fff;border-radius:var(--r);padding:clamp(20px,2.2vw,30px)}.s-facts li:last-child{background:var(--peach)}
.s-facts strong{display:block;font-weight:600;font-size:clamp(28px,3.2vw,48px);line-height:1.05;letter-spacing:-.045em;margin-bottom:10px}
.s-page h2{font-size:clamp(31px,3.9vw,58px);line-height:1.04;hyphens:manual}
.s-sol{background:var(--sand)}.s-sol .two{align-items:start}.s-sol p{margin-top:20px;font-size:clamp(17px,1.35vw,20px)}
.s-list{background:#fff;border-radius:var(--r);padding:clamp(22px,2.6vw,38px)}.s-list ul{margin-top:12px}.s-list li{position:relative;padding:12px 0 12px 32px;border-top:1px solid var(--rule)}.s-list li:first-child{border:0}.s-list li::before{content:"";position:absolute;left:2px;top:18px;width:14px;height:7px;border:solid var(--ink);border-width:0 0 2.5px 2.5px;transform:rotate(-45deg)}
.s-case{background:#fff}.s-case .case{margin-top:0}.s-case .case h2{font-size:clamp(27px,3vw,46px);line-height:1.08}
.s-rows{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.s-rows li{background:var(--panel);border-radius:20px;padding:20px 22px}.s-rows span,.s-rows s{display:block;font-size:16px;color:var(--mut);line-height:1.35;text-decoration:none}.s-rows strong{display:block;font-size:clamp(21px,1.9vw,28px);line-height:1.15;letter-spacing:-.025em;font-weight:600;color:var(--peach);margin-top:4px}.s-rows s{margin-top:14px}
.s-page .how{background:var(--sand)}
.s-faq{background:#fff}.s-faq .in{max-width:980px}.s-faq details{border-bottom:1px solid var(--rule2)}.s-faq details:first-of-type{margin-top:26px;border-top:1px solid var(--rule2)}.s-faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:20px;padding:20px 0;font-weight:600;font-size:clamp(18px,1.6vw,23px);line-height:1.25;letter-spacing:-.015em}.s-faq summary::-webkit-details-marker{display:none}.s-faq summary::after{content:"+";flex:none;width:32px;height:32px;border-radius:50%;background:var(--sea);display:grid;place-items:center;font-weight:500;line-height:1}.s-faq [open] summary::after{content:"–";background:var(--peach)}.s-faq details p{padding:0 52px 22px 0;max-width:44em}
.s-page .card{position:static}.s-page .card h3{margin-bottom:6px}.s-near{margin-top:34px}.s-near a{font-weight:600;text-underline-offset:5px;display:inline-block;padding:7px 0}
.s-end .big{margin-top:0}
@media(max-width:900px){.s-hero .acts .btn{width:100%}.s-rows{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.s-facts{grid-template-columns:minmax(0,1fr)}.s-faq details p{padding-right:0}}
`;

const need = (html, re) => { const m = re.exec(html); if (!m) throw new Error('В исходнике не найдено: ' + re); return m[0]; };

function render({ p, all, t, src, css: cssFile, analyticsJs, og, esc, SITE, ICONS, theme, font, policy }) {
  const url = `${SITE}/solutions/${p.slug}/`;
  const logo = need(src, /<a class="logo" href="#top"[\s\S]*?<\/a>/).replace('href="#top"', 'href="/"');
  const fab = need(src, /<div class="fab"[\s\S]*?<\/div>/).replace('id="fabT"', `id="fabT" aria-label="${esc(t.write)}"`).replace('id="fabC"', `id="fabC" aria-label="${esc(t.call)}"`);
  const plane = need(src, /<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff"[\s\S]*?<\/svg>/);
  const webhook = /const WEBHOOK = "([^"]+)"/.exec(src)[1];
  const tg = 'https://t.me/kovach_rodion?text=' + encodeURIComponent(`Вітаю, Родіоне! Мене цікавить: ${p.short.toLowerCase().replace('crm', 'CRM').replace('ai-', 'AI-')}.`);
  const li = (a, f) => a.map(f).join('');
  const links = a => li(a, x => `<li><a href="/solutions/${x.slug}/">${esc(x.short)}</a></li>`);
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Service', name: p.h1, serviceType: p.type, description: p.desc, url, areaServed: 'UA', provider: { '@type': 'ProfessionalService', name: 'Kovach Corporation', url: SITE + '/', telephone: '+380985026893' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Kovach Corporation', SITE + '/'], [p.short, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ];
  const conf = { webhook, product: `Аудит: ${p.short}`, place: `Сторінка «${p.short}»`, t: { agree: t.agree, need: t.need, sending: t.sending, err: t.err } };
  return `<!DOCTYPE html>
<html lang="uk" data-v="2">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="theme-color" content="${theme}">
<meta name="color-scheme" content="only light">
${ICONS}
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kovach Corporation">
<meta property="og:locale" content="uk_UA">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${font}">
<link rel="stylesheet" href="${cssFile}">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
</head>
<body class="s-page">
<nav class="nav past">
 ${logo}
 <div class="links"><a href="/#about">${t.n3}</a><a href="/#what">${t.n1}</a><a href="/#results">${t.n2}</a><a href="/#reviews">${t.n4}</a></div>
 <a class="btn k" href="#start">${t.cta}</a>
</nav>
<main>
<section class="s-hero" id="top"><div class="in">
 <ol class="crumbs"><li><a href="/">Головна</a></li><li>${esc(p.short)}</li></ol>
 <h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>
 <div class="acts"><a class="btn k" href="#start">${t.ctaB}</a><a class="btn" href="${esc(tg)}" target="_blank" rel="noopener">${t.write}</a></div>
 <ul class="s-facts">${li(p.facts, ([a, b]) => `<li><strong>${esc(a)}</strong>${esc(b)}</li>`)}</ul>
</div></section>
<section class="own" id="problems"><div class="in"><h2>${esc(p.painH)}</h2><ul>${li(p.pains, ([a, b]) => `<li><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`)}</ul></div></section>
<section class="s-sol" id="solution"><div class="in two"><div><h2>${esc(p.solH)}</h2>${li(p.sol, x => `<p>${esc(x)}</p>`)}</div>
 <div class="s-list"><h3>${esc(p.listH)}</h3><ul>${li(p.list, x => `<li>${esc(x)}</li>`)}</ul></div></div></section>
<section class="s-case" id="case"><div class="in"><div class="case"><div><b>${esc(p.caseTag)}</b><h2>${esc(p.caseH)}</h2></div><div><p>${esc(p.caseP)}</p></div>
 <ul class="s-rows">${li(p.rows, ([a, b, c]) => `<li><span>${esc(a)}</span><s>${t.was}: ${esc(b)}</s><strong>${esc(c)}</strong></li>`)}</ul></div></div></section>
<section class="how" id="how"><div class="in"><h2>${t.hH}</h2><ol>${li(t.h, ([a, b]) => `<li><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`)}</ol></div></section>
<section class="s-faq" id="faq"><div class="in"><h2>${esc(p.faqH)}</h2>${li(p.faq, ([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)}</div></section>
<section class="start" id="start"><div class="in two">
 <div><h2>${t.foH}</h2><p class="lead">${t.foP}</p>
  <div class="s-near"><h3>Також може знадобитися</h3><ul>${links(p.near.map(s => all.find(x => x.slug === s)))}</ul></div></div>
 <div class="card"><h3>${t.cta}</h3><p>${t.tp1}</p>
  <form id="lead" novalidate>
   <label class="f"><span>${t.fNa}</span><input name="name" autocomplete="name" maxlength="80"></label>
   <label class="f"><span>${t.fPh}</span><input name="contact" autocomplete="tel" maxlength="80" required></label>
   <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
   <label class="agree"><input type="checkbox" name="agree" required><span>${esc(t.cons)} ${policy}</span></label>
   <button class="btn send">${t.s1}</button><p class="msg bad" role="alert"></p><p class="orT">${t.orT}</p><a class="btn tgb" href="${esc(tg)}" target="_blank" rel="noopener">${plane}<span>${t.write}</span></a>
  </form>
  <p class="done" id="leadOk" role="status" hidden>${t.ok}</p>
 </div>
</div></section>
</main>
${fab}
<footer class="end s-end"><div class="in"><div class="big"><p>${t.or}</p><div><a href="https://t.me/kovach_rodion">@kovach_rodion</a><a href="tel:+380985026893">+380 98 502 68 93</a></div></div>
<ul class="solf">${links(all.filter(x => x !== p))}</ul>
<div class="fin"><span>© 2026 Kovach Corporation</span><a href="/">Головна</a>${policy}</div></div></footer>
<script>
(()=>{const C=${JSON.stringify(conf).replace(/</g, '\\u003c')},f=document.getElementById('lead'),m=f.querySelector('.msg'),b=f.querySelector('.send');
f.onsubmit=async e=>{e.preventDefault();m.textContent='';
 const c=f.contact.value.trim();
 if(c.length<5){m.textContent=C.t.need;f.contact.focus();return}
 if(!f.agree.checked){m.textContent=C.t.agree;f.agree.focus();return}
 const old=b.textContent;b.disabled=true;b.textContent=C.t.sending;
 try{const a=new AbortController(),k=setTimeout(()=>a.abort(),15000),q=new URLSearchParams(location.search),utm=['utm_source','utm_medium','utm_campaign'].map(x=>q.get(x)).filter(Boolean).join(' / ');
  const r=await fetch(C.webhook,{method:'POST',headers:{'Content-Type':'application/json'},signal:a.signal,body:JSON.stringify({product:C.product,name:f.elements.name.value,contact:c,comment:'',formPlace:C.place,website:f.website.value,utm,ref:document.referrer,...(window.KA?KA.source():{}),source:location.href.split('#')[0]+' (uk)'})});
  clearTimeout(k);if(!r.ok)throw 0;if(window.KA)KA.sent(f);f.reset();f.hidden=true;document.getElementById('leadOk').hidden=false}
 catch(x){const a=document.createElement('a');a.textContent='@kovach_rodion';a.href='https://t.me/kovach_rodion';m.append(C.t.err+' ',a);if(window.KA)KA.fail(f)}
 b.disabled=false;b.textContent=old}})();
</script>
<script defer src="${analyticsJs}"></script>
</body>
</html>
`;
}
module.exports = Object.assign(render, { css });
