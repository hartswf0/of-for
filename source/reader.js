// One native scroll area for a whole volume. A position is a source page
// plus a fraction of that page, independent of font size and display mode.
const bookPanel=$('#paper'),folio=$('#folio'),paperList=$('#vol'),words=$('#words');
const reportOrder=[15,6,4,5,8,7,9,10,11,12,13,14,0,1,2,3,16,17];
const reportTitle=i=>({4:'Religion as a Cultural System',2:'Who put the plank back?',5:'Geertz in five clauses',10:'One Sentence, Two Readings',11:'Geertz’s Five Operations',12:'Interface Pattern Atlas'}[i]||paperName(i));
paperList.innerHTML=reportOrder.map(i=>'<option value="'+i+'">'+esc(reportTitle(i))+'</option>').join('');
const readingMarks=new Map(),readerData={};
let volume=0,leaf=0,originalPages=false,enlarged=false,edition=0,observer,rendered=false;
let sourceAnchor=null,previousFocus=null,columns=[],savedTop=0,readFrame=0,closing=false;
function remember(id){
 if(readingMarks.has(id))return readingMarks.get(id);
 try{
  const m=JSON.parse(localStorage.getItem('of-for.paper.'+id));
  if(m&&Number.isInteger(m.n)&&pages[id][1][m.n]&&Number.isFinite(m.r))return m
 }catch{}
 return null
}
function reportEntry(id){
 const m=remember(id),len=pages[id][1].length;
 return [reportTitle(id),len+(len===1?' page':' pages')+(m&&(m.n||m.r>.03)?' · Resume p. '+(m.n+1):'')]
}
function positionInBook(){
 const y=folio.scrollTop;
 let n=0;
 for(let j=1;j<columns.length;j++){
  if(columns[j].offsetTop>y+1)break;
  n=j
 }
 return {n,r:clamp((y-columns[n].offsetTop)/max(1,columns[n].offsetHeight))}
}
function savePosition(){
 if(!rendered)return;
 const mark={...positionInBook(),source:originalPages,big:enlarged,left:folio.scrollLeft};
 readingMarks.set(volume,mark);
 try{localStorage.setItem('of-for.paper.'+volume,JSON.stringify(mark))}catch{}
}
function controls(){
 const count=pages[volume][1].length;
 $('#text').hidden=volume===0;
 $('#text').textContent=originalPages?'Read':'Pages';
 $('#text').title=originalPages?'Read in a single column':'See the printed pages';
 $('#lens').textContent=originalPages?(enlarged?'Fit':'Zoom'):(enlarged?'A−':'A+');
 $('#lens').setAttribute('aria-label',originalPages?(enlarged?'Fit page width':'Enlarge pages'):(enlarged?'Use standard type':'Use larger type'));
 $('#leaves').max=count;
 for(const key of ['left','right','leaves','firstPage'])$('#'+key).hidden=count===1;
 $('#savepdf').hidden=one;$('#savepdf').href=baseDir+'books/'+pages[volume][0]
}
function indicate(n){
 leaf=n;
 const len=pages[volume][1].length;
 $('#leaf').textContent=volume===4?'p. '+(16+n)+' / 23':(n+1)+' / '+len;
 $('#leaves').value=n+1;
 $('#leaves').setAttribute('aria-valuetext',volume===4?'Printed page '+(n+16):'Page '+(n+1)+' of '+len);
 $('#firstPage').disabled=n===0&&folio.scrollTop<2;
 $('#left').disabled=n===0;
 $('#right').disabled=n===len-1;
}
function trackReading(){
 readFrame=0;
 if(!rendered)return;
 // Use a small leading margin for page boundaries. The final sheet may be short.
 const y=folio.scrollTop,mark=y+min(90,folio.clientHeight*.14);
 let n=0;
 for(let j=1;j<columns.length&&columns[j].offsetTop<=mark;j++)n=j;
 if(y+folio.clientHeight>=folio.scrollHeight-2)n=columns.length-1;
 if(leaf!==n)indicate(n);
 $('#firstPage').disabled=y<2;
 $('#turn').style.setProperty('--done',100*(y/max(1,folio.scrollHeight-folio.clientHeight))+'%')
}
let saveLater;
folio.addEventListener('scroll',()=>{
 if(!readFrame)readFrame=requestAnimationFrame(trackReading);
 clearTimeout(saveLater);saveLater=setTimeout(savePosition,250)
},{passive:true});
window.addEventListener('pagehide',savePosition);
function travelTo(n,r=0,animate=false){
 if(!rendered)return;
 n=clamp(n,0,columns.length-1);
 const to=columns[n].offsetTop+columns[n].offsetHeight*r;
 const smoothMove=animate&&!reduced.matches&&abs(to-folio.scrollTop)<folio.clientHeight*2.2;
 folio.scrollTo({top:to,left:0,behavior:smoothMove?'smooth':'instant'});
 if(!smoothMove){
  indicate(n);trackReading();
  if(animate&&!reduced.matches)fadeInBook()
 }
}
function pageBy(change){
 if(rendered)travelTo(leaf+change,0,true)
}
function fadeInBook(){
 words.getAnimations().forEach(a=>a.cancel());
 if(!reduced.matches)words.animate([{opacity:.52,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'})
}
function fixedView(id,n,rect,alt){
 const [w,h]=pages[id][1][n],[x,y,r,b]=rect;
 const style='width:'+100/r+'%;left:'+(-x/r*100)+'%;top:'+(-y/b*100)+'%;height:'+100/b+'%';
 return '<figure class="sheetCrop" style="aspect-ratio:'+w*r+'/'+h*b+'"><img draggable="false" data-src="pg'+id+'-'+n+'" style="'+style+'" alt="'+esc(alt)+'"></figure>'
}
function phoneFigure(n){
 const a=screens[n];
 if(!a)return '';
 return '<figure class="paperPhone"><img alt="'+esc(a.alt)+'" data-src="phone'+n+'" width="'+a.crop[2]+'" height="'+a.crop[3]+'"><figcaption>'+esc(a.product)+' · '+esc(a.title)+'</figcaption></figure>'
}
function composeBlock(block,n){
 const [kind,s]=block;
 if(kind==='figure')return fixedView(volume,n,s,s[4]);
 if(kind==='phone')return phoneFigure(+s);
 if(kind==='urls')return '<p class="references">'+s.map((url,i)=>'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+(i+1)+' · '+esc(url.split('/')[2])+' ↗</a>').join(' ')+'</p>';
 const tag=({h2:'h2',h3:'h3',quote:'blockquote'})[kind]||'p';
 return '<'+tag+' class="copy-'+kind+'">'+esc(s)+'</'+tag+'>'
}
function scannedPage(n){
 // Divide only at the original gutter. No OCR is substituted for Geertz.
 const [x,gap,z,top]=[[0,.455,.919,.193],[.087,.495,.913,.052],[.065,.489,.926,.095],[.084,.503,.928,.056],[.094,.516,.94,.058],[.081,.503,.927,.055],[.091,.512,.943,.058],[.117,.566,1,.114]][n];
 const [title,reading,excerpt]=geertz[n];
 const scan=(start,end,which)=>{
  const left=which==='left';
  // The gutter in the scan of p. 18 runs diagonally down the page.
  if(n===2){if(left)end=.513;else start=.471}
  const figure=fixedView(4,n,[start,top,end-start,1-top],'Geertz, printed page '+(16+n)+', '+which+' column');
  if(n!==2)return figure;
  const seam=f=>100*(f-start)/(end-start)+'%';
  const edge=left?'0%':'100%';
  return figure.replace('aspect-ratio:', 'clip-path:polygon('+edge+' 0,'+seam(.478)+' 0,'+seam(.509)+' 100%,'+edge+' 100%);aspect-ratio:')
 };
 return (n?'':header('Religion as a Cultural System')+p('Clifford Geertz'))+
  '<div class="originalColumns">'+scan(x,gap+.004,'left')+scan(gap-.004,z,'right')+'</div>'+
  '<details class="marginNote"><summary>'+esc(title)+'</summary><p class="fromBook">Selected passage</p><blockquote>“'+esc(excerpt)+'”</blockquote><p class="fromBook">Our reading</p>'+p(reading)+memo('source-'+n,'Optional note','What would you ask?')+'</details>'
}
function flowPage(node,id,n,material){
 if(id===4)node.innerHTML=scannedPage(n);
 else if(id===7||id===8)readEncounter(node,id,n,material);
 else if(id===13&&n>0){
  typesetInterview(node,n-1);
  node.querySelector('h2').insertAdjacentHTML('afterend',phoneFigure(n-1))
 }else node.innerHTML=material[id][n].map(b=>composeBlock(b,n)).join('')
}
async function hydrate(img){
 if(img.hasAttribute('src')||img.dataset.wait)return;
 const key=img.dataset.src;img.dataset.wait='1';
 try{
  const bytes=await loadPart(key);
  if(!img.isConnected)return;
  img.src='data:image/webp;base64,'+bytes;
  await img.decode();
  if(img.isConnected)img.classList.add('visible')
 }catch{
  if(!img.isConnected)return;
  img.removeAttribute('src');
  const retry=document.createElement('button');
  retry.className='retryPlate';retry.textContent='Reload image';
  retry.onclick=()=>{retry.remove();hydrate(img)};
  img.parentElement.append(retry)
 }finally{delete img.dataset.wait}
}
function observeFigures(){
 observer?.disconnect();
 const imgs=words.querySelectorAll('img[data-src]');
 if(!('IntersectionObserver' in window)){imgs.forEach(hydrate);return}
 observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const img=entry.target;
   if(entry.isIntersecting&&img.isConnected&&!img.parentElement.querySelector('.retryPlate'))hydrate(img);
   else if(!entry.isIntersecting&&!img.dataset.wait){
    img.removeAttribute('src');img.classList.remove('visible')
   }
  }
 },{root:folio,rootMargin:'110% 0px'});
 imgs.forEach(img=>observer.observe(img))
}
async function loadReading(id,mark,related=false){
 const token=++edition;
 observer?.disconnect();clearTimeout(saveLater);rendered=false;
 volume=id;paperList.value=id;controls();indicate(mark.n);
 folio.setAttribute('aria-busy','true');
 const status=setTimeout(()=>{
  if(token===edition)words.innerHTML='<p class="waitBook">Opening '+esc(reportTitle(id))+'…</p>'
 },200);
 let data;
 if(!originalPages&&id!==4){
  const key=[7,8].includes(id)?'transcripts':'typeset';
  try{
   data=readerData[key]??=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(await loadPart(key)),c=>c.charCodeAt(0))))
  }catch{
   if(token!==edition)return;
   originalPages=true;controls()
  }
 }
 clearTimeout(status);
 if(token!==edition)return;
 const fragment=document.createDocumentFragment();
 columns=pages[id][1].map((page,n)=>{
  const section=document.createElement('section');
  section.className='reportPage';
  const label=id===4?'Printed page '+(16+n):'Page '+(n+1);
  section.setAttribute('aria-label',label);
  if(originalPages){
   section.innerHTML=fixedView(id,n,[0,0,1,1],reportTitle(id)+' · '+label)
  }else{
   const article=document.createElement('article');
   section.innerHTML='<div class="runningHead"><span>'+esc(reportTitle(id))+'</span><i>'+(id===4?'p. '+(n+16):num(n+1))+'</i></div>';
   flowPage(article,id,n,data);section.append(article)
  }
  fragment.append(section);return section
 });
 words.className=(originalPages?'printed':'typeset')+(enlarged?' enlarged':'')+(id===4?' scanText':'');
 words.replaceChildren(fragment);
 if(!originalPages&&id===4&&sourceAnchor){
  for(const i of sourceAnchor.expanded)columns[i].querySelector('details').open=true
 }
 folio.setAttribute('aria-busy','false');
 rendered=true;travelTo(mark.n,mark.r);
 if(mark.left)folio.scrollLeft=mark.left;
 observeFigures();
 if(related&&room===9&&!originalPages&&volume===13&&mark.n&&S.j){
  const row=columns[mark.n].querySelector('[data-study="'+S.j+'"]');
  if(row)folio.scrollTop+=row.getBoundingClientRect().top-folio.getBoundingClientRect().top-18
 }
 fadeInBook()
}
function changeBook(id,page,related=false){
 savePosition();sourceAnchor=null;
 const stored=remember(id),mark=page==null&&stored?stored:{n:clamp(page||0,0,pages[id][1].length-1),r:0};
 originalPages=id===0||!!mark.source;enlarged=!!mark.big;
 loadReading(id,mark,related)
}
function openBook(id,page){
 if(bookPanel.hidden){
  previousFocus=document.activeElement;savedTop=scrollY;
  bookPanel.hidden=false;bookPanel.showModal();lock();
  folio.focus({preventScroll:true});
  if(!reduced.matches)bookPanel.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})
 }
 changeBook(id,page,page!=null)
}
function closeBook(){
 if(bookPanel.hidden)return;
 ++edition;clearTimeout(saveLater);savePosition();rendered=false;observer?.disconnect();
 bookPanel.close();bookPanel.hidden=true;words.replaceChildren();columns=[];lock();
 if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
 if(abs(scrollY-savedTop)>1)window.scrollTo({top:savedTop,behavior:'instant'});
 tick()
}
function returnToStreet(){
 if(closing)return;
 const finish=()=>{closing=false;closeBook();if(/^#report-/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch{}};
 if(reduced.matches)return finish();
 closing=true;
 const a=bookPanel.animate([{opacity:1},{opacity:0,transform:'translateY(12px)'}],{duration:165,easing:'ease-in'});
 a.onfinish=finish
}
function visitReport(){
 const match=/^#report-(\d+)(?:-(\d+))?$/.exec(location.hash);
 if(!match||!pages[+match[1]-1])return false;
 if(directory.open)directory.close();
 if(phoneView.open)phoneView.close();
 openBook(+match[1]-1,(Number(match[2])||1)-1);return true
}
// Anchor zoom to the point the reader chose, even after every sheet resizes.
let grab=null;
const pictureAt=e=>e.target.closest('.printed .sheetCrop img,.originalColumns img');
folio.addEventListener('pointerdown',e=>{
 const image=pictureAt(e);
 if(!image||e.button!==0||!e.isPrimary){grab=null;return}
 grab={image,x:e.clientX,y:e.clientY,left:folio.scrollLeft,top:folio.scrollTop};
 if(e.pointerType==='mouse'&&enlarged)image.setPointerCapture(e.pointerId)
});
folio.addEventListener('pointermove',e=>{
 if(!grab||e.pointerType!=='mouse'||!enlarged||!e.buttons)return;
 folio.scrollLeft=grab.left+grab.x-e.clientX;
 folio.scrollTop=grab.top+grab.y-e.clientY
});
folio.addEventListener('pointercancel',()=>grab=null);
folio.addEventListener('pointerup',e=>{
 const from=grab;grab=null;
 if(!from||pictureAt(e)!==from.image||Math.hypot(e.clientX-from.x,e.clientY-from.y)>7)return;
 const box=from.image.parentElement,b=box.getBoundingClientRect();
 const x=(from.x-b.left)/b.width,y=(from.y-b.top)/b.height;
 enlarged=!enlarged;controls();words.classList.toggle('enlarged',enlarged);
 const next=box.getBoundingClientRect();
 folio.scrollBy({left:next.left+next.width*x-from.x,top:next.top+next.height*y-from.y,behavior:'instant'});
 trackReading()
});
function resizeReport(){
 if(!rendered)return;
 const mark=positionInBook();
 const y=folio.getBoundingClientRect().top+52;
 const block=!originalPages&&volume!==4&&[...columns[mark.n].querySelectorAll('h2,h3,p,figure,blockquote')].find(el=>{
  const b=el.getBoundingClientRect();return b.top<=y&&b.bottom>=y
 });
 const fraction=block&&(y-block.getBoundingClientRect().top)/block.offsetHeight;
 enlarged=!enlarged;controls();words.classList.toggle('enlarged',enlarged);
 if(block){
  folio.scrollTop+=block.getBoundingClientRect().top+block.offsetHeight*fraction-y;
  trackReading()
 }else travelTo(mark.n,mark.r);
 fadeInBook()
}
bookPanel.oncancel=e=>{e.preventDefault();returnToStreet()};
$('#close').onclick=returnToStreet;
$('#firstPage').onclick=()=>travelTo(0,0,true);
$('#left').onclick=()=>pageBy(-1);$('#right').onclick=()=>pageBy(1);
$('#leaves').oninput=e=>travelTo(+e.target.value-1);
$('#lens').onclick=resizeReport;
$('#text').onclick=()=>{
 if(!rendered)return;
 // Open the full sheet at its top. Preserve the paragraph behind it.
 if(!originalPages){
  sourceAnchor={...positionInBook(),sheet:leaf,big:enlarged,left:folio.scrollLeft,
   expanded:columns.flatMap((c,i)=>c.querySelector('details[open]')?[i]:[])};
  originalPages=true;enlarged=false;
  loadReading(volume,{n:leaf,r:0})
 }else{
  const anchor=sourceAnchor?.sheet===leaf?sourceAnchor:null;
  originalPages=false;enlarged=!!sourceAnchor?.big;
  loadReading(volume,anchor||{n:leaf,r:0})
 }
};
paperList.onchange=()=>changeBook(+paperList.value);
words.oninput=e=>{if(e.target.dataset.memo)S.notes[e.target.dataset.memo]=e.target.value};
bookPanel.addEventListener('keydown',e=>{
 if(e.target.closest('textarea,input,select')||e.ctrlKey||e.metaKey||e.altKey)return;
 const key=e.key;
 if(key==='ArrowLeft'||key==='ArrowRight'){
  e.preventDefault();pageBy(key==='ArrowLeft'?-1:1)
 }else if(key==='Home'||key==='End'){
  e.preventDefault();travelTo(key==='Home'?0:columns.length-1,key==='Home'?0:1,true)
 }else if(key==='PageDown'||key==='PageUp'){
  e.preventDefault();folio.scrollBy({top:folio.clientHeight*.88*(key==='PageDown'?1:-1),behavior:reduced.matches?'instant':'smooth'})
 }
});
let swipe=null;
folio.addEventListener('touchstart',e=>{
 swipe=e.touches.length===1&&!enlarged&&!e.target.closest('textarea,input,summary')?e.touches[0]:null
},{passive:true});
folio.addEventListener('touchend',e=>{
 if(!swipe)return;
 const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;
 if(abs(dx)>65&&abs(dx)>2.4*abs(dy))pageBy(dx<0?1:-1);
 swipe=null
},{passive:true});
document.fonts.ready.then(()=>{if($('#bench'))fitRoom()});
