// A small print shop. Coordinates in the town use a 1600 × 1000 artboard.
const ink='#073539',deep='#062e32',teal='#087678',sea='#117e7d',mint='#69bbb0',pale='#b8dac4',paper='#fff1d9',stone='#f9deb2',red='#ef400c',rust='#8d2609',blue='#088a99',PI=Math.PI,TAU=PI*2;
const {abs,sin,cos,sqrt,max,min,pow,hypot,floor,round}=Math;
const clamp=(t,l=0,h=1)=>min(h,max(t,l)),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>clamp(t)**2*(3-2*clamp(t)),ramp=(x,a,b)=>smooth((x-a)/(b-a));
let c,seed=34;
function rand(a=0,b=1){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296}
const pick=v=>v[floor(rand(0,v.length))];
function stroke(s,w){if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke()}}
function line(x,y,a,b,s=ink,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);stroke(s,w)}
function poly(p,f,s,w=1){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);if(f){c.closePath();c.fillStyle=f;c.fill()}stroke(s,w)}
function box(x,y,w,h,f,s,l=1){if(f){c.fillStyle=f;c.fillRect(x,y,w,h)}if(s){c.strokeStyle=s;c.lineWidth=l;c.strokeRect(x,y,w,h)}}
function oval(x,y,r,f,s,w=1,h=r){c.beginPath();c.ellipse(x,y,r,h,0,0,TAU);if(f){c.fillStyle=f;c.fill()}stroke(s,w)}
function path(d,f,s,w=1){let p=typeof d==='string'?new Path2D(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}return p}
function at(x,y,t=1,angle=0){c.save();c.translate(x,y);c.scale(t,t);if(angle)c.rotate(angle)}
function end(){c.restore()}
function shadow(x,y,w,h=w*.25){
 for(let i=0;i<h*1.5;i++){let v=rand(-1,1),l=sqrt(1-v*v)*w;line(x-l*rand(.55,1),y+v*h,x+l*rand(.55,1),y+v*h-.4,ink+'94',rand(.3,1.1))}
}
function wall(x,y,w,h,f,shade=0){box(x,y,w,h,f,ink,1);for(let i=0;i<h*w/44;i++){
 let u=x+rand(1,w-5),v=y+rand(0,h);line(u,v,u+rand(1,5),v,pick([ink+'78',paper+'96',ink+'46']),rand(.35,1.2))}
 if(shade)for(let i=0;i<w;i+=1.8)line(x+i,y,x+i,y+h,deep+'c0',.55)
}
function windowcut(x,y,w,h,dark=false){
 box(x-1.4,y-.8,w+2,h+1,dark?stone:'#c78d5f',ink,.52);box(x,y,w,h,deep);oval(x+w/2,y,w/2,deep,null,1,w*.45);line(x-2,y+h+1,x+w+1.8,y+h+1,dark?paper:ink,1.1);
 if(w>4){line(x+w*.5,y,x+w*.5,y+h,stone,.48);line(x,y+h*.46,x+w,y+h*.46,stone,.52)}
}
function house(x,y,t=1,dir=1){
 at(x,y,t);c.scale(dir,1);shadow(-10,-3,56,11);
 c.save();c.transform(1,-.245,0,1,0,0);
 wall(-36,-57,45,57,rand()<.6?paper:stone);
 poly([-36,-57,-13,-83,9,-57],paper,ink);windowcut(-15,-68,3.5,6);
 windowcut(-28,-43,5,11);windowcut(-6,-43,5,11);windowcut(-27,-19,4,8);windowcut(-12,-20,8,20);
 for(let j=0;j<7;j++)box(6,-8*j-7,3,5,'#9b765a77');
 end();c.save();c.transform(1,.255,0,1,9,-2.2);
 wall(0,-57,55,57,pick(['#a9936d','#9b8968','#c4b188']),1);
 for(let j=0;j<3;j++){windowcut(6+j*17,-44,5,10,true);windowcut(6+j*17,-21,5,10,true)}
 line(1,-54,55,-54,deep,5);end();
 let roof=pick([teal,'#0d676a','#005359','#139995','#267970']);
 poly([-39,-47,-13,-81,46,-67,67,-44,9,-57,-13,-76],deep,ink);
 poly([-13,-81,46,-67,67,-45,9,-59],roof,ink,1.8);
 for(let i=1;i<59;i+=2.2)line(-13+i,-80+i*.23,9+i,-60+i*.23,pick([deep,mint,pale,ink]),rand(.4,1));
 for(let i=0;i<5;i++)line(-12+i*4,-80+i*4,46+i*4,-66+i*4,ink+'ac',.6);
 line(-13,-82,46,-68,mint,1.5);
 if(rand()>.38){wall(29,-78,6,12,stone);box(28,-80,8,3,ink)}end()
}
function tower(x,y,t,church=false){
 at(x,y,t);shadow(-10,-3,44,8);c.save();c.transform(1,.17,0,1,0,0);wall(-36,-101,36,101,paper);end();
 c.save();c.transform(1,-.28,0,1,0,0);wall(0,-101,21,101,'#ad9873',1);end();
 windowcut(-26,-89,5,15);windowcut(-14,-87,5,15);windowcut(7,-89,5,14,true);
 for(let i=0;i<3;i++){box(-22,-62+19*i,2,6,ink);box(11,-62+19*i,2,6,ink)}
 if(!church){for(let i=0;i<6;i++)wall(-36+i*10,-114+min(i*2,10-i),6,9,i<4?paper:'#af956d');line(-36,-99,0,-93,ink,1.5)}
 else{poly([-40,-107,-9,-149,0,-100],teal,deep,1.7);poly([-9,-149,24,-107,0,-100],deep,deep);for(let i=-38;i<23;i+=3)line(i,-101-abs(i)*.18,-9,-148,mint,.64);line(-9,-148,-9,-159,deep,1.9);line(-13,-156,-5,-156,deep,1.8);line(-37,-68,0,-62,ink,2)}
 end()
}
function leaves(x,y,r,tint=false){
 const a=tint?teal:ink;
 oval(x,y,r,a,null,1,r*.83);
 for(let i=0;i<30;i++){let k=rand(0,TAU),d=rand(0,r),u=x+d*cos(k),v=y+d*sin(k)*.75;
 oval(u,v,r*rand(.16,.32),v>y?deep:pick([a,teal,deep]),null,1,r*.22)}
 for(let j=0;j<r*r*.65;j++){let k=rand(0,TAU),d=sqrt(rand())*r*1.1,u=d*cos(k),v=d*sin(k)*.83;
 let bright=(-v+u*.55)/r+rand(-.6,.6);line(x+u,y+v,x+u+rand(.2,1.8),y+v-rand(.4,2.2),bright>.92?pale:bright>.38?mint:bright>.12?teal:deep,rand(.45,1.7))}
}
function tree(x,y,t=1,slim=false){
 at(x,y,t);shadow(0,0,14,2.5);
 if(slim){poly([-1,0,-7,-24,-6,-46,0,-85,6,-47,7,-24,2,0],deep,ink);for(let i=0;i<180;i++){let v=rand(-76,-8),u=rand(-1,1)*min(6,(85+v)*.2);line(u,v,u+rand(-1,1),v-4,u>3?teal:ink,1.5)}}
 else{poly([-4,0,-1,-24,-17,-44,0,-31,13,-45,2,-22,3,0],ink);line(1,-18,2,0,stone,.6);leaves(-14,-39,14);leaves(14,-41,15);leaves(0,-51,17);leaves(-4,-40,12)}
 end()
}
function coast(x){
 return 857-88*Math.exp(-((x-186)**2)/16000)+33*sin(x*.0057-.85)+19*sin(x*.021+1)+10*sin(x*.042)+4*sin(x*.068)
}
function water(){
 for(let j=0;j<15;j++){
 let l=[];for(let i=-4;i<1606;i+=2){let x=i+.7*j*sin(i*.037),y=coast(i)+3*j+3*sin(j*.8+i*.026)+rand(-1,1);l.push(x,y)}
 poly(l,null,j%4===0?teal:'#42867a',rand(.4,1.1))}
 const edge=(x)=>coast(x)+18+239*Math.exp(-((x-813)**2)/84500);
 for(let j=0;j<4;j++){
 let pts=[-10,1210];for(let x=-10;x<1612;x+=2)pts.push(x,edge(x)+9*j+3*sin(x*.13+j)+rand(-2.5,3.5));pts.push(1610,1210);poly(pts,[pale,mint,sea,'#006463'][j])}
 for(let i=0;i<12700;i++){let x=rand(-16,1600),y=rand(780,1160),d=y-edge(x);if(d<0)continue;
 let w=rand(1,28),col=d<35?pick([paper,teal,paper,mint]):pick([mint,teal,ink,sea,pale+'aa']);
 poly([x,y,x+w*.4,y+rand(-1,1),x+w,y+sin(x*.01)*2],null,col,rand(.3,1.45))}
 for(let i=0;i<170;i++){let x=rand(0,1600),y=rand(856,1100);if(y<edge(x))continue;for(let k=0;k<7;k++){
 let u=x+rand(-15,17),v=y+rand(-3,3);line(u,v,u+rand(3,24),v+rand(-2,2),paper,rand(.4,1.45))}}
}
function rock(x,y,w,h){
 let top=x+w*rand(-.45,.45);
 poly([x-w,y,top-12,y-h,top+8,y-h-5,x+w*.65,y-h*.54,x+w,y+3],stone,ink);
 for(let i=0;i<w*1.6;i++){let u=rand(-1,1),a=top+u*w*.28,v=y-h+abs(u)*h*.2+rand(-4,5);
 poly([a,v,mix(a,x+u*w,.43)+7,v+h*.29,mix(a,x+u*w,.7)-3,v+h*.58,x+u*w,y+rand(-8,8)],null,u<.07?pick([ink,ink,deep,teal,teal]):pick([paper,stone,ink,'#a6805a']),rand(.5,1.63))}
}
function gate(){
 at(296,802);c.transform(1,-.22,0,1,0,0);
 wall(-94,-76,210,76,stone);
 for(let i=0;i<15;i++){for(let j=0;j<17;j++){let x=-94+j*12+(i%2)*5,y=-76+5*i;line(x,y,x+11,y,ink+'87',.52);line(x,y,x,y+4,ink+'85',.6)}}
 for(let j=0;j<17;j++)box(-94+j*12,-83,7,8,stone,ink,.66);
 path('M-18 1V-24A33 33 0 0 1 48 -24V1Z',deep,ink);path('M-18 1V-24A33 33 0 0 1 15 -57Q-2 -51 -4 -24V1Z','#958560',ink);
 for(let i=0;i<=18;i++){let a=PI*i/18;line(15+33*cos(a),-24-33*sin(a),15+42*cos(a),-24-42*sin(a),ink,.8)}
 for(let x of [-90,101]){wall(x-16,-83,32,86,stone);for(let j=0;j<15;j++)line(x-15,-80+j*5,x+15,-80+j*5,'#8c754a',.5);for(let j=0;j<5;j++)box(x-17+j*7,-89,5,8,stone,ink,.5);box(x-1,-61,3,11,ink)}
 end()
}
// Survey marks are plotted against the same road as the walker.
const route=[[0,549],[112,579],[175,599],[254,584],[308,620],[338,654],[405,692],[441,738],[515,720],[595,737],[661,697],[737,681],[864,714],[969,698],[1074,670],[1177,654],[1248,648],[1310,628],[1414,619],[1516,664],[1602,645]];
function street(x){
 let i=0;while(i<route.length-2&&route[i+1][0]<x)i++;
 let [a,A]=route[i],[b,B]=route[i+1],[h,H]=route[max(0,i-1)],[l,L]=route[min(route.length-1,i+2)],t=clamp((x-a)/(b-a));
 return mix(A,B,t*t*(3-2*t))+(b-a)*t*(1-t)*((1-t)*(B-H)/(b-h)-t*(L-A)/(l-a))
}
function trace(a,b,off,color,width){let v=[];for(let x=a;x<b;x+=2)v.push(x,street(x)+off);v.push(b,street(b)+off);poly(v,null,color,width)}
function planTree(x,y,s=1){
 at(x,y,s);line(0,0,0,-8,ink,.7);
 for(let j=0;j<7;j++){let u=rand(-4,4),v=rand(-12,-6);oval(u,v,rand(2,4),paper,ink,.6);for(let k=0;k<6;k++)line(u+rand(-2,1),v+rand(-1,2),u+rand(-2,0),v+rand(1,2),teal,.4)}end()
}
function plan(){
 // A curved grid divides into blocks, then parcels. Each frontage meets a street.
 function xy(u,v){let x=424+u*47+v*6+26*sin(.83*v+.34*u)+8*cos(u*1.54+v),y=497+v*32+u*4.35+15*sin(.7*u-.81*v)+7*sin(u*1.63+v*.2);return[x,y]}
 function lot(a,b,w,h,col){
 let pts=[...xy(a,b),...xy(a+w,b),...xy(a+w,b+h),...xy(a,b+h)];poly(pts,null,col,rand(.55,1.12));
 if(rand()<.71){for(let k=.05;k<1;k+=.09)line(...xy(a+w*k,b),...xy(a+w*k,b+h*.43),col,.37)}
 if(rand()>.35){let [x,y]=xy(a+w*.66,b+h);line(x,y,x-2,y-4,col,.8)}
 }
 for(let u=-3;u<12;u+=2)for(let v=-1;v<11;v+=2){
 let [x,y]=xy(u+.8,v+.8);if(y<458||x<381||x>931||y>coast(x)+3)continue;
 if(u>6&&v>6)continue;let col=x>854?'#21605fcc':ink;
 for(let i=0;i<2;i++){let a=u+.14+i*.86,b=v+.14;
 if(rand()<.19){planTree(...xy(a+.32,b+.49),1.4);planTree(...xy(a+.79,b+.68),1.08)}else{lot(a,b,.86,.65,col);if(rand()<.7)lot(a+.21,b+.65,.65,.2,col)}
 if(rand()>.22)lot(a,b+.92,.86,.8,col);else{lot(a,b+1.27,.58,.45,col);lot(a+.58,b+.91,.28,.81,col)}
 }}
 for(let i=0;i<16;i++)planTree(431+i*25,461+i*4+rand(-10,15),rand(.72,1.6));
 for(let j=0;j<6;j++){
 let u=520+j*67,v=street(u)+rand(25,46);
 if(j%2)planTree(u,v,1.62);else{at(u,v,rand(.4,.63));poly([-26,0,-26,-33,0,-51,27,-33,27,0,60,-11,60,-43,34,-60,0,-51,-26,-33,27,-33,60,-43],paper,ink,1.4);line(27,-33,27,0,ink,1.4);box(-11,-15,7,15,paper,ink,1);box(7,-28,5,7,ink);end()}}
}
function blueprint(){
 at(870,589);c.transform(.93,-.19,.55,.64,0,0);
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
 at(21+i*156,j*218);let k=i===0?'#238a928a':blue;
 c.setLineDash([9,4,2,3]);box(-18,-22,156,219,null,k,.9);c.setLineDash([]);
 box(0,0,128,159,null,k,1.4);box(4,4,120,151,null,k,.94);
 for(let a of [0,64,128])for(let b of [0,80,158]){box(a-3,b-3,6,6,paper,k,1);line(a-13,b,a+13,b,k,.69);line(a,b-13,a,b+13,k,.69)}
 for(let y of [25,99]){box(1,y,3,33,paper,k,.83);box(124,y,3,33,paper,k,.83)}
 line(65,3,65,80,k,2);line(4,80,48,80,k,2);line(68,80,124,80,k,2);
 c.beginPath();c.moveTo(48,80);c.arc(48,80,18,0,PI*.5);stroke(k,.8);
 if(i){for(let h=0;h<10;h++)line(99,91+6*h,122,91+6*h,k,.76)}
 line(0,177,126,177,k,.68);for(let a of [0,64,128])line(a-4,182,a+4,172,k,1);
 end()}
 end()
}
function village(){
 seed=728;
 for(let i=0;i<34;i++)tree(rand(-5,211),rand(389,505),rand(.66,1.4));
 tower(83,394,1);tower(152,442,.8);wall(-2,398,144,55,stone);for(let i=0;i<14;i++)box(i*10,391,6,8,stone,ink,.8);
 for(let i=0;i<21;i++)tree(i*10,rand(459,516),rand(.6,1.25),rand()>.7);
 for(let x of [218,239,249,269,285])tree(x,486,rand(.66,1.44),true);
 tower(370,560,.94,true);
 for(let h of [[25,488,.9],[115,511,1.15],[212,531,1.08],[274,543,.84],[335,546,.83],[408,560,.7],[475,585,.72]])house(...h);
 tree(71,532,1.21);tree(182,570,1.21);tree(426,569,.94);tree(494,563,.84,true);
 for(let h of [[20,568,1.1],[129,578,.96],[262,582,1.35],[376,611,.9],[455,638,1],[532,663,.74]])house(...h);
 tree(36,544,1.48);tree(81,618,1.25,true);tree(348,628,1.35);tree(430,620,1.23);tree(518,669,.78);
 house(441,668,.93,-1);
 trace(0,484,0,paper,14);trace(0,480,0,red,4.6);
 for(let h of [[45,655,1.41],[128,686,1.14],[198,639,1.14],[292,687,.72],[183,742,1.07],[251,738,1.1],[345,728,.63],[464,727,.84,-1]])house(...h);
 for(let i=0;i<32;i++)tree(rand(-11,173),rand(696,849),rand(.55,1.6),rand()>.82);
 for(let x=195;x<475;x+=14)tree(x,773-35*sin(x*.03),rand(.23,.72));
 gate();
 for(let x=-30;x<505;x+=19)rock(x,coast(x)+rand(26,68),rand(24,47),rand(59,112));
 for(let i=0;i<82;i++){let x=rand(0,497);if(x>291&&x<349)continue;leaves(x,coast(x)-rand(14,58),rand(10,25),true)}
 for(let i=0;i<1200;i++){
 let x=rand(-17,545),v=coast(x)+rand(44,96);
 line(x,v,x+rand(2,24),v+rand(-3,2),pick([teal,mint,paper,paper,teal,deep]),rand(.42,1.8))
 }
 tree(113,815,1.38);tree(506,806,1.04);tree(554,816,.74)
}
function beam(x,y,u,v,w=5){line(x,y,u,v,deep,w+1.9);line(x,y,u,v,teal,w);line(x-1,y-1,u-1,v-1,mint,w*.43);line(x-2,y-1.3,u-2,v-1.3,pale,.67)}
function frame(x,y,t,count=6){
 at(x,y,t);
 const pos=(i,j,h=0)=>[i*23+j*78,-i*7+j*18-h],n=count-1;
 for(let j=0;j<=8;j++)line(...pos(0,j/8),...pos(n,j/8),teal,.7);
 for(let j=0;j<2;j++){for(let i=0;i<n;i++){
 let a=pos(i,j),b=pos(i+1,j);
 poly([...a,...b,b[0],b[1]+15,a[0],a[1]+15],pale,ink,.75);
 for(let k=0;k<4;k++)line(a[0],a[1]+k*4,b[0],b[1]+k*4,ink,.5);
 for(let k=0;k<6;k++)line(a[0]+k*4,a[1]-k*1.24,a[0]+k*4,a[1]+13-k*1.24,ink,.44)
 }}
 for(let i=0;i<=n;i++){for(let j=0;j<=1;j++)beam(...pos(i,j),...pos(i,j,92),5.6)}
 for(let i=n;i>=0;i--){
 beam(...pos(i,0,90),...pos(i,1,90),4.2);
 for(let j of [0,1]){beam(...pos(i,j,91),...pos(i,.5,137),5);beam(...pos(i,j,67),...pos(i,j? .78:.22,90),3.3)}
 beam(...pos(i,.5,91),...pos(i,.5,136),3.8);
 }
 for(let j=0;j<=1;j++)beam(...pos(0,j,91),...pos(n,j,91),6.2);
 beam(...pos(0,.5,137),...pos(n,.5,137),4.3);
 end()
}
function bundle(x,y,t=1){
 at(x,y,t);for(let i=0;i<4;i++)for(let j=0;j<3;j++){
 let a=5*i,v=i*1.5-j*5;poly([a,v,a+68,v-17,a+68,v-21,a+63,v-22,a-5,v-5,a-5,v],mint,deep,.81);line(a,v-4,a+67,v-21,pale,1);box(a-5,v-4,5,4,teal,deep,.64)}
 end()
}
function yard(){
 seed=232;frame(1166,608,.97,7);frame(1449,613,1.08,7);
 bundle(1235,696,.8);frame(1291,755,1.11,6);frame(1495,830,.78,5);
 bundle(1355,835,1.35);bundle(1355,817,1.35);bundle(1370,798,1.14);bundle(1546,700,.72);
 shadow(1521,655,43,7);box(1513,631,58,19,red,rust,2);
 for(let i=0;i<=2;i++){let x=1523+i*12;line(x,637,x,352,rust,5);line(x+1,637,x+1,352,red,3)}
 for(let i=0;i<12;i++){let y=631-i*22.7;line(1522,y,1548,y,rust,2.8);line(1522,y-1,1548,y-1,red,1.9);line(1523,y,1535,y-23,red,2.9);line(1535,y-23,1548,y,red,3);line(1526,y,1546,y-23,rust,1)}
 box(1513,354,33,31,red,rust,1.5);box(1517,358,16,13,deep);line(1520,359,1520,368,mint,1.5);
 line(1537,301,1328,378,red,1.6);line(1537,301,1583,339,red,1.8);line(1537,301,1521,363,rust,2.1);line(1537,301,1547,363,red,4.5);oval(1537,301,4,red,rust,1.5);
 box(1563,340,26,22,rust);box(1567,338,24,18,red);
 at(1313,394,1,-.17);line(0,0,274,0,rust,5);line(0,-2,274,-2,red,2);line(13,-17,272,-17,red,3.5);
 for(let i=0;i<13;i++){let x=i*21;poly([x,0,x+12,-17,x+21,0],null,rust,3.1);poly([x+1,0,x+13,-17,x+22,0],null,red,2.2)}
 end()
}
function lift(t){
 let x=1430-77*t,y=472+63*t,u=394-(x-1313)*.172;
 box(x-7,u-3,14,9,rust);for(let a of [-2,2])line(x+a,u,x+a,y-50,rust,1.17);
 oval(x,y-50,4,red,rust,1.5);line(x,y-48,x-16,y+5,red,1.67);line(x,y-48,x+33,y-7,red,1.63);bundle(x-27,y+12,.93);
}
function flag(x,y,h,t){line(x,y,x,y-h,rust,1.5);let points=[];for(let i=0;i<40;i++){let j=sin(i*.16-t)*2+i*.13;points.push(x+i,y-h+j)}
 for(let i=39;i>=0;i--)points.push(x+i,y-h+sin(i*.16-t)*2+i*.13+9-i*.19);poly(points,red)}
function walker(x,y,t,s,coat=ink){
 at(x,y,s);oval(-6,0,16,ink+'65',null,1,2);
 for(let j of [-1,1]){
 let stride=sin(t)*j,heel=max(0,cos(t)*j);
 let u=stride*13,v=-heel*6-3;
 let k=6*heel+stride*6.66+1;
 poly([-1,-24,k,-14-heel*4,u,v,u+5,v],null,j===1?deep:teal,4.5);
 line(u-1,v,u+5,v,ink,3)
 }
 c.rotate(.17);box(-17,-42,10,17,deep,teal,1.4);line(-16,-36,-9,-36,mint,.6);
 poly([-8,-21,-9,-40,-5,-45,1,-45,4,-22],coat,deep,1.5);line(-7,-40,-7,-26,mint,.8);
 line(-3,-43,-2,-51,ink,4);oval(-1,-51,4.5,stone,deep,1,5.4);oval(-2,-53,4.9,ink,null,1,3.8);oval(2,-54,3,ink,null,1,1.8);
 let a=sin(t)*7;poly([-1,-40,-a,-31,6-a,-28-abs(a)*.6],null,ink,3.6);line(6-a,-28-abs(a)*.6,9-a,-29-abs(a)*.6,stone,2.1);end()
}
