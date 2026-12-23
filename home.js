(() => {
  const heading=document.getElementById('greeting-text');
  const staticText=document.querySelector('.greeting-static');
  const typed=document.querySelector('.greeting-animated');
  const question=document.getElementById('question');
  const response=document.getElementById('response');
  const box=document.querySelector('.term-box');
  const overlay=document.getElementById('page-overlay');
  const yes=document.getElementById('btn-yes');
  const no=document.getElementById('btn-no');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
  if(!reduced){
    const greeting=Array.from(staticText.textContent);
    heading.classList.add('is-typing');
    question.style.opacity='0';
    question.style.visibility='hidden';
    let i=0;
    function tick(){
      typed.textContent=greeting.slice(0,++i).join('');
      if(i<greeting.length) setTimeout(tick,42);
      else setTimeout(()=>{
        heading.classList.remove('is-typing');
        question.style.visibility='visible';
        question.style.opacity='1';
      },180);
    }
    tick();
  }
  let leaving=false;
  yes.addEventListener('click',e=>{
    if(reduced||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();
    if(leaving)return;
    leaving=true;
    overlay.style.opacity='1';
    const destination=yes.href;
    setTimeout(()=>location.assign(destination),255);
  });
  window.addEventListener('pageshow',()=>{
    leaving=false;
    overlay.style.opacity='0';
  });
  let declined=false;
  no.addEventListener('click',()=>{
    if(declined)return;
    declined=true;
    question.style.opacity='0';
    question.style.pointerEvents='none';
    const reveal=()=>{
      question.style.display='none';
      response.style.display='block';
      box.classList.add('show-response');
      requestAnimationFrame(()=>{
        response.style.opacity='1';
        response.focus({preventScroll:true});
      });
    };
    if(reduced)reveal();else setTimeout(reveal,280);
  });
})();
