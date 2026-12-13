const world=$('#world'), ctx=world.getContext('2d',{alpha:false}), reduced=matchMedia('(prefers-reduced-motion:reduce)');
let W=0,H=0,D=1,unit,raf=0,room=0,fromMap=0,mapTime=0,cam,fly=null,scene,zoomCache=0,stamp=0,current=0;
const screen=$('#inside'),cap=$('#caption'),cover=$('#cover'),labels=$('#labels'),step=$('#step'),legend=$('#mapLegend');
let mapOn=false,oldScroll=0,manualScroll=0;
const num=i=>String(i).padStart(2,'0');
const ease=(t,a,b)=>ramp(t,a,b);
const routePos=()=>clamp(scrollY/unit,0,18);
const partial=(i,p)=>{const t=ease(p,.13,.64);return sectionPoint(i,t)};
const districtLinks=[
 'The road to the harbor','A day becomes a mark.','Can you see a motive in a gesture?','What else could the person be doing?','Which side must change?','What can a pin prove?','Which way does the fit run?','What would prove you wrong?','Does a blank mean a missed day?','Whose words did you hear?','How many witnesses are there?','When does an answer become advice?','Who must move the chairs?','Whose clock decides?','Does a trace promise a way back?','Did the picture finish the job?','Who gave away the answer?','Who chose this route?','What did the map leave out?'];
function resize(){
 W=world.clientWidth;H=world.clientHeight;D=min(devicePixelRatio||1,2,2900/W);world.width=W*D;world.height=H*D;
 const old=unit,progress=old?scrollY/old:0;unit=max(760,H*1.86);
 $('#distance').style.height=18*unit+innerHeight+'px';
 if(old&&abs(old-unit)>1)window.scrollTo(0,progress*unit);
 const tile=plate(230,230,1,()=>{
  seed=33;const t=c.createImageData(230,230);
  for(let i=0;i<t.data.length;i+=4){t.data[i]=81;t.data[i+1]=42;t.data[i+2]=17;t.data[i+3]=rand()**6*43+rand()**15*18}
  c.putImageData(t,0,0)
 });
 $('#grain').style.backgroundImage='url('+tile.toDataURL()+')';
 zoomCache=0;fly=null;tick();if(room)requestAnimationFrame(fitRoom)
}
function locate(i){
 if(i===0)return [975,485];
 const [x,y]=cityPath[i];return [x,y-34]
}
function measure(i,Z,aperture,t,part){
 const [x,y]=locate(i);
 return {i,u:x,v:y,z:Z,open:aperture,hero:0,t,part}
}
function overview(){return {u:PW*.5,v:PH*.5+(W<=H?H*.165/(W/PW):0),z:min(W/PW,H*(W<=H?.51:.81)/PH),open:0,hero:0,i:0,t:0,part:0}}
function project(pos){
 const n=max(1,Math.ceil(pos)),f=pos-n+1,first=n===1;
 let intro=first?1-ease(f,.015,.32):0;
 const start=first?0:1-ease(f,.088,.29),finish=ease(f,.56,.855);
 const i=(f<.4&&!first)?n-1:n;
 const [x,y]=partial(n,f);
 const walkScale=min(W/390,H/349,3.6);
 const heroScale=max(W/1820,min(H*.00064,W/722));
 const heroY=PH-H*.486/heroScale+H*.028/heroScale;
 const bright=first?ease(f,.03,.38):1;
 let sx=mix(979,x,bright),sy=mix(heroY,y-(H*.07)/walkScale,bright);
 if(first)sy=mix(PH-H*.512/heroScale,y-(H*.07)/walkScale,bright);
 let z=mix(heroScale,walkScale,bright),r=start+finish;
 const [u,v]=locate(i);
 let angle=first?1-ease(f,.03,.37):0;
 const endZoom=min(W/29,H/39);
 z=z*Math.pow(max(1.01,endZoom/z),r);
 return {i,u:mix(sx,u,1-(1-r)**3),v:mix(sy,v,1-(1-r)**3),z,open:r,hero:intro,t:ease(f,.13,.64),part:n,first:angle}
}
function cameraMix(a,b,t){
 const k={...a};for(let key of ['u','v','hero','first','open'])k[key]=mix(a[key]||0,b[key]||0,t);
 k.z=a.z*Math.pow(b.z/a.z,t);
 // Pull clear of the door before moving across the plan.
 const travel=ramp(t,0,.4);
 k.open=a.open*(1-travel);
 k.u=mix(a.u,b.u,t*t);k.v=mix(a.v,b.v,t*t);
 return k
}
function render(ts=performance.now()){
 raf=0;
 let pos=routePos(),base=project(pos);
 if(reduced.matches)base=project(round(pos));
 let mixMap=mapOn?1:0;
 if(fly){
  let progress=clamp((ts-fly.at)/fly.ms);
  mixMap=fly.reverse?1-smooth(progress):smooth(progress);
  if(progress>=1)fly=null;else tick()
 }
 let K=mixMap?cameraMix(base,overview(),mixMap):base;
 cam=K;
 let {i,u,v,z,open,hero,t,part}=K;
 const [dx,dy]=locate(i);
 const ax=W*.5+(dx-u)*z,ay=H*.5+(dy-v)*z;
 const reveal=ramp(open,.38,.96);
 const rx=mix(29*z,W,reveal),ry=mix(39*z,H,reveal);
 c=ctx;c.setTransform(D,0,0,D,0,0);c.lineCap=c.lineJoin='round';
 box(0,0,W,H,paper);
 if(open<.999){
  c.save();c.translate(W/2-u*z,H/2-v*z);c.scale(z,z);
  c.drawImage(chart,0,0,PW,PH);
  if(K.first>0&&PH< v+H/(2*z)){
    c.save();c.translate(0,PH*2);c.scale(1,-1);c.drawImage(chart,0,0,PW,PH);end()
  }
  for(let j=1;j<=18;j++){
    let k=K.first>.6?1:j<part?1:j>part?0:t;
    if(mixMap)k=j<=round(pos)?1:0;
    streetLine(j,1,paper,max(7,3/z));
    if(k<1){c.setLineDash([5/z,5/z]);streetLine(j,1,teal,max(2,1.45/z));c.setLineDash([])}
    if(k>0)streetLine(j,k,red,max(3.5,min(8,2.8/z)));
    if(j===4&&state.detour===0){
     const [a,b]=sectionPoint(4,.56);
     line(a-5,b+4,a+5,b-4,rust,max(2,1.2/z));line(a+5,b+4,a-5,b-4,rust,max(2,1.2/z))
    }
    if(j===4&&state.detour===2){for(let d=0;d<3;d++){let [a,b]=sectionPoint(4,.55+.03*d);line(a,b-5,a+2,b+5,ink,1)}}
  }
  // At street level the façades replace the low-resolution plan at identical coordinates.
  if(z>2.12){
   for(let j=1;j<=18;j++){
    let [X,Y]=cityPath[j];if(abs(X-u)>W/z*.5+145||Y<v-H/z*.5||Y>v+H/z*.5+265)continue;
    if(!facades[j])facades[j]=plate(310,245,4,()=>{seed=j*123;c.translate(155,240);landmark(0,0,j)});
    c.drawImage(facades[j],X-155,Y-240,310,245)
   }
  }
  // The walk to each door is part of the same line.
  if(mixMap<.99&&K.first<.75){
   let [px,py]=sectionPoint(part,t);
   let enter=ramp(pos-part+1,.6,.734),exit=1-ramp(pos-part+1,.17,.28);
   if(part===1)exit=0;
   py-=14*(enter+exit);c.save();c.globalAlpha=(1-mixMap)*(1-ramp(open,.3,.58))*(1-ramp(K.first,.28,.75));c.translate(px,py);
   let dir=cityPath[part][0]<cityPath[part-1][0]?-1:1;c.scale(dir,1);
   walker(0,0,t*46+exit*5-enter*4,.52,red);end();
  }
  end();
  feather(K.first||0,mixMap);
 }
 if(open>.22&&i>0){
  c.save();c.translate(ax,ay);c.scale(rx/W,ry/H);
  let f=ramp(open,.22,.44);c.globalAlpha=f;
  c.drawImage(interior(i),-W/2,-H/2,W,H);end()
 }
 if(i&&open>.22&&room!==i){room=i;ghost=null;present(i)}
 const canUse=open>.84&&bookPanel.hidden&&!mapOn&&!fly;
 screen.style.transform='translate3d('+(ax-W/2)+'px,'+(ay-H/2)+'px,0) scale('+(rx/W)+','+(ry/H)+')';
 screen.style.opacity=ramp(open,.36,.72);screen.inert=!canUse;
 screen.style.visibility=open>.3?'visible':'hidden';
 cover.style.opacity=hero;cover.hidden=hero<.01;
 $('#begin').hidden=hero<.38;$('#home').style.visibility=hero>.5?'hidden':'visible';
 let caption=(1-ramp(open,.04,.49))*(1-ramp(hero,0,.6))*(1-mixMap);
 if(cap.dataset.i!=part||cap.dataset.case!=S.case||cap.dataset.pin!=S.j){
  cap.dataset.case=S.case;cap.dataset.pin=S.j;
  cap.dataset.i=part;cap.querySelector('small').textContent=num(part)+'  /  '+STOPS[part-1].site;const chosen=screens[S.case],item=chosen.parts[S.j][1];
  cap.querySelector('p').textContent=({5:'What does '+screens[S.case].product+' show?',6:'Can the same mark teach a habit?',7:'What would prove you wrong?',9:'What did the person see in '+chosen.product+'?',10:'When does a chorus sound like proof?',11:'Did the assistant learn anything new?',14:'Can yesterday’s walk get you across today?',15:'What has to move first?',18:'Who changes when the mark is wrong?'})[part]||districtLinks[part]
 }
 cap.style.opacity=caption;
 let n=canUse?i:part;current=n;
 $('#building').textContent=num(n)+'  ·  '+STOPS[n-1].site;
 step.hidden=mapOn||hero>.4||!!fly;$('#next').textContent=n===18?'↺':'→';
 $('#next').setAttribute('aria-label',n===18?'Return to the waterfront':'Next building');
 $('#prev').setAttribute('aria-label',n===1?'Return to the waterfront':'Previous building');
 $('#overview span').textContent=mapOn?'Close':'City';
 $('#overview').setAttribute('aria-expanded',String(mapOn));
 showLabels(K,mixMap);legend.hidden=!mapOn||!!fly;
 if(mapOn&&!fly)$('#home').style.visibility='visible';if(!bookPanel.hidden)screen.inert=true
}
function feather(hero,m){
 if(m>.98)return;
 let h=hero>.01?mix(H*.29,H*.56,hero):H*.295;
 let g=c.createLinearGradient(0,0,0,h);
 g.addColorStop(0,paper);g.addColorStop(.44+hero*.18,paper+'fb');g.addColorStop(1,'#fff1d900');
 c.save();c.globalAlpha=1-m;box(0,0,W,h,g);
 if(!hero){let b=c.createLinearGradient(0,H-85,0,H);b.addColorStop(0,'#fff1d900');b.addColorStop(.9,paper);box(0,H-85,W,85,b)}
 end()
}
const facades={},buttons=[];
function showLabels(K,m){
 buttons.forEach((b,j)=>{
  let [x,y]=locate(j+1);x=W/2+(x-K.u)*K.z;y=H/2+(y-K.v)*K.z;
  if(m>.95)y+=30*K.z;
  let on=(m>.98||(!mapOn&&K.open<.2&&K.hero<.05&&K.first<.35))&&x>10&&x<W-10&&y>H*.21&&y<H-46;
  if(m>.98)on=true;b.hidden=!on;
  if(on){
   b.classList.toggle('here',mapOn?j+1===round(routePos()):j+1===K.part);
   b.style.left=x+'px';b.style.top=y+'px'
  }
 })
}
function interior(i){
 if(zoomCache===i)return scene;
 zoomCache=i;
 scene=plate(W,H,D,()=>{
  seed=178*i;
  box(0,0,W,H,deep);
  const w=clamp(W*.027,7,43),r=min(H*.12,W*.21);
  let g=c.createLinearGradient(0,0,W,0);
  g.addColorStop(0,'#cbaf78');g.addColorStop(.12,paper);g.addColorStop(.87,paper);g.addColorStop(1,'#d0af79');
  box(w*.32,5,W-w*.64,H-10,g);
  const [cx,cy]=cityPath[i];
  const q=min(W/575,H/418);
  c.save();c.beginPath();c.rect(w,5,W-2*w,H-10);c.clip();
  c.globalAlpha=.79;c.translate(W/2-cx*q,H*.964-cy*q);c.scale(q,q);
  c.drawImage(chart,0,0,PW,PH);end();
  let veil=c.createLinearGradient(0,0,0,H);
  veil.addColorStop(0,paper);veil.addColorStop(.64,paper+'fa');veil.addColorStop(.81,paper+'f7');veil.addColorStop(.91,paper+'b4');veil.addColorStop(1,paper+'14');
  box(w,4,W-2*w,H-8,veil);
  for(let side of [0,1]){
   c.save();if(side){c.translate(W,0);c.scale(-1,1)}
   const tone=[4,7,12,15].includes(i)?'#864831':teal;
   for(let j=0;j<4;j++){
    const pad=w*(.13+.19*j);
    path('M'+pad+' '+H+'V'+(r+pad)+' Q'+pad+' '+pad+' '+(r+pad)+' '+pad+'H'+W/2,null,[ink,tone,stone,deep][j],w*.24)
   }
   for(let y=r+18;y<H-14;y+=27)line(1,y,w*.78,y+1,ink,.8)
   for(let k=0;k<10;k++){let a=PI*.5*k/10;line(r+w*.13-r*cos(a),r+w*.13-r*sin(a),r+w*.7-r*cos(a),r+w*.7-r*sin(a),deep,.72)}
   for(let y of [r+14,H-42]){box(0,y,w*1.34,8,stone,ink,.8);box(1,y+3,w*1.1,4,tone,ink,.8)}
   for(let v=0;v<12;v++)line(w*.89+rand(-1,2),r+25,w*.89+rand(-1,2),H-43,stone,.45);
   end()
  }
  box(0,H-w*.48,W,w*.48,ink);line(0,H-w*.54,W,H-w*.54,teal,2);
  // Carved ornament above the work, keyed to the current house.
  at(W*.5,min(27,H*.037),1);for(let j=-1;j<=1;j+=2){
   line(13*j,0,62*j,0,teal,.8);oval(14*j,0,2,teal)
  }
  poly([-5,0,0,-7,5,0,0,7],red,ink,.6);end()
 });
 return scene
}
function tick(){if(!raf)raf=requestAnimationFrame(render)}
function lock(){document.documentElement.classList.toggle('locked',mapOn||!$('#paper').hidden)}
function toggleMap(v){
 if(!$('#paper').hidden)return;
 if(v===mapOn)return;$("#stage").classList.toggle("planning",v);
 mapOn=v;lock();fly={at:performance.now(),ms:reduced.matches?1:650,reverse:!v};tick()
}
function go(n){
 n=clamp(n,0,18);
 const wide=mapOn;
 if(wide)toggleMap(false);
 const jump=wide||reduced.matches||abs(routePos()-n)>1.42;
 window.scrollTo({top:n*unit,behavior:jump?'instant':'smooth'});tick()
}
function boot(){
 for(let i=1;i<=18;i++){
  const b=document.createElement('button');b.textContent=num(i);b.dataset.name=STOPS[i-1].site;b.setAttribute('aria-label',num(i)+' '+STOPS[i-1].site);b.onclick=()=>go(i);buttons.push(b);labels.append(b);
  let dest=document.createElement('button');dest.innerHTML='<b>'+num(i)+'</b> '+esc(STOPS[i-1].site);dest.onclick=()=>go(i);legend.append(dest)
 }
 $('#overview').onclick=()=>toggleMap(!mapOn);$('#home').onclick=()=>go(0);
 $('#prev').onclick=()=>go(current-1);$('#next').onclick=()=>go(current===18?0:current+1);$('#begin').onclick=()=>go(1);
 addEventListener('scroll',tick,{passive:true});addEventListener('resize',resize);
 addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!$('#paper').hidden)closeBook();else if(mapOn)toggleMap(false);return}
  if(e.target.closest('textarea,input,select,[contenteditable]'))return;
  if(!$('#paper').hidden){if(['ArrowLeft','ArrowRight'].includes(e.key))pageBy(e.key==='ArrowLeft'?-1:1);return}
  if(e.key.toLowerCase()==='m')toggleMap(!mapOn);
  if(!mapOn&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(e.key==='ArrowLeft'?current-1:(routePos()<.4?1:current+1))}
 });
 world.parentNode.addEventListener('click',e=>{
  if(e.target!==world&&e.target!==$('#stage'))return;
  if(!cam||cam.open>.24||cam.hero>.1||fly||!bookPanel.hidden)return;
  const px=cam.u+(e.clientX-W/2)/cam.z,py=cam.v+(e.clientY-H/2)/cam.z;
  const i=cityPath.findIndex(([x,y],i)=>i>0&&abs(x-px)<100&&py>y-167&&py<y+7);
  if(i>0)go(i)
 });
 makeChart();resize();render()
}
if(one)addEventListener('DOMContentLoaded',boot);else boot()
