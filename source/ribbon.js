// There is one clock. Reading, playback and touch all use the document position.
let rolling=false,rollFrame=0,departFrame=-1;
function updateDeparture(){
 if(reduced.matches)return;
 const el=$('#depart'),r=el.getBoundingClientRect();
 if(r.bottom<0||r.top>H)return;
 const frame=round(42*clamp((H-r.top)/(H+r.height)));
 if(frame!==departFrame){departFrame=frame;crossing(el,frame/42)}
}
function bindPace(){
 const button=$('#pace');
 let last=0,leg=null;
 function label(){
  button.querySelector('span').textContent=rolling?'Pause':'Play';
  button.title=rolling?'Pause here':'Play from here. Scroll or touch to pause.';
  button.querySelector('path').setAttribute('d',rolling?'M2 1H6V15H2Z M10 1H14V15H10Z':'M3 1L15 8L3 15Z')
 }
 function stop(keepPlace=false){
  if(!keepPlace)leg=null;
  if(!rolling)return;
  rolling=false;cancelAnimationFrame(rollFrame);label()
 }
 function makeLeg(){
  const from=scrollY,street=startPosition();
  let to,travel,hold=0,stop=0;
  if(from<street-2){
   // Keep whole paragraphs together. A shorter viewport gets more stops.
   const lines=[...introduction.querySelectorAll('.leadIn>*,#roadTitle,.pitch,#duet button,#fitResult,#vigil,#definitionTitle,.prose p,#five h2,#continuous,.sourceNote,#clauses li,#testTitle,#tide,#where,.questions p,.caveat,#joinJo')];
   let words=0;to=street;
   for(const el of lines){
    const box=el.getBoundingClientRect();
    if(box.bottom<H*.11)continue;
    if(box.bottom>H*.95){
     to=min(street,from+max(H*.32,min(H*.79,box.top-H*.13)));
     break
    }
    words+=el.innerText.trim().split(/\s+/).length
   }
   hold=from<10?2700:clamp(300*words,2000,28500);
   travel=clamp((to-from)/H*2750,1000,2900)
  }else{
   const position=.5+(from-street)/unit,near=round(position*2)/2;
   const settled=abs(near-position)<.012;
   if(settled){
    if(near===18)return null;
    if(Number.isInteger(near)){
     hold=clamp(300*($('#bench')?.innerText.trim().split(/\s+/).length||30),6800,26000);
     stop=near;
     if(stop===16&&!S.edit)hold=max(4200,100*(270-S.film)+1100)
    }else hold=6300
   }
   const next=settled?near+.5:Math.ceil(position*2)/2;
   to=street+(min(next,18)-.5)*unit;
   travel=max(450,(to-from)/unit*(Number.isInteger(next)?3400:5400))
  }
  return {from,to,hold,stop,filmStart:S.film,travel:reduced.matches?1:travel,elapsed:0,offset:stop?$('#bench')?.scrollTop||0:0}
 }
 function advance(time){
  if(!rolling)return;
  if(!leg){if(raf){cancelAnimationFrame(raf);render()}leg=makeLeg()}
  if(!leg){stop();return}
  const dt=clamp(time-last,0,125);last=time;
  leg.elapsed+=dt;
  if(leg.elapsed<leg.hold){
   if(leg.stop){
    const panel=$('#bench');
    if(leg.stop===16&&!S.edit){
     const n=min(270,leg.filmStart+floor(leg.elapsed/100));
     if(n!==S.film&&(!reduced.matches||lineWords(n/10)[0]!==lineWords(S.film/10)[0]||n===270))playLine(n)
    }
    if(panel&&panel.scrollHeight>panel.clientHeight+1){
     const t=clamp((leg.elapsed/leg.hold-.24)/.61);
     panel.scrollTop=mix(leg.offset,panel.scrollHeight-panel.clientHeight,reduced.matches?round(t):t)
    }
   }
  }else{
   const q=clamp((leg.elapsed-leg.hold)/leg.travel);
   window.scrollTo({top:mix(leg.from,leg.to,q*q*(3-2*q)),behavior:'instant'});
   if(q===1)leg=null
  }
  rollFrame=requestAnimationFrame(advance)
 }
 function toggle(){
  if(rolling){stop(true);return}
  if(!bookPanel.hidden||mapOn||directory.open||phoneView.open)return;
  if(scrollY>=startPosition()+17.5*unit-2){leg=null;go(0,true)}
  rolling=true;last=performance.now();label();rollFrame=requestAnimationFrame(advance)
 }
 button.onclick=toggle;
 for(const name of ['pointerdown','touchstart','wheel','focusin','input','click']){
  addEventListener(name,e=>{if(name==='wheel'||!button.contains(e.target))stop()},{passive:true,capture:true})
 }
 addEventListener('keydown',e=>{
  if(e.code==='Space'&&e.target===document.body&&!e.repeat){
   e.preventDefault();toggle()
  }else if(!button.contains(e.target)||!['Enter',' '].includes(e.key))stop()
 },true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(true)});
 addEventListener('resize',()=>{leg=null});
 addEventListener('hashchange',()=>stop())
}
