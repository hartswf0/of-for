// The opening scrolls in ordinary document flow. Jo joins the fixed street at the end.
const introduction=$('#approach'),staging=$('#stage'),topNav=$('#compass');
const startPosition=()=>$('#distance').offsetTop;
const onApproach=()=>scrollY<startPosition()-1;
let landscape;
function inkCover(){
 const art=$('#harbor'),w=art.clientWidth,h=art.clientHeight;
 if(art.width===round(w*D)&&art.height===round(h*D)&&landscape)return;
 if(!landscape)landscape=plate(1600,1130,1.5,()=>{
  seed=448;water();plan();blueprint();village();yard();lift(.14);
  flag(80,293,33,1);flag(145,366,29,2);
  trace(482,1268,0,paper,12);trace(482,1268,0,red,5.2);
 });
 art.width=round(w*D);art.height=round(h*D);
 const g=art.getContext('2d'),n=clamp((1.38-w/h)/.84);
 g.scale(D,D);
 const sy=h*mix(.00096,.00078,n),y=h*mix(.687,.704,n);
 const side=w*mix(.3125,.356,n),center=w-2*side;
 const src=500;
 function span(left,width,x,pixels){
  g.drawImage(landscape,left*1.5,0,width*1.5,1695,x,y-700*sy,pixels,1130*sy)
 }
 span(0,src,0,side);span(500,600,side,center);span(1600-src,src,side+center,side);
 const old=c;c=g;
 c.lineCap=c.lineJoin='round';
 walker(w*.55,y+(street(800+.05*w*600/center)-700)*sy,1.19,sy*mix(1.05,.89,n),red);
 // The small ferry on the cover is the one Jo meets at the end of the opening.
 at(w*mix(.136,.112,n),h*mix(.942,.926,n),min(w/1020,h/1160)*.88);
 for(let i=0;i<13;i++)line(-125+9*i,9+i%3*3,-77+14*i,9+i%3*3,pale,2);
 ferryBoat();end();
 c=old;
}
function drawCompare(){
 const map=plate(456,200,2,()=>{
  seed=182;c.translate(-484,-571);plan();
  let pts=[477,699,553,699,600,678,640,680,668,690];
  pts.push(...(S.detour===1?[675,622,750,627,755,690]:[710,690]),770,690,820,669,899,698,922,725,945,725);
  poly(pts,null,paper,18);poly(pts,null,red,5);
  oval(550,699,7,deep,paper,2);oval(899,680,7,deep,paper,2);
  if(S.detour===1){c.setLineDash([5,5]);line(676,691,749,691,rust,2);c.setLineDash([])}
 });
 const town=plate(456,200,2,()=>{
  seed=84;
  tower(75,111,.76,true);tower(365,110,.71);flag(363,44,30,2);
  for(let j=0;j<7;j++){house(12+65*j,126+rand(-16,4),rand(.78,1));tree(21+65*j,130,rand(.66,1),true)}
  for(let j=0;j<5;j++){
   const y=133+11*j;
   line(0,y,456,y,ink,.96);
   for(let i=0;i<18;i++){let x=i*29-j%2*15;line(x,y,x-7,y+11,teal,.78)}
  }
  line(0,154,456,154,red,5);
  if(S.detour!==2){
   for(let x of [199,257]){line(x-9,160,x,116,ink,6);line(x+9,160,x,116,ink,5)}
   box(178,115,100,21,paper,ink,2);
   for(let x=178;x<270;x+=21)poly([x,135,x+10,116,x+19,116,x+9,135],red)
  }
  walker(S.detour===2?316:139,156,1.24,1.22,red)
 });
 for(const [el,im] of [[$('#planView'),map],[$('#roadView'),town]]){
  el.width=im.width;el.height=im.height;el.getContext('2d').drawImage(im,0,0)
 }
 $('#planView').setAttribute('aria-label',S.detour===1?'The red line bends around the closure.':'The red line still goes straight through.');
 $('#roadView').setAttribute('aria-label',S.detour===2?'The crew removed the barrier. Jo walks through.':'The barrier blocks the road.');
 $('#fitResult p').textContent=['Try either change. Watch what stays put.','The line bends. The barrier stays. Jo can take the detour.','The barrier is gone. The line stays. Jo can walk straight through.'][S.detour];
 $('#restore').hidden=S.detour===0;
 for(const b of document.querySelectorAll('[data-fit]'))b.setAttribute('aria-pressed',String(+b.dataset.fit===S.detour))
}
function applyFit(value){
 S.detour=value;drawCompare();if(room===4)room=0;tick()
}
function goIntro(el,instant=false){
 if(mapOn)toggleMap(false);
 window.scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:instant||reduced.matches?'instant':'smooth'});
}
function teach(){
 illustrate();
 for(const b of document.querySelectorAll('[data-fit]'))b.onclick=()=>applyFit(+b.dataset.fit);
 for(const b of document.querySelectorAll('[data-intro]'))b.onclick=()=>{directory.close();goIntro($('#'+b.dataset.intro),true)};
 $('#restore').onclick=()=>applyFit(0);
 $('#begin').onclick=()=>goIntro($('#roadStudy'));
 $('#joinJo').onclick=()=>go(.5);
 drawCompare()
}
