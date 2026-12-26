/* ITQAN progression layer: XP, levels, streak and daily practice. */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s);
 const safe=(fn)=>{try{return fn()}catch(_){return null}};
 const today=()=>new Date().toISOString().slice(0,10);
 const fresh=()=>({xp:0,streak:0,lastDay:'',claimed:{},badges:[]});
 let user=null,data=fresh();
 const key=()=> 'itqan_progress_v1_'+(user||'guest').replace(/[^\w\u0600-\u06FF-]/g,'_').slice(0,48);
 const load=()=>{const raw=safe(()=>localStorage.getItem(key()));if(raw){try{const x=JSON.parse(raw);data={...data,...x}}catch(_){}}};
 const persist=()=>safe(()=>localStorage.setItem(key(),JSON.stringify(data)));
 const level=x=>Math.floor(Math.sqrt(Math.max(0,x)/100))+1;
 const floorXp=l=>(l-1)*(l-1)*100;
 const nextXp=l=>l*l*100;
 const toast=(msg)=>{let t=$('#levelToast');if(!t){t=document.createElement('div');t.id='levelToast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)};
 const updateStreak=()=>{const d=today();if(data.lastDay===d)return;if(data.lastDay){const prev=new Date(data.lastDay+'T00:00:00');const cur=new Date(d+'T00:00:00');const diff=Math.round((cur-prev)/86400000);data.streak=diff===1?data.streak+1:1}else data.streak=1;data.lastDay=d};
 const render=()=>{
  const host=$('#view-home');if(!host)return;
  let panel=$('#levelPanel');if(!panel){panel=document.createElement('div');panel.id='levelPanel';const stats=host.querySelector('.g4');if(stats)stats.insertAdjacentElement('afterend',panel);else host.prepend(panel)}
  const lv=level(data.xp),base=floorXp(lv),next=nextXp(lv),pct=Math.max(0,Math.min(100,(data.xp-base)/(next-base)*100));
  const badges=data.badges.length?data.badges.map(b=>`<span class="achievement-badge">${b}</span>`).join(''):'<span class="mut">ابدأ التدريب لفتح أول شارة</span>';
  const done=data.claimed['imp_'+today()];
  panel.innerHTML=`<section class="level-card"><div class="level-top"><div><div class="mut">مستواك الحالي</div><div class="level-number">المستوى ${lv}</div></div><div style="text-align:left"><div class="level-number">${data.xp} XP</div><div class="mut">🔥 ${data.streak} يوم متواصل</div></div></div><div class="xp-track"><i style="width:${pct}%"></i></div><div class="level-meta"><span>${data.xp-base} نقطة داخل المستوى</span><span>التالي: ${next} XP</span></div><div class="badge-row">${badges}</div></section><section class="daily-card"><div><span class="tag">تحدي اليوم</span><h3 style="margin-top:9px">🎤 دقيقة واحدة بثقة</h3><p>اختر موضوعًا من تحدي المرتجل، تحدث لمدة 60 ثانية، ثم قيّم أداءك لتحصل على 30 XP مرة واحدة يوميًا.</p></div><button class="btn" ${done?'disabled':''} id="dailyChallenge">${done?'تم إنجاز تحدي اليوم ✓':'ابدأ تحدي اليوم ←'}</button></section>`;
  const b=$('#dailyChallenge');if(b)b.addEventListener('click',()=>{if(typeof window.go==='function'&&typeof window.impNew==='function'){window.go('exer');window.impNew();if(typeof window.impStart==='function')window.impStart()}else toast('افتح قسم التمارين لبدء التحدي')});
 };
 const award=(points,reason)=>{const before=level(data.xp);updateStreak();data.xp+=points;const after=level(data.xp);const earned=[];if(after>before){earned.push('🚀 مستوى '+after);toast('ترقية رائعة! وصلت إلى المستوى '+after)}if(data.xp>=100&&!data.badges.includes('🌱 بداية قوية')){data.badges.push('🌱 بداية قوية');earned.push('🌱 بداية قوية')}if(data.xp>=500&&!data.badges.includes('⚡ متدرّب ملتزم')){data.badges.push('⚡ متدرّب ملتزم');earned.push('⚡ متدرّب ملتزم')}if(data.xp>=1200&&!data.badges.includes('🏆 صانع الأثر')){data.badges.push('🏆 صانع الأثر');earned.push('🏆 صانع الأثر')}persist();render();if(reason&&!earned.length)toast('+'+points+' XP — '+reason)};
 const syncUser=()=>{const name=CUR==='guest'?'زائر':(CUR||'guest');if(name!==user){user=name;data=fresh();load()}render()};
 /* النقاط تُمنح عند حفظ التقييم، ومرة واحدة يوميًا لكل نشاط */
 const once=(k,p,r)=>{const id=k+'_'+today();if(data.claimed[id])return false;data.claimed[id]=true;award(p,r);return true};
 const on=(n,fn)=>document.addEventListener('sd:'+n,e=>fn(e.detail));
 on('home',syncUser);
 on('login',syncUser);
 on('graded',()=>once('grade',25,'إكمال التقييم'));
 on('evalSaved',({id})=>id==='imp'?once('imp',30,'تحدي اليوم'):once('ex_'+id,20,'إكمال تمرين'));
 on('reset',()=>{data=fresh();persist();render()});
 syncUser();
})();
