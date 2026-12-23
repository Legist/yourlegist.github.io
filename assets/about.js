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

  // Cursor
  (function(){const c=document.getElementById('cursor'),r=document.getElementById('cursor-ring');let mx=0,my=0,rx=0,ry=0;document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches)(function a(){c.style.left=mx+'px';c.style.top=my+'px';rx+=(mx-rx)*0.15;ry+=(my-ry)*0.15;r.style.left=rx+'px';r.style.top=ry+'px';requestAnimationFrame(a);})();document.addEventListener('mouseover',e=>{if(e.target.matches('a,button')){r.style.width='40px';r.style.height='40px';r.style.opacity='0.85';}});document.addEventListener('mouseout',e=>{if(e.target.matches('a,button')){r.style.width='26px';r.style.height='26px';r.style.opacity='0.5';}});})();
  // Fade in
  const ov=document.getElementById('page-overlay');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.style.opacity='0';}));
  // Transition
  function goTo(url){ov.style.opacity='1';setTimeout(()=>location.href=url,255);}

  const texts={
    ua:`HELLO, ДІДЖИТАЛІЗОВАНІ!

> Your Legist — юридичний бренд на перетині права, бізнесу та digital.

Ми працюємо з українським та міжнародним бізнесом, технологічними компаніями, креаторами та digital-проєктами.

Захищаємо інтелектуальну власність, репутацію та бізнес-інтереси, будуємо договірні системи та супроводжуємо міжнародні контракти, зокрема у взаємодії з представниками топ-10 технологічної індустрії.

> Ми дивимося на право як на інфраструктуру бізнесу.

Права мають належати. Домовленості — працювати. Активи — бути захищеними. Ризики — прорахованими.

Юридичні рішення Your Legist — це стратегія, аналітика, точність і розуміння реального контексту бізнесу.
`,
    en:`HELLO, DIGITALIZED!

> Your Legist is a legal brand at the intersection of law, business and digital.

We work with Ukrainian and international businesses, technology companies, creators and digital projects.

We protect intellectual property, reputation and business interests, build contract systems and support international contracts, including work involving representatives of the global top-10 tech industry.

> We see law as business infrastructure.

Rights should belong. Agreements should work. Assets should be protected. Risks should be calculated.

Your Legist legal solutions combine strategy, analysis, precision and an understanding of real business context.
`
  };

  let lang=YLStorage.getItem('yl_lang')||'ua';
  let idx=0,timer=null;
  const out=document.getElementById('output');
  const caret=document.getElementById('caret');

  function applyLangUI(l){
    document.querySelectorAll('.lang-switch button').forEach(b=>b.classList.toggle('active',b.getAttribute('data-l')===l));
    document.querySelectorAll('.footer-text').forEach(el=>el.textContent=el.getAttribute('data-'+l));
    document.querySelectorAll('.nav-link').forEach(el=>el.textContent=el.getAttribute('data-'+l));
  }

  function typeFrom(startIdx){
    if(timer)clearTimeout(timer);const original=texts[lang]||texts.ua;
    const split=original.indexOf('\n');document.getElementById('output-heading').textContent=original.slice(0,split);
    const txt=original.slice(split+1).replace(/^\n+/,'');idx=0;out.textContent='';
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){out.textContent=txt;idx=txt.length;caret.style.display='none';return;}
    const step=Math.max(1,Math.ceil(txt.length/70));caret.style.display='';
    function tick(){idx=Math.min(txt.length,idx+step);out.textContent=txt.slice(0,idx);if(idx<txt.length)timer=setTimeout(tick,20);else caret.style.display='none'}
    tick();
  }
  function setLang(l){
    const prev=idx;
    lang=l; YLStorage.setItem('yl_lang',l);
    applyLangUI(l);
    typeFrom(Math.min(prev,texts[l].length));
  }

  applyLangUI(lang);
  typeFrom(0);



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
