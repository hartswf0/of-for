// The same vermilion stroke is a route, a line of sight, and finally a scale.
// All positions are coordinates in the original city engraving.
function cut(el,w,h,fn,ratio=2){
 const tile=plate(w,h,ratio,fn);
 el.width=tile.width;el.height=tile.height;
 el.getContext('2d').drawImage(tile,0,0)
}
function sunburst(x,y,r,n=55){
 at(x,y);
 for(let j=0;j<n;j++){
  const a=j*TAU/n;
  let t=r*(j%2?.76:.94)+rand(-2,3);
  line(.43*r*cos(a),.43*r*sin(a),t*cos(a),t*sin(a),j%3?rust:red,.82);
 }
 end()
}
function flame(x,y,s){
 at(x,y,s);
 path('M0 29 C-23 21 -14 7 -7 -2 Q4 -15 -3 -33 Q26 -6 11 20 Q7 26 0 29Z',red,rust,1.25);
 path('M0 25 Q-8 18 -3 9 T3 -9 Q13 12 0 25Z',paper);
 end()
}
function oil(x,y,s){
 at(x,y,s);
 sunburst(0,0,67,69);flame(0,0,1);
 line(0,26,0,47,deep,3.8);
 path('M-45 43 Q-40 70 -8 73 L-12 80 L-28 84 V89 H28 V84 L12 80 L8 73 Q40 70 45 43Z',teal,deep,2);
 for(let k=0;k<6;k++)path('M'+(-41+k*4)+' '+(48+k*4)+' Q0 '+(65+k*1.85)+' '+(41-k*4)+' '+(48+k*4),null,k%2?mint:deep,1.7);
 for(let k=-29;k<34;k+=3)line(k,54,k*.56,70,deep,.64);
 oval(0,43,46,stone,deep,2,7);oval(0,43,38,deep,ink,1,3);line(-21,86,21,86,paper,1);end()
}
function eyes(x,y,s,reflection=false){
 at(x,y,s);
 path('M-46 0Q0 -44 46 0Q0 44 -46 0Z',paper,ink,2.4);
 for(let k=1;k<4;k++){
  path('M-43 '+(-k*3)+'Q-3 '+(-44-6*k)+' 43 '+(-k*3),null,deep,.86);
  path('M-36 '+(k*3+5)+'Q0 '+(39+5*k)+' 36 '+(k*3+5),null,teal,.8)
 }
 oval(0,0,19,teal,ink,2);
 for(let j=0;j<30;j++){const a=j*TAU/30;line(cos(a)*10,sin(a)*10,cos(a)*17,sin(a)*17,j%2?mint:deep,1)}
 oval(0,0,12,deep);oval(6,-6,3,paper);
 if(reflection)flame(0,0,.53);
 end()
}
// Engraved profile, with a second use for the encounter in the fifth clause.
function face(x,y,s,flip=false){
 at(x,y,s);if(flip)c.scale(-1,1);
 path('M-169 149L-148 117Q-126 100 -97 93L-88 55L-116 7Q-134 -49 -88 -79Q-38 -109 -9 -74Q8 -62 5 -37L10 -20L6 -11Q3 -8 11 2L26 22Q27 26 14 27L11 35L14 39L9 43L12 47L8 54Q12 66 3 69Q-4 72 -28 67Q-36 94 -25 115L-7 149Z',stone,deep,2.5);
 path('M-100 81Q-131 46 -144 -3Q-158 -79 -83 -101Q-18 -117 12 -69Q0 -42 -42 -45Q-64 -33 -63 13L-77 17Q-88 -21 -103 3Q-110 25 -88 39L-86 54Z',deep,ink,2);
 for(let k=0;k<15;k++){
  path('M'+(-139+k*3)+' '+(15+2*k)+'Q'+(-187+k*5)+' '+(-97+2*k)+' '+(-49+k*2)+' '+(-103+4*k)+'Q'+(-19+k*2)+' '+(-100+5*k)+' '+(7-k*2)+' '+(-71+2*k),null,k%3?teal:mint,k%3?1.8:.8)
 }
 path('M-124 -49 Q-52 -28 8 -69 L11 -59 Q-30 -27 -120 -37Z',teal);
 path('M-109 -22Q-56 -14 -14 -41M-95 19Q-114 2 -96 -6Q-83 -8 -78 16Q-75 28 -85 30M-85 23Q-93 6 -88 6M6 26Q8 21 16 25M11 40L-8 40L-12 37M10 44L0 46',null,deep,1.7);
 path('M-41 -12Q-23 -24 2 -12Q-22 -17 -41 -7Z',deep,deep,1.5);
 path('M-29 1Q-15 -6 -1 0Q-15 8 -29 1Z',paper,deep,1.9);
 oval(-7,0,3.7,deep);oval(-6,-1,1.1,paper);
 path('M-37 6Q-12 12 -4 6M-28 11Q-15 15 -8 10M-7 49L7 49M-68 46Q-49 65 -28 67',null,deep,1.1);
 for(let j=0;j<20;j++){
  const u=-68+j*2.45;
  line(u,47+j*1.12,u-18,96+j*.63,ink,.73);
  line(u-3,-30,u+4,-10-6*sin(j*.13),rust,.51);
  if(j<16)line(u-1,19+j*.9,u+14,43+j*.92,teal,.57)
 }
 path('M-185 149Q-161 112 -121 100L-86 68Q-59 96 -22 95L-4 126L21 149Z',deep,deep,2);
 for(let k=0;k<11;k++)path('M'+(-175+7*k)+' 148 Q'+(-145+7*k)+' '+(101+5*k)+' '+(-86+4*k)+' '+(74+6*k)+' Q-60 '+(103+5*k)+' '+(-19+3*k)+' '+(97+5*k),null,k%3?teal:mint,1.6);
 end()
}
function twilight(){
 const panel=$('#vigil');
 cut(panel,900,292,()=>{
  seed=149;
  const sky='M0 264 L0 215 Q49 173 114 188 C154 73 273 42 344 85 Q444 -46 576 78 Q686 25 772 166 Q861 162 900 223 L900 264Z';
  c.save();c.clip(path(sky,deep));
  for(let k=0;k<1700;k++){
   const x=rand(0,900),y=rand(2,258);
   line(x,y,x+rand(2,22),y-.8,pick([mint+'66',teal,teal+'99']),.76)
  }
  for(let j=0;j<220;j++){
   const x=rand(60,838),y=rand(10,193),r=j%9?.9:2;
   oval(x,y,r,paper);if(r>1){line(x,y-5,x,y+5,paper,.93);line(x-4,y,x+4,y,paper,.93)}
  }
  at(493,129);for(let j=0;j<84;j++){
    const a=j*TAU/84,r=j%2?111:176;
    line(0,0,r*cos(a),r*sin(a),j%6?teal:stone,.8)
  }end();
  oval(493,129,78,paper,stone,2);
  end();
  for(let i=0;i<11;i++)house(566+i*34,209+rand(-8,12),rand(.36,.86));
  tower(678,179,.71,true);tower(776,222,.65);
  for(let i=0;i<8;i++){tree(580+i*42,242,rand(.65,1.25),i%2===0);house(578+i*48,258,rand(.64,1.05),i%2?1:-1)}
  for(let i=0;i<4;i++){tree(24+i*55,235,1.1,true);house(35+i*52,258,.84)}
  face(299,129,.96);oil(493,129,1.07);
  wall(418,226,153,36,stone);
  for(let j=0;j<4;j++)line(414,226+9*j,573,226+9*j,deep,1.15);
  line(301,129,489,129,paper,5);line(294,129,489,129,red,3);oval(293,129,3.6,red,paper,.9);
  line(14,264,887,264,deep,3);line(46,269,870,269,teal,.9)
 })
}
function drawSeal(el,i){
 cut(el,184,124,()=>{
  seed=43+i;at(92,61);
  if(i===0){
   eyes(-44,0,.77);
   line(-40,0,37,0,red,2.9);oval(-37,0,3.3,red);
   oil(40,0,.64)
  }else if(i===1){
   for(let j=0;j<15;j++){
    const pts=[];
    for(let k=-76;k<77;k+=2)pts.push(k,14*cos(k/17)*Math.exp(-k*k/3000)-j*(2+.85*cos(k/17)));
    poly(pts,null,j%4?teal:deep,.97)
   }
   line(-75,28,71,28,red,3);oval(-73,28,4,red);poly([55,20,76,28,55,36,60,28],red)
  }else if(i===2){
   oval(0,5,53,deep,teal,2);
   c.save();c.beginPath();c.arc(0,5,52,0,TAU);c.clip();
   for(let k=0;k<60;k++)oval(rand(-54,54),rand(-50,60),rand(.3,1.6),stone);
   for(let k=-2;k<3;k++)house(k*23,41+8*abs(k),.37);
   tower(19,26,.27,true);flame(-6,-16,.58);end();
   at(0,5,1,-.32);c.beginPath();c.ellipse(0,0,75,16,0,-.7,PI+.65);stroke(red,2.1);oval(70,6,4,red);end()
  }else if(i===3){
   sunburst(0,0,60,48);eyes(0,0,1.57,true)
  }else{
   face(-34,-7,.38);face(33,-7,.38,true);
   for(let k=0;k<3;k++)line(-26,2+8*k,-10,6+4*k,rust,2.1);
   path('M26 10H14Q-4 10 0 27Q4 42 27 30',null,red,3.1);poly([20,26,32,27,25,37],red);
  }
  end()
 })
}
function waveFromPier(x,y,s,reverse=false,phase=0){
 at(x,y,s);
 if(reverse)c.scale(-1,1);
 for(let dir of [-1,1]){
  line(0,-28,dir*7,-3,deep,6);line(dir*7,-3,dir*7+5,-3,ink,4)
 }
 path('M-10 -49Q-6 -57 6 -52L13 -23L-11 -23Z',reverse?teal:red,deep,2);
 line(-7,-47,-12,-27,ink,4);line(6,-48,17,-54,ink,5);
 const wrist=21+6*sin(phase);line(17,-54,wrist,-68,ink,4);oval(wrist,-70,2.9,stone,ink,1.3,4);
 oval(0,-60,8,stone,ink,1.7,9);
 path('M-8 -52Q-17 -71 -1 -71Q10 -72 10 -63L-3 -63L-5 -52Z',deep,ink);
 oval(5,-60,1.4,deep);if(!reverse){box(-16,-47,9,20,teal,deep,2);line(-16,-42,-6,-42,stone)}
 end()
}
function ferryBoat(){
  poly([-90,-42,92,-42,65,5,-68,5],deep,ink,2);
  poly([-81,-23,80,-23,75,-13,-77,-13],red);
  for(let j=-2;j<=2;j++)oval(j*23,-31,4,stone);
  box(-33,-78,92,35,paper,deep,2);box(-39,-82,105,6,teal,ink,2);
  for(let j=0;j<5;j++)box(-26+17*j,-69,11,17,deep);
  box(15,-105,16,22,red,ink,2);box(13,-109,20,6,deep);
  waveFromPier(-60,-42,.75,true);flag(-18,-81,47,4);
  for(let j=-85;j<=75;j+=16)line(j,-42,j,-52,deep,2);
  line(-86,-52,75,-52,deep,1.6);
  oval(49,-38,14,red,ink);oval(49,-38,8,paper,deep);
}
function crossing(target=$('#goodbye'),progress=.50){
 cut(target,900,356,()=>{
  seed=183;
  at(514,131);
  for(let k=0;k<60;k++){
   const a=k*PI/60,r=k%2?108:119;
   line(75*cos(a),-75*sin(a),r*cos(a),-r*sin(a),k%3?rust:red,.74)
  }
  oval(0,0,70,red);
  for(let k=1;k<9;k++)line(-66,k*6-11,66,k*6-11,paper,1.4);
  end();
  for(let x=0;x<920;x+=31){
   const depth=abs(x-470)/460;
   house(x,158-16*depth,.33+depth*.46);
   if(x%2===0)tree(x+8,150,.54)
  }
  monument(796,149,1);tower(76,149,.97,true);
  for(let x=4;x<211;x+=46){tree(x,161,1.1,x%4===0);house(x,171,.83)}
  box(0,157,900,182,teal);
  for(let k=0;k<2800;k++){
   const x=rand(0,900),y=rand(157,339),l=rand(3,29);
   line(x,y,x+l,y+rand(-1.5,1.5),abs(x-500)<rand(2,(y-125)*.54)?pick([stone,red,pale]):pick([deep,mint,teal,pale,sea]),rand(.6,2))
  }
  for(let j=0;j<16;j++){
   let x=416+208*progress+rand(-38,64),y=224+rand(7,22);line(x,y,x+rand(39,127),y+1,paper,1.4)
  }
  at(482+208*progress,217+2*sin(progress*12));
  ferryBoat();
  end();
  for(let x=0;x<411;x+=55)box(x,241,13,39,ink);
  wall(0,228,405,23,stone);
  for(let x=0;x<398;x+=22)line(x,228,x+7,251,deep,.85);
  for(let x of [58,197,379]){wall(x,204,14,60,deep);oval(x+7,204,7,stone,ink,1,4)}
  waveFromPier(310,227,1.5,false,progress*30);
  path('M0 228H309',null,paper,7);
  path('M0 228H309',null,red,3.6);
  const g=c.createLinearGradient(0,266,0,340);
  g.addColorStop(0,paper+'00');g.addColorStop(1,paper);box(0,266,900,80,g);
  for(let x of [360,628,685]){
   const v=rand(30,75);path('M'+x+' '+v+'q8 -4 15 5q9 -10 17 -8',null,ink,2.1)
  }
 })
}
function tideLine(){
 const dock=$('#tide'),track=$('#farewellScale');
 const w=dock.clientWidth,h=dock.clientHeight;
 const fromX=w*309/900,fromY=$('#goodbye').clientHeight*228/356;
 const toX=track.offsetLeft+10.5+(track.offsetWidth-21)*S.score/6,toY=track.offsetTop+track.offsetHeight/2;
 const d='M'+fromX+' '+fromY+'C'+(fromX+w*.09)+' '+fromY+' '+(fromX-w*.04)+' '+(fromY+h*.13)+' '+(fromX+w*.07)+' '+(fromY+h*.16)+'S'+toX+' '+(toY-h*.14)+' '+toX+' '+toY;
 for(const path of dock.querySelectorAll('path'))path.setAttribute('d',d)
}
function updateHarbor(){
 const el=$('#farewellScale'),value=scales[S.score];
 el.value=S.score;el.setAttribute('aria-valuetext',value);$('#farewellLabel').textContent=value;tideLine();
 $('#entryExample').textContent='Jo chose “'+value.toLowerCase()+'.” The entry records her choice at the pier.';
 const retelling=S.score<3?'“I was sad that day.” The pride drops out.':S.score>3?'“It was a happy day.” The sadness drops out.':'“I didn’t feel much.” Two strong feelings disappear.';
 $('#laterExample').textContent='A week later she might say, '+retelling;
}
function illustrate(){
 twilight();crossing();
 const start=$('#depart'),endScene=$('#goodbye');
 start.width=endScene.width;start.height=endScene.height;
 start.getContext('2d').drawImage(endScene,0,0);
 if(window.ResizeObserver)new ResizeObserver(tideLine).observe($('#tide'));
 else addEventListener('resize',tideLine);
 document.querySelectorAll('.seal').forEach(drawSeal);
 updateHarbor();
 $('#farewellScale').oninput=e=>{
  S.score=+e.target.value;
  // A new mark at the pier resumes the mood log after a visit to another case.
  if(S.case!==0){
   Object.assign(S,{case:0,j:0,pick:-1,thought:0,side:0,lens:0});
   if([1,5,6,7,8,9].includes(room))room=0
  }
  if(room===1&&$('#mood')){
   $('[data-slide="score"]').value=S.score;liveText();paintSheet()
  }else if([2,11,18].includes(room))room=0;
  updateHarbor();tick()
 }
}
