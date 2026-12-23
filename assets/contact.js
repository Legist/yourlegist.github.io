const YLStorage={getItem(k){try{const v=localStorage.getItem(k);return v==='ua'||v==='en'?v:null}catch{return null}},setItem(k,v){try{localStorage.setItem(k,v)}catch{}}};

document.addEventListener('DOMContentLoaded',function(){
  var nav=document.querySelector('.nav-buttons');
  if(nav && !document.querySelector('.yl-terminal-status')){
    var s=document.createElement('div');s.className='yl-terminal-status';
    s.innerHTML='<span class="live">SYSTEM ONLINE</span><span>SESSION: LEGAL_OS</span><span>CHANNEL: OPEN</span><span>yourlegist:~$</span><i class="cursor" aria-hidden="true"></i>';
    nav.insertAdjacentElement('afterend',s);
  }
  document.querySelectorAll('.nav-vsrata,.nav-special').forEach(function(a){
    if((a.textContent||'').trim().toLowerCase().includes('всрата')) a.innerHTML='Всрата&nbsp;юрня';
    if((a.dataset.en||'').toLowerCase().includes('legal')) a.dataset.en='Legal Jurnya';
  });
});

;
let lang=YLStorage.getItem('yl_lang')||'ua';function setLang(l){lang=l;YLStorage.setItem('yl_lang',l);document.documentElement.lang=l==='ua'?'uk':'en';document.querySelectorAll('[data-ua][data-en]').forEach(e=>e.textContent=e.dataset[l]);document.querySelectorAll('button[data-l]').forEach(b=>b.classList.toggle('active',b.dataset.l===l));if(window.onLang)window.onLang(l)}setLang(lang);
const labels={build:['ЩО БУДУЄМО?','WHAT ARE WE BUILDING?'],solve:['ЯКУ ЗАДАЧУ ВИРІШУЄМО?','WHAT ARE WE SOLVING?'],emergency:['ЩО СТАЛОСЯ?','WHAT HAPPENED?'],unsure:['РОЗКАЖІТЬ, ЩО ВІДБУВАЄТЬСЯ','TELL US WHAT IS GOING ON']};document.querySelectorAll('.route').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.route').forEach(x=>x.classList.remove('active'));b.classList.add('active');let m=b.dataset.mode;document.getElementById("modeInput").value=m.toUpperCase();document.getElementById("modeStatus").textContent='MODE: '+m.toUpperCase();document.getElementById("briefLabel").textContent=labels[m][lang==='ua'?0:1]}));window.onLang=()=>{let m=document.querySelector('.route.active').dataset.mode;document.getElementById("briefLabel").textContent=labels[m][lang==='ua'?0:1]};

;document.getElementById("contact-form").addEventListener("submit",async e=>{
 e.preventDefault(); const f=e.currentTarget;if(!f.reportValidity()||f.dataset.sending==="1")return;
 const status=document.getElementById("form-status"),btn=f.querySelector('button[type=submit]');
 if(f.elements._gotcha.value){status.textContent="Запит не надіслано. / Request not sent.";return;}
 f.dataset.sending="1";btn.disabled=true;const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
 status.textContent="Надсилання… / Sending…";
 try{const res=await fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"},credentials:"omit",referrerPolicy:"strict-origin-when-cross-origin",redirect:"error",signal:controller.signal});
  if(!res.ok)throw Error("request failed");f.reset();status.textContent="Звернення надіслано. / Request sent.";
 }catch{status.textContent="Надсилання не підтверджено. Спробуйте пізніше. / Sending not confirmed. Try again later."}
 finally{clearTimeout(timer);f.dataset.sending="0";btn.disabled=false;}
});
// Native links remain usable without JavaScript. Keyboard-accessible language switch.
document.querySelectorAll('button[data-l]').forEach(b=>{b.addEventListener('click',()=>{if(typeof window.setLang==='function')window.setLang(b.dataset.l);else if(typeof setLang==='function')setLang(b.dataset.l);syncLang()});});
function syncLang(){const l=document.documentElement.lang;document.querySelectorAll('button[data-l]').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));}
syncLang();
document.querySelectorAll('a[data-fade]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(typeof goTo==='function'){e.preventDefault();goTo(a.href)}}));
window.addEventListener('pageshow',()=>{const o=document.getElementById('page-overlay');if(o)o.style.opacity='0'});

const requestedMode=new URLSearchParams(location.search).get('mode');
if(['build','solve','emergency','unsure'].includes(requestedMode)){
 const route=Array.from(document.querySelectorAll('.route')).find(e=>e.dataset.mode===requestedMode);
 if(route)route.click();
}
