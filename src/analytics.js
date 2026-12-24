// АНАЛИТИКА: Google Analytics 4 + Microsoft Clarity + Meta Pixel, согласие на cookies, UTM-метки.
// Подключение перед </body>: <script src="/assets/analytics.js" defer></script>. Форме нужны правки из patch-form.js
(()=>{
/* ===== НАСТРОЙКИ: впишите идентификаторы. Пусто = сервис выключен, окно cookies не показывается ===== */
const GA_ID = "G-J7PXEDCYRG";      // Google Analytics, вид G-XXXXXXXXXX
const CLARITY_ID = "zx88g2aq4e"; // Microsoft Clarity, 10 букв и цифр
const META_ID = "";    // Meta Pixel (Dataset ID) для рекламы в Facebook и Instagram, только цифры
const DAYS = 180;      // сколько помним ответ о cookies, потом спрашиваем снова
const UTM_DAYS = 90;   // сколько помним, откуда человек пришёл впервые

const TX={
uk:["Дозволите рахувати відвідування? Так ми бачимо, що на сайті працює, а що ні. Сайт працює однаково за будь-якої відповіді.","Дозволити","Відхилити","Що саме збирається","Google Analytics рахує відвідування, джерела переходів і переглянуті розділи, Microsoft Clarity записує рухи по сторінці. Обидва сервіси ставлять cookies і отримують технічні дані про пристрій. Те, що ви пишете у формах, туди не передається. Передумати можна будь-коли: посилання «Cookies» унизу сторінки.","Політика конфіденційності"],
en:["May we count visits? It shows us what works on this site and what doesn't. The site works the same whatever you choose.","Allow","Decline","What is collected","Google Analytics counts visits, where they come from and which sections are viewed, Microsoft Clarity records how pages are used. Both set cookies and receive technical data about your device. What you type into forms is never sent to them. You can change your mind anytime with the “Cookies” link at the bottom of the page.","Privacy policy"],
ru:["Разрешите считать посещения? Так мы видим, что на сайте работает, а что нет. Сайт работает одинаково при любом ответе.","Разрешить","Отклонить","Что именно собирается","Google Analytics считает посещения, источники переходов и просмотренные разделы, Microsoft Clarity записывает движения по странице. Оба сервиса ставят cookies и получают технические данные об устройстве. То, что вы пишете в формах, туда не передаётся. Передумать можно в любой момент: ссылка «Cookies» внизу страницы.","Политика конфиденциальности"],
fr:["Pouvons-nous mesurer les visites ? Cela nous montre ce qui fonctionne sur le site. Il reste identique quel que soit votre choix.","Autoriser","Refuser","Données collectées","Google Analytics compte les visites, leur provenance et les sections consultées, Microsoft Clarity enregistre la navigation sur la page. Ces deux services déposent des cookies et reçoivent des données techniques sur votre appareil. Ce que vous saisissez dans les formulaires ne leur est jamais transmis. Vous pouvez changer d’avis à tout moment via le lien « Cookies » en bas de page.","Politique de confidentialité (en anglais)"],
pl:["Czy możemy liczyć odwiedziny? Dzięki temu widzimy, co na stronie działa, a co nie. Strona działa tak samo przy każdej odpowiedzi.","Zezwól","Odrzuć","Co dokładnie zbieramy","Google Analytics liczy odwiedziny, źródła wejść i przeglądane sekcje, Microsoft Clarity nagrywa sposób korzystania ze strony. Obie usługi zapisują pliki cookie i otrzymują dane techniczne o urządzeniu. Treść wpisywana w formularzach nie jest im przekazywana. Decyzję można zmienić w każdej chwili: link „Cookies” na dole strony.","Polityka prywatności (po angielsku)"],
de:["Dürfen wir Besuche zählen? So sehen wir, was auf der Website funktioniert und was nicht. Sie funktioniert bei jeder Antwort gleich.","Erlauben","Ablehnen","Was genau erfasst wird","Google Analytics zählt Besuche, deren Herkunft und die angesehenen Abschnitte, Microsoft Clarity zeichnet die Nutzung der Seite auf. Beide Dienste setzen Cookies und erhalten technische Daten zu Ihrem Gerät. Ihre Eingaben in Formularen werden nicht an sie übermittelt. Sie können Ihre Wahl jederzeit über den Link „Cookies“ am Seitenende ändern.","Datenschutzerklärung (auf Englisch)"],
es:["¿Nos permite contar las visitas? Así vemos qué funciona en el sitio y qué no. El sitio funciona igual sea cual sea su respuesta.","Permitir","Rechazar","Qué se recopila","Google Analytics cuenta las visitas, su procedencia y las secciones vistas, y Microsoft Clarity graba el uso de la página. Ambos servicios instalan cookies y reciben datos técnicos de su dispositivo. Lo que escribe en los formularios nunca se les envía. Puede cambiar de opinión en cualquier momento con el enlace «Cookies» al final de la página.","Política de privacidad (en inglés)"]};

// добавки для рекламы: вопрос, что собирается, «Аналитика», «Реклама», «Сохранить выбор»; последнее: начало сообщения в Telegram
const TM={
uk:["Також просимо дозвіл для реклами у Facebook та Instagram.","Для реклами Meta Pixel передає Meta перегляд сторінки, факт заявки та натискання на Telegram.","Аналітика","Реклама Meta","Зберегти вибір","Вітаю! Пишу з сайту Kovach Corporation."],
en:["We also ask for permission for Facebook and Instagram ads.","For ads, Meta Pixel tells Meta that a page was viewed, a request was sent or Telegram was opened.","Analytics","Meta ads","Save my choice","Hello! I'm writing from the Kovach Corporation website."],
ru:["Также просим разрешение для рекламы в Facebook и Instagram.","Для рекламы Meta Pixel передаёт Meta просмотр страницы, факт заявки и нажатие на Telegram.","Аналитика","Реклама Meta","Сохранить выбор","Здравствуйте! Пишу с сайта Kovach Corporation."],
fr:["Nous demandons aussi votre accord pour la publicité sur Facebook et Instagram.","Pour la publicité, Meta Pixel signale à Meta la consultation d’une page, l’envoi d’une demande et le clic vers Telegram.","Statistiques","Publicité Meta","Enregistrer mon choix","Bonjour ! Je vous écris depuis le site de Kovach Corporation."],
pl:["Prosimy też o zgodę na potrzeby reklam na Facebooku i Instagramie.","Na potrzeby reklam Meta Pixel przekazuje firmie Meta wyświetlenie strony, fakt wysłania zgłoszenia i kliknięcie w Telegram.","Statystyka","Reklamy Meta","Zapisz wybór","Dzień dobry! Piszę ze strony Kovach Corporation."],
de:["Außerdem bitten wir um Ihre Zustimmung für Werbung auf Facebook und Instagram.","Für Werbung meldet Meta Pixel an Meta, dass eine Seite angesehen, eine Anfrage gesendet oder Telegram geöffnet wurde.","Statistik","Meta-Werbung","Auswahl speichern","Guten Tag! Ich schreibe über die Website von Kovach Corporation."],
es:["También pedimos permiso para la publicidad en Facebook e Instagram.","Para la publicidad, Meta Pixel comunica a Meta que se ha visto una página, enviado una solicitud o abierto Telegram.","Estadísticas","Publicidad de Meta","Guardar mi elección","¡Hola! Escribo desde el sitio web de Kovach Corporation."]};
// узкая полоса: «Подробнее», «Да», «Нет»; вопрос берётся из первого предложения TX, остальное показывается по «Подробнее»
const TS={uk:["Докладніше","Так","Ні"],en:["Details","Yes","No"],ru:["Подробнее","Да","Нет"],fr:["Détails","Oui","Non"],pl:["Więcej","Tak","Nie"],de:["Details","Ja","Nein"],es:["Detalles","Sí","No"]};
const tm=()=>TM[document.documentElement.lang]||TM.en;

const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const web=location.protocol.startsWith('http'),hasA=web&&!!(GA_ID||CLARITY_ID),hasM=web&&!!META_ID,on=hasA||hasM,age=x=>(Date.now()-x.d)/864e5;
let live=false,ads=false; // live: аналитика работает, ads: пиксель работает
let ok=ls.get('ck');if(!ok||!(age(ok)<DAYS))ok={}; // {a: аналитика, m: реклама, d: дата}; новый сервис спросит отдельно

/* --- откуда пришёл человек --- */
const now=(()=>{const q=new URLSearchParams(location.search),f={};
 for(const k of ['source','medium','campaign','content','term']){const x=(q.get('utm_'+k)||'').trim().slice(0,50);if(x)f[k]=x}
 if(!Object.keys(f).length&&q.get('gclid')){f.source='google';f.medium='cpc'}
 const v=Object.values(f);
 let r='';try{if(document.referrer&&new URL(document.referrer).host!=location.host)r=document.referrer.slice(0,200)}catch(e){}
 return {u:v.join(' / '),f,r,d:Date.now()}})();
const old=ls.get('src'),kept=old&&age(old)<UTM_DAYS?old:null;
// запоминаем в браузере только после согласия; до него источник живёт в самой странице
const keep=()=>{if(now.u||now.r&&!(kept&&kept.u))ls.set('src',now)};
function source(){
 if(now.u||!kept)return {utm:now.u,utm_fields:now.f,ref:now.r};
 const day=new Date(kept.d).toLocaleDateString('uk-UA',{day:'2-digit',month:'2-digit'});
 if(kept.u)return {utm:kept.u+' (перехід '+day+', повернення)',utm_fields:kept.f||{},ref:now.r};
 return {utm:'',utm_fields:{},ref:now.r||kept.r}}

/* --- сервисы: грузятся только после согласия --- */
const add=src=>{const s=document.createElement('script');s.async=true;s.src=src;document.head.append(s)};
function start(){
 if(ok.m&&hasM&&!ads){ads=true;
  const q=window.fbq=window._fbq=function(){q.callMethod?q.callMethod.apply(q,arguments):q.queue.push(arguments)};q.push=q;q.loaded=true;q.version='2.0';q.queue=[];
  fbq('set','autoConfig',false,META_ID); // без автоматического чтения кнопок и форм
  fbq('init',META_ID);fbq('track','PageView');add('https://connect.facebook.net/en_US/fbevents.js')}
 if(!ok.a||!hasA||live)return;live=true;
 if(GA_ID){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js',new Date());gtag('config',GA_ID,{cookie_expires:DAYS*86400,allow_google_signals:false});
  add('https://www.googletagmanager.com/gtag/js?id='+GA_ID)}
 if(CLARITY_ID){window.clarity=window.clarity||function(){(clarity.q=clarity.q||[]).push(arguments)};
  clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});add('https://www.clarity.ms/tag/'+CLARITY_ID)}
}
// p: только служебные метки (место кнопки, вид заявки). Телефоны, имена и тексты сюда не попадают
function ev(name,p={},mark=name){if(!live)return;try{if(GA_ID)gtag('event',name,{...p,site_lang:document.documentElement.lang});if(CLARITY_ID&&mark)clarity('event',mark)}catch(e){}}
// события для рекламы: каждое не чаще раза за открытие страницы
const px={};function meta(name,kind){const k=name+kind;if(!ads||px[k])return;px[k]=1;try{fbq('track',name,{content_name:kind})}catch(e){}}
function wipe(){const h=location.hostname.split('.');
 document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>/^(_ga|_clck|_clsk|_fbp|_fbc)/.test(n)).forEach(n=>['',...h.map((_,i)=>h.slice(i).join('.'))].forEach(d=>document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+(d?';domain='+d:'')))}

/* --- сообщение в Telegram уже начато, в конце код источника: человек видит его и может стереть --- */
function sign(a){try{if(a.dataset.ka===a.href)return;const x=source(),u=new URL(a.href);let c=Object.values(x.utm_fields||{}).join('/');
  if(!c&&x.ref)c=new URL(x.ref).host.replace(/^www\./,'');
  u.searchParams.set('text',(u.searchParams.get('text')||tm()[5])+(c?'\n\n['+c.slice(0,120)+']':'')+'\n\n');
  a.href=u.href.replace(/\+/g,'%20');a.dataset.ka=a.href}catch(e){}}

/* --- события --- */
const once={},first=(k,p)=>{if(!once[k]&&live){once[k]=1;ev(k,p)}};
const place=e=>{const s=e.closest('.fab,dialog,footer,section');return !s?'top':s.id||s.classList[0]||s.tagName.toLowerCase()};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';
 if(/^https:\/\/t\.me\//.test(h)){ev('telegram_click',{place:place(a)});meta('Contact','telegram')}else if(h.startsWith('mailto:'))ev('email_click',{place:place(a)});else if(a.id=='save')ev('calc_to_form');else if(/^\/([a-z]{2}\/)?[a-z-]{5,}\//.test(h))ev('service_open',{service:h.split('/').filter(Boolean).pop(),place:place(a)})},true);
// метки рекламы не теряются при переходе на страницу услуги и обратно
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="/"]');if(a&&location.search&&!a.search)a.search=location.search},true);
// подпись после обработчиков страницы: кнопки у форм сами ставят свой текст в момент нажатия
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="https://t.me/"]');if(a)sign(a)});
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#calc'))first('calc_used')},true);
{const d=document.getElementById('ideaD');if(d)new MutationObserver(()=>{if(d.open)ev('form_open',{kind:document.getElementById('lead').dataset.kind||'audit'})}).observe(d,{attributes:true,attributeFilter:['open']})}
// тексты посетителя скрыты в записях Clarity
document.querySelectorAll('form,.calc .sum').forEach(e=>e.setAttribute('data-clarity-mask','true'));

/* --- разделы: какие видел, какие прочитал, где задержался --- */
// время идёт, только пока вкладка открыта и человек что-то делал последние 30 секунд
const secs=[...document.querySelectorAll('main section,footer.end')].map(e=>({e,id:e.id||e.classList[0]||'top',
 need:Math.min(15,Math.max(3,e.innerText.split(/\s+/).length/8)),all:0,sent:0,seen:false,read:false})); // need: секунд, чтобы считать раздел прочитанным
let act=Date.now(),best='';
['pointermove','pointerdown','keydown','scroll','touchmove'].forEach(n=>addEventListener(n,()=>{act=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(!live||document.hidden||Date.now()-act>3e4||document.querySelector('dialog[open]'))return;
 const y=innerHeight*.45,s=secs.find(x=>{const b=x.e.getBoundingClientRect();return b.top<=y&&b.bottom>y});if(!s)return;
 s.all++;
 if(!s.seen){s.seen=true;ev('section_view',{section:s.id},'')}
 if(!s.read&&s.all>=s.need){s.read=true;ev('section_read',{section:s.id},'read_'+s.id)}},1000);
function flush(){if(!live)return;
 for(const s of secs)if(s.all>s.sent){ev('section_time',{section:s.id,seconds:s.all-s.sent},'');s.sent=s.all}
 const top=secs.reduce((a,b)=>b.all>a.all?b:a,secs[0]);
 if(CLARITY_ID&&top&&top.all&&top.id!=best){best=top.id;clarity('set','longest_section',best)}
 for(const id in forms)quit(id)}

/* --- формы: коснулся, начал, нажал отправить, бросил. Уходит только название поля, никогда его содержимое --- */
const NAMES={lead:'audit_or_price'},forms={};
const which=t=>{const f=t.closest&&t.closest('form');return f&&NAMES[f.id]?f:null};
document.addEventListener('focusin',e=>{const f=which(e.target);if(f&&f.id=='lead'&&e.target.matches('input,textarea'))first('lead_form_touch',{form:NAMES.lead})},true);
document.addEventListener('input',e=>{const f=which(e.target);if(!f||!live||e.target.name=='website')return;
 const s=forms[f.id]=forms[f.id]||{};s.field=e.target.name;if(!s.on){s.on=true;s.left=false;ev('lead_form_start',{form:NAMES[f.id]})}},true);
document.addEventListener('submit',e=>{const f=which(e.target);if(f)ev('lead_form_try',{form:NAMES[f.id]})},true);
function quit(id){const s=forms[id];if(s&&s.on&&!s.left){s.left=true;ev('lead_form_abandon',{form:NAMES[id],last_field:s.field})}}
{const x=document.getElementById('ideaD');if(x)x.addEventListener('close',()=>quit('lead'))}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});addEventListener('pagehide',flush);

/* --- что вызывает форма сайта --- */
window.KA={source,
 sent(form){try{delete forms[form.id];if(form.website&&form.website.value)return;
  const k=form.dataset.kind||'audit'; // audit, idea, service, price
  ev('generate_lead',{lead_type:k});ev('lead_'+k);meta('Lead',k)}catch(e){}},
 fail(form){ev('form_error',{form:form.id})}};

/* --- окно согласия --- */
if(!on)return;
const st=document.createElement('style');st.textContent=`.ck{position:fixed;z-index:17;inset:auto 0 0;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0 8px;background:#eeeafa;color:var(--ink);padding:5px var(--g);font-size:15px;line-height:1.25;border-top:1px solid #cfc8e6;max-height:70svh;overflow:auto;color-scheme:light}
.ck[hidden],.ck [hidden]{display:none}.ck p{margin:0}.ck>p{margin-right:8px}.ck button{flex:none;min-width:56px;height:40px;padding:0 14px;border:0;border-radius:99px;background:#fff;color:var(--ink);font:inherit;font-weight:600;cursor:pointer}.ck button:hover{background:var(--sea)}
.ck .ckd{min-width:0;height:auto;padding:4px 0;background:none;font-weight:500;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}.ck .ckd:hover{background:none}
.cki{flex:1 0 100%;order:-1;max-width:62em;padding:10px 0 8px;font-size:14.5px;line-height:1.45}.cki p+p{margin-top:6px}.cki a{color:inherit;text-underline-offset:3px}
.ckp{display:grid;gap:4px;margin-top:8px}.ckp label{display:flex;gap:10px;align-items:center;min-height:36px;cursor:pointer}.ckp input{width:20px;height:20px;margin:0;accent-color:var(--ink)}
.ck :focus-visible,.ckl:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.ckl{padding:0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
@media(max-width:1120px){.ck{bottom:calc(68px + env(safe-area-inset-bottom));min-height:49px;padding:4px 14px}}
@media(max-width:560px){.ck{font-size:13px;gap:0 6px}.ck>p{flex:1;margin:0}.ck button{height:38px;min-width:48px}}`;document.head.append(st);
const box=document.createElement('section');box.className='ck';box.hidden=true;box.setAttribute('role','region');box.setAttribute('aria-label','Cookies');
const P=document.createElement('p'),Q=document.createElement('span'),S=document.createElement('button'),D=document.createElement('div'),W=document.createElement('p'),I=document.createElement('p'),A=document.createElement('a'),no=document.createElement('button'),yes=document.createElement('button');
const C=document.createElement('div'),save=document.createElement('button'),pick=['a','m'].map(k=>{const l=document.createElement('label'),i=document.createElement('input'),t=document.createElement('span');i.type='checkbox';i.checked=!!ok[k];l.append(i,t);return {i,t,l}});
save.type='button';C.className='ckp';C.append(pick[0].l,pick[1].l,save);C.hidden=!(hasA&&hasM);
no.type=yes.type=S.type='button';S.className='ckd';D.className='cki';D.hidden=true;P.append(Q,' ',S);D.append(W,I,A,C);box.append(P,yes,no,D);
S.setAttribute('aria-expanded',false);S.onclick=()=>{D.hidden=!D.hidden;S.setAttribute('aria-expanded',!D.hidden)};document.body.append(box);
const words=()=>{const t=TX[document.documentElement.lang]||TX.en;const m=tm();const s=TS[document.documentElement.lang]||TS.en,n=t[0].indexOf('?')+1;Q.textContent=t[0].slice(0,n);W.textContent=t[0].slice(n).trim();S.textContent=s[0];yes.textContent=s[1];no.textContent=s[2];I.textContent=t[4];A.textContent=t[5];
 if(hasM){W.textContent+=' '+m[0];I.textContent+=' '+m[1];pick[0].t.textContent=m[2];pick[1].t.textContent=m[3];save.textContent=m[4]}A.href=({uk:'/privacy/',ru:'/ru/privacy/'})[document.documentElement.lang]||'/en/privacy/'};
words();new MutationObserver(words).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const set=(a,m)=>{const off=live&&!a||ads&&!m;ok={d:Date.now()};if(hasA)ok.a=a;if(hasM)ok.m=m;ls.set('ck',ok);box.hidden=true;pick[0].i.checked=a;pick[1].i.checked=m;
 if(a||m)keep();else ls.del('src');
 if(off||!a&&!m)wipe();if(off)return location.reload(); // перезагрузка полностью останавливает уже запущенные сервисы
 start()};
yes.onclick=()=>set(hasA,hasM);no.onclick=()=>set(false,false);save.onclick=()=>set(pick[0].i.checked,pick[1].i.checked);
const l=document.createElement('button');l.type='button';l.className='ckl';l.textContent='Cookies';l.onclick=()=>{box.hidden=false;yes.focus()};
(document.querySelector('.end .fin')||document.body).append(l);
if(ok.a||ok.m){keep();start()}
if(hasA&&ok.a===undefined||hasM&&ok.m===undefined)box.hidden=false;
})();
