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

  const texts={
    ua:`ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ
yourlegist.com | Оновлено: 27 травня 2025

═══════════════════════════════════════

1. ВИЗНАЧЕННЯ ТЕРМІНІВ

1.1. Персональні дані — відомості про фізичну особу, яка ідентифікована або може бути ідентифікована.
1.2. Суб'єкт персональних даних — фізична особа (користувач), дані якої обробляються.
1.3. Контролер — ФОП Бондаренко Ксенія Геннадіївна, РНОКПП [не публікується].

═══════════════════════════════════════

2. ЗАГАЛЬНІ ПОЛОЖЕННЯ

2.1. Ця Політика застосовується до всіх персональних даних, що збираються через Сайт.
2.2. Ми обробляємо дані у суворій відповідності до GDPR та законодавства України.
2.3. Використовуючи Сайт і надаючи дані через форму, ви погоджуєтеся з цією Політикою.
2.8. Cookies: Сайт не використовує cookies для персоналізації чи реклами.
2.9. Сайт не інтегрований з «Дія» та не приймає платежів.

═══════════════════════════════════════

3. МЕТА ЗБОРУ ДАНИХ

Через контактну форму ми отримуємо:
  — ім'я;
  — контакт для зв'язку (Telegram або інша платформа);
  — короткий опис звернення.

Дані використовуються виключно для відповіді на запит і надання юридичних послуг.

═══════════════════════════════════════

4. ПРАВОВІ ПІДСТАВИ

  — Ваша згода (заповнення форми).
  — Необхідність для надання послуг.
  — Виконання законодавчих обов'язків.

═══════════════════════════════════════

5. СТРОК ЗБЕРІГАННЯ

Дані зберігаються не довше, ніж потрібно для виконання мети або вимог закону. Після — видаляються або знеособлюються.

═══════════════════════════════════════

6. ВАШІ ПРАВА

  — знати, які дані зберігаються;
  — отримати копію своїх даних;
  — вимагати виправлення або видалення;
  — відкликати згоду;
  — подати скаргу до Уповноваженого ВР з прав людини.

Відповідь на запит — протягом 30 днів.

═══════════════════════════════════════

7. ПЕРЕДАЧА ТРЕТІМ ОСОБАМ

Дані не продаються. Передача можлива лише:
  — за вашою згодою;
  — через Formspree (технічна передача форми);
  — на вимогу закону.

═══════════════════════════════════════

8. БЕЗПЕКА

  — HTTPS-шифрування.
  — Обмежений доступ до даних.
  — Регулярний контроль і резервне копіювання.

═══════════════════════════════════════

9. КОНТАКТИ

Email: info@yourlegist.com
Або через контактну форму на Сайті.`,
    en:`PRIVACY POLICY
yourlegist.com | Last updated: May 27, 2025

═══════════════════════════════════════

1. DEFINITIONS

1.1. Personal data — information about a person who is identified or can be identified.
1.2. Data subject — a natural person (user) whose data is processed.
1.3. Controller — Sole Proprietor Kseniia Bondarenko, Tax ID [не публікується].

═══════════════════════════════════════

2. GENERAL PROVISIONS

2.1. This Policy applies to all personal data collected via the Website.
2.2. We process data in strict compliance with GDPR and Ukrainian law.
2.3. By using the Website and submitting data, you agree to this Policy.
2.8. Cookies: The Website does not use cookies for personalization or advertising.
2.9. The Website is not integrated with state systems and does not process payments.

═══════════════════════════════════════

3. PURPOSE OF DATA COLLECTION

Via the contact form, we collect:
  — name;
  — contact details (Telegram or other platform);
  — brief description of your request.

Data is used solely to respond to your inquiry and provide legal services.

═══════════════════════════════════════

4. LEGAL GROUNDS

  — Your consent (form submission).
  — Necessity to provide services.
  — Legal compliance obligations.

═══════════════════════════════════════

5. RETENTION PERIOD

Data is retained no longer than required for its purpose or legal obligations. After that — deleted or anonymized.

═══════════════════════════════════════

6. YOUR RIGHTS

  — know what data is stored;
  — receive a copy of your data;
  — request correction or deletion;
  — withdraw consent;
  — file a complaint with the Ukrainian Ombudsman.

Response to requests within 30 days.

═══════════════════════════════════════

7. THIRD-PARTY TRANSFERS

Data is never sold. Transfer is only possible:
  — with your consent;
  — via Formspree (technical form relay);
  — as required by law.

═══════════════════════════════════════

8. SECURITY

  — HTTPS encryption.
  — Restricted data access.
  — Regular monitoring and backups.

═══════════════════════════════════════

9. CONTACT

Email: info@yourlegist.com
Or via the contact form on the Website.`
  };
  const quotes={ua:'"Що не підписане — те не написане."',en:'"What\'s not signed — doesn\'t exist."'};
  let lang=YLStorage.getItem('yl_lang')||'ua';
  let idx=0,timer=null;
  const out=document.getElementById('output'),caret=document.getElementById('caret'),qel=document.getElementById('quote');
  function applyLangUI(l){document.querySelectorAll('.lang-switch button').forEach(b=>b.classList.toggle('active',b.getAttribute('data-l')===l));document.querySelectorAll('.footer-text').forEach(el=>el.textContent=el.getAttribute('data-'+l));document.querySelectorAll('.nav-link').forEach(el=>el.textContent=el.getAttribute('data-'+l));}
  function typeFrom(s){if(timer)clearTimeout(timer);const original=texts[lang]||texts.ua;const split=original.indexOf('\n');document.getElementById('output-heading').textContent=original.slice(0,split);out.textContent=original.slice(split+1).replace(/^\n+/,'');idx=original.length;caret.style.display='none';}
  function setLang(l){const p=idx;lang=l;YLStorage.setItem('yl_lang',l);applyLangUI(l);qel.textContent=quotes[l];typeFrom(Math.min(p,texts[l].length));}
  applyLangUI(lang);qel.textContent=quotes[lang];typeFrom(0);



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
