// Три правки в форме сайта: источник заявки и события «дошла» / «не дошла». Без analytics.js ничего не меняют.
// const patch=require('./patch-form.js'); html=patch(html)
module.exports=h=>{
 const swap=(a,b)=>{if(h.split(a).length!=2)throw new Error('Форма сайта изменилась, не нашёл: '+a);h=h.replace(a,()=>b)};
 swap('website:form.website.value,utm,ref:document.referrer,','website:form.website.value,utm,ref:document.referrer,...(window.KA?KA.source():{}),');
 swap('if(!r.ok)throw 0;','if(!r.ok)throw 0;if(window.KA)KA.sent(form);');
 swap("m.append(t.err+' ',a)}","m.append(t.err+' ',a);if(window.KA)KA.fail(form)}");
 return h};
