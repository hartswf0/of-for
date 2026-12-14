// The same traveler, on the street and in the reading rooms.
const directory=$('#directory'),pulse=$('#pulse'),portal=$('#threshold');
const places=[
 'Log a goodbye','Read the log in five parts','Why compare a ritual and a log?','Repair a mismatch',
 'Inspect a phone','Read the same mark twice','Test a motive','Compare three screens',
 'Ask before inferring','Trace a public claim','Question an AI reply','Count or order chairs',
 'Test a deadline','Build a crossing','Try the axle','Compare revisions',
 'Find an earlier edition','Keep a field note'
];
const indexButtons=[...directory.querySelectorAll('[data-list]')];
function listView(k){
 indexButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));
 $('#quick').hidden=!!k;
 const list=$('#entries'),rows=k===2?reportOrder.map(reportEntry):k?screens.map(s=>[s.product,s.title]):STOPS.map((st,i)=>[st.site,places[i]]);
 list.innerHTML=rows.map(([name,task],i)=>'<button data-row="'+i+'"><small>'+num(i+1)+'</small><span>'+esc(name)+'<em>'+esc(task)+'</em></span><span>→</span></button>').join('');
 list.scrollTop=0;
 list.onclick=e=>{
  const item=e.target.closest('[data-row]');if(!item)return;
  const i=+item.dataset.row;
  if(k===2){
   const id=reportOrder[i];
   directory.close();openBook(id);return
  }
  if(k){Object.assign(S,{case:i,j:0,lens:0,side:0,thought:0,pick:-1});room=0}
  directory.close();go(k?5:i+1,true)
 }
}
indexButtons.forEach((b,k)=>b.onclick=()=>listView(k));
function openIndex(){
 listView(0);directory.showModal();lock()
}
$('#exitIndex').onclick=()=>directory.close();
directory.onclose=()=>lock();
$('#showIndex').onclick=openIndex;
const windowsByCase=new Map();
function phoneImage(id){
 if(windowsByCase.has(id))return windowsByCase.get(id);
 const img=new Image();windowsByCase.set(id,img);
 img.onload=()=>tick();
 loadPart('front'+id).then(x=>img.src='data:image/webp;base64,'+x).catch(()=>windowsByCase.delete(id));
 return img
}
function episode(i){
 const n=S.case,a=screens[n],j=S.j;
 const moment=[
 [3,'','',''],
 [0,'I wave as my sister’s ferry leaves. Can one color hold two feelings?','Proud and sad','Find words for goodbye'],
 [1,'Yesterday I chose ‘'+scales[S.score].toLowerCase()+'.’ Today it’s a bar in my history.','Uneasy about that label','Remember the whole day'],
 [1,'Did I remember it that way before I saw the chart?','Unsure of my memory','Hear my sister’s version'],
 [18,'I head to the print shop. The trail looks clear in the photo. It’s closed.','Unsure of the way','Reach the print shop'],
 [n,a.question,a.notes[j][0],a.notes[j][1]],
 [n,a.heads[S.side],a.notes[j][S.side*2],a.notes[j][S.side*2+1]],
 [n,a.heads[1],a.notes[j][2],a.notes[j][3]],
 [11,'I check my calendar. I missed a day. Was I too busy to make an entry?','Uneasy about the gap','Remember what happened'],
 [n,'I show the screen to a stranger. What did they see in the same mark?','Curious about their choice','Hear their own words'],
 [24,'Five people share the same clip of the square. How many saw it happen?','Alarmed by repetition','Find the first account'],
 [0,'I ask an assistant about the harbor. It only knows ‘'+scales[S.score].toLowerCase()+'.’','Wary of easy answers','Tell the rest of the story'],
 [25,'My sister is coming back for supper. Twelve of us, ten chairs.','Worried about two guests','Get everyone a seat'],
 [19,'I tap before nine. If my request arrives after nine, am I late?','Anxious about the ferry','Get to the pier on time'],
 [18,'I take the shortcut to meet her. The red line crosses the water. Can I?','Cautious at the water’s edge','Cross the gap safely'],
 [7,'A tractor blocks the lane. Its driver is gone. Can I push it aside?','Doubtful about the picture','Test what makes it roll'],
 [6,'In a film of the pier, the plank slides back by itself. Did I miss something?','Torn between two accounts','Compare the evidence'],
 [17,'I trace the way home on an old street plan. Who drew the first line?','Nostalgic for an earlier view','Revisit the first version'],
 [1,'My sister steps off the ferry. “Do you remember the day I left?”','Ready to talk','Tell her both feelings']
 ][i];
 if(i===1&&encounters.includes(n)&&n!==0){let k=encounters.indexOf(n);return [n,story[k],a.notes[0][0],a.notes[0][1]]}
 if(i===4&&S.detour)return [18,road(),S.detour===1?'Relieved to have a route':'Glad the road is open','Reach the print shop'];
 if(i===5&&n===0&&j===0)return [0,'The blue shape has a name for how I feel. Does it fit?', 'Still torn','Choose the closest label'];
 if(i===6&&n===0&&j===0)return [0,'I try to make the label fit my day. Then I try to make my day fit the label.','Uncertain about my memory','Make sense of the log'];
 if(i===7&&n===0&&j===0)return [0,'I catch myself checking how I feel before my phone even asks.','Curious about the next shape','Check in again'];
 return moment
}
function narrate(i){
 const [id,voice,mood,motive]=episode(i);
 const name=screens[id].product;
 const key=[W,H,i,id,voice,mood,motive].join('|');
 if(cap.dataset.key===key)return;
 cap.dataset.key=key;
 cap.querySelector('small').textContent='Jo  ·  '+num(i)+' / 18  ·  '+name;
 const phrase=cap.querySelector('p');
 phrase.textContent='“'+voice+'”';
 phrase.style.fontSize='';
 const maxY=staging.getBoundingClientRect().top+H*.661-(i%3===1?321:305)*streetScale();
 let size=parseFloat(getComputedStyle(phrase).fontSize);
 while(phrase.getBoundingClientRect().bottom>maxY&&size>16){size--;phrase.style.fontSize=size+'px'}
 pulse.querySelectorAll('span').forEach((s,k)=>s.textContent=k?motive:mood)
}
// Phone windows use the actual crops from the archived screen studies.
const frontageCache=new Map();
const spacing=332;
function streetHouse(i,wide){
 const key=i+'-'+wide;
 if(frontageCache.has(key))return frontageCache.get(key);
 const art=plate(360,368,2,()=>{
  seed=836+i*59;c.translate(180,343);
  for(let j=-2;j<=2;j++)house(j*61,-42-rand(0,37),rand(.62,1.15),j%2?-1:1);
  if(i%3===1)tower(-118,-39,1.13,true);
  if(i%3===0){tower(121,-36,1.26);flag(115,-159,32,i)}
  if(i===4||i===15)frame(53,-42,.93,6);
  else if(i===1||i===14)monument(105,-2,i);
  else if(i===7||i===13)monument(-99,-6,i);
  for(let side of [-1,1]){
   tree(side*rand(92,135),-18,rand(1.1,1.84),true);
   house(111*side,-8,rand(.72,1.01),side);
   tree(side*148,-12,rand(.74,1.18),false)
  }
  // The top light and side wall belong to the same masonry as the doorway.
  const a=wide/2+10,h=248;
  wall(-a,-h,2*a,h-7,stone);
  poly([a,-h,a+20,-h+10,a+20,-6,a,-7],teal,deep);
  for(let y=-h+13;y<-10;y+=5)line(a+1,y,a+20,y+4,ink,.82);
  for(let side of [-1,1]){
   box(side*(a-4)-3,-h,6,233,paper,deep,.9);
   for(let y=-h+6;y<-17;y+=13)line(side*a,y,side*(a-7),y,deep,.55);
   for(let v of [-h+4,-73,-23])box(side*(a-3)-5,v,10,5,stone,ink,.8)
  }
  if(i%3===2){
   poly([-a-5,-h,0,-h-30,a+5,-h],teal,ink,2);
   poly([-a+4,-h+1,0,-h-23,a-4,-h+1],paper,ink);
   oval(0,-h-10,6,red,ink)
  }else if(i%3===1){
   poly([-a-5,-h,-a+11,-h-20,a+19,-h-20,a+5,-h],teal,ink,1.6);
   for(let x=-a;x<a+5;x+=4)line(x,-h,x+13,-h-19,mint,.95);
   flag(-a+19,-h-20,32,i)
  }else{
   for(let x=-a;x<a-4;x+=12)wall(x,-h-11,8,11,paper);
   flag(a-8,-h,38,i)
  }
  for(let y of [-h-3,-80]){
   box(-a-4,y,2*a+9,7,paper,deep,1.1);line(-a-3,y+2,a+4,y+2,teal,1.25);
   box(-a,y+7,2*a,4,ink)
  }
  at(0,3,.87);portico(i);end();
  for(let side of [-1,1]){tree(side*(a+12),-9,rand(.76,1.2),true);if(side===-1)tree(side*(a+24),-3,.76)}
  if(i%4===1||i%4===3){
   const pos=i%4===1?-110:100;
   for(let j=0;j<8;j++){const x=pos+j*7;poly([x,-49,x+7,-49,x+5,-38,x-2,-38],j%2?paper:red,ink,.58)}
  }
  for(let j=-3;j<=3;j++)line(j*19,-2,j*19+15,-2,deep,.6)
 });
 frontageCache.set(key,art);
 if(frontageCache.size>10)frontageCache.delete(frontageCache.keys().next().value);
 return art
}
const background=[];
function backdrop(){
 if(background.length)return;
 background.push(plate(1080,260,1.5,()=>{
  seed=4302;c.translate(0,259);
  for(let x=1;x<1080;x+=27){
   let y=-58-33*sin(x/140)+rand(-23,20);
   if(rand()<.22)tower(x,y,rand(.7,1.09),rand()>.51);
   house(x,y,.61);tree(x+4,y+10,.9,true);
  }
 }));
 background.push(plate(800,100,1.5,()=>{
  seed=116;box(0,0,800,100,teal);
  for(let j=0;j<2100;j++){
   const x=rand(0,800),y=rand(0,100);line(x,y,x+rand(1,17),y+rand(-1,1),pick([sea,mint,deep,pale+'bb',paper+'77']),rand(.45,1.4))
  }
 }))
}
function facade(i,x,y,active){
 const id=i<1?[2,6,12,14,3,5][(-i)%6]:i>18?[2,6,12,14,3,5][i%6]:episode(i)[0];
 const img=phoneImage(id),w=round(154*screens[id].crop[2]/screens[id].crop[3]);
 at(x,y);c.drawImage(streetHouse(i,w),-180,-343,360,368);
 box(-w/2-3,-240,w+6,160,deep);
 if(img.naturalWidth){
  c.save();c.beginPath();c.roundRect(-w/2,-237,w,154,5);c.clip();
  c.drawImage(img,-w/2,-237,w,154);end()
 }
 if(active){
  box(-w/2-5,-81,w+10,13,deep,ink,.7);
  c.textAlign='center';c.fillStyle=paper;c.font='9px Press';
  c.fillText(screens[id].product,0,-71.7,w+6)
 }
 end()
}
// The atlas records each detail in coordinates of a 320-unit-wide phone.
function signAt(i){
 const id=episode(i)[0],screen=screens[id];
 const choice=[0,0,0,0,0,S.j,S.j,S.j,3,S.j,4,3,2,0,0,2,0,0,0][i];
 return screen.parts[choice]
}
function pointToSign(i){
 const id=episode(i)[0],screen=screens[id],[[u,v,w,h],label]=signAt(i);
 const k=154*screen.crop[2]/screen.crop[3]/320;
 const x=(u-160)*k,y=-237+v*k,mid=y+h*k/2;
 c.font='italic 13px Press, Georgia, serif';
 const words=label.split(' '),lines=[''];
 for(const word of words){
  const r=lines.length-1,s=(lines[r]+' '+word).trim();
  if(c.measureText(s).width>69&&lines[r])lines.push(word);
  else lines[r]=s
 }
 const a=-133,b=-55,hh=lines.length*14+10;
 box(x-1,y-1,w*k+2,h*k+2,null,paper,2.4);
 box(x-1,y-1,w*k+2,h*k+2,null,red,1.3);
 line(b,mid,x-1,mid,paper,3.6);line(b,mid,x-1,mid,red,1.9);
 oval(x-1,mid,3.1,red,paper,1.1);
 box(a+2,mid-hh/2+2,b-a,hh,deep);
 box(a,mid-hh/2,b-a,hh,paper,deep,1.25);
 c.textAlign='center';c.fillStyle=deep;
 lines.forEach((s,n)=>c.fillText(s,(a+b)/2,mid-hh/2+15+n*14,70))
}
function paintStreet(locationX,z,baseY,joX,stride,fade,stop,zoom){
 backdrop();let span=W/z;
 c.save();c.translate(W/2,baseY);c.scale(z,z);
 c.globalAlpha=.43;
 let offset=locationX*.53;
 for(let j=floor((offset-span/2)/1080);j<=(offset+span/2)/1080;j++)c.drawImage(background[0],1080*j-offset,-274,1080,260);
 c.globalAlpha=1;
 for(let j=ceilIndex(locationX-span/2-177);j<=floor((locationX+span/2+177)/spacing);j++)facade(j,j*spacing-locationX,-1-13*max(0,1-abs(j-locationX/spacing)),true);
 if(fade<.2&&zoom<.15&&stop>0){
   at(stop*spacing-locationX,-14);
   c.globalAlpha=(1-zoom/.15)*(1-fade/.2)*clamp(1-abs(stop*spacing-locationX)/75,0,1);
   pointToSign(stop);end()
 }
 let a=-span/2,b=span/2;
 box(a,-12,span,53,stone);
 for(let i=0;i<5;i++){
  let y=-12+i*10;line(a,y,b,y,deep,.68);
  for(let x=floor((a+locationX)/30)*30-locationX-(i%2)*15;x<b;x+=30){
   line(x,y,x-4,y+10,teal,.62);line(x+1,y+2,x+23,y+2,paper,1.1)
  }
 }
 for(let k=floor((locationX+a)/800);k<=(locationX+b)/800;k++)c.drawImage(background[1],k*800-locationX,34,800,100);
 line(a,33,b,33,ink,2.5);
 for(let k=floor((locationX+a)/spacing);k<=(locationX+b)/spacing;k++){
  let x=k*spacing-locationX;
  for(let u of [-112,141]){
   box(x+u,15,6,25,deep,ink);oval(x+u+3,15,4,paper,ink,.9,2)
  }
  if(k%2===0){at(x+37,90,.52);sail(0,0,true);end()}
 }
 const roadY=u=>6+4*sin(u/44)+3*cos(u/63)-(S.detour===1?12*Math.exp(-(((u-4*spacing+119)/43)**2)):0);
 const points=[];
 for(let u=a;u<=b+5;u+=4)points.push(u,roadY(u+locationX));
 poly(points,null,paper,7);poly(points,null,red,3.4);
 const y=roadY(joX);
 const x=joX-locationX;
 c.globalAlpha=1-zoom;
 at(x,y);oval(0,-40,17,paper+'99',null,1,22);walker(0,0,stride,1.08,red);end();
 end();
 // A wash of paper beneath Jo's account, with the quay still visible above.
 const top=c.createLinearGradient(0,0,0,H*.32);
 top.addColorStop(0,paper);top.addColorStop(.49,paper);top.addColorStop(.84,paper+'00');
 box(0,0,W,H*.32,top);
 const lo=H*(.695+.125*fade);
 const fog=c.createLinearGradient(0,lo,0,H);
 fog.addColorStop(0,paper+'00');fog.addColorStop(.27,paper+'f5');fog.addColorStop(.39,paper);fog.addColorStop(1,paper);
 box(0,lo,W,H-lo,fog)
}
const ceilIndex=x=>Math.ceil(x/spacing);
