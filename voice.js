/* قياس الصوت الفعلي من المايك: نسبة الكلام، تغيّر النبرة (شدة الصوت)، والسكتات */
window.VoiceMeter=(()=>{
 let ctx,timer,db=[];
 function start(stream){
  db=[];if(!stream.getAudioTracks().length)return;
  try{
   ctx=new AudioContext();ctx.resume();
   const an=ctx.createAnalyser();an.fftSize=2048;ctx.createMediaStreamSource(stream).connect(an);
   const buf=new Float32Array(an.fftSize);
   timer=setInterval(()=>{an.getFloatTimeDomainData(buf);let s=0;for(const v of buf)s+=v*v;db.push(20*Math.log10(Math.sqrt(s/buf.length)+1e-8))},100);
  }catch(e){console.warn(e)}
 }
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function analyze(d){
  if(d.length<50)return null;
  const floor=[...d].sort((a,b)=>a-b)[Math.floor(d.length*.1)],th=clamp(floor+10,-55,-35);
  const voiced=d.filter(v=>v>th);if(voiced.length<30)return null; /* أقل من 3 ثوانٍ كلام */
  const mean=voiced.reduce((a,b)=>a+b,0)/voiced.length;
  const sd=Math.sqrt(voiced.reduce((a,b)=>a+(b-mean)**2,0)/voiced.length);
  let run=0,pauses=0;for(const v of d){run=v>th?0:run+1;if(run===25)pauses++}
  const flow=clamp(voiced.length/d.length/.7*100,20,100),vary=clamp(40+sd*9,30,100),calm=clamp(100-pauses/(d.length/600)*12,30,100);
  return{seconds:voiced.length/10,pauses,flow:Math.round(flow),score:Math.round(flow*.4+vary*.35+calm*.25)};
 }
 function stop(){clearInterval(timer);if(ctx){ctx.close();ctx=null}return analyze(db)}
 return{start,stop,analyze};
})();
