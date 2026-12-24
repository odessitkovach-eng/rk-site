// Ссылки на почту: на компьютере часто нет почтовой программы, и mailto молчит. Поэтому показываем окно
// с адресом, копированием и Gmail. На телефоне почта открывается сразу. Файл общий для всех страниц.
(()=>{
const T={
 uk:['Напишіть нам на пошту','Скопіювати адресу','Скопійовано','Відкрити в Gmail','Відкрити поштову програму','Закрити'],
 en:['Send us an email','Copy address','Copied','Open in Gmail','Open email app','Close'],
 ru:['Напишите нам на почту','Скопировать адрес','Скопировано','Открыть в Gmail','Открыть почтовую программу','Закрыть'],
 pl:['Napisz do nas e-mail','Skopiuj adres','Skopiowano','Otwórz w Gmailu','Otwórz program pocztowy','Zamknij'],
 de:['Schreiben Sie uns eine E-Mail','Adresse kopieren','Kopiert','In Gmail öffnen','E-Mail-Programm öffnen','Schließen'],
 fr:['Écrivez-nous un e-mail','Copier l’adresse','Copié','Ouvrir dans Gmail','Ouvrir la messagerie','Fermer'],
 es:['Escríbenos un correo','Copiar dirección','Copiado','Abrir en Gmail','Abrir programa de correo','Cerrar']};
const t=T[document.documentElement.lang]||T.uk;
let D,q;
function make(){
 const st=document.createElement('style');
 st.textContent=`#mailD{box-sizing:border-box;border:0;border-radius:28px;padding:0;margin:auto;width:min(440px,calc(100vw - 28px));color:#1d1440!important;background:#fff!important;color-scheme:only light;overflow:auto;font-family:inherit}
#mailD::backdrop{background:rgba(10,20,40,.72)}
#mailD .mt{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 24px;background:linear-gradient(120deg,#cdbffa,#ffdc93)}
#mailD h3{margin:0;font-size:23px;line-height:1.15;font-weight:700;letter-spacing:-.02em;color:#1d1440}
#mailD .mb{display:grid;gap:10px;padding:22px 24px 24px}
#mailD .ma{margin:0 0 6px;font-size:21px;line-height:1.3;font-weight:600;text-align:center;overflow-wrap:anywhere;user-select:all;color:#1d1440}
#mailD button,#mailD a{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:50px;padding:10px 20px;border:2px solid #1d1440;border-radius:99px;background:#fff;color:#1d1440;-webkit-text-fill-color:#1d1440;font-family:inherit;font-weight:600;font-size:17px;line-height:1.2;text-align:center;text-decoration:none;cursor:pointer}
#mailD .mp{background:#ffd071;border-color:#ffd071}
#mailD .mx{flex:none;min-height:40px;padding:6px 16px;border:0;font-size:15px}
#mailD button:hover,#mailD a:hover{box-shadow:0 0 0 3px #cdbffa}
#mailD :focus-visible{outline:3px solid #6a4cc0;outline-offset:2px}`;
 document.head.append(st);
 D=document.createElement('dialog');D.id='mailD';D.setAttribute('aria-labelledby','mailT');
 D.innerHTML='<div class="mt"><h3 id="mailT"></h3><button type="button" class="mx"></button></div><div class="mb"><p class="ma"></p><button type="button" class="mp" aria-live="polite"></button><a class="mg" target="_blank" rel="noopener"></a><a class="mo" data-direct></a></div>';
 q=s=>D.querySelector(s);
 q('h3').textContent=t[0];q('.mg').textContent=t[3];q('.mo').textContent=t[4];q('.mx').textContent=t[5];
 q('.mx').onclick=()=>D.close();
 D.onclick=e=>{if(e.target==D)D.close()};
 q('.mp').onclick=async()=>{const a=q('.ma');let ok=true;
  try{await navigator.clipboard.writeText(a.textContent)}
  catch(x){getSelection().selectAllChildren(a);ok=document.execCommand('copy')}
  if(ok)q('.mp').textContent=t[2]};
 document.body.append(D);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="mailto:"]');
 if(!a||a.dataset.direct!=null||e.ctrlKey||e.metaKey||e.shiftKey||!matchMedia('(hover:hover) and (pointer:fine)').matches||!window.HTMLDialogElement)return;
 e.preventDefault();if(!D)make();
 const m=a.getAttribute('href').slice(7).split('?')[0];
 q('.ma').textContent=m;q('.mp').textContent=t[1];q('.mo').href='mailto:'+m;
 q('.mg').href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(m);
 D.showModal();q('.mp').focus({focusVisible:false});
});
})();
