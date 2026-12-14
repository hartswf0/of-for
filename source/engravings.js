// Coordinates are shared by the browser, the printed plates and the film.
function printSky(y,variant=0){
 seed=6900+variant;box(0,0,900,400,paper);
 const x=variant===0?512:158+(variant*177)%565;
 sunburst(x,y-57,143,115);oval(x,y-57,86,red);
 for(let j=0;j<18;j++)line(x-86,y-79+6*j,x+86,y-79+6*j,paper,1+j*.14);
 for(let j=0;j<23;j++){
  let a=rand(0,920),b=rand(15,88);line(a,b,a+rand(10,78),b,teal+'77',.7)
 }
 for(let j=-8;j<920;j+=28){
  let q=.48+abs(j-465)*.00085;
  if(j%5===0)tree(j,y-12,q*1.22,true);
  house(j,y+rand(-7,7),q,j%3===0?-1:1)
 }
 tower(74,y,1,true);tower(787,y,1.23);flag(788,y-93,28,2);
 for(let j of [123,411,636,400]){
  const v=rand(20,85);path('M'+j+' '+v+'q8 -4 15 5q9 -10 17 -8',null,ink,2)
 }
}
function ripples(y,h){
 box(0,y,900,h,teal);
 for(let j=0;j<h*10;j++){
  const a=rand(0,900),b=rand(y,y+h);
  line(a,b,a+rand(3,31),b+rand(-1,1),abs(a-520)<rand(6,80)?pick([stone,pale,red]):pick([mint,ink,sea,pale]),rand(.5,2))
 }
}
function quay(x,w,y){
 for(let u=x+7;u<x+w;u+=60)wall(u,y+12,14,50,ink);
 wall(x,y,w,29,stone);
 for(let u=x+8;u<x+w-4;u+=22)line(u,y,u+6,y+28,deep,1.4);
 for(let u of [x+15,x+w-25]){wall(u,y-19,13,60,deep);oval(u+6,y-19,7,stone,ink,1,4)}
}
function timber(x,y,w=231){
 wall(x,y,w,18,red);
 for(let h of [3,8,13])line(x+2,y+h,x+w-2,y+h,rust,1);
 for(let a of [x+12,x+w-12])oval(a,y+9,3,stone,deep,1)
}
function causeway(built,position,trace,drag,phase=0){
 printSky(152,0);ripples(152,248);
 at(678+14*sin(phase),193+2*sin(phase*6),.64);ferryBoat();end();
 quay(-12,370,277);quay(549,365,277);
 if(built)timber(335,277);
 else if(drag)timber(drag[0]-115,drag[1]-9);
 else{at(655,337,1,-.09);timber(0,0);end()}
 const x=280+352*position;
 line(0,275,280+352*trace,275,paper,10);line(0,275,280+352*trace,275,red,5);
 walker(x,274,position*34+.7,1.82,red)
}
function wheelPrint(x,y,r,t){
 at(x,y,r/82,t);oval(0,0,79,ink,deep,3);
 for(let a=0;a<22;a++){c.rotate(TAU/22);box(-6,-83,12,8,ink);line(-5,-78,5,-71,mint,2)}
 oval(0,0,57,stone,deep,3);oval(0,0,45,teal,deep,2);
 for(let a=0;a<12;a++){c.rotate(TAU/12);line(0,0,0,42,stone,5)}
 oval(0,0,18,red,deep,3);oval(0,0,7,paper,ink,1.5);end()
}
function mill(built,t=0){
 printSky(205,5);box(0,208,900,184,stone);
 for(let i=0;i<480;i++){let a=rand(-5,900),b=rand(211,394);line(a,b,a+rand(8,47),b-.5,ink+'66',.85)}
 at((built?162:40)+t*(built?146:6),6);
 oval(216,323,222,ink+'55',null,0,10);
 wall(42,218,353,38,deep);wall(59,171,135,81,red);
 wall(223,135,165,91,red);wall(345,143,38,65,ink);
 for(let j=153;j<207;j+=7)line(350,j,378,j,stone,2);
 for(let j=233;j<296;j+=7)line(j,160,j-5,197,rust,3);
 wall(316,66,13,70,deep);box(311,56,23,12,teal,ink,2);
 wall(94,61,14,122,teal);wall(223,61,14,122,teal);
 wall(71,49,189,19,red);line(127,141,133,173,ink,10);line(132,172,173,172,deep,10);
 line(215,199,196,138,deep,6);line(178,143,211,132,deep,6);
 path('M30 219 Q93 143 200 188 L196 200 Q93 159 37 235Z',red,ink,3);
 oval(114,243,18,stone,deep,4);oval(114,243,8,deep);
 wheelPrint(345,268,56,2.6*t);
 if(built)wheelPrint(114,240,84,1.8*t);
 else{wheelPrint(555,244,80,0);wall(554,234,153,22,teal);wheelPrint(718,244,80,.6)}
 end()
}
function talePlate(n,t=.53){
 if(n===0){printSky(161);ripples(161,240);quay(-20,410,270);waveFromPier(305,269,1.8);at(484+286*t,232+sin(12*t)*3,1.12);ferryBoat();end();line(0,270,304,270,red,5);return}
 printSky(198,n);ripples(199,205);
 if(n===1){
  at(455,241,1.2);oval(0,0,135,paper,deep,5);oval(0,0,123,deep,teal,4);
  for(let j=0;j<71;j++){c.rotate(TAU/71);line(0,-111,0,-102,j%5?mint:stone,3)}
  c.beginPath();c.arc(0,0,87,-PI*.5,PI*.74);stroke(red,9);
  c.textAlign='center';c.font='76px Press';c.fillStyle=paper;c.fillText('62',0,22);end()
 }else if(n===2){
  poly([-10,368,917,171,917,338,384,411,0,418],stone,ink,3);
  for(let j=0;j<5;j++)line(0,368+30*j,900,174+30*j,j===1?red:ink,3);
  walker(308,328,1.65,2.65,teal);walker(559,277,1.14,2.65,red)
 }else if(n===3||n===7){
  quay(-18,309,285);quay(609,315,285);
  waveFromPier(207,284,1.67);
  if(n===3)waveFromPier(685,284,1.64,true);
  c.setLineDash([10,12]);line(248,190,652,190,red,4);c.setLineDash([]);
  at(450,192,1);box(-84,-50,168,100,paper,ink,3);poly([-84,-50,0,15,84,-50],null,teal,4);oval(0,13,13,red,ink,1);end()
 }else if(n===4){
  for(let i=0;i<4;i++){at(179+i*178,323-i%2*32,1.35);house(0,0,1.75);end()}
  path('M460 247 Q389 143 389 108 A71 71 0 1 1 531 108 Q531 143 460 247Z',red,deep,3);oval(460,108,35,paper,deep,2)
 }else if(n===5){
  box(0,260,900,140,stone);oval(450,288,216,paper,ink,4,79);oval(450,286,176,teal,ink,3,57);
  for(let i=0;i<30;i++)oval(450+rand(-139,139),278+rand(-30,30),rand(7,21),pick([red,stone,mint]),deep,1,10);
  for(let i=0;i<5;i++){let pts=[];for(let j=0;j<10;j++){let q=j*PI/5-PI/2,r=j%2?22:48;pts.push(238+i*105+cos(q)*r,116+sin(q)*r)}poly(pts,i<3?red:paper,deep,3)}
 }else{
  quay(-16,940,339);
  for(let x of [325,516]){
   wall(x,57,18,282,deep);wall(x+42,211,18,128,deep)
  }
  wall(329,64,202,43,red);wall(329,127,202,30,red);
  poly([323,195,534,195,581,224,368,224],stone,deep,4);
  wall(363,224,222,20,red);
  line(342,82,581,144,deep,2);
  at(599,144,1,.18);box(-32,-53,120,78,paper,ink,2);c.font='47px Press';c.fillStyle=ink;c.fillText('$45',-11,0);end()
 }
}

// Plate for the "fish in water" passage in the lecture.
function goldfish(){
 box(0,0,900,580,paper);
 for(let j=0;j<16;j++){
  let y=j*38;
  for(let x=-60;x<960;x+=86)path('M'+(x+j%2*38)+' '+y+' q22 -13 43 0 t43 0',null,teal+'80',1.8)
 }
 for(let k=0;k<4;k++){
  at(330,300,k%2?1.04:1,.14*k-.26);
  if(k%2)c.scale(1,-1);
  path('M30 0 Q-213 -230 -311 -138 Q-208 -125 -152 -40 Q-63 53 30 0',stone,ink,4);
  for(let j=0;j<14;j++)path('M0 0 Q-116 '+(-155+j*12)+' '+(-290+j*10)+' '+(-135+j*6),null,rust,1);
  end()
 }
 path('M370 251 Q443 -27 572 186 L667 269 M395 334 Q370 478 496 451 Q566 429 586 351',red,ink,4);
 path('M271 298 Q481 65 683 229 Q828 331 672 368 Q489 488 271 298Z',stone,deep,6);
 c.save();c.clip();
 for(let x=270;x<621;x+=27)for(let y=127;y<478;y+=35)path('M'+x+' '+(y+(x%2)*17.5)+' q-31 17 0 35',null,teal,2.3);
 end();
 path('M643 201 Q528 317 666 372 M740 317 l-30 1',null,ink,4);
 oval(670,270,24,paper,ink,4);oval(676,270,14,deep);oval(681,264,4,paper);
 for(let i=0;i<4;i++)oval(779+i*20,248-i*41,9+i*3,paper,teal,2)
}
