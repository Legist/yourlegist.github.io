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

(function(){
 const c=document.getElementById('cursor'),r=document.getElementById('cursor-ring'); let mx=0,my=0,rx=0,ry=0;
 document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
 if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches)(function a(){if(c&&r){c.style.left=mx+'px';c.style.top=my+'px';rx+=(mx-rx)*.15;ry+=(my-ry)*.15;r.style.left=rx+'px';r.style.top=ry+'px'}requestAnimationFrame(a)})();
 const ov=document.getElementById('page-overlay'); requestAnimationFrame(()=>requestAnimationFrame(()=>{if(ov)ov.style.opacity='0'}));
 const quotes={ua:'"Що не підписане — те не написане."',en:'"What is not signed is not written."'};
 let lang=YLStorage.getItem('yl_lang')||'ua';
 function setLang(l){lang=l;YLStorage.setItem('yl_lang',l);document.documentElement.lang=l==='ua'?'uk':'en';document.querySelectorAll('[data-ua][data-en]').forEach(el=>{const v=el.getAttribute('data-'+l);if(v!=null){el.replaceChildren();v.split(/(<strong>.*?<\/strong>|<br>)/g).forEach(t=>{if(t==="<br>")el.append(document.createElement("br"));else if(t.startsWith("<strong>")){let st=document.createElement("strong");st.textContent=t.slice(8,-9);el.append(st)}else el.append(document.createTextNode(t))})}});document.querySelectorAll('.lang-switch button').forEach(b=>b.classList.toggle('active',b.dataset.l===l));document.getElementById('quote').textContent=quotes[l]}
 window.setLang=setLang; setLang(lang);
 document.querySelectorAll('.case-head').forEach(btn=>btn.addEventListener('click',()=>{const card=btn.closest('.case-card');const open=!card.classList.contains('open');document.querySelectorAll('.case-card.open').forEach(x=>{x.classList.remove('open');x.querySelector('.case-head').setAttribute('aria-expanded','false');x.querySelector('.case-open').textContent='+'});card.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open));card.querySelector('.case-open').textContent=open?'−':'+'}));
 document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter-btn').forEach(x=>x.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('.case-card').forEach(card=>{card.hidden=f!=='all'&&!card.dataset.cat.split(' ').includes(f)})}));
})();

// Native links remain usable without JavaScript. Keyboard-accessible language switch.
document.querySelectorAll('button[data-l]').forEach(b=>{b.addEventListener('click',()=>{if(typeof window.setLang==='function')window.setLang(b.dataset.l);else if(typeof setLang==='function')setLang(b.dataset.l);syncLang()});});
function syncLang(){const l=document.documentElement.lang;document.querySelectorAll('button[data-l]').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));}
syncLang();
document.querySelectorAll('a[data-fade]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(typeof goTo==='function'){e.preventDefault();goTo(a.href)}}));
window.addEventListener('pageshow',()=>{const o=document.getElementById('page-overlay');if(o)o.style.opacity='0'});
