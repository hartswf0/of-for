const $=s=>document.querySelector(s),one=@ONE@,baseDir='./';
const {stops:STOPS,social,screens,patterns,quote,pages,files}=DATA;
let state={score:2,detour:0};
const bank=new Map(Object.entries(DATA.first)),inflight=new Map();
function supply(id,data){bank.set(id,data)}
async function loadPart(id){
 if(bank.has(id))return bank.get(id);
 if(one)return document.getElementById('w'+id).textContent;
 const path=DATA.bundles[id];
 if(!path)throw Error('Unknown asset '+id);
 // Several details can request the same file while the camera is moving.
 if(!inflight.has(path)){
  const task=new Promise((resolve,reject)=>{
   const tag=document.createElement('script');
   tag.src=baseDir+path;
   tag.onload=()=>{tag.remove();resolve()};
   tag.onerror=()=>{tag.remove();reject(Error('Could not load '+path))};
   document.head.append(tag)
  });
  inflight.set(path,task.finally(()=>inflight.delete(path)))
 }
 await inflight.get(path);
 if(!bank.has(id))throw Error('Missing item '+id);
 return bank.get(id)
}
async function fileBytes(key){
 const data=await loadPart('file'+files[key]);
 const a=Uint8Array.from(atob(data),v=>v.charCodeAt(0));
 return new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
async function sourceFile(key){
 const body=new TextDecoder().decode(await fileBytes(key)),pool={};
 const ids=Array.from(new Set(Array.from(body.matchAll(/__of_(\d+)__/g),m=>m[1])));
 await Promise.all(ids.map(async id=>pool[id]=await loadPart('asset'+id)));
 return body.replace(/__of_(\d+)__/g,(_,id)=>pool[id])
}
async function showPlate(img,id,n){
 const key='pg'+id+'-'+n;
 img.dataset.plate=key;
 if(!bank.has(key)&&img===sheetImg){img.removeAttribute('src');$('#folio').classList.add('pending')}
 img.onload=()=>{if(img===sheetImg)$('#folio').classList.remove('pending');else if(img===docImage){$('.picture').classList.remove('pending');paintSheet()}};
 try {
  const data=await loadPart(key);
  if(img.dataset.plate===key&&(img===docImage||img===sheetImg))img.src='data:image/webp;base64,'+data
 }catch(err){
  if(img.dataset.plate!==key)return;
  if(img===docImage)$('#showPaper').textContent='Image unavailable · Open paper to retry';
  if(img===sheetImg)$('#folio').classList.remove('pending');if(img===sheetImg)img.alt='Page unavailable. Check the connection and reopen the paper.'
 }
}
function paperName(k){
 return ({0:'Colere AI',1:'You Were on Time',2:'The illustrated critique',3:'Studio · revised',4:'Geertz',5:'The five clauses',6:'Model of / Model for',7:'Eight Diagrams',8:'Where Do I Stand?',9:'Geertz on Screen',10:'Two Readings',11:'Five Operations',12:'Pattern Atlas',13:'Reading the Tap',14:'Who Confirms Whom?',15:'Which Side Changes?',16:'Design notes',17:'Studio · earlier'})[k]
}
const S=state,scales=['Very unpleasant','Unpleasant','Slightly unpleasant','Neutral','Slightly pleasant','Pleasant','Very pleasant'],encounters=[0,2,3,4,5,6,7,8];
const versions=STOPS.flatMap((s,i)=>s.web.map((v,k)=>[v==='movie'?'OF-FOR-The-Line.mp4':v,s.site+' · '+s.ed[k]]));
Object.assign(S,{case:0,j:0,side:0,mode:0,thought:0,lens:0,group:0,pick:-1,ai:0,voice:0,fix:0,arrive:3,time:0,bridge:0,cross:0,axle:0,drive:0,edit:0,film:0,revision:0,history:0,notes:{},recall:0,see:0,request:0});
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const choices=(key,options,label,sel=S[key])=>'<select data-key="'+key+'" aria-label="'+label+'">'+options.map((op,k)=>'<option value="'+k+'" '+(sel===k?'selected':'')+'>'+esc(op)+'</option>').join('')+'</select>';
const pair=(a,b)=>'<div class="of"><b>Model of</b>'+esc(a)+'</div><div class="for"><b>Model for</b>'+esc(b)+'</div>';
const press=(key,k,text,attr='')=>'<button data-key="'+key+'" data-value="'+k+'" aria-pressed="'+(S[key]===k)+'" '+attr+'>'+esc(text)+'</button>';
const row=(key,texts,cls='actions')=>'<div class="'+cls+'">'+texts.map((t,i)=>press(key,i,t)).join('')+'</div>';
const action=(key,val,label)=>'<div class="actions"><button data-key="'+key+'" data-value="'+val+'">'+esc(label)+'</button></div>';
const nums=()=>row('j',['1','2','3','4','5'],'pips');
const header=(s)=>'<h2>'+esc(s)+'</h2>',p=s=>'<p>'+esc(s)+'</p>',rsp=s=>'<p class="response">'+esc(s)+'</p>';
const memo=(id,label,hint)=>'<label class="fine">'+esc(label)+'<textarea rows="2" placeholder="'+esc(hint)+'" data-memo="'+id+'">'+esc(S.notes[id])+'</textarea></label>';
const range=(k,end,caption)=>'<input type="range" min="0" max="'+end+'" value="'+S[k]+'" data-slide="'+k+'" aria-label="'+esc(caption)+'">';
const zone=(key,k,x,y,w,h,text)=>press(key,k,'','aria-label="'+esc(text)+'" class="bracket" style="left:'+100*x+'%;top:'+100*y+'%;width:'+100*w+'%;height:'+100*h+'%"');
const pin=(k,x,y,t)=>press('j',k,k+1,'aria-label="'+esc(t)+'" class="hot" style="left:'+x*100+'%;top:'+y*100+'%"');
const when=t=>t?'9:0'+(t-1):'8:59';
const road=()=>['The road is still closed.','The map takes us around the closure.','The crew rebuilt the road along the old line.'][S.detour];
const receipt=()=>['The server received the file at '+when(S.arrive)+'.','You pressed Submit at 8:59.'][S.time]+' '+(S.time||S.arrive<=1?'On time.':'Late. The portal asks for an extension.');
let focusSheet,docImage;
const studies=['Memory','Readiness','Achievement','Belonging','Place','Taste','Value','Desirability'];
const story=['At the harbor I said goodbye to my sister. I felt proud and sad. Which feeling will the log keep?','I woke up rested. The ring says I should take it easy.','I slowed down to wait for a friend. The leaderboard counts every second.','I stopped seeing a friend’s posts. Have we grown apart?','I ask where people eat. I see the places that already have reviews.','I loved the meal. Then I saw three stars.','I look at the asking prices before I list my chair.','A quiet inbox tells me how many replies I received. Who saw the profile?'];
const changes=['Tomorrow I might call it a bad day.','I look for signs of fatigue I missed.','Next time I might leave my friend behind.','I stop calling a friend I miss.','My visit adds another review to the busiest place.','I hesitate to recommend the restaurant.','My price becomes the next seller’s evidence.','I rewrite my profile for an audience I can’t see.'];
const concepts=['A system of symbols','Moods and motivations','An order of existence','An aura of factuality','What feels uniquely realistic'];
function logReading(j){
 const label='“'+scales[S.score].toLowerCase()+'”';
 return [
  'A shape moves with my thumb. The label '+label+' and a date turn my goodbye into an entry.',
  'Unease can color the evening. Wanting to understand it gives me a reason to check the log again.',
  'The scale suggests that every feeling, even a mixed one, has a place on a single line. Do I agree?',
  'I chose '+label+' in a hurry. When I see it in a dated chart, my guess looks like a measurement.',
  'When I retell the goodbye, '+label+' may feel like the only honest account. What might my sister remember?'
 ][j]
}
// Selected passages from the eight scans in volume 4. Page numbers refer to print.
const geertz=[
 ['What is a symbol?', 'A symbol carries an idea. Even a number can do this.', 'The number 6, written, imagined, laid out as a row of stones, or even punched into the program tapes of a computer, is a symbol.'],
 ['What does the lamp teach?', 'A Javanese mystic takes his experience as a hint of divine presence. Keeping his gaze steady also trains him to control how he shows emotion.', 'And the same self-discipline which rewards a Javanese mystic staring fixedly into the flame of a lamp with what he takes to be an intimation of divinity drills him in that rigorous control of emotional expression which is necessary to a man who would follow a quietistic style of life.'],
 ['What persists?', 'A motive can persist across many occasions. One tap gives us little evidence of a lasting habit.', 'A motivation is a persisting tendency, a chronic inclination to perform certain sorts of acts and experience certain sorts of feeling in certain sorts of situations.'],
 ['Mood or motive?', 'Jo feels sad because her sister left. She wants to call because she hopes to stay close.', 'We interpret motives in terms of their consummations, but we interpret moods in terms of their sources.'],
 ['What is a perspective?', 'A perspective shapes what we notice and how we understand it.', 'But to speak of “the religious perspective” is, by implication, to speak of one perspective among others.'],
 ['Why does it feel true?', 'For Geertz, taking part in a ritual can make a belief feel convincing.', 'For it is in ritual—that is, consecrated behavior—that this conviction that religious conceptions are veridical and that religious directives are sound is somehow generated.'],
 ['Where does the comparison end?', 'People use symbols in many practices. Sharing a feature with a ritual does not make logging a mood religious.', 'Of course, all cultural performances are not religious performances, and the line between those that are and artistic, or even political, ones is often not so easy to draw in practice, for, like social forms, symbolic forms can serve multiple purposes.'],
 ['What carries over?', 'What seems compelling during a ritual may feel different later. We can ask what lasts after Jo puts the phone away.', 'But religious belief in the midst of ritual, where it engulfs the total person, transporting him, so far as he is concerned, into another mode of existence, and religious belief as the pale, remembered reflection of that experience in the midst of everyday life are not precisely the same thing.']
];
function present(i){
 const j=S.j,n=S.case,a=screens[n],part=a.parts[j],note=a.notes[j],who=n+'-'+j;
 const cases=(ct=30)=>choices('case',screens.slice(0,ct).map((s,k)=>num(k+1)+'  '+s.product+' · '+s.title),'Screen');
 let d=8,b=1,crop=[0,0,1,1],inked=true,over='',txt='',desc='',extra='',label='';
 const set=(doc,page,region,alt,tint=true)=>{d=doc;b=page;crop=region;desc=alt;inked=tint};
 switch(i){
 case 1:{
  let k=max(0,encounters.indexOf(n));
  set(8,k+1,[.033,.049,.967,.492],studies[k]+' · illustrated encounter',false);
  txt=choices('encounter',encounters.map((id,r)=>r?screens[id].product:'Mood log'),'Encounter',k)+header(['Can one label hold both?','Do I feel rested?','Was it a good run?','Are we still close?','Where do locals eat?','Can I trust my taste?','What is it worth?','Was I rejected?'][k])+p(story[k]);
  if(k===0)txt+='<div class="gauge">'+range('score',6,'How pleasant did it feel?')+'<output id="mood"></output></div><p class="fine" id="recap"></p>';
  else txt+=row('recall',['What I saw','What I might do'])+rsp(S.recall?changes[k]:screens[n].heads[0]);
  extra='<button data-book="7" data-page="'+k+'">Diagram</button>';break
 }
 case 2:{
  set(5,0,[.039,.166,.506,.517],'Five parts of Geertz’s definition arranged around a lamp',false);
  over=[[.50,.12],[.22,.36],[.8,.36],[.5,.58],[.5,.86]].map(([x,y],k)=>pin(k,x,y,concepts[k])).join('');
  txt='<small>From lamp to log · '+(j+1)+' / 5</small>'+header(concepts[j])+p('“'+quote[j]+'”')+nums()+rsp(logReading(j))+action('see',+!S.see,S.see?'Return to the lamp':'Read the whole sentence');
  if(S.see)txt=header('A religion is…')+'<p>'+quote.map((q,k)=>press('j',k,'('+ (k+1)+') '+q,'class="clause"')).join(' ')+'</p>'+action('see',0,'Return to the lamp');
  break
 }
 case 3:{
  set(4,1,[.506,.472,.90,.626],'A man from Java watches a lamp at night',false);
  label='Read the passage · Geertz, p. 17';
  txt=header('A lamp and a mood log')+
   p('Geertz describes a mystic from Java, Indonesia. Watching the flame gives him a sense of divine presence. Holding his gaze steady trains him to control how he shows emotion.')+
   p('Jo feels proud and sad. Her log says “'+scales[S.score].toLowerCase()+'.” She might learn to tell the story in the log’s terms.')+
   rsp('Both practices can teach a response. To find out if the label guides Jo, ask how she remembers the goodbye.');
  break
 }
 case 4:{
  set(6,1,[.05,.18,.95,.54],'A route on the map and the harbor road',false);label='Compare the dam and its plan';
  over=zone('detour',1,.02,.03,.47,.92,'Redraw the map')+zone('detour',2,.51,.03,.47,.92,'Reopen the road');
  txt=header('The road closes. What changes?')+p('A surveyor and a road crew carry the same drawing. Who should correct the mismatch?')+'<div class="actions">'+press('detour',1,'Redraw the map')+press('detour',2,'Reopen the road')+'</div>'+rsp(road())+p(['Try either change. What stays the same?','Model of. The street is the evidence. The line must move.','Model for. The line is the instruction. The street must change.'][S.detour]);
  if(S.detour)txt+='<div class="actions"><button data-map>See the street</button>'+press('detour',0,'Undo')+'</div>';break
 }
 case 5:{
  const body=pair(part[3],part[5]);
  return studyRoom(i,cases(),body,n<10?9:12,n<10?n:n+15,n<10?[.005,.122,.385,.818]:[.38,.085,.62,.431])
 }
 case 6:{
  const sentence=a.twins[S.side].map((t,k)=>press('j',k,'('+ (k+1)+') '+t,'class="clause"')).join(' ');
  const body=row('side',['Model of','Model for'],'halves')+header(a.heads[S.side])+'<p>'+sentence+'</p>';
  const region=n<10?(S.side?[.384,.141,.972,.737]:[.028,.141,.616,.737]):(S.side?[.416,.086,.98,.431]:[.02,.086,.584,.431]);
  return studyRoom(i,cases(),body,n<10?10:12,n<10?n:n+15,region)
 }
 case 7:{
  const y=.467+.0876*j;
  const reading=S.lens===2?rsp(note[5])+p(note[6]):'<p class="readout"><b>Possible mood</b>'+esc(note[2*S.lens])+'</p><p class="readout"><b>Possible motive</b>'+esc(note[2*S.lens+1])+'</p><p class="readout"><b>Watch for</b>'+esc(note[4])+'</p>';
  return studyRoom(i,cases(),row('lens',['Model of','Model for','Rival'])+reading,n<10?11:12,n<10?n:n+15,[.389,y,.611,y+.085])
 }
 case 8:{
  const pat=patterns[S.group];
  return studyRoom(i,choices('group',patterns.map(x=>x.name),'Pattern'),header(pat.q)+p(pat.concept)+rsp(S.pick>=0?pat.test:'Choose a detail to take into the interview.'),12,S.group,[.03,.192,.97,.638])
 }
 case 9:{
  const fields=memo(who,'Field note','What did the person say or do?');
  const compare='<button class="compare" data-key="thought" data-value="'+(+!S.thought)+'" aria-expanded="'+!!S.thought+'">'+(S.thought?'Hide hypotheses':'Compare hypotheses')+'</button>';
  const reading=S.thought?'<section id="ideas">'+hypotheses(note)+'<p class="readout"><b>Another explanation</b>'+esc(note[5])+'</p></section>':'';
  const ask=n===0&&j===3?'How would you describe that feeling to a friend?':note[6];
  return studyRoom(i,cases(),header(ask)+fields+compare+reading,13,n+1)
 }
 case 10:{
  const demo=social[S.ai],r=demo.rows[j];
  const body=header(demo.title)+row('voice',['Reading','Mood & aim','Rival'])+[p(r[0])+rsp(r[3]),p(r[1])+rsp(r[2]),p(demo.rival)+rsp(demo.ask)][S.voice];
  const path=demo.flow.slice(0,5).map((t,k)=>press('j',k,(k+1)+'   '+t)).join('');
  docImage=null;focusSheet={d:14,b:2+S.ai,crop:[.04,.119,.96,.234]};
  surface.innerHTML='<div id="bench" class="study publicCase"><div id="artifact">'+choices('ai',social.map(x=>x.surface),'Public case')+'<div class="pathSteps">'+path+'</div></div><div id="readingDesk">'+body+'<button id="showPaper" class="sourceLink">Who Confirms Whom? · p. '+(3+S.ai)+'</button></div></div>';
  return
 }
 case 11:{
  set(0,9,[.24,.02,.76,.593],'A fish suspended in water');
  txt=header('What can’t the assistant see?')+p('The fish lives in water. Jo’s words live in a story. All the assistant gets is one label, “'+scales[S.score]+'.”')+row('mode',['Report','Advise','Ask'])+rsp(['“You logged '+scales[S.score].toLowerCase()+'.”','“You should spend '+(S.score<3?'less':'more')+' time by the water.”','“What else happened that day?”'][S.mode])+p(['The answer repeats the record.','Where did the assistant learn that the harbor caused the feeling?','The question leaves room for the story the scale lost.'][S.mode]);break
 }
 case 12:{
  set(15,0,[.065,.225,.932,.487],'Ten blue chairs and two empty positions. The record says twelve.');
  txt=header('Ten chairs. The sign says twelve.')+p('What job does the number have?')+row('fix',['Count','Plan','Request'])+rsp([S.request===1?'The sign now says ten. Nobody moved a chair.':'The sign should match the room.',S.request===2?'Two new chairs fill the gaps. The sign still says twelve.':'The room should match the plan.',S.request===3?'A porter accepted the order. Ten chairs remain. A promise is not a delivery.':'Who agrees to bring two more chairs?'][S.fix])+action('request',S.request?0:S.fix+1,S.request?'Undo':['Correct the sign','Add two chairs','Accept the order'][S.fix]);break
 }
 case 13:{
  set(1,0,[.055,.202,.946,.334],'A timeline from 8:59 to 9:05. Submission at 8:59.');
  txt=header('You pressed at 8:59.')+p('The rule says “Press Submit by 9:00.” Change the network delay.')+'<label>Arrival · <output id="arrival"></output>'+range('arrive',6,'Time of receipt')+'</label>'+row('time',['Use arrival','Use press'])+'<p id="verdict" class="response"></p>';break
 }
 case 14:{
  set(3,1,[.05,.56,.96,.80],'Jo at the gap between the piers');
  over='<button id="plank" class="drag" aria-label="'+(S.bridge?'Lift the plank':'Fit the plank')+'" style="top:68%;left:69%;width:31%;height:32%"></button>';
  txt=header('Can Jo cross?')+p(S.bridge?(S.cross?'Jo reached the other side. What happens if you lift the plank?':'The plank connects the piers. Try the crossing.'):S.cross?'Jo made the trip. The line remains. Would you follow it now?':'Drag the loose plank between the piers.')+'<div class="actions">'+press('bridge',+!S.bridge,S.bridge?'Lift the plank':'Fit the plank')+(S.bridge?press('cross',S.cross===1?2:1,S.cross===1?'Walk back':'Cross'):'')+(S.cross?press('resetspan',0,'Reset'):'')+'</div>'+rsp(S.cross?'The red line records a walk. A builder could use it to replace the span.':'A drawing of a crossing can’t hold a traveler.');
  extra='<button data-book="17" data-page="1">First edition</button>';break
 }
 case 15:{
  set(3,2,S.axle?[.097,.131,.884,.506]:[.06,.551,.955,.802],S.axle?'Tractor with rear axle':'Tractor and loose rear axle');
  over=zone('axle',+!S.axle,S.axle?(S.drive?.35:.18):.55,.32,S.axle?.25:.42,.62,S.axle?'Remove axle':'Fit axle');
  txt=header('Does the tractor roll?')+p('The seat is empty. Does that explain why the rear wheels don’t turn?')+'<div class="actions">'+press('axle',+!S.axle,S.axle?'Remove axle':'Fit axle')+press('drive',1,'Push')+'</div>'+rsp(S.drive?(S.axle?'It rolls with the seat empty. The axle made the difference.':'The back drags. The wheels lie beside the tractor.'):'Try a push before and after you fit the axle.');
  extra='<button data-book="16" data-page="0">Design notes</button>';break
 }
 case 16:{
  const item=DATA.critique[S.edit];
  set(2,S.edit+1,[.054,.209,.481,.569],'Earlier and revised designs for '+item[1]);
  if(S.edit===0){
   desc='The crossing in the film and on your walk';
   txt=choices('edit',DATA.critique.map(x=>x[1]),'Prototype')+header('Who put the plank back?')+
    '<div class="gauge">'+range('film',270,'Move through the film')+'<output id="timecode"></output></div>'+
    '<p id="lineWords"></p>'+rsp(S.cross&&!S.bridge?'On your walk, Jo crossed. You took the plank away. The film puts it back.':S.bridge?'You put the plank in place. In the film it moves by itself.': 'On your walk the gap is open. In the film it closes. Who did the work?')+
    '<div class="actions"><button data-go="14">Return to the pier</button>'+press('revision',+!S.revision,S.revision?'Close critique':'Read critique')+'</div>'+
    (S.revision?p(item[5])+p(item[6])+p(item[7]):'');break
  }
  over=[0,1].map((v,k)=>zone('revision',v,k*.517,0,.482,1,k?'Revised':'Earlier')).join('');
  txt=choices('edit',DATA.critique.map(x=>x[1]),'Prototype')+header(item[2])+row('revision',['Earlier','Revised','Test'])+'<p class="fine">'+esc(item[5+S.revision])+'</p>';break
 }
 case 17:{
  d=-1;desc='The complete street plan';label='Explore the plan';
  txt=header('Who chose this route?')+p('These eighteen stops tell the story of my walk. If I start at a different door, what changes?')+'<div class="actions"><button data-map>Choose a building</button></div><p class="fine">Archive · 40 interactive editions and one film</p>'+choices('history',versions.map(v=>v[1]),'Archived edition')+'<div class="actions"><button id="download">Save edition</button></div><output id="progress"></output>';break
 }
 case 18:{
  d=-1;desc='Jo sees her sister again at the harbor';label='Return to the map';
  txt=header('What did the log leave out?')+p('I almost read her the entry. “'+scales[S.score]+'.”')+rsp(S.cross&&!S.bridge?'I remember the gap. My line was true when I crossed. Then the plank came up.':S.cross?'I remember the line I left across the water. It shows where I walked. It can’t tell her why.':S.detour?road():'She waits. I put the phone in my pocket.')+p('“I was so proud of you,” I tell her. “And I missed you before the boat even left.”')+memo('home','What would you tell her?','I remember …')+'<div class="actions"><button id="notes">Save my walk</button><button data-go="0">Walk again</button></div>';break
 }}
 focusSheet={d,b,crop};
 let [x,y,r,h]=crop,[iw,ih]=d>=0?pages[d][1][b]:[PW,PH];
 const inFilm=i===16&&!S.edit;
 const ratio=inFilm||[1,14,15,18].includes(i)?900/400:i===3?900/292:i===4?912/200:(r-x)*iw/((h-y)*ih);
 const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21"/></svg>';
 $('#workspace').innerHTML='<div id="bench"><div id="artifact"><div id="visual" class="'+(inked?'tint':'')+'" style="--ratio:'+ratio+'"><div id="artpiece"><button class="picture" aria-label="'+esc(desc)+' · '+(d>=0?'See full paper':'Explore city')+'"><canvas></canvas></button>'+over+'</div></div><div id="tag"><button id="showPaper">'+icon+(label||paperName(d)+' · p. '+(b+1))+'</button>'+extra+'</div></div><div id="readingDesk">'+txt+'</div></div>';
 // Reuse the two scenes from the opening. The source is available on demand.
 if(inFilm||[1,14,15,18].includes(i)){
  if(i===18)passTime=performance.now();

  docImage=null;fitRoom();liveText();paintSheet();
  if(i===14)wireBridge();
  return
 }
 if(i===3||i===4){
  docImage=null;
  const canvas=$('.picture canvas'),g=canvas.getContext('2d');
  const art=i===3?[$('#vigil')]:[$('#planView'),$('#roadView')];
  canvas.width=art[0].width*art.length;canvas.height=art[0].height;
  art.forEach((im,k)=>g.drawImage(im,k*im.width,0));
  if(i===3)$('#bench').classList.add('lesson');
  fitRoom();return
 }
 let img=d<0?chart:new Image();docImage=img;
 if(d>=0){
  const key='view'+d+'-'+b+({6:S.side?'R':'L',7:'j'+j,15:S.axle?'b':'a'}[i]||'');
  const picture=$('.picture');
  picture.classList.add('pending');
  img.onload=()=>{if(docImage===img){picture.classList.remove('pending');paintSheet()}};
  const original=()=>{img.partial=false;showPlate(img,d,b)};
  const place=data=>{
   if(img!==docImage)return;
   img.partial=i!==12;
   img.onerror=()=>{img.onerror=null;original()};
   img.src='data:image/webp;base64,'+data
  };
  if(bank.has(key))place(bank.get(key));else loadPart(key).then(place).catch(original)
 }else paintSheet();
 fitRoom();liveText();

}
function fitRoom(){
 const f=$('#bench');if(!f||f.classList.contains('study'))return;
 const r=$('#readingDesk'),v=$('#visual'),a=$('#artpiece');
 const aspect=+v.style.getPropertyValue('--ratio');
 const art=$('#artifact'),tag=$('#tag');
 art.style.flex='';art.style.height='';art.style.maxHeight='';
 const avail=W<=H?min(f.clientHeight*.49,f.clientHeight-r.offsetHeight-parseFloat(getComputedStyle(f).rowGap)):f.clientHeight;
 const reserve=tag.offsetHeight+parseFloat(getComputedStyle(tag).marginTop);
 const w=min(v.clientWidth,max(min(158,f.clientHeight*.32),avail-reserve)*aspect);
 art.style.flex='none';art.style.height=(w/aspect+reserve)+'px';art.style.maxHeight='none';
 v.style.maxHeight=w/aspect+'px';
 a.style.width=w+'px';a.style.height=w/aspect+'px';
 if($('#plank'))Object.assign($('#plank').style,S.bridge?{left:'36%',top:'54%',width:'28%',height:'31%'}:{});
}
function liveText(){
 if($('#mood')){
  $('#mood').textContent=scales[S.score];
  $('#recap').textContent='Tomorrow the log will say “'+scales[S.score]+'.” Will I remember both feelings?'
 }
 if($('#arrival')){$('#arrival').textContent=when(S.arrive);$('#verdict').textContent=receipt()}
}
let ghost=null,passTime=-Infinity,liveFrame=0;
function playLine(tenths){
 const slider=$('[data-slide="film"]');
 if(!slider)return;
 S.film=tenths;slider.value=tenths;
 const t=tenths/10,[,time,title,caption]=lineWords(t);
 $('#timecode').textContent='0:'+num(floor(t))+' / 0:27';
 slider.setAttribute('aria-valuetext',floor(t)+' seconds. '+title);
 const words=$('#lineWords'),sentence=(time==='OF / FOR'?'':time+'. ')+title+(t<3.7?'. ':' ')+caption;
 if(words.textContent!==sentence)words.textContent=sentence;
 cut($('.picture canvas'),900,400,()=>lineScene(t),min(2,max(1,D)))
}
function paintSheet(){
 if(room===16&&!S.edit)return playLine(S.film);
 if([1,14,15,18].includes(room))return liveScene();
 const el=$('.picture canvas'),im=docImage;if(!el||!im?.width)return;
 const {d,crop:[x,y,r,h]}=focusSheet;
 const sx=im.partial?0:x*im.width,sy=im.partial?0:y*im.height,sw=im.partial?im.width:(r-x)*im.width,sh=im.partial?im.height:(h-y)*im.height;
 el.width=round(sw);el.height=round(sh);const g=el.getContext('2d');
 g.drawImage(im,sx,sy,sw,sh,0,0,el.width,el.height);
 const rect=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(a,b,w,h)};
 const pathline=(x,y,u,v,col,size)=>{g.lineWidth=size;g.strokeStyle=col;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()};
 if(d<0){
  g.scale(el.width/PW,el.height/PH);
  for(let j=1;j<=18;j++)for(let l=0;l<60;l++)pathline(...sectionPoint(j,l/60),...sectionPoint(j,(l+1)/60),red,5);
  return
 }
 if(room===12){
  g.scale(im.width/480,im.height/652.8);g.translate(-x*480,134-y*652.8);
  if(S.request===2)for(let off of [47.5,95])g.drawImage(im,109*im.width/480,238*im.height/652.8,36*im.width/480,45*im.height/652.8,109+off,104,36,45);
  if(S.request===3){g.fillStyle=teal;g.font='italic 16px Press';rect(307,115,135,43,'#f2efdf');g.fillStyle=teal;g.fillText('2 on order',319,138)}
  if(S.request===1){rect(310,48,69,51,'#f2efdf');g.font='55px Press';g.fillStyle=rust;g.fillText('10',317,93)}
 }
 if(room===13){
  if(S.arrive===3)return;
  g.scale(el.width/1000,el.height/210);rect(15,69,970,131,'#fffdf7');
  let ix=56+S.arrive*148;
  pathline(56,105,944,105,'#b9b9ac',3);
  for(let i=0;i<=6;i++)pathline(56+i*148,97,56+i*148,113,ink,2);
  pathline(204,64,204,151,teal,3);pathline(56,105,ix,105,red,5);
  g.font='32px Press';g.fillStyle=ink;
  g.fillStyle=rust;g.fillText(when(S.arrive),ix-34,174);g.beginPath();g.arc(ix,105,11,0,7);g.fill()
 }
}
// Draw from the same state as the captions. No footage supplies a missing part.
function liveScene(){
 cancelAnimationFrame(liveFrame);
 const el=$('.picture canvas'),i=room;
 if(!el)return;
 const q=reduced.matches?1:clamp((performance.now()-passTime)/(i===14?1350:i===18?2750:940));
 const u=q*q*(3-2*q);
 cut(el,900,400,()=>{
  if(i===14){
   const pos=S.cross===1?u:S.cross===2?1-u:0;
   causeway(S.bridge,pos,S.cross===2?1:pos,ghost,u)
  }else if(i===15)mill(S.axle,S.drive?u:0);
  else if(i===18){
   printSky(161);ripples(161,239);
   at(838-143*u,212+3*sin(u*10),1.1);ferryBoat();end();
   quay(-16,940,298);line(0,296,427,296,red,6);
   waveFromPier(427,298,2.2,false,u*16);waveFromPier(520,298,2.2,true,u*16+2)
  }else{
   talePlate(focusSheet.b-1,.87);
   if(focusSheet.b===1){
    line(374,270,829,270,paper,11);line(374,270,829,270,red,5);
    oval(374+455*S.score/6,270,14,red,paper,5)
   }
  }
 },min(2,max(1,D)));
 if(q<1&&(i===14&&S.cross||i===15&&S.drive||i===18))liveFrame=requestAnimationFrame(()=>{if(room===i)liveScene()})
}
function wireBridge(){
 const el=$('#plank');let orig,dragged=false;
 el.onpointerdown=e=>{
  dragged=false;
  if(S.bridge||!e.isPrimary)return;
  el.setPointerCapture(e.pointerId);orig=[e.clientX,e.clientY]
 };
 el.onpointermove=e=>{
  if(!orig||!el.hasPointerCapture(e.pointerId)||hypot(e.clientX-orig[0],e.clientY-orig[1])<4&&!dragged)return;
  const r=$('#artpiece').getBoundingClientRect();
  dragged=true;ghost=[900*(e.clientX-r.left)/r.width,400*(e.clientY-r.top)/r.height];liveScene()
 };
 el.onpointerup=()=>{
  orig=null;if(!ghost)return;
  const hit=hypot(ghost[0]-450,ghost[1]-280)<131;
  ghost=null;if(hit)change('bridge',1);else liveScene()
 };
 el.onpointercancel=()=>{ghost=orig=null;liveScene()};
 el.onclick=e=>{if(!dragged||!e.detail)change('bridge',+!S.bridge)}
}
function change(key,v){
 const saved=document.activeElement;
 if(key==='encounter'){S.case=encounters[v];S.pick=-1;S.thought=0}else S[key]=v;
 if(key==='group')S.pick=-1;
 if(key==='detour')drawCompare();
 if(key==='pick'){const [n,j]=patterns[S.group].locs[v];S.case=n-1;S.j=j-1}
 if(key==='case'||key==='j'||key==='pick'){S.thought=0;if(key==='case')S.pick=-1}
 if(key==='fix')S.request=0;
 if(key==='cross'||key==='drive')passTime=performance.now();
 if(key==='bridge'||key==='axle')passTime=-Infinity;
 if(key==='resetspan'){S.cross=S.bridge=0;passTime=-Infinity}
 if(key==='axle')S.drive=0;
 if(key==='edit')S.revision=0;
 present(room);tick();
 if(key==='thought'){
  const box=$('#bench'),btn=$('.compare');
  btn.focus({preventScroll:true});
  if(v)box.scrollTop=max(0,$('#ideas').getBoundingClientRect().bottom-box.getBoundingClientRect().bottom+18);
  return
 }
 if(saved?.dataset.key===key)$('#workspace [data-key="'+key+'"]'+(saved.matches('select')?'':'[data-value="'+v+'"]'))?.focus({preventScroll:true})
}
function saveBlob(name,data,type){
 let url=URL.createObjectURL(new Blob([data],{type}));let x=document.createElement('a');x.href=url;x.download=name;x.click();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function exportNotes(){
 let out=['OF/FOR   ·   My walk','',road(),'Harbor scale   '+scales[S.score],receipt(),S.cross?'Jo crossed the harbor.':'No crossing recorded.',S.bridge?'The plank is in place.':'The gap is open.',screens[S.case].product+'   /   '+screens[S.case].parts[S.j][1]];
 for(const [id,value] of Object.entries(S.notes)){
  if(!value.trim())continue;
  let [n,k]=id.split('-');
  out.push('',n==='home'?'What did the map leave out?':n==='source'?'Geertz · sheet '+(+k+1):screens[n].product+' / '+screens[n].parts[k][1]+'\n'+screens[n].notes[k][6],value)
 }
 saveBlob('OF-FOR-My-walk.txt',out.join('\n'),'text/plain')
}
const surface=$('#workspace');
surface.oninput=e=>{
 const {memo,slide}=e.target.dataset;
 if(memo)S.notes[memo]=e.target.value;
 if(slide){S[slide]=+e.target.value;if(slide==="score")updateHarbor();liveText();paintSheet()}
};
surface.onchange=e=>{if(e.target.matches('select'))change(e.target.dataset.key,+e.target.value)};
surface.onclick=async e=>{
 const t=e.target.closest('button');if(!t)return;
 const {key,value,map,book,page,go:dest}=t.dataset;
 if(key)return change(key,+value);
 if(map!=null)return toggleMap(true);
 if(dest!=null)return go(+dest);
 if(t.id==='notes')return exportNotes();
 if(t.id==='download'){
  const path=versions[S.history][0],film=path.endsWith('mp4'),out=$('#progress');
  t.disabled=true;out.textContent='Preparing file…';
  try{saveBlob(path.split('/').pop(),film?await fileBytes(path):await sourceFile(path),film?'video/mp4':'text/html');out.textContent=path.split('/').pop()}
  catch{out.textContent='Could not restore this edition. Try the complete ZIP.'}finally{t.disabled=false}
  return
 }
 if(book!=null)return openBook(+book,+page);
 if(t.id==='showPaper'||t.matches('.picture')&&!t.closest('.study')){let {d,b}=focusSheet;if(d<0){
  if(room!==18&&t.matches('.picture')&&e.detail){
   const bounds=t.getBoundingClientRect(),x=PW*(e.clientX-bounds.left)/bounds.width,y=PH*(e.clientY-bounds.top)/bounds.height;
   let nearest=1;
   for(let k=2;k<=18;k++)if(hypot(cityPath[k][0]-x,cityPath[k][1]-y-75)<hypot(cityPath[nearest][0]-x,cityPath[nearest][1]-y-75))nearest=k;
   go(nearest)
  }else toggleMap(true)
 }else openBook(d,b)}
};
const bookPanel=$('#paper'),sheetImg=$('#large'),folio=$('#folio'),paperList=$('#vol');
let volume=0,leaf=0,loupe=1,ox=0,oy=0,dragAt=null,lastBookTarget=null;
paperList.innerHTML=pages.map((_,k)=>'<option value="'+k+'">'+paperName(k)+'</option>').join('');
function openBook(id,n){
 const shot=$('#artpiece')?.getBoundingClientRect(),from=focusSheet;
 lastBookTarget=document.activeElement;bookPanel.hidden=false;lock();$('#words').hidden=true;$('#words').textContent='';
 $('#labels').inert=true;$('#inside').inert=true;$('#step').inert=true;$('#compass').inert=true;
 showLeaf(id,n);$('#close').focus({preventScroll:true});
 if(!shot||sheetImg.hidden||reduced.matches||room===3||room===4||id!==from.d||n!==from.b)return;
 const [w,h]=pages[id][1][n],area=folio.getBoundingClientRect(),fit=min(area.width/w,area.height/h);
 const [x,y,r,k]=from.crop;
 const pw=shot.width/(r-x),ph=shot.height/(k-y);
 const z=pw/(w*fit),tx=shot.left-area.left-pw*x-(area.width-w*fit)*z/2,ty=shot.top-area.top-ph*y-(area.height-h*fit)*z/2;
 sheetImg.animate([{transform:'translate('+tx+'px,'+ty+'px) scale('+z+')'},{transform:'none'}],{duration:530,easing:'cubic-bezier(.22,.67,.27,1)'});
}
function showLeaf(id,n){
 const startReading=(id===4||id===7||id===8||id===13&&n>0)&&(volume!==id||!$('#words').hasChildNodes());
 volume=id;leaf=clamp(n,0,pages[id][1].length-1);
 let [w,h,text]=pages[id][1][leaf],len=pages[id][1].length;
 paperList.value=id;
 sheetImg.alt=paperName(id)+' · page '+(leaf+1);
 $('#leaves').setAttribute('aria-valuetext',id===4?'Printed page '+(leaf+16):'Page '+(leaf+1));$('#leaves').max=len;$('#leaves').value=leaf+1;$('#turn').hidden=len===1;
 $('#leaf').textContent=id===4?'p. '+(leaf+16)+' / 23':(leaf+1)+' / '+len;$('#left').disabled=!leaf;$('#right').disabled=leaf===len-1;
 $('#savepdf').hidden=one;$('#savepdf').href=baseDir+'books/'+pages[id][0];
 $('#text').hidden=id!==4&&!text;
 if(startReading)$('#words').hidden=false;
 if($('#text').hidden)$('#words').hidden=true;
 $('#words').textContent='';$('#words').scrollTop=0;setView();
 if(!$('#words').hidden)transcript();
}
function setView(){
 sheetImg.hidden=!$('#words').hidden;
 if(!sheetImg.hidden){if(!sheetImg.src||sheetImg.dataset.plate!=='pg'+volume+'-'+leaf)showPlate(sheetImg,volume,leaf)}
 else $('#folio').classList.remove('pending');
 $('#text').textContent=volume===4?(sheetImg.hidden?'Scan':'Passage'):(sheetImg.hidden?'Image':'Text');$('#lens').hidden=sheetImg.hidden;
 loupe=1;ox=oy=0;moveImg();
}
function moveImg(){
 let [w,h]=pages[volume][1][leaf],W=folio.clientWidth,H=folio.clientHeight,k=min(W/w,H/h);
 let cw=(W-w*k*loupe)/2,ch=(H-h*k*loupe)/2;
 ox=clamp(ox,min(0,2*cw),0);oy=clamp(oy,min(0,2*ch),0);
 sheetImg.style.transform='translate('+(ox-(W-w*k)*(loupe-1)/2)+'px,'+(oy-(H-h*k)*(loupe-1)/2)+'px) scale('+loupe+')';
 const frame=$('#detail');
 frame.hidden=sheetImg.hidden||volume!==focusSheet.d||leaf!==focusSheet.b||loupe!==1;
 if(!frame.hidden){
  let [x,y,r,b]=focusSheet.crop;
  Object.assign(frame.style,{width:w*k*(r-x)+'px',height:h*k*(b-y)+'px',left:(W-w*k)/2+w*k*x+'px',top:(H-h*k)/2+h*k*y+'px'})
 }
 sheetImg.classList.toggle('big',loupe!==1);$('#lens').textContent=loupe===1?'Zoom':'Fit'
}
function magnify(x=.5,y=.5){
 loupe=loupe===1?max(2.3,min(4,1400/W)):1;
 const [w,h]=pages[volume][1][leaf],u=folio.clientWidth,v=folio.clientHeight,k=min(u/w,v/h);
 ox=u/2-(x*u-(u-w*k)/2)*loupe;oy=v/2-(y*v-(v-h*k)/2)*loupe;
 moveImg()
}
sheetImg.onpointerdown=e=>{e.preventDefault();dragAt=[e.clientX,e.clientY,ox,oy];sheetImg.setPointerCapture(e.pointerId)};
sheetImg.onpointermove=e=>{if(!dragAt||loupe===1)return;ox=dragAt[2]+e.clientX-dragAt[0];oy=dragAt[3]+e.clientY-dragAt[1];moveImg()};
sheetImg.onpointerup=e=>{
 if(!dragAt)return;
 const dx=e.clientX-dragAt[0],dy=e.clientY-dragAt[1],box=folio.getBoundingClientRect();
 if(hypot(dx,dy)<7)magnify((e.clientX-box.x)/box.width,(e.clientY-box.y)/box.height);
 else if(loupe===1&&abs(dx)>40&&abs(dx)>abs(dy))pageBy(dx>0?-1:1);
 dragAt=null
};
sheetImg.onpointercancel=()=>dragAt=null;
function pageBy(v){showLeaf(volume,leaf+v)}
function closeBook(){
 let n=leaf,d=volume;
 bookPanel.hidden=true;$('#labels').inert=false;lock();$('#step').inert=false;$('#compass').inert=false;
 if(room===1&&((d===8&&n>=1)||d===7)){S.case=encounters[n-(d===8?1:0)];S.pick=-1;S.thought=0}

 if([5,6,7,9].includes(room)){
  const id=([9,10,11].includes(d)&&n<10)?n:d===12&&n>=15&&n<45?n-15:d===13&&n>0?n-1:null;
  if(id!==null&&S.case!==id){S.case=id;S.thought=0;S.pick=-1}
 }
 if(room===8&&d===12&&n<15&&S.group!==n){S.group=n;S.pick=-1}
 if(room===10&&d===14&&n>=2&&n<14)S.ai=n-2;
 if(room===16&&d===2&&n>=1&&n<=16)S.edit=n-1;
 if(room){present(room);screen.inert=false;$('#showPaper').focus({preventScroll:true});$('#bench').scrollTop=0}
 tick()
}
$('#words').oninput=e=>{
 if(e.target.dataset.memo)S.notes[e.target.dataset.memo]=e.target.value
};
let bookText;
async function transcript(){
 const target=$('#words');
 if(volume===4){
  const [title,meaning,words]=geertz[leaf];
  target.innerHTML='<small>Clifford Geertz · p. '+(16+leaf)+'</small>'+header(title)+
   '<p class="fromBook">Religion as a Cultural System · excerpt</p><blockquote>“'+esc(words)+'”</blockquote>'+
   '<p class="fromBook">Our reading</p>'+p(meaning)+memo('source-'+leaf,'Optional note','What would you ask?');
  target.scrollTop=0;
  return
 }
 if(volume===13&&leaf>0){
  typesetInterview(target,leaf-1);
  return
 }
 const selected=volume;
 target.textContent='Loading text…';
 try{
  bookText??=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(await loadPart('transcripts')),v=>v.charCodeAt(0))));
  if(selected!==volume||volume===13&&leaf>0)return;
  if(volume===7||volume===8)return readEncounter(target,volume,leaf,bookText);
  target.textContent=bookText[volume][leaf]
 }catch{if(selected===volume&&!(volume===13&&leaf>0))target.textContent='Text unavailable. Select Image to return to the page.'}
}
$('#lens').onclick=()=>magnify();$('#text').onclick=()=>{$('#words').hidden=!$('#words').hidden;setView();if(!$('#words').hidden)transcript()};
$('#close').onclick=closeBook;$('#leaves').oninput=e=>showLeaf(volume,e.target.value-1);
$('#left').onclick=()=>pageBy(-1);$('#right').onclick=()=>pageBy(1);
paperList.onchange=e=>showLeaf(+e.target.value,0);
addEventListener('resize',()=>{if(!bookPanel.hidden)moveImg()});
document.fonts.ready.then(()=>{if($('#bench'))fitRoom()});
