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

  (function(){const c=document.getElementById('cursor'),r=document.getElementById('cursor-ring');let mx=0,my=0,rx=0,ry=0;document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches)(function a(){c.style.left=mx+'px';c.style.top=my+'px';rx+=(mx-rx)*0.15;ry+=(my-ry)*0.15;r.style.left=rx+'px';r.style.top=ry+'px';requestAnimationFrame(a);})();document.addEventListener('mouseover',e=>{if(e.target.closest('a,button')){r.style.width='40px';r.style.height='40px';r.style.opacity='0.85';}});document.addEventListener('mouseout',e=>{if(e.target.closest('a,button')){r.style.width='26px';r.style.height='26px';r.style.opacity='0.5';}});})();
  const ov=document.getElementById('page-overlay');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.style.opacity='0';}));
  function goTo(url){ov.style.opacity='1';setTimeout(()=>location.href=url,255);}
  const REDUCED=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ═══ CONTENT ═══
  const T={
    ua:{
      cmd:'ls ./services --visual',
      sub:'5 legal-модулів онлайн · оберіть задачу або перейдіть до формату роботи',
      quote:'"Що не підписане — те не написане."',
      procTitle:'cat how_we_work.txt',
      cta:'Не знаєте, з якого модуля почати? Розберемо вашу ситуацію на консультації — і складемо план.',
      ctaBtn:'> записатися_',
      steps:[
        ['ЗАПИТ','Розповідаєте про задачу — коротко і своїми словами.'],
        ['АНАЛІЗ','Розбираємо ризики, документи й контекст вашого бізнесу.'],
        ['РІШЕННЯ','Готуємо документи, заявки, листи — під вас, без шаблонів.'],
        ['СУПРОВІД','Ведемо до результату й лишаємось на зв’язку.']
      ],
      svc:[
        {id:'01',sys:'BRAND.SYS',title:'Твій бренд — твоя власність',items:['Зареєструємо торгову марку або авторське право: офіційно, швидко, з результатом.','Перевіримо унікальність назви, підготуємо відповіді на відмови.','Підтримаємо в колабораціях, запуску нової лінійки чи курсу.'],viz:'tm',
          stages:['ПОШУК','ЗАЯВКА','ЕКСПЕРТИЗА','СВІДОЦТВО'],lbl:'TRACE: ТОРГОВА МАРКА'},
        {id:'02',sys:'BUSINESS.SYS',title:'Бізнес без юридичних дірок',items:['Відкриття ФОП або ТОВ. Все офіційно — із захистом від штрафів і непорозумінь.','Договори з партнерами, клієнтами, командою. Чітко: хто, за що, коли й скільки.','Аудит і оновлення старих документів.'],viz:'tree',
          tree:[['your_business/',''],['├── ФОП | ТОВ','OK'],['├── contracts/',''],['│   ├── partners.doc','OK'],['│   ├── clients.doc','OK'],['│   └── team.doc','OK'],['└── audit.log','UPD']],lbl:'SCAN: СТРУКТУРА'},
        {id:'03',sys:'COPYRIGHT.SYS',title:'Авторське — це гроші',items:['Права на контент, ліцензії, зйомки, подкасти — все оформимо, щоб захистити прибуток.','Умови співпраці з інфлюенсерами, дизайнерами, розробниками.'],viz:'flow',
          nodes:['КОНТЕНТ','ПРАВА','ЛІЦЕНЗІЯ','ДОХІД'],note:'© оформлені права перетворюють контент на актив',lbl:'FLOW: МОНЕТИЗАЦІЯ'},
        {id:'04',sys:'REPUTATION.SYS',title:'Репутація = капітал',items:['Видалення негативу, фейків, маніпуляцій із Google та соцмереж.','Претензії, листи, переговори — все, щоб уникнути суду й стресу.'],viz:'rep',
          rows:['google','instagram','tiktok','threads'],tag:'загрози',lbl:'CLEANUP: ВИДАЧА'},
        {id:'05',sys:'POLICY.SYS',title:'Політика, яка працює',items:['GDPR, політики конфіденційності, угоди користувача: для сайтів і онлайн-продуктів.'],viz:'check',
          checks:['GDPR compliance','Політика конфіденційності','Угода користувача','Cookie-політика','Публічна оферта'],lbl:'CHECKLIST: САЙТ / ПРОДУКТ',wide:true}
      ]
    },
    en:{
      cmd:'ls ./services --visual',
      sub:'5 legal modules online · choose a task or select how you want to work',
      quote:'"What\'s not signed — doesn\'t exist."',
      procTitle:'cat how_we_work.txt',
      cta:'Not sure which module to start with? We\'ll go through your situation in a consultation — and build a plan.',
      ctaBtn:'> book_a_call_',
      steps:[
        ['REQUEST','Tell us about your task — briefly, in your own words.'],
        ['ANALYSIS','We map the risks, documents and context of your business.'],
        ['SOLUTION','We draft documents, filings, letters — tailored, no templates.'],
        ['SUPPORT','We see it through to the result and stay in touch.']
      ],
      svc:[
        {id:'01',sys:'BRAND.SYS',title:'Your brand — your property',items:['We register trademarks or copyrights: officially, quickly, with results.','We\'ll check name uniqueness and prepare responses to refusals.','We\'ll support collaborations, product lines or course launches.'],viz:'tm',
          stages:['SEARCH','FILING','EXAMINATION','CERTIFICATE'],lbl:'TRACE: TRADEMARK'},
        {id:'02',sys:'BUSINESS.SYS',title:'Business without legal holes',items:['FOP or LLC registration. Fully legal — protected from fines and misunderstandings.','Agreements with partners, clients, and team. Clear terms: who, what, when, how much.','Audit and update of old documents.'],viz:'tree',
          tree:[['your_business/',''],['├── FOP | LLC','OK'],['├── contracts/',''],['│   ├── partners.doc','OK'],['│   ├── clients.doc','OK'],['│   └── team.doc','OK'],['└── audit.log','UPD']],lbl:'SCAN: STRUCTURE'},
        {id:'03',sys:'COPYRIGHT.SYS',title:'Copyright means money',items:['Rights for content, licenses, shootings, podcasts — documented to secure your income.','Terms for working with influencers, designers, and developers.'],viz:'flow',
          nodes:['CONTENT','RIGHTS','LICENSE','INCOME'],note:'© documented rights turn content into an asset',lbl:'FLOW: MONETIZATION'},
        {id:'04',sys:'REPUTATION.SYS',title:'Reputation = capital',items:['Removal of negativity, fakes, and manipulations from Google and social networks.','Claims, letters, negotiations — everything to avoid court and stress.'],viz:'rep',
          rows:['google','instagram','tiktok','threads'],tag:'threats',lbl:'CLEANUP: SEARCH RESULTS'},
        {id:'05',sys:'POLICY.SYS',title:'Policy that works',items:['GDPR, privacy policies, user agreements — for websites and digital products.'],viz:'check',
          checks:['GDPR compliance','Privacy policy','Terms of use','Cookie policy','Public offer'],lbl:'CHECKLIST: SITE / PRODUCT',wide:true}
      ]
    }
  };

  // ═══ VISUALIZATIONS ═══
  // each returns {html, run(el)} ; run starts the loop and returns a stop fn
  const timers=[];
  function every(fn,ms){const id=setInterval(fn,ms);timers.push(()=>clearInterval(id));}
  function later(fn,ms){const id=setTimeout(fn,ms);timers.push(()=>clearTimeout(id));}
  function stopAll(){while(timers.length)timers.pop()();}
  const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const pad=(s,n)=>s+' '.repeat(Math.max(0,n-[...s].length));
  const W=18;
  const bar=(p)=>{const f=Math.round(p*W);return '█'.repeat(f)+'<span class="dim">'+'░'.repeat(W-f)+'</span>';};

  const VIZ={
    tm(s){
      const el=document.createElement('div');el.className='viz';
      const render=(k,p)=>{
        let o='<span class="lbl">'+s.lbl+'</span>';
        s.stages.forEach((st,i)=>{
          const mark=i<k?'[✓]':i===k?'[»]':'[ ]';
          const name=i===k?'<span class="hl">'+esc(st)+'</span>':(i<k?esc(st):'<span class="dim">'+esc(st)+'</span>');
          o+=(i<k||i===k?'':'<span class="dim">')+mark+(i<k||i===k?'':'</span>')+' '+name+'\n';
        });
        const tot=Math.min(1,(k+p)/s.stages.length);
        o+='\n'+bar(tot)+' '+String(Math.round(tot*100)).padStart(3)+'%';
        if(k>=s.stages.length) o+='  <span class="hl">® REGISTERED</span>';
        el.innerHTML=o;
      };
      let k=0,p=0;render(0,0);
      if(!REDUCED) every(()=>{p+=0.2;if(p>=1){p=0;k++;}if(k>s.stages.length+1){k=0;p=0;}render(Math.min(k,s.stages.length),k>=s.stages.length?0:p);},260);
      else render(s.stages.length,0);
      return el;
    },
    tree(s){
      const el=document.createElement('div');el.className='viz';
      const width=Math.max(...s.tree.map(r=>[...r[0]].length))+3;
      let o='<span class="lbl">'+s.lbl+'</span>';
      s.tree.forEach((r,i)=>{
        if(!r[1]){o+=esc(r[0])+'\n';return;}
        o+=esc(pad(r[0]+' ',width)).replace(/ (?= *$)/g,'<span class="dim">.</span>')+' <span class="ok" data-i="'+i+'">['+r[1]+']</span>\n';
      });
      el.innerHTML=o.trimEnd();
      const oks=[...el.querySelectorAll('.ok')];
      if(REDUCED){oks.forEach(x=>x.classList.add('on'));return el;}
      let n=0;
      every(()=>{
        if(n<oks.length){oks[n].classList.add('on');n++;}
        else if(n<oks.length+5){n++;}
        else {oks.forEach(x=>x.classList.remove('on'));n=0;}
      },420);
      return el;
    },
    flow(s){
      const el=document.createElement('div');el.className='viz flow';
      let o='<span class="lbl">'+s.lbl+'</span><div class="flow-row">';
      s.nodes.forEach((n,i)=>{o+='<span class="node">'+esc(n)+'</span>';if(i<s.nodes.length-1)o+='<span class="wire"><span class="pulse"></span></span>';});
      o+='</div><div class="flow-note">'+esc(s.note)+'</div>';
      el.innerHTML=o;
      const nodes=[...el.querySelectorAll('.node')],pulses=[...el.querySelectorAll('.pulse')];
      if(REDUCED){nodes.forEach(n=>n.classList.add('hit'));return el;}
      let step=0;const N=nodes.length;
      const tick=()=>{
        nodes.forEach((n,i)=>n.classList.toggle('hit',i===step));
        pulses.forEach(p=>{p.style.transition='none';p.style.opacity=0;p.style.left='0';});
        if(step<N-1){const p=pulses[step];void p.offsetWidth;p.style.transition='left .55s linear';p.style.opacity=1;p.style.left='calc(100% - 7px)';}
        step=(step+1)%N;
      };
      tick();every(tick,700);
      return el;
    },
    rep(s){
      const el=document.createElement('div');el.className='viz';
      const start=s.rows.map((_,i)=>[9,6,7,4][i%4]);
      let cur=start.slice();
      const render=()=>{
        const total=cur.reduce((a,b)=>a+b,0);
        let o='<span class="lbl">'+s.lbl+'</span>';
        s.rows.forEach((r,i)=>{const f=cur[i];o+=pad(r,10)+'█'.repeat(f)+'<span class="dim">'+'░'.repeat(10-f)+'</span> '+String(f).padStart(2)+'\n';});
        o+='\n'+s.tag+': '+(total?String(total).padStart(2):'<span class="hl"> 0 · CLEAN </span>');
        el.innerHTML=o;
      };
      render();
      if(REDUCED){cur=cur.map(()=>0);render();return el;}
      let hold=0;
      every(()=>{
        if(cur.some(v=>v>0)){const live=cur.map((v,i)=>v>0?i:-1).filter(i=>i>=0);const i=live[Math.floor(Math.random()*live.length)];cur[i]--;}
        else if(++hold>8){hold=0;cur=start.slice();}
        render();
      },240);
      return el;
    },
    check(s){
      const el=document.createElement('div');el.className='viz';
      const w=Math.max(...s.checks.map(c=>[...c].length))+2;
      const render=(n)=>{
        let o='<span class="lbl">'+s.lbl+'</span>';
        s.checks.forEach((c,i)=>{
          const done=i<n;
          o+=(done?'[x] ':(i===n?'[<span class="hl">_</span>] ':'<span class="dim">[ ] </span>'))+(done?esc(pad(c,w))+'<span class="dim">··· </span>OK':'<span class="dim">'+esc(c)+'</span>')+'\n';
        });
        o+='\n'+(n>=s.checks.length?'<span class="hl"> STATUS: COMPLIANT </span>':'<span class="dim">checking '+n+'/'+s.checks.length+'…</span>');
        el.innerHTML=o;
      };
      if(REDUCED){render(s.checks.length);return el;}
      let n=0;render(0);
      every(()=>{n++;if(n>s.checks.length+6)n=0;render(Math.min(n,s.checks.length));},520);
      return el;
    }
  };

  // ═══ RENDER ═══
  let lang=YLStorage.getItem('yl_lang')||'ua';
  if(!T[lang])lang='ua';
  const grid=document.getElementById('svc-grid');
  let typeT=null;

  function buildCards(){
    stopAll();grid.innerHTML='';
    T[lang].svc.forEach((s,i)=>{
      const c=document.createElement('article');c.className='svc'+(s.wide?' wide':'');
      c.innerHTML='<div class="svc-head"><span class="id">['+s.id+'] '+s.sys+'</span><span class="st">ONLINE</span></div><div class="svc-body"><h2></h2></div>';
      const body=c.querySelector('.svc-body');
      c.querySelector('h2').textContent=s.title;
      body.appendChild(VIZ[s.viz](s));
      const ul=document.createElement('ul');
      s.items.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
      body.appendChild(ul);
      grid.appendChild(c);
      if(REDUCED)c.classList.add('on');else later(()=>c.classList.add('on'),140*i);
    });
    buildProc();
  }

  function buildProc(){
    const p=document.getElementById('proc');p.innerHTML='';
    T[lang].steps.forEach((s,i)=>{
      const d=document.createElement('div');d.className='step';
      d.innerHTML='<div class="n">0'+(i+1)+' //</div><div class="t"></div><div class="d"></div><div class="bar"><i></i></div>';
      d.querySelector('.t').textContent=s[0];d.querySelector('.d').textContent=s[1];
      p.appendChild(d);
    });
    const steps=[...p.children];
    if(REDUCED){steps.forEach(s=>s.classList.add('done'));return;}
    let k=0;
    const go=()=>{
      steps.forEach((s,i)=>{s.classList.remove('act');s.classList.toggle('done',i<k);});
      if(k<steps.length){const s=steps[k];void s.offsetWidth;s.classList.add('act');k++;}
      else {k=0;steps.forEach(s=>s.classList.remove('done'));}
    };
    go();every(go,2300);
  }

  function applyText(){
    const t=T[lang];
    document.querySelectorAll('.lang-switch button').forEach(b=>b.classList.toggle('active',b.getAttribute('data-l')===lang));
    document.querySelectorAll('[data-ua][data-en]').forEach(el=>el.textContent=el.getAttribute('data-'+lang));
    document.getElementById('quote').textContent=t.quote;
    document.getElementById('proc-title').textContent=t.procTitle;
    document.getElementById('cta-text').textContent=t.cta;
    document.getElementById('cta-btn').textContent=t.ctaBtn;
    document.documentElement.lang=lang==='ua'?'uk':'en';
  }

  function typeCmd(){
    if(typeT)clearTimeout(typeT);
    const el=document.getElementById('cmd-typed'),sub=document.getElementById('sub'),txt=T[lang].cmd;
    el.textContent='';sub.textContent=T[lang].sub;buildCards();
    let i=0;
    const tick=()=>{
      if(i<txt.length){el.textContent+=txt[i++];typeT=setTimeout(tick,REDUCED?0:42);}
      else {sub.textContent=T[lang].sub;}
    };
    tick();
  }

  function setLang(l){lang=l;YLStorage.setItem('yl_lang',l);applyText();typeCmd();}
  applyText();typeCmd();


;

    // Dynamic meta update on lang switch
    (function(){
      function updateMeta(l){
        const tEl=document.querySelector('meta[name="title-'+l+'"]');
        const dEl=document.querySelector('meta[name="desc-'+l+'"]');
        if(!tEl||!dEl)return;
        document.title=tEl.content;
        const set=(sel,v)=>{const e=document.querySelector(sel);if(e)e.setAttribute('content',v);};
        set('meta[name="description"]',dEl.content);
        set('meta[property="og:title"]',tEl.content);
        set('meta[property="og:description"]',dEl.content);
        set('meta[name="twitter:title"]',tEl.content);
        set('meta[name="twitter:description"]',dEl.content);
      }
      const _origSetLang=window.setLang;
      window.setLang=function(l){ if(_origSetLang)_origSetLang(l); updateMeta(l); };
      updateMeta(YLStorage.getItem('yl_lang')||'ua');
    })();
  
// Native links remain usable without JavaScript. Keyboard-accessible language switch.
document.querySelectorAll('button[data-l]').forEach(b=>{b.addEventListener('click',()=>{if(typeof window.setLang==='function')window.setLang(b.dataset.l);else if(typeof setLang==='function')setLang(b.dataset.l);syncLang()});});
function syncLang(){const l=document.documentElement.lang;document.querySelectorAll('button[data-l]').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));}
syncLang();
document.querySelectorAll('a[data-fade]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(typeof goTo==='function'){e.preventDefault();goTo(a.href)}}));
window.addEventListener('pageshow',()=>{const o=document.getElementById('page-overlay');if(o)o.style.opacity='0'});
