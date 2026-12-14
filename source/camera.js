const world=$('#world'), ctx=world.getContext('2d',{alpha:false}), reduced=matchMedia('(prefers-reduced-motion:reduce)');
let W=0,H=0,D=1,unit,raf=0,room=0,cam,scene,zoomCache=0,current=0;
const screen=$('#inside'),cap=$('#caption'),labels=$('#labels'),step=$('#step'),legend=$('#mapLegend');
let mapOn=false;
const num=i=>String(i).padStart(2,'0');
const ease=(t,a,b)=>ramp(t,a,b);
const streetScale=()=>min(W/278,H/(H<520?796:700));
const routePos=()=>clamp(.5+(scrollY-startPosition())/unit,.5,18);
function resize(){
 W=document.documentElement.clientWidth;H=innerHeight;D=min(devicePixelRatio||1,2,2900/W);world.width=W*D;world.height=H*D;
 const old=unit,progress=old?view:0;unit=max(890,H*1.86);
 $('#distance').style.height=17.5*unit+innerHeight+'px';
 if(old&&progress>=.5&&abs(old-unit)>1&&!onApproach())window.scrollTo(0,startPosition()+(progress-.5)*unit);
 inkCover();
 const tile=plate(230,230,1,()=>{
  seed=33;const t=c.createImageData(230,230);
  for(let i=0;i<t.data.length;i+=4){t.data[i]=81;t.data[i+1]=42;t.data[i+2]=17;t.data[i+3]=rand()**6*43+rand()**15*18}
  c.putImageData(t,0,0)
 });
 $('#grain').style.backgroundImage='url('+tile.toDataURL()+')';
 zoomCache=0;tick();if(room)requestAnimationFrame(fitRoom)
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

let view=0,viewKey=-1,readyForWork=false;
const home=$('#home');
function stepTo(direction){
 if(onApproach()||direction<0&&routePos()<.75){
  const anchors=[0,...['#roadStudy','#definition','#five','#transfer'].map(id=>$(id).getBoundingClientRect().top+scrollY),startPosition()];
  const here=scrollY,goal=direction>0?anchors.find(y=>y>here+4):anchors.reverse().find(y=>y<here-4);
  if(goal!==undefined)window.scrollTo({top:here+clamp(goal-here,-H*1.02,H*1.02),behavior:reduced.matches?'instant':'smooth'});
  return
 }
 const n=round(routePos()*2);
 go(n===36&&direction===1?0:(n+direction)*.5)
}
function preload(i){
 if(one||navigator.connection?.saveData)return;
 if(i>=4&&i<=9)loadPart('phone'+S.case).catch(()=>{});
 if(i>=10)loadPart(i<=14?'view0-9':'view2-1').catch(()=>{})
}
function render(){
 raf=0;
 updateDeparture();
 const before=onApproach()&&!mapOn,delta=before?startPosition()-scrollY:0;
 introduction.inert=mapOn||!bookPanel.hidden;
 staging.hidden=delta>=H;
 staging.inert=delta>H*.5;
 staging.style.transform=delta?'translate3d(0,'+delta+'px,0)':'';
 topNav.classList.toggle('reading',before&&scrollY>H*.53);
 home.style.visibility=before&&scrollY<H*.63?'hidden':'visible';
 if(staging.hidden){
  if(viewKey!==-1){
   $('#overview span').textContent='Map';$('#overview').setAttribute('aria-expanded','false');$('#showIndex').hidden=false;
  }
  view=0;readyForWork=false;cam=null;viewKey=-1;return
 }
 let pos=routePos();
 if(reduced.matches)pos=round(pos*2)/2;
 let nearest=round(pos*2)/2;
 const part=max(1,Math.ceil(pos)),f=pos-part+1;
 const entry=part===1?0:1-ramp(f,.115,.34),exit=ramp(f,.652,.89);
 const open=entry+exit;
 const i=open>.56&&entry?part-1:part;
 
 const walking=1-ramp(open,.02,.58);
 const inside=open>.56;
 view=nearest;current=i;
 readyForWork=open>.81&&!mapOn&&bookPanel.hidden;
 c=ctx;c.setTransform(D,0,0,D,0,0);c.lineCap=c.lineJoin='round';
 box(0,0,W,H,paper);
 if(mapOn){
  const K=overview();cam=K;
  if(!chart)makeChart();
  at(W/2-K.u*K.z,H/2-K.v*K.z,K.z);
  c.drawImage(chart,0,0,PW,PH);
  for(let l=1;l<=18;l++)streetLine(l,1,l<=nearest+.5?red:teal,max(3,2/K.z));
  end();showLabels(K,1)
 }else if(open<1){
  const pace=ramp(f,.135,.50),stepX=(part-1+pace)*spacing;
  const z=streetScale();
  const X=part===1?spacing:stepX;
  const baseY=H*.661;
  const swing=mix(-79,2,ramp(f,.562,.78));
  const jx=mix((part-1)*spacing,part*spacing+swing,pace);
  const jo=part===1?X+swing:jx;
  const scale=z*Math.pow(2.3,open);
  const y=mix(baseY,H*.58,open);
  paintStreet(X,scale,y,jo,(jo-250)*.099,0,i,open);
  cam={u:X,z:scale,baseY:y,open};
 }
 if(!mapOn&&open>.055){
  const i=entry?part-1:part;
  const a=ramp(open,.06,.97),w=mix(57*streetScale(),W,a),h=mix(97*streetScale(),H,a);
  const cx=W*.5,cy=H*mix(.602,.5,a);
  c.save();c.globalAlpha=ramp(open,.06,.39);c.drawImage(interior(i),cx-w/2,cy-h/2,w,h);end();
  if(i&&room!==i){room=i;ghost=null;passTime=-Infinity;present(i)}
  screen.style.transform='translate3d(0,'+(cy-H/2)+'px,0) scale('+w/W+','+h/H+')';
  screen.style.opacity=ramp(open,.33,.82)
 }
 screen.inert=!readyForWork;
 screen.style.visibility=open>.23&&!mapOn?'visible':'hidden';
 const alpha=walking;
 cap.hidden=pulse.hidden=mapOn||alpha<.03;
 if(alpha>.01&&!mapOn){narrate(part);cap.style.opacity=pulse.style.opacity=alpha}
 step.hidden=mapOn;
 const key=[part,i,inside,mapOn,S.case].join(':');
 if(key!==viewKey){
  viewKey=key;
  const name=STOPS[i-1].site;
  $('#building').textContent=inside?num(i)+' / 18   ·   '+name:'Enter '+name;
  $('#building').setAttribute('aria-label',inside?'Back to the street at '+name:'Enter '+name);
  $('#prev').setAttribute('aria-label',inside?'Return to street':'Previous stop');
  $('#next').setAttribute('aria-label',inside?(i===18?'Back to the beginning':'Walk to next stop'):'Enter building');
  $('#next').textContent=inside&&i===18?'↺':'→';
  $('#overview span').textContent=mapOn?'Close':'Map';
  $('#overview').setAttribute('aria-expanded',String(mapOn));
  labels.hidden=legend.hidden=!mapOn;
  $('#showIndex').hidden=mapOn;
  if(!mapOn)preload(i);
 }
 portal.hidden=alpha<.86||mapOn;
 if(!portal.hidden){
  const w=cam.z*195;
  Object.assign(portal.style,{left:(W/2-134*cam.z)+'px',top:(cam.baseY-272*cam.z)+'px',width:w+'px',height:(265*cam.z)+'px'});
  portal.setAttribute('aria-label','Enter '+STOPS[part-1].site+' · '+screens[episode(part)[0]].product+' · '+signAt(part)[1]);
 }
}
const buttons=[];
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
 if(!chart)makeChart();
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

 });
 return scene
}
function tick(){if(!raf)raf=requestAnimationFrame(render)}

function lock(){document.documentElement.classList.toggle('locked',mapOn||directory.open||phoneView.open||!bookPanel.hidden)}
function toggleMap(v){
 if(!bookPanel.hidden||mapOn===v)return;
 mapOn=v;$('#pace').hidden=v;$('#stage').classList.toggle('planning',v);lock();tick()
}
function go(n,instant=false){
 n=clamp(n,0,18);const wide=mapOn;
 if(wide)toggleMap(false);
 const dest=n?startPosition()+(n-.5)*unit:0;
 const jump=instant||wide||reduced.matches||abs(dest-scrollY)>1.4*unit;
 window.scrollTo({top:dest,behavior:jump?'instant':'smooth'});tick()
}
function boot(){
 for(let i=1;i<=18;i++){
  const b=document.createElement('button');b.textContent=num(i);b.dataset.name=STOPS[i-1].site;b.setAttribute('aria-label',num(i)+' '+STOPS[i-1].site);b.onclick=()=>go(i-.5);buttons.push(b);labels.append(b);
  let dest=document.createElement('button');dest.innerHTML='<b>'+num(i)+'</b> '+esc(STOPS[i-1].site);dest.onclick=()=>go(i-.5);legend.append(dest)
 }
 $('#overview').onclick=()=>toggleMap(!mapOn);home.onclick=()=>go(0);
 $('#prev').onclick=()=>stepTo(-1);$('#next').onclick=()=>stepTo(1);
 $('#building').onclick=()=>go(current-(readyForWork?.5:0));portal.onclick=()=>go(current);
 teach();bindPace();
 // Settle only if the reader stops between views. Leave scroll and touch native.
 let settle=0,touching=false,lastPosition=0,direction=1;
 function onScroll(){
  tick();clearTimeout(settle);
  const now=routePos();
  if(abs(now-lastPosition)>.0001)direction=now>lastPosition?1:-1;
  lastPosition=now;
  if(rolling||onApproach()||touching||mapOn||directory.open||phoneView.open||!bookPanel.hidden||reduced.matches)return;
  settle=setTimeout(()=>{
   const pos=routePos(),near=round(pos*2)/2;
   if(!rolling&&!onApproach()&&!touching&&!mapOn&&!directory.open&&bookPanel.hidden&&abs(pos-near)>.106)go((direction>0?Math.ceil(pos*2):floor(pos*2))/2)
  },280)
 }
 addEventListener('touchstart',()=>{touching=true;clearTimeout(settle)},{passive:true});
 for(let ev of ['touchend','touchcancel'])addEventListener(ev,()=>{touching=false;onScroll()},{passive:true});
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',resize);
 addEventListener('keydown',e=>{
  if(directory.open||phoneView.open)return;
  if(e.key==='Escape'){if(!bookPanel.hidden)closeBook();else if(mapOn)toggleMap(false);return}
  if(e.target.closest('textarea,input,select,[contenteditable]'))return;
  if(!bookPanel.hidden){if(['ArrowLeft','ArrowRight'].includes(e.key))pageBy(e.key==='ArrowLeft'?-1:1);return}
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key.toLowerCase()==='m')toggleMap(!mapOn);
  if(e.key.toLowerCase()==='i'&&!mapOn)openIndex();
  if(!mapOn&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stepTo(e.key==='ArrowLeft'?-1:1)}
 });
 $('#stage').addEventListener('click',e=>{
  if(e.target!==world&&e.target!==$('#stage'))return;
  if(!cam||!bookPanel.hidden)return;
  if(mapOn){
   const px=cam.u+(e.clientX-W/2)/cam.z,py=cam.v+(e.clientY-H/2)/cam.z;
   const i=cityPath.findIndex(([x,y],i)=>i>0&&abs(x-px)<100&&py>y-167&&py<y+7);
   if(i>0)go(i-.5);return
  }
  if(onApproach()||cam.open>.18)return;
  const at=cam.u+(e.clientX-W/2)/cam.z;
  const target=round(at/spacing);
  if(abs(at-target*spacing)<90&&e.clientY>cam.baseY-275*cam.z&&e.clientY<cam.baseY){
    if(target<1||target>18){
      S.case=target<1?[2,6,12,14,3,5][(-target)%6]:[2,6,12,14,3,5][target%6];S.j=0;room=0;go(5,true)
    }else go(target-.5)
  }
 });
 resize();render();document.fonts.ready.then(tick);
 // Link directly to an interview without changing the normal scroll entry.
 function visitInterview(){
  const stop={'#crossing':14,'#the-line':16,'#homecoming':18}[location.hash];
  if(stop){
   if(directory.open)directory.close();
   if(phoneView.open)phoneView.close();
   if(!bookPanel.hidden)closeBook();
   if(stop===16)S.edit=0;
   room=0;go(stop,true);return
  }
  const found=/^#interview-(\d+)-([1-5])$/.exec(location.hash);
  if(!found||!screens[+found[1]-1])return;
  if(phoneView.open)phoneView.close();
  if(directory.open)directory.close();
  if(!bookPanel.hidden)closeBook();
  Object.assign(S,{case:+found[1]-1,j:+found[2]-1,thought:0,pick:-1});
  room=0;go(9,true)
 }
 document.fonts.ready.then(visitInterview);
 addEventListener('hashchange',visitInterview);
 if(window.ResizeObserver)new ResizeObserver(tick).observe(introduction);
 if(!one){
  const warm=()=>{if(!chart&&!navigator.connection?.saveData)makeChart()};
  if('requestIdleCallback'in window)requestIdleCallback(warm,{timeout:1600});else setTimeout(warm,600)
 }
}
if(one)addEventListener('DOMContentLoaded',boot);else boot()
