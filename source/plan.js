// One coordinate system for the index and the chapter views.
const cityPath=[[34,340],[232,296],[526,258],[819,298],[1136,266],[1427,293],[1722,252],[1734,554],[1430,593],[1126,535],[840,584],[521,529],[213,566],[206,839],[502,875],[832,850],[1120,885],[1438,843],[1722,869]];
const PW=1950,PH=1060;
let chart;
function sectionPoint(i,t){
 const [x,y]=cityPath[i-1],[u,v]=cityPath[i];
 let k=sin(t*PI),a=sin(t*TAU+i)*k;
 return [mix(x,u,t)+(i===7?74*k:i===13?-60*k:a*7),mix(y,v,t)+k*sin(i*2)*31+a*18-(i===4&&state.detour===1?30*k*k:0)]
}
function streetLine(i,portion,color,width){
 let path=[];
 for(let j=0;j<=50;j++)path.push(...sectionPoint(i,j*portion/50));
 poly(path,null,color,width)
}
function monument(x,y,i){
 at(x,y,1);
 shadow(0,-8,87,11);
 if([1,4,10,14,15].includes(i)){
   if(i===4||i===15){frame(-62,-8,.73,5);bundle(34,-1,.61)}
   else if(i===10){
    for(let k=-2;k<=2;k++){house(k*42,-11+abs(k)*5,.56,k%2?1:-1)}
    for(let j=0;j<3;j++){at(j*47-67,-11,1);line(0,0,0,-29,ink,2);line(39,0,39,-29,ink,2);for(let k=0;k<8;k++)poly([k*5,-38,k*5+5,-38,k*5+6,-21,k*5,-21],k%2?paper:red,ink,.5);end()}
   }else{
    wall(-15,-35,37,35,stone);poly([-10,-35,-2,-117,10,-117,17,-35],paper,ink,2);
    for(let j=0;j<4;j++)box(-5-j,-104+j*21,17+j*2,8,red,ink,.8);
    box(-7,-139,23,23,stone,deep,2);for(let j=0;j<4;j++)line(-6+j*7,-138,-6+j*7,-117,deep,1);
    poly([-13,-140,4,-160,21,-140],red,ink,1.5);house(-33,-2,.77,-1);flag(4,-159,23,i)
   }
 }else if([5,6,8,9,18].includes(i)){
   house(-52,-8,1.05,-1);house(25,-22,1.2);house(-5,-1,.87,1);
   if(i===8||i===18){tower(52,-6,1.13,i===18);flag(40,-124,32,i)}
 }else if([3,11,12,16].includes(i)){
  wall(-71,-86,143,86,stone);box(-78,-92,156,8,paper,ink,1.7);
  for(let j=0;j<8;j++){windowcut(-59+j*16,-54,7,42);box(-68+j*18,-75,6,71,paper,ink,.85)}
  for(let j=0;j<3;j++)box(-78-j*4,-8+4*j,155+j*8,4,paper,ink,.8)
  if(i===11||i===3){
   c.save();c.beginPath();c.rect(-56,-168,112,76);c.clip();oval(0,-92,53,teal,ink,2,58);
   for(let j=0;j<9;j++)oval(0,-92,j*5.8+1,null,mint,.72,58);end();
   box(-7,-160,14,11,paper,ink);flag(0,-160,22,i)
  }else{poly([-84,-91,0,-137,84,-91],paper,ink,2);poly([-69,-96,0,-132,69,-96],teal,ink);oval(0,-110,11,paper,ink,2)}
 }else{
   house(33,-5,.76);tower(0,0,i===13?1.31:1.2,i===2||i===13);house(-54,-1,.62,-1);
   if(i===13){oval(-23,-104,18,paper,deep,2);line(-23,-104,-23,-119,ink,2);line(-23,-104,-34,-104,ink,2)}
   else flag(-22,-132,38,i)
 }
 end()
}
function makeChart(){
 seed=3331;
 chart=plate(PW,PH,2,()=>{
 box(0,0,PW,PH,paper);
 for(let k=0;k<16;k++)for(let j=0;j<9;j++){
  let x=123*k+rand(-14,18),y=115*j+rand(-8,16);
  at(x,y,1,rand(-.18,.18));
  for(let a=0;a<3;a++)for(let b=0;b<2;b++){
    let xx=a*34,yy=b*46,w=rand(29,34),h=rand(37,46);
    box(xx,yy,w,h,null,'#387574ac',.83);
    if(rand()<.54){box(xx+3,yy+3,w*.84,h*.55,null,'#346761a8',.7);
    for(let n=3;n<w*.8;n+=3)line(xx+n,yy+4,xx+n+3,yy+11,'#2656528a',.5)}
    else if(rand()<.6)planTree(xx+13,yy+25,.9)
  }end()
 }
 // A quay, two canals and the lower shore.
 for(let k of [0,1,2]){
  let height=x=>[364,675,966][k]+sin(.012*x+k*7)*18+cos(.026*x+1)*8+14*sin(.004*x);
  let edge=k===0?1578:1949,start=k===1?310:0;
  for(let j=-4;j<9;j++){let pts=[];for(let x=start;x<=edge;x+=4)pts.push(x,height(x)+3*j+rand(-.8,.8));poly(pts,null,j<0?teal:mint,1)}
  let pts=[start,k===2?1060:height(start)+22];
  for(let x=start;x<=edge;x+=3)pts.push(x,height(x));
  if(k===2)pts.push(edge,1060);else for(let x=edge;x>=start;x-=3)pts.push(x,height(x)+24);
  poly(pts,k===2?teal:'#80b6a8',deep,1.1);
  for(let j=0;j<2200;j++){let x=rand(start,edge),y=height(x)+rand(0,k===2?115:24);line(x,y,x+rand(1,18),y+rand(-1,1),pick([mint,teal,paper,deep]),.8)}
 }
 for(let i=1;i<cityPath.length;i++){streetLine(i,1,teal,22);streetLine(i,1,paper,20)}
 for(let i=1;i<=18;i++){
  let [x,y]=cityPath[i];
  for(let j=-3;j<=3;j++){
   let u=x+40*j,v=y-136+rand(-22,27);
   if(rand()<.67)house(u,v,rand(.38,.63),j%2?1:-1);else tree(u,v,rand(.55,1.2),true)
  }
  for(let j of [-1,1]){tree(x+j*117,y-66,1.2,i%2===0);tree(x+j*98,y-52,1.2,i%2!==0);if(rand()<.72)house(x+j*116,y-32,.46,j)}
  landmark(x,y,i);
 }
 for(let i=1;i<=18;i++){streetLine(i,1,paper,16);streetLine(i,1,'#b96f53',2)}
 for(const [i,x] of [206,370,550,780,1450,1760].entries())sail(x,1008+18*cos(i),i%2===1);
 for(let x of [240,856,1204]){at(x,387,.7);bridge();end()}
 for(let x of [480,1000,1350,1777]){at(x,690,.68);bridge();end()}
 });
}
function plate(w,h,d,fn){
 const can=document.createElement('canvas');can.width=w*d;can.height=h*d;
 let old=c;c=can.getContext('2d');c.scale(d,d);c.lineJoin=c.lineCap='round';fn();c=old;return can
}
function bridge(){
 poly([-20,-42,21,-42,25,45,-18,45],stone,ink,1.5);
 for(let i=-41;i<=44;i+=5)line(-19,i,23,i,deep,.6);
 for(let x of [-22,23]){line(x,-41,x,45,ink,4);line(x-1,-41,x-1,45,stone,1.6)}
}
function sail(x,y,dir){
 at(x,y,dir?.79:1.08);
 for(let j=0;j<7;j++)line(-60+j*7,12+j,29+j*7,13+j,mint,1)
 poly([-51,-5,51,-8,33,8,-36,8],ink,deep,1.5);line(-44,0,45,-3,stone,2);line(0,0,0,-92,deep,2);
 poly([-4,-84,-41,-12,-4,-13],paper,deep);poly([4,-77,43,-15,4,-15],dir?red:stone,ink);
 for(let j=1;j<6;j++)line(-4,-14-j*11,-40+5.7*j,-13-j*11,teal,.5);
 flag(0,-78,17,3);end()
}
function landmark(x,y,i){
 at(x,y,1);
 if(i===6||i===9||i===12||i===16){
  for(let z of [-54,54])tower(z,-73,.77,i===6);
 }
 if(i===14){at(-54,-9,.67);sail(0,-11,1);end()}
 if(i===5){tower(46,-43,1);flag(34,-146,32,i)}
 if(i===7){wall(-48,-101,58,70,stone,1);tower(-18,-87,.97);flag(-24,-184,35,1)}
 if(i===11){at(21,-158,1,-.57);box(-4,-9,77,14,teal,ink,2);box(68,-14,8,23,stone,ink,2);end()}
 if(i===4){at(50,-36,1);for(let d=0;d<7;d++){
  let v=-23*d;line(-7,v,7,v-23,rust,2);line(7,v,-7,v-23,red,1.4)
 }for(let j of [-7,7])line(j,0,j,-161,red,4);line(-121,-124,33,-156,red,4);line(-121,-134,33,-166,red,2);
 for(let j=0;j<15;j++)line(-121+j*10,-124-j*2,-111+j*10,-136-j*2,rust,1.8);
 line(-96,-128,-96,-72,rust,1.5);bundle(-115,-61,.6);end()}
 if(i===8){for(let x of [-65,-19,27]){at(x,-39,.8);house(0,-21,1);for(let j=0;j<9;j++)box(j*6-22,-52,6,14,j%2?paper:red,ink,.5);end()}}
 if(i===15){at(40,-59,1);for(let j of [-29,0,29]){wall(j,-88,15,75,rust);box(j-2,-90,19,5,ink)}end()}
 if(i===17){for(let j of [-62,62]){tower(j,-39,1.06);flag(j-11,-146,36,3)}}
 if(i===18){tree(60,-70,1.32,true);tree(-61,-73,1.6)}
 monument(0,-23,i);
 portico(i);
 end()
}
function portico(i){
 let a=([3,11,12,16,17].includes(i)?56:39),roof=i%3;
 shadow(0,-9,a+17,9);
 wall(-a,-71,2*a,57,paper);
 poly([a,-71,a+15,-83,a+15,-24,a,-14],stone,deep,1);
 for(let n=1;n<15;n+=1.6)line(a+n,-71-.76*n,a+n,-14-.66*n,teal,.7);
 if(roof===1){poly([-a-4,-68,-a+10,-85,a+19,-85,a+4,-68],teal,ink,1.3);
 for(let n=-a;n<a;n+=3)line(n,-68,n+14,-85,mint,.7)}
 if(roof===2){poly([-a-6,-69,0,-94,a+6,-69],teal,ink,1.8);poly([-a,-70,0,-90,a,-70],paper,teal);oval(0,-79,4,ink,teal)}
 if(!roof)for(let v=-a;v<a;v+=8)box(v,-78,4,9,stone,ink,.7);
 box(-a-3,-71,2*a+6,4,stone,deep,.9);
 for(let side of [-1,1]){
   at(a*side*.72,-20,1);
   windowcut(-5,-34,9,19);
   for(let j of [-8,6]){box(j,-38,2,37,stone,ink,.55);line(j+.5,-36,j+.5,-3,paper,.48)}
   box(-9,-40,18,2,stone,deep,.5);end()
 }
 for(let j=0;j<4;j++)box(-21-j*2,-14+j*2.7,42+4*j,2.75,stone,ink,.64);
 for(let n=0;n<18;n++){
  let v=PI*n/18;
  poly([17*cos(v),-40-17*sin(v),21*cos(v),-40-21*sin(v),21*cos(v+.175),-40-21*sin(v+.175),17*cos(v+.175),-40-17*sin(v+.175)],n%3?paper:stone,deep,.7)
 }
 for(let j of [-21,17])for(let k=0;k<5;k++)box(j,-40+k*5,4,5,stone,ink,.5);
 path('M-17 -14V-40A17 17 0 0 1 17 -40V-14Z',deep,ink,1);
 path('M-13 -15V-39A13 13 0 0 1 13 -39V-15Z','#f4b158',rust,.75);
 for(let j of [-11,-7,-3,1,5,9])line(j,-15,j,-39,stone,.46)
 box(-13,-16,26,1.5,red);line(-14,-39,14,-39,ink,1.5);line(0,-39,0,-14,ink,1.1);
 for(let j of [-1,1])oval(3*j,-25,.88,ink);
}
