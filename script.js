const $=id=>document.getElementById(id);
const target=new Date(2027,0,1);
function tick(){
  let t=Math.floor((target-Date.now())/1000);
  if(t<=0){$('count').hidden=true;$('label').textContent='السنة الجديدة بدأت، كل سنة وإنتم طيبين';return}
  $('d').textContent=Math.floor(t/86400);
  $('h').textContent=Math.floor(t/3600)%24;
  $('m').textContent=Math.floor(t/60)%60;
  $('s').textContent=t%60;
}
tick();setInterval(tick,1000);

const c=$('sky'),x=c.getContext('2d');
let W,H,parts=[],running=false;
function size(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0)}
size();addEventListener('resize',size);
const colors=['#ffc857','#ff7a90','#7ee0ff','#a9f07c','#d3a6ff'];
function boom(px,py){
  const col=colors[Math.random()*colors.length|0];
  for(let i=0;i<60;i++){const a=i/60*6.283,v=1+Math.random()*3;parts.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,col})}
  if(!running){running=true;requestAnimationFrame(draw)}
}
function draw(){
  x.clearRect(0,0,W,H);
  parts=parts.filter(p=>p.l>0);
  for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.vx*=.98;p.l-=.012;x.globalAlpha=Math.max(p.l,0);x.fillStyle=p.col;x.beginPath();x.arc(p.x,p.y,2.2,0,6.283);x.fill()}
  if(parts.length)requestAnimationFrame(draw);else running=false;
}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=()=>boom(W*(.15+Math.random()*.7),H*(.1+Math.random()*.4));
let opened=false,timers=[];
function openSite(){
  if(opened)return;opened=true;
  timers.forEach(clearTimeout);
  $('intro').classList.add('gone');
  $('site').inert=false;
  document.documentElement.style.overflow='';
  setTimeout(()=>{$('intro').hidden=true},still?0:800);
  if(!still){rnd();setTimeout(rnd,500);setInterval(()=>{if(!document.hidden)rnd()},2500)}
}
document.documentElement.style.overflow='hidden';
$('env').addEventListener('click',()=>{
  $('env').disabled=true;$('env').classList.add('open');$('tap').hidden=true;
  timers.push(setTimeout(()=>{
    $('env').hidden=true;$('hint').hidden=true;$('letter').hidden=false;
    const lines=[...$('letter').children];
    lines.forEach((l,i)=>timers.push(setTimeout(()=>l.classList.add('show'),100+i*2400)));
    timers.push(setTimeout(()=>{$('skip').hidden=false;$('skip').scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'})},lines.length*2400));
  },still?0:1000));
});
$('skip').addEventListener('click',openSite);

const wishes=['ربنا يديك الصحة وطولة العمر','يا رب كل أيامك تبقى رايقة','يا رب تتحقق كل حاجة نفسك فيها','ترجع لنا بالسلامة وتنوّر بيتك','يا رب نفرّحك زي ما فرّحتنا'];
let n=0;
$('btn').addEventListener('click',()=>{
  $('wish').textContent=wishes[n++%wishes.length];
  $('btn').textContent='أمنية كمان';
  if(!still){rnd();rnd();rnd()}
});

const tr=$('track'),sl=[...tr.children];let gi=0;
function show(){gi=Math.round(Math.abs(tr.scrollLeft)/tr.clientWidth);$('gcount').textContent=(gi+1)+' / '+sl.length}
function go(i){gi=Math.max(0,Math.min(sl.length-1,i));sl[gi].scrollIntoView({behavior:still?'auto':'smooth',inline:'start',block:'nearest'})}
tr.addEventListener('scroll',()=>requestAnimationFrame(show));
$('prev').addEventListener('click',()=>go(gi-1));
$('next').addEventListener('click',()=>go(gi+1));
tr.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(gi+1)}if(e.key==='ArrowRight'){e.preventDefault();go(gi-1)}});

$('gift').addEventListener('click',()=>{
  $('gift').hidden=true;$('reveal').hidden=false;
  $('reveal').scrollIntoView({behavior:still?'auto':'smooth',block:'center'});
  if(!still){rnd();rnd();rnd();setTimeout(rnd,600);setTimeout(rnd,1200)}
});

document.querySelectorAll('.rc').forEach(b=>b.addEventListener('click',()=>{const on=b.classList.toggle('on');b.setAttribute('aria-expanded',on)}));
let hc=0;
$('heart').addEventListener('click',e=>{
  hc++;$('lcount').textContent=hc+' ❤ وإحنا بنبعتلك أكتر';
  if(still)return;
  const r=e.currentTarget.getBoundingClientRect();
  for(let i=0;i<3;i++){const h=document.createElement('span');h.className='fh';h.textContent='❤';h.style.left=(r.left+r.width*(.2+Math.random()*.6))+'px';h.style.top=r.top+'px';h.style.setProperty('--dx',(Math.random()*80-40)+'px');document.body.appendChild(h);setTimeout(()=>h.remove(),1500)}
});

// كلمة السر
const PASS='بحبكو كلكو';
const clean=s=>s.replace(/[\u064B-\u065F\u0640\s]/g,'').replace(/ک/g,'ك');
$('peek').addEventListener('change',e=>{$('pw').type=e.target.checked?'text':'password'});
$('pform').addEventListener('submit',e=>{
  e.preventDefault();
  if(clean($('pw').value)!==clean(PASS)){$('perr').textContent='كلمة السر غلط، جرّب تاني';return}
  $('gate').hidden=true;$('intro').inert=false;$('music').hidden=false;playMusic();
});

// موسيقى: لحن جنجل بيلز
const N={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99};
const song='E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4'.split(' ');
let ac,playing=false,loop;
function note(f,t,len){
  const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len);
}
function schedule(){
  let t=ac.currentTime+.1;const start=t,beat=.27;
  for(const s of song){const len=parseFloat(s.slice(1))*beat;note(N[s[0]],t,len);t+=len}
  loop=setTimeout(schedule,(t-start+1)*1000);
}
function playMusic(){
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  if(!ac){ac=new A();schedule()}
  ac.resume();playing=true;$('music').textContent='🔊';$('music').setAttribute('aria-pressed','true');
}
function stopMusic(){playing=false;ac&&ac.suspend();$('music').textContent='🔇';$('music').setAttribute('aria-pressed','false')}
$('music').setAttribute('aria-label','تشغيل أو إيقاف الموسيقى');
$('music').addEventListener('click',()=>playing?stopMusic():playMusic());
document.addEventListener('visibilitychange',()=>{if(ac&&playing)document.hidden?ac.suspend():ac.resume()});
