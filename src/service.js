// Страницы услуг: язык, одна форма поверх страницы, Telegram с готовым текстом. Тексты приходят в <script id="svc">
(()=>{
const WEBHOOK = "https://rk-n8n.duckdns.org/webhook/call-control-lead"; // тот же адрес, что в site.html
const $=s=>document.querySelector(s),t=JSON.parse($('#svc').textContent),D=$('#ideaD'),F=$('#lead'),lang=document.documentElement.lang;
$('#lang').onchange=e=>{const l=e.target.value;location.href=(l=='uk'?'/':'/'+l+'/')+t.slug+'/'+location.search};
new IntersectionObserver(e=>$('.nav').classList.toggle('past',!e[0].isIntersecting),{rootMargin:'-70px 0px 0px'}).observe($('.sph .btn'));
{const r=$('#menu'),c=r.querySelector('[aria-current]');r.scrollLeft=c.offsetLeft-(r.clientWidth-c.offsetWidth)/2}

function openForm(){F.dataset.kind='service';F.hidden=false;$('#leadOk').hidden=true;
 const c=$('#comment');if(!c.value.trim())c.value=t.name;
 D.showModal();if(matchMedia('(pointer:fine)').matches)$('#contact').focus()}
document.addEventListener('click',e=>{const a=e.target.closest('a[href$="#start"],[data-form]');if(a){e.preventDefault();openForm()}});
$('#ideaX').onclick=()=>D.close();D.onclick=e=>{if(e.target==D)D.close()};

F.onsubmit=async e=>{e.preventDefault();
 const m=F.querySelector('.msg'),b=$('#send'),old=b.textContent,contact=F.contact.value.trim(),name=F.elements.name.value;
 if(contact.length<5){m.textContent=t.need;F.contact.focus();return}
 m.textContent='';b.disabled=true;b.textContent=t.sending;
 try{const c=new AbortController(),k=setTimeout(()=>c.abort(),15000);
  const q=new URLSearchParams(location.search),utm=['utm_source','utm_medium','utm_campaign'].map(x=>q.get(x)).filter(Boolean).join(' / ');
  const r=await fetch(WEBHOOK,{method:'POST',headers:{'Content-Type':'application/json'},signal:c.signal,body:JSON.stringify({product:'Безкоштовний аудит 45 хв',name,contact,comment:F.comment.value.trim(),formPlace:'Сторінка: '+t.uk,website:F.website.value,utm,ref:document.referrer,...(window.KA?KA.source():{}),source:location.href.split('#')[0]+' ('+lang+')'})});
  clearTimeout(k);if(!r.ok)throw 0;if(window.KA)KA.sent(F);
  F.reset();F.elements.name.value=name;F.contact.value=contact;F.hidden=true;$('#leadOk').hidden=false}
 catch(x){const a=document.createElement('a');a.textContent='@assistant_kovachcorp';a.href='https://t.me/assistant_kovachcorp';m.append(t.err+' ',a);if(window.KA)KA.fail(F)}
 b.disabled=false;b.textContent=old};

const a=$('#tgL'),set=()=>{const c=$('#comment').value.trim();a.href='https://t.me/assistant_kovachcorp?text='+encodeURIComponent(t.hello+(c?'\n'+c:''))};
['pointerdown','focus','click'].forEach(e=>a.addEventListener(e,set));
})();
