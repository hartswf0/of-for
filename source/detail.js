// The phone atlas uses 320 units across, independent of the image's pixel size.
// Decode only the current phone. All five details use the same photograph.
const phoneView=$('#phoneView');
const detailNames=['The symbol','Mood and motivation','A view of the world','Why it feels true','What feels natural'];
const decodedPhones=new Map();
function readPhone(k){
 if(decodedPhones.has(k))return decodedPhones.get(k);
 const decode=async key=>{
  const image=new Image();
  image.src='data:image/webp;base64,'+await loadPart(key);
  await image.decode();
  return image
 };
 const task=decode('phone'+k).catch(()=>decode('front'+k)).catch(e=>{decodedPhones.delete(k);throw e});
 if(decodedPhones.size>=4)decodedPhones.delete(decodedPhones.keys().next().value);
 decodedPhones.set(k,task);return task
}
function displayPhone(k,j,box){
 const study=screens[k],part=study.parts[j];
 // Keep the complete sentence on the Oura screen and the week beside each Peloton check.
 const [x,y,w,h]=k===2&&j===3?[18,323,285,23]:k===22&&j===2?[200,251,105,186]:part[0],H=320*study.crop[3]/study.crop[2];
 const width=min(320,w+min(18,w*.18)),height=min(H,h+min(16,h*.22));
 const left=clamp(x+(w-width)/2,0,320-width),top=clamp(y+(h-height)/2,0,H-height);
 const btn=box.querySelector('.picture'),canvas=btn.querySelector('canvas');
 btn.style.setProperty('--shape',width/height);
 btn.setAttribute('aria-label','See the full '+study.product+' screen · '+part[1]);
 btn.classList.add('pending');
 readPhone(k).then(image=>{
  if(!box.isConnected)return;
  const scale=image.naturalWidth/320;
  canvas.width=round(width*scale);canvas.height=round(height*scale);
  canvas.getContext('2d').drawImage(image,left*scale,top*scale,width*scale,height*scale,0,0,canvas.width,canvas.height);
  btn.classList.remove('pending');
  btn.onclick=()=>inspectPhone(image,k,j);
  const full=box.querySelector('.fullPhone');
  if(full){full.disabled=false;full.onclick=btn.onclick}
 }).catch(()=>{
  btn.classList.remove('pending');btn.disabled=true;btn.textContent='Image unavailable. See the source below.'
 })
}
function inspectPhone(image,k,j){
 const study=screens[k],H=320*study.crop[3]/study.crop[2];
 const frame=$('#whole');
 frame.style.setProperty('--shape',320/H);
 frame.innerHTML='<img alt="'+esc(study.alt)+'">'+study.parts.map((item,l)=>{
  const [x,y,w,h]=item[0];
  return '<button aria-label="'+esc(item[1])+'" data-part="'+l+'" aria-pressed="'+(j===l)+'" style="left:'+x/3.2+'%;top:'+100*y/H+'%;width:'+w/3.2+'%;height:'+100*h/H+'%"></button>'
 }).join('');
 frame.querySelector('img').src=image.src;
 $('#photoTitle').textContent=study.product;
 phoneView.showModal();lock()
}
phoneView.onclick=e=>{
 const btn=e.target.closest('[data-part]');
 if(btn&&room!==8){phoneView.close();change('j',+btn.dataset.part);$('.study .picture')?.focus({preventScroll:true})}
 else if(btn||e.target===phoneView||e.target.closest('#photoBack'))phoneView.close()
};
phoneView.onclose=()=>lock();

function studyRoom(i,selector,body,d,b,crop){
 const market=i===8,pattern=patterns[S.group],pick=max(0,S.pick);
 const [n,j]=market?pattern.locs[pick].map(x=>x-1):[S.case,S.j];
 const a=screens[n],part=a.parts[j];
 const highlight=i===9?[.031,.136+j*.154,.221,.265+j*.154]:crop;
 docImage=null;
 focusSheet={d,b,crop:highlight};
 const title=market?pattern.caps[pick]:part[1];
 const bar='<div class="pips" role="group" aria-label="Five parts of the reading">'+a.parts.map((it,k)=>
   press('j',k,k+1,'aria-label="'+esc((k+1)+'. '+detailNames[k]+' · '+it[1])+'"')).join('')+'</div>';
 const sub=market?row('pick',pattern.locs.map(([id])=>screens[id-1].product),'actions compareApps'):i===6?'':bar;
 const content='<div class="photo"><button type="button" class="picture"><canvas></canvas></button></div>';
 const help='<button class="fullPhone" disabled>Full screen</button>';
 const name=market?'Choose a screen':(j+1)+' · '+detailNames[j];
 const caption=/^“[^”]*”$/.test(title)?'':'<strong>'+esc(title)+'</strong>';
 const info='<div class="subject" aria-live="polite"><div><span>'+esc(name)+'</span>'+help+'</div>'+caption+'</div>';
 const source='<button id="showPaper" class="sourceLink">'+paperName(d)+' · p. '+(b+1)+'</button>';
 surface.innerHTML='<div id="bench" class="study study'+i+'"><div id="artifact">'+selector+sub+content+info+'</div><div id="readingDesk">'+body+source+'</div></div>';
 const box=$('#bench');
 if(market&&S.pick<0)box.querySelectorAll('.compareApps button')[pick].classList.add('preview');
 displayPhone(n,j,box)
}

function hypotheses(note){
 const reading=(type,term,k)=>'<div class="'+type+'"><b>Model '+term+'</b><p><i>Mood</i> '+esc(note[k])+'</p><p><i>Motivation</i> '+esc(note[k+1])+'</p></div>';
 return reading('of','of',0)+reading('for','for',2)
}
// Reflow the five-column interview sheet. The original is always one tap away.
function typesetInterview(target,n){
 const a=screens[n];
 const line=(name,value)=>'<p class="readout"><b>'+name+'</b>'+esc(value)+'</p>';
 target.innerHTML='<article class="interview"><small>'+esc(a.product)+' · '+esc(a.title)+'</small>'+header(a.question)+
  p('These are possible readings. Record the person’s words separately from your interpretation.')+
  a.parts.map((part,j)=>{
   const note=a.notes[j];
   return '<section data-study="'+j+'"><span>'+ (j+1)+' · '+esc(concepts[j])+'</span><h3>'+esc(part[1])+'</h3>'+
    line('Ask',note[6])+hypotheses(note)+line('Watch for',note[4])+line('Another explanation',note[5])+'</section>'
  }).join('')+line('On another occasion',a.follow)+'<p><a href="'+esc(a.src)+'" target="_blank" rel="noopener">'+esc(a.credit)+' ↗</a></p></article>';
 const selected=target.querySelector('[data-study="'+S.j+'"]');
 if(S.j&&focusSheet.d===13&&focusSheet.b===leaf)target.scrollTop=selected.offsetTop-8;
}

// Both the diagrams and their illustrated edition share one typeset reading.
function readEncounter(target,volume,leaf,bookText){
 if(volume===8&&!leaf){
  target.innerHTML=header('Where do I stand?')+
   p('A screen offers a picture of the world. What happens when someone uses that picture to decide how to live?')+
   p('Each diagram follows two possible readings of the same display.')+
   bookText[7].map((line,i)=>'<p class="fromBook">'+esc(line.split(' WHERE')[0])+'</p>'+p(esc(line.split('STAND? ')[1].split(' THE ENCOUNTER')[0]))).join('')+
   p('After Clifford Geertz, “Religion as a Cultural System” · PDF pp. 1–2, 6–8. Illustrative scenarios.');
  return
 }
 const j=leaf-(volume===8?1:0),line=bookText[7][j];
 const [name,question,mark,before,first,second,ask]=line.split(/ WHERE DO I STAND\? | THE ENCOUNTER MODEL OF MODEL FOR What does it mean\? What might I do\? | BEFORE CHECKING | READING A | READING B | ASK /);
 const section=(label,text)=>'<p class="fromBook">'+label+'</p><p class="encounter">'+esc(text)+'</p>';
 const signs=['Slightly unpleasant','62 / 100','43rd on the climb','No posts from Sam','Three top results','3.0 stars','$45 suggested','No new matches'];
 const notes=['A label I chose','Readiness estimate','Segment rank','A ranked feed','Local search order','Restaurant rating','Nearby asking prices','This week’s results'];
 const pair=reading=>{
  const end=reading.lastIndexOf('”')+1;
  return section('Model of',reading.slice(0,end))+section('Model for',reading.slice(end))
 };
 target.innerHTML='<small>'+esc(name)+'</small>'+header(esc(question))+
  (volume===8?'<canvas aria-hidden="true" class="readingPlate"></canvas>'+p(esc(bookText[8][leaf].split(line)[0].split(name.split(' / ')[1]+' ').pop())):'')+
  section(notes[j],signs[j]||mark)+section('Before checking',before)+
  '<hr><strong>Reading A</strong>'+pair(first)+'<hr><strong>Reading B</strong>'+pair(second)+section('Ask',ask)+
  '<i>Fictional scenario and illustrative interface values</i>';
 if(volume===8)cut(target.querySelector('canvas'),900,400,()=>talePlate(j),1.5)
}
