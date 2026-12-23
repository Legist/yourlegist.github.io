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

  (function(){const c=document.getElementById('cursor'),r=document.getElementById('cursor-ring');let mx=0,my=0,rx=0,ry=0;document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches)(function a(){c.style.left=mx+'px';c.style.top=my+'px';rx+=(mx-rx)*0.15;ry+=(my-ry)*0.15;r.style.left=rx+'px';r.style.top=ry+'px';requestAnimationFrame(a);})();document.addEventListener('mouseover',e=>{if(e.target.matches('a,button')){r.style.width='40px';r.style.height='40px';r.style.opacity='0.85';}});document.addEventListener('mouseout',e=>{if(e.target.matches('a,button')){r.style.width='26px';r.style.height='26px';r.style.opacity='0.5';}});})();
  const ov=document.getElementById('page-overlay');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.style.opacity='0';}));
  function goTo(url){ov.style.opacity='1';setTimeout(()=>location.href=url,255);}
  let lang=YLStorage.getItem('yl_lang')||'ua';
  function setLang(l){lang=l;YLStorage.setItem('yl_lang',l);document.querySelectorAll('[data-lang]').forEach(el=>el.style.display=el.getAttribute('data-lang')===l?'':'none');document.querySelectorAll('.lang-switch button').forEach(b=>b.classList.toggle('active',b.getAttribute('data-l')===l));}
  setLang(lang);

;

    // Dynamic meta update on lang switch
    (function(){
      const _om=document.querySelector;
      function updateMeta(l){
        const tEl=document.querySelector('meta[name="title-'+l+'"]');
        const dEl=document.querySelector('meta[name="desc-'+l+'"]');
        if(!tEl||!dEl)return;
        document.title=tEl.content;
        const desc=document.querySelector('meta[name="description"]');
        if(desc)desc.setAttribute('content',dEl.content);
        const ogT=document.querySelector('meta[property="og:title"]');
        if(ogT)ogT.setAttribute('content',tEl.content);
        const ogD=document.querySelector('meta[property="og:description"]');
        if(ogD)ogD.setAttribute('content',dEl.content);
        const twT=document.querySelector('meta[name="twitter:title"]');
        if(twT)twT.setAttribute('content',tEl.content);
        const twD=document.querySelector('meta[name="twitter:description"]');
        if(twD)twD.setAttribute('content',dEl.content);
      }
      // Patch setLang globally
      const _origSetLang=window.setLang;
      window.setLang=function(l){
        if(_origSetLang)_origSetLang(l);
        updateMeta(l);
      };
      // Apply on load
      const storedLang=YLStorage.getItem('yl_lang')||'ua';
      updateMeta(storedLang);
    })();
  
// Native links remain usable without JavaScript. Keyboard-accessible language switch.
document.querySelectorAll('button[data-l]').forEach(b=>{b.addEventListener('click',()=>{if(typeof window.setLang==='function')window.setLang(b.dataset.l);else if(typeof setLang==='function')setLang(b.dataset.l);syncLang()});});
function syncLang(){const l=document.documentElement.lang;document.querySelectorAll('button[data-l]').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));}
syncLang();
document.querySelectorAll('a[data-fade]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(typeof goTo==='function'){e.preventDefault();goTo(a.href)}}));
window.addEventListener('pageshow',()=>{const o=document.getElementById('page-overlay');if(o)o.style.opacity='0'});
