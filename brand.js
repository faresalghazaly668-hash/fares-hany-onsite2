/* اللوجو + افتتاحية هادئة + حركة مريحة وطويلة للوجو والكلمة والخلفية */
(()=>{
const p=(d,c,cls='')=>`<path class="${cls}" stroke="${c}" d="${d}"/>`;
const mark=`<svg class="mk-logo" viewBox="0 0 64 64" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;opacity:1;visibility:visible">${p('M14 8h36a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H30L16 58V48h-2a8 8 0 0 1-8-8V16a8 8 0 0 1 8-8z','#7c5cff','logo-bubble')}${p('M20 24v8','#00b8e6','bar-s')}${p('M32 18v20','#00b8e6','bar-s')}${p('M44 23v10','#00b8e6','bar-s')}</svg>`;

function applyLogos(){
 document.querySelectorAll('.logo,.alogo').forEach(e=>{
  if(!e.querySelector('.mk-logo')){
   e.innerHTML=mark+'<span>صَدَاك</span>';
  }
 });
}
window.applySadakLogos=applyLogos;

let burstTimer=null,burstHideTimer=null;
function sadakBurst(label='صَدَاك'){
 clearTimeout(burstTimer);clearTimeout(burstHideTimer);
 document.getElementById('sadakBurst')?.remove();
 const en=document.documentElement.lang==='en';
 const el=document.createElement('div');
 el.id='sadakBurst';
 el.setAttribute('aria-hidden','true');
 el.innerHTML=`<div class="burst-bg"></div><div class="burst-stage"><span class="burst-ring"></span><span class="burst-ring"></span>${mark}</div><div class="burst-title">${en?'Sadak':'صَدَاك'}</div><div class="burst-sub"></div>`;
 el.querySelector('.burst-sub').textContent=label;
 document.body.append(el);
 requestAnimationFrame(()=>el.classList.add('show'));
 burstHideTimer=setTimeout(()=>el.classList.remove('show'),2950);
 burstTimer=setTimeout(()=>el.remove(),3450);
}
window.sadakBurst=sadakBurst;

let timer;
function intro(){
 document.getElementById('splash')?.remove();clearTimeout(timer);
 const s=document.createElement('div');s.id='splash';s.innerHTML=mark+'<b>صَدَاك</b><span>صوتك يترك أثرًا</span>';document.body.append(s);
 const end=()=>{s.classList.add('out');setTimeout(()=>s.remove(),450)};
 s.onclick=end;timer=setTimeout(end,2400);
}

let firstBoot=true;
document.addEventListener('sd:login',()=>{
 applyLogos();
 if(firstBoot){
  firstBoot=false;
  intro();
  return;
 }
 document.getElementById('splash')?.remove();
 sadakBurst(document.documentElement.lang==='en'?'Welcome back':'أهلاً بك في صَدَاك');
});
document.addEventListener('sd:evalSaved',e=>{
 const d=e&&e.detail||{};
 const msg=d.title?`تم إتمام المهمة: ${d.title}${d.sc!=null?' ('+d.sc+'/100)':''}`:'تم إتمام المهمة بنجاح ✓';
 const hasCert=(d.sc==null || d.sc>=60);
 clearTimeout(burstTimer);clearTimeout(burstHideTimer);
 document.getElementById('sadakBurst')?.remove();
 const en=document.documentElement.lang==='en';
 const el=document.createElement('div');
 el.id='sadakBurst';
 el.setAttribute('aria-hidden','true');
 el.innerHTML=`<div class="burst-bg"></div><div class="burst-stage"><span class="burst-ring"></span><span class="burst-ring"></span>${mark}</div><div class="burst-title">${en?'Sadak':'صَدَاك'}</div><div class="burst-sub"></div>`;
 el.querySelector('.burst-sub').textContent=d.title?`إتمام تمرين: ${d.title}`:'أحسنت! إنجاز جديد';
 document.body.append(el);
 requestAnimationFrame(()=>el.classList.add('show'));
 burstHideTimer=setTimeout(()=>el.classList.remove('show'),2600);
 burstTimer=setTimeout(()=>{
  el.remove();
  if(hasCert){
   document.dispatchEvent(new CustomEvent('sd:afterLogoCert',{detail:{...d,msg}}));
  }else{
   document.dispatchEvent(new CustomEvent('sd:afterLogoDoneMsg',{detail:{...d,msg}}));
  }
 }, 3050);
});
document.addEventListener('sd:camDone',()=>sadakBurst('إتمام جلسة الكاميرا'));
document.addEventListener('sd:aiDone',e=>{
 const d=e&&e.detail||{};
 if(!d.silent)sadakBurst('اكتمال تحليل الخطاب');
});
document.addEventListener('sd:graded',()=>sadakBurst('اكتمال التقييم'));

if(document.readyState==='loading'){
 document.addEventListener('DOMContentLoaded',()=>{applyLogos();intro()});
}else{
 applyLogos();intro();
}
})();
