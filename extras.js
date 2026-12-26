/* خلفية لوجوهات متحركة + الوضع الفاتح/الداكن + عربي/English */
(()=>{
'use strict';
const root=document.documentElement;
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let theme=get('itq_theme',matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'),lang=get('itq_lang','ar');

const c=document.createElement('canvas');c.id='waves';c.setAttribute('aria-hidden','true');document.body.prepend(c);
const x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let t=0,items=[];
const bubble=new Path2D('M14 8h36a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H30L16 58V48h-2a8 8 0 0 1-8-8V16a8 8 0 0 1 8-8z');
const size=()=>{
 c.width=innerWidth;c.height=innerHeight;
 items=Array.from({length:innerWidth<700?12:26},(_,i)=>({x:Math.random()*c.width,y:Math.random()*c.height,s:.5+Math.random()*1.4,v:.3+Math.random()*.8,f:Math.random()*6,i}));
 if(still)draw();
};
function logo(px,py,scale,rot,alpha,phase){
 x.save();x.translate(px,py);x.rotate(rot);x.scale(scale,scale);x.translate(-32,-32);
 x.globalAlpha=alpha;x.lineWidth=4;x.lineCap='round';x.lineJoin='round';
 x.strokeStyle='#7c5cff';x.stroke(bubble);
 x.strokeStyle='#00b8e6';
 [[20,8],[32,20],[44,11]].forEach(([bx,h],k)=>{const l=h*(.45+.55*Math.abs(Math.sin(t*3+phase+k)));x.beginPath();x.moveTo(bx,28-l/2);x.lineTo(bx,28+l/2);x.stroke()});
 x.restore();
}
function draw(){
 x.clearRect(0,0,c.width,c.height);
 const base=theme==='light'?.26:.32;
 /* لوجو كبير في المنتصف تخرج منه موجات */
 const cx=c.width/2,cy=c.height/2,big=Math.min(c.width,c.height)/130;
 for(let i=0;i<3;i++){const k=(t*.25+i/3)%1;x.globalAlpha=(1-k)*base*.7;x.strokeStyle='#7c5cff';x.lineWidth=2;x.beginPath();x.arc(cx,cy,40+k*Math.max(c.width,c.height)*.6,0,Math.PI*2);x.stroke()}
 logo(cx,cy,big*(1+Math.sin(t*1.5)*.05),Math.sin(t*.6)*.08,base*.35,0);
 items.forEach(p=>{
  p.y-=p.v*2;if(p.y<-60){p.y=c.height+60;p.x=Math.random()*c.width}
  logo(p.x+Math.sin(t+p.f)*35,p.y,p.s,Math.sin(t*.8+p.f)*.35,base*(.6+p.s*.4),p.f);
 });
 x.globalAlpha=1;
}
addEventListener('resize',size);size();
let last=0;
if(!still)(function loop(now=0){if(now-last>32){last=now;t+=.032;draw()}requestAnimationFrame(loop)})();

const EN={
'إتقان الخطابة':'Speech Mastery','الرئيسية':'Home','التقييم الذكي':'Self-check','تقييم AI':'AI review','تماريني':'My drills','التمارين':'Exercises','استوديو الكاميرا':'Camera studio','خطتي':'My plan','المتابعة':'Progress','خروج ⏎':'Sign out','زائر':'Guest',
'إنشاء حسابك':'Create your account','تسجيل الدخول':'Sign in','حساب جديد':'New account','لدي حساب':'I have an account','إنشاء الحساب والدخول فورًا 🚀':'Create account and enter 🚀','دخول ➜':'Sign in','دخول كزائر (بدون حساب)':'Continue as guest','اسمك (مثال: أحمد محمد)':'Your name','كلمة مرور (اختياري — لحماية حسابك)':'Password (optional)','اسمك أو اسم المستخدم':'Name or username','كلمة المرور (اتركها فارغة إن كان حسابك بدون)':'Password (if you set one)',
'تطوير الذات · مهارات العرض والتقديم':'Presentation skills','أتقن فن':'Master the art of','الحديث أمام الجمهور':'public speaking','تحليل آلي لخطابك 🧠':'Analyze my speech 🧠','ابدأ التقييم الذكي ✨':'Start the self-check ✨','جلسة تدريب':'sessions','دقيقة تدريب':'minutes trained','تمرين مكتمل':'drills done','تقييمك العام':'overall score','كيف تعمل المنصة؟':'How it works','ماذا ستتدرب عليه؟':'What you will practise',
'الثقة والتغلب على الرهبة':'Confidence and stage fright','لغة الجسد والحركة':'Body language','نبرة الصوت والإيقاع':'Voice and pace','التواصل البصري':'Eye contact','تنظيم المحتوى والهيكلة':'Content and structure',
'تنفّس 4-7-8 قبل التقديم':'4-7-8 breathing','سلم الثقة المتدرج':'Confidence ladder','وقفة القوة':'Power pose','تمرين المرآة':'Mirror drill','الإيماءة الهادفة':'Purposeful gestures','القراءة بتغيير النبرة':'Read with varied tone','تمرين الوقفات':'Pause drill','قاعدة النقاط الثلاث':'Three-point rule','النظرة قبل الكلمة':'Look before you speak','هيكل PREP':'PREP structure','خريطة الخطاب':'Speech map',
'ابدأ التمرين':'Start drill','ابدأ التمرين ▶':'Start drill ▶','الكل':'All','🏋️ بنك التمارين':'🏋️ Exercise bank','⚡ تحدّي المرتجل 60 ثانية':'⚡ 60-second impromptu','موضوع جديد 🎲':'New topic 🎲','ابدأ المؤقت':'Start timer','أنهيت التمرين — قيّم أدائي ✔':'Done, rate me ✔',
'🤖 التقييم الذكي':'🤖 Self-check','اكتشف مستواي الآن 🚀':'Show my level 🚀','أبدًا':'Never','نادرًا':'Rarely','أحيانًا':'Sometimes','غالبًا':'Often','دائمًا':'Always',
'🧠 تقييم AI حقيقي لخطابك':'🧠 AI speech review','🎙 ابدأ تقييم خطابي':'🎙 Start review','إنهاء وحلّل الآن':'Finish and analyze','القياس المباشر':'Live measures','مدة الخطاب':'duration','كلمة':'words','كلمة/دقيقة':'words/min','حشو':'fillers','حلّل النص 🧠':'Analyze text 🧠','⌨️ التحليل النصي اليدوي':'⌨️ Paste your text',
'🎥 استوديو التدريب':'🎥 Practice studio','تشغيل الكاميرا':'Turn camera on','إيقاف الكاميرا':'Turn camera off','بدء الجلسة':'Start session','إنهاء الجلسة':'End session','لوحة الأداء المباشر':'Live dashboard','مدة الجلسة':'session time','درجة الجسد':'body score','درجة النظر':'gaze score',
'مرتبة من أضعف مهارة، حسب آخر درجاتك.':'Weakest skill first, based on your latest scores.','قيّم خطابي بالكاميرا':'Review me on camera','أجب عن الأسئلة':'Answer the questions','🗓️ خطتك التدريبية (4 أسابيع)':'🗓️ Your 4-week plan','📈 متابعة تقدمك':'📈 Your progress','سجل الجلسات':'Session log','تصفير التقدم':'Reset progress',
'🔒 التمارين':'🔒 Exercises',
'🔒 التمارين تظهر بعد النتيجة':'🔒 Exercises unlock after your result',
'أكمل تقييمك أولًا لتظهر لك النتيجة، وبناءً عليها نفتح لك التمارين ونرشّح لك التمارين الأنسب لنقاط ضعفك.':'Complete your assessment first to see your result; then we unlock exercises and recommend the best ones for your weak spots.',
'تقييم AI الآن 🧠':'AI review now 🧠',
'التقييم الذكي ✨':'Self-check ✨',
'أنهيت التمرين — تقييم فوري وشهادة':'Done — instant rating & certificate',
'عرض وتحميل الشهادة 🏆':'View & download certificate 🏆',
'تم — إغلاق':'Done — close',
};
Object.assign(EN,window.ITQ_EN||{});
const orig=new WeakMap();
function tr(n){
 if(n.nodeType===3){
  const cur=n.nodeValue;let o=orig.get(n);
  if(!o||(cur!==o.ar&&cur!==o.out))o={ar:cur};
  const k=o.ar.trim().replace(/^(\d+\. |💡 )/,''),out=lang==='en'&&EN[k]?o.ar.replace(k,()=>EN[k]):o.ar;
  o.out=out;orig.set(n,o);if(cur!==out)n.nodeValue=out;
 }else if(n.nodeType===1&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)){n.childNodes.forEach(tr)}
 if(n.nodeType===1&&n.placeholder!==undefined){n.dataset.arPh??=n.placeholder;n.placeholder=lang==='en'&&EN[n.dataset.arPh]||n.dataset.arPh}
 if(n.tagName==='TEXTAREA'){n.dataset.arPh??=n.placeholder}
}
const bar=document.createElement('div');bar.id='prefs';bar.innerHTML='<button type="button"></button><button type="button"></button>';document.body.append(bar);
const [bT,bL]=bar.children;
function apply(){
 root.dataset.theme=theme;root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';
 tr(document.body);
 bT.textContent=theme==='dark'?(lang==='ar'?'☀️ فاتح':'☀️ Light'):(lang==='ar'?'🌙 داكن':'🌙 Dark');
 bL.textContent=lang==='ar'?'English':'عربي';
 if(still)draw();
}
bT.onclick=()=>{theme=theme==='dark'?'light':'dark';set('itq_theme',theme);apply()};
bL.onclick=()=>{lang=lang==='ar'?'en':'ar';set('itq_lang',lang);apply()};
apply();
new MutationObserver(ms=>ms.forEach(m=>{if(bar.contains(m.target))return;m.type==='characterData'?tr(m.target):m.addedNodes.forEach(tr)})).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
