// Render the short at 18 frames per second, 0 <= t < 27.
// This animation uses the same drawing functions and coordinates as the walk.
function theLine(t){
 return plate(1080,1080,1,()=>{
  box(0,0,1080,1080,paper);
  const [,top,title,caption]=lineWords(t);
  c.textAlign='center';
  c.fillStyle=rust;c.font='italic 42px Press';c.fillText(top,540,108);
  c.fillStyle=deep;c.font='72px Press';c.fillText(title,540,224,999);
  c.save();c.beginPath();c.rect(0,304,1080,480);c.clip();c.translate(0,304);c.scale(1.2,1.2);
  lineScene(t);end();
  c.fillStyle=deep;c.font='44px Press';c.fillText(caption,540,903,972);
  line(91,999,989,999,stone,2);
  line(91,999,91+898*t/27,999,red,4);oval(91+898*t/27,999,7,red)
 })
}

function lineWords(t){
  const menu=[
   [0,'OF / FOR','The line','Jo goes to meet her sister.'],
   [3.7,'Yesterday','Jo crossed the water.','Her footsteps left a line on the map.'],
   [8.1,'Today','The plank is gone.','The line is still there.'],
   [12.3,'A model of the walk','Where did Jo cross?','The line answers that question.'],
   [16.9,'A model for the repair','Where should the plank go?','The same line can guide the work.'],
   [22.1,'OF / FOR','She waves back.','A line can show where Jo went. It can’t tell us why.']
  ];
  return menu.filter(a=>a[0]<=t).pop()
}
function lineScene(t){
  const atTime=(start,seconds)=>ramp(t,start,start+seconds);
  c.save();c.beginPath();c.rect(0,0,900,400);c.clip();
  const pos=atTime(3.7,3.26);
  const lift=atTime(8.05,1.65)-atTime(17.95,2.32);
  const closer=1+.28*(atTime(9.1,4.7)-atTime(18,3.2));
  at(450*(1-closer),247*(1-closer),closer);
  causeway(!lift,pos,pos,lift?[450+304*lift,286+53*lift-87*sin(PI*lift)]:null,t*.55);
  if(t>22){
   const w=atTime(22,1.9);
   waveFromPier(968-w*253,275,1.85,true,5*t)
  }
  end();end()
}
