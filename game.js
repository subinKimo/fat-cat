/* ---------- rules: the same numbers as the first version, do not touch ---------- */
/* start = where it stands, r = where the paw touches, c = its middle, y = height of the paw */
const FOE=[{start:288,r:204,c:106,y:700},{start:444,r:136,c:70,y:766},{start:262,r:290,c:154,y:700}];
const RULE={rim:120,speed:64,roll:128,back:52,tap:31,grace:.1,
 lv:[{work:[1,2.7],warn:.5,look:[.8,1.7],trick:.12},{work:[.8,2.3],warn:.43,look:[.7,1.8],trick:.28},{work:[.7,2],warn:.38,look:[.7,1.9],trick:.36}]};
let miss=0; /* caught many times in a row: the warning gets a little longer */
const LV=()=>RULE.lv[S.k],warnFor=()=>LV().warn+Math.min(.18,Math.max(0,miss-2)*.06);
const rnd=(a,b)=>a+Math.random()*(b-a);

/* ---------- the screen ---------- */
const WIDE={bx:1190,by:240,qx:1090,qy:300,pen:[1180,860,1],cac:[1720,860,1],sx:900},TALL={bx:524,by:-320,qx:630,qy:-232,pen:[540,80,.6],cac:[1038,80,.6],sx:440};
let cw=0,ch=0,D=1,P=true,L0=TALL,VS=1,OX=0,OY=0,TOP=0,BOT=0,LEFT=0,RIGHT=0,FL=0,ins={t:0,r:0,b:0,l:0};
const el=i=>document.getElementById(i),bp=el('bp'),bs=el('bs'),bh=el('bh');
function fit(){cw=innerWidth;ch=innerHeight;D=Math.min(devicePixelRatio||1,3);const s=getComputedStyle(el('safe')),n=k=>parseFloat(s['padding'+k])||0;ins={t:n('Top'),r:n('Right'),b:n('Bottom'),l:n('Left')};
 const w=Math.round(cw*D),h=Math.round(ch*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 P=ch>cw*1.05;L0=P?TALL:WIDE;VS=P?Math.min(cw/1190,ch/1760):Math.min(cw/1760,ch/1080);
 if(P){const v=ch/VS;TOP=-500-(v-1620)*.45;OX=cw/2-(cw/1190<=ch/1760?610:590)*VS;OY=-TOP*VS}else{OX=cw/2-(cw/VS<1900?975:960)*VS;OY=(ch-1080*VS)*.6;TOP=-OY/VS}
 LEFT=-OX/VS;RIGHT=(cw-OX)/VS;BOT=(ch-OY)/VS;FL=BOT-(P?Math.max(120,ins.b/VS+70):64);
 LW=Math.max(3.5,4.1*Math.pow(VS/.32,.4))*D;
 const put=(b,x,y)=>{b.style.left=x+'px';b.style.top=y+'px';b.at=[x+26,y+26]},r=cw-52-Math.max(10,ins.r+4),t=Math.max(10,ins.t+4);put(bs,r,t);put(bp,P?Math.max(10,ins.l+4):r-60,t);put(bh,cw/2-26,Math.min(ch-70-ins.b,ch*.5+Math.min(ch*.3,190)))}
const world=()=>g.setTransform(VS*D,0,0,VS*D,(OX+SH.x*VS)*D,(OY+SH.y*VS)*D);
/* close-up: world point cx,cy in the middle of the screen */
let CL=0,CR=0,CT=0,CB=0;
function close(bg,cx,cy,z,x,y){g.setTransform(1,0,0,1,0,0);g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);const v=(P?Math.min(cw/1040,ch/1100):Math.min(cw/1239,ch/697))*z,my=ch*(S.mode==='c2'||S.mode==='c4'||S.mode==='taunt'?(P?.6:.56):P?.52:.5);g.setTransform(v*D,0,0,v*D,(cw/2-(cx+(x||0))*v)*D,(my-(cy+(y||0))*v)*D);CL=cx-cw/2/v-40;CR=cx+cw/2/v+40;CT=cy-my/v-40;CB=cy+(ch-my)/v+40}
/* flat picture, 1080 (upright) or 1920 (wide) units across */
let UH=0,US=1;function flat(bg){g.setTransform(1,0,0,1,0,0);g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);flatPos()}

/* ---------- sound: all made by code ---------- */
let ac=null,out,noise,mute=false;try{mute=localStorage.getItem('wasntme-mute')==='1'}catch(e){}
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=mute?0:.9;const c=ac.createDynamicsCompressor();out.connect(c).connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=vr()*2-1}if(ac.state!=='running'&&!paused)ac.resume().catch(()=>{})}
function tone(f,to,len,v,type,at){if(!ac)return;const t=ac.currentTime+(at||0),o=ac.createOscillator(),a=ac.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);a.gain.setValueAtTime(.0008,t);a.gain.linearRampToValueAtTime(v,t+.006);a.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(a).connect(out);o.start(t);o.stop(t+len+.02)}
function hiss(f,len,v,at,q){if(!ac)return;const t=ac.currentTime+(at||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q||1;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(a).connect(out);s.start(t,vr()*.5,len+.02)}
const buzz=p=>{try{if(!mute&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
const SND={
 /* cup: clink and a cheeky heh-heh. pencil: tiny fast giggle on wood. cactus: slow deep ho, ho */
 taunt:[()=>{tone(1980,1900,.09,.09,'sine');tone(2960,2900,.07,.05,'sine',.02);[0,.15,.3,.52].forEach((a,i)=>tone(430-i*14,330,.1,.07,'square',.18+a))},
  ()=>{for(let i=0;i<7;i++){tone(1150+(i%2)*260,900,.05,.05,'square',.1+i*.085);hiss(1700,.03,.12,.1+i*.085,4)}},
  ()=>{[0,.34,.68].forEach(a=>{tone(150,96,.24,.2,'sawtooth',.15+a);tone(300,190,.2,.07,'triangle',.15+a)})}],
 push:[f=>{hiss(f,.11,.13);hiss(f*4.6,.05,.035,.02,5)},f=>{tone(250+f*.15,190,.035,.09);hiss(1500,.02,.1,0,4)},()=>{}],
 fall:[()=>{tone(900,180,.7,.11)},()=>{for(let i=0;i<6;i++)tone(1300-i*150,1000-i*140,.09,.07,'square',i*.09)},()=>{tone(420,85,.75,.17,'triangle');tone(210,60,.7,.07,'sawtooth')}],
 land:[()=>{hiss(3300,.4,.38);hiss(6200,.3,.26,.03);[1930,2710,3420,2240].forEach((f,i)=>tone(f,f*.97,.16-i*.02,.08,'sine',i*.045));tone(150,60,.14,.25);[.42,.6,.71].forEach((a,i)=>tone(2500+i*210,2450+i*200,.07,.05,'sine',a))},
  ()=>{hiss(1300,.05,.4,0,3);tone(330,180,.09,.25);hiss(1700,.05,.3,.82,3);tone(400,170,.1,.24,'triangle',.82);for(let i=0;i<7;i++)tone(i%2?210:290,i%2?290:210,.075,.1*Math.exp(-i*.3),'triangle',.86+i*.075)},
  ()=>{tone(105,38,.34,.5,'sine');hiss(420,.3,.45);hiss(900,.18,.25,.05);[620,790,540].forEach((f,i)=>tone(f,f*.85,.09,.09,'triangle',.05+i*.06));hiss(2600,.5,.05,.2)}],
 hop:[()=>{},()=>tone(420,980,.24,.08,'square',.1),()=>tone(120,260,.3,.17,'triangle',.1)],
 plop:[()=>{},()=>{hiss(1500,.05,.3,0,3);tone(300,200,.07,.16)},()=>{tone(130,60,.2,.4,'sine');hiss(400,.14,.3)}],
 zip:()=>{hiss(1500,.09,.14);tone(300,620,.08,.05,'sine')},caught:()=>{tone(300,70,.5,.16,'sawtooth');tone(151,40,.5,.12,'triangle')},up:()=>{tone(180,620,.35,.1,'sine');hiss(700,.25,.14)},
 lands:()=>{},mrr:()=>{for(let i=0;i<6;i++)tone(170+i*9,150+i*8,.045,.06,'sawtooth',i*.05)},whistle:a=>{tone(1250,1420,.16,.035,'sine',a);tone(1420,1120,.26,.035,'sine',a+.2)},tick:()=>hiss(3200,.018,.05,0,7)};

/* ---------- the game ---------- */
const CUT={c1:1.9,c2:2.3,c3:3,c4:2.5,how:6.5};let told=false; /* the two pictures that explain the game, shown once */
let S,held=false,last=0,paused=false,K,B,FS,PT=[],REST=[null,null,null],SCR=[null,null,null],SH={x:0,y:0,vx:0,vy:0},FX={},KA,KB;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function ready(){go('play');S.arm=0;S.x=FOE[0].start;S.boss='back';S.bt=rnd(...LV().work)+.5}
function reset(intro,k){k=k||0;S={mode:intro?'cover':'play',k,t:0,x:FOE[k].start,v:0,tapT:0,ow:0,flat:false,arm:0,boss:'back',bt:rnd(...RULE.lv[k].work)+.5,seen:0,vy:0,cy:0,rot:0,type:0,scr:0};
 FS={ln:0,vln:0,sq:0,vsq:0};if(intro){K=mkCat('sleep');REST=[null,null,null];SCR=[null,null,null];act='';acts=[]}else SCR[k]=null;if(!K)K=mkCat('sit');PT=[];B={t:0,act:'type',a:0,next:2.5,gx:0,gy:1,in:0,typed:3,was:'back'}}
const go=m=>{S.mode=m;S.t=0;if(m==='caught')miss++;if(m==='fall')miss=0};
const STARE=.42,GRAB=.55; /* the quiet moment, everybody looking at the paw, before she is lifted */
function caught(){go('caught');if(ac)hiss(900,.02,.2);buzz(30)}
function press(){audio();if(held)return;held=true;
 if(S.mode==='cover'){go('c1');held=false;hiss(260,.9,.12);SND.mrr();return}
 if(CUT[S.mode]){if(S.mode==='how'){if(S.t>.6)ready()}else if(S.t>.25||S.mode!=='c1'){if(told)ready();else{told=true;go('how')}}held=false;return}
 if((S.mode==='won'&&S.t>2.2-STARE)||(S.mode==='caught'&&S.t>GRAB+.9)){S.mode==='won'?reset(true):reset(false,S.k);held=false;return}
 if(S.mode==='play'&&S.k===2&&S.tapT<=0){if(S.boss==='look'){caught();return}S.tapT=.3;S.ow=.4;S.goal=(S.goal===undefined?S.x:S.goal)-RULE.tap;FS.vln-=7;K.vhx-=260;hiss(900,.07,.25);tone(1500,1900,.07,.06,'square',.05);tone(170,120,.12,.14);dust(S.x+250,856,3);buzz(12)}
 else if(S.mode==='play'&&S.boss!=='look'){K.vhx+=210;K.vsq+=2.5}}
const release=()=>{held=false};
/* pause, sound, leaving the page */
function pause(q){paused=q;held=false;if(ac)q?ac.suspend():ac.resume().catch(()=>{});ui()}
function ui(){bp.hidden=S.mode==='cover'||paused;bh.hidden=!paused;bs.setAttribute('aria-pressed',mute);bs.setAttribute('aria-label',mute?'Sound is off':'Sound is on')}
bp.onclick=()=>{pause(true);bp.blur()};bh.onclick=()=>{pause(false);reset(true);ui();bh.blur()};
bs.onclick=()=>{mute=!mute;try{localStorage.setItem('wasntme-mute',mute?'1':'0')}catch(e){}audio();if(out)out.gain.value=mute?0:.9;if(!mute&&!paused)tone(900,1300,.09,.08,'sine');ui();bs.blur()};
document.addEventListener('visibilitychange',()=>{if(!S)return;if(document.hidden){release();if(S.mode==='cover'){if(ac)ac.suspend()}else pause(true)}else if(ac&&!paused)ac.resume().catch(()=>{})});
addEventListener('pagehide',()=>{if(S&&S.mode!=='cover')pause(true)});
const okKey=e=>e.key==='Enter'||e.key===' ',onB=e=>e.target.tagName==='BUTTON';
addEventListener('keydown',e=>{if(e.key==='Escape'){if(S&&S.mode!=='cover'&&!e.repeat)pause(!paused)}else if(okKey(e)&&!onB(e)){e.preventDefault();if(!e.repeat&&S)paused?pause(false):press()}});
addEventListener('keyup',e=>{if(okKey(e))release()});addEventListener('blur',release);
for(const n of['contextmenu','gesturestart','dblclick','selectstart','dragstart'])addEventListener(n,e=>e.preventDefault());
for(const n of['touchstart','touchmove','touchend'])cv.addEventListener(n,e=>e.preventDefault(),{passive:false});
/* one finger plays: a second one is ignored, and only the first one lets go */
let fid=null;cv.addEventListener('pointerdown',e=>{if(!S||(fid!==null&&e.pointerType==='touch'&&!e.isPrimary))return;fid=e.pointerId;if(paused){pause(false);return}press()});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(ac&&!paused&&ac.state!=='running')audio();if(e.pointerId===fid||fid===null){fid=null;release()}});
/* folding or unfolding: the round goes on, the finger counts as lifted */
const refit=()=>{fid=null;release();fit()};addEventListener('resize',refit);addEventListener('orientationchange',refit);

/* the first version's step, with only its sounds changed */
function step(dt){S.t+=dt;const m=S.mode;
 if(CUT[m]){
  if(m==='c3'&&S.t>1.3&&!S.eye){S.eye=1;tone(180,240,.18,.16)}
  if(m==='c3'&&S.t>1.9&&S.eye===1){S.eye=2;tone(240,150,.3,.12)}
  if(m==='c4'){S.arm=Math.min(.93,Math.max(0,(S.t-.75)/1.4));S.scr-=dt;if(S.scr<0&&S.t>1.6){S.scr=.22;SND.push[0](480+S.t*40)}}
  if(m==='how'){const u=S.t%2.6;S.arm=.95;S.x=FOE[0].start-90*sm(cl(u/1.7))}
  if(S.t>CUT[m]){let n={c1:'c2',c2:'c3',c3:'c4',c4:'how',how:'play'}[m];if(n==='how'){if(told)n='play';told=true}go(n);if(n==='c2'){hiss(180,.3,.4);tone(90,45,.3,.3);SND.taunt[0]()}if(n==='c4')tone(120,70,.4,.2);if(n==='play'){ready();held=false}}}
 else if(m==='taunt'&&S.t>1.5)go('play');
 else if(m==='play'){
  const push=S.k<2&&held;if(S.k===2){S.tapT-=dt;S.ow-=dt;S.arm=S.tapT>0?Math.sin(S.tapT/.3*Math.PI):0;if(S.goal!==undefined)S.x+=(S.goal-S.x)*Math.min(1,dt*16)}else S.arm+=((push?1:0)-S.arm)*Math.min(1,dt*18);
  S.bt-=dt;
  if(S.boss==='back'){S.type-=dt;if(S.type<0){S.type=rnd(.09,.2);const f=rnd(1800,2600);if(B.act==='type')hiss(f,.03,.07)}if(S.bt<0){S.boss='warn';S.bt=warnFor();tone(520,700,.12,.11)}}
  else if(S.boss==='warn'){if(S.bt<0&&Math.random()<LV().trick){S.boss='back';S.bt=rnd(.35,1.1)}else if(S.bt<0){S.boss='look';S.bt=rnd(...LV().look);S.seen=0;Math.random();tone(880,440,.18,.12)}}
  else if(S.bt<0){S.boss='back';S.bt=Math.random()<LV().trick?rnd(.3,.6):rnd(...LV().work)}
  if(push&&S.boss==='look'){S.seen+=dt;if(S.seen>RULE.grace){caught();return}}
  const on=push&&S.arm>.8&&S.boss!=='look';
  if(S.k===1){if(on&&!S.flat){S.flat=true;tone(500,200,.12,.14);hiss(1500,.05,.3,.05,3)}S.v+=((on?-RULE.roll:RULE.back)-S.v)*Math.min(1,dt*(on?3:2.2));if(S.flat)S.x=Math.min(FOE[1].start,S.x+S.v*dt);if(S.x>=FOE[1].start)S.v=Math.min(0,S.v)}
  if(on){if(S.k===0)S.x-=RULE.speed*dt;S.scr-=dt;if(S.scr<0){S.scr=.11;SND.push[S.k](rnd(420,620));dust(S.x+(S.k?100:180),856,1)}}
  if(S.x+FOE[S.k].c<RULE.rim){go('fall');held=false;S.ow=0;S.vy=-120;SND.fall[S.k]();buzz(20)}
 }
 else if(m==='fall'){if(S.t>.14){S.vy+=1900*dt;S.cy+=S.vy*dt;S.x-=70*dt;S.rot-=2.6*dt}S.arm*=Math.exp(-dt*13);
  if(S.cy>FL-862){go('stare');SND.land[S.k]();buzz([50,40,20])}}
 else if(m==='stare'){if(S.t>STARE){go(S.k<2?'crash':'won');S.boss=S.k<2?'look':'panic';B.t=0;B.in=S.k<2?1:0;REST[S.k]={t:.12,x:Math.max(LEFT+70,P?100:60)};if(!calm){SH.vy+=[300,150,480][S.k];SH.vx+=80}dust(110,FL,7,1)}}
 else if(m==='caught'){if(S.t>GRAB&&!S.up){S.up=1;SND.caught();SND.up();buzz([20,40,60])}}
 else if(m==='crash'&&S.t>1.7-STARE){reset(false,S.k+1);go('hop');SND.hop[S.k]()}
 else if(m==='hop'&&S.t>.75){go('taunt');FS.vsq+=5;SND.plop[S.k]();SND.taunt[S.k]();dust(S.x+FOE[S.k].c,858,4,1);if(!calm)SH.vy+=S.k===2?220:70}
}
/* ---------- everything that only looks nice ---------- */
function dust(x,y,n,big){for(let i=0;i<n;i++)PT.push({k:'dust',x:x+vr()*24-12,y,vx:(big?vr()*260-130:30+vr()*70),vy:-20-vr()*60,l:.4+vr()*.25,t:0,r:9+vr()*9})}
/* licking the paw is the best one, so it comes back every other time */
const RND=['flat','whistle','up','yawn'];let act='',actT=0,tickT=0,acts=[];
function pickAct(){actT=0;if(act!=='lick'){act='lick';return}if(!acts.length){acts=RND.slice();for(let i=3;i>0;i--){const j=vr()*(i+1)|0;[acts[i],acts[j]]=[acts[j],acts[i]]}}act=acts.pop()}
function anim(dt){const m=S.mode,t=S.t,F0=FOE[S.k],h=dt/4;
 for(let i=0;i<4;i++){spring(SH,'x',0,900,20,h);spring(SH,'y',0,900,20,h)}
 /* the thing on the desk */
 const pushing=m==='play'&&held&&S.arm>.8&&S.boss!=='look'&&S.k<2,edge=cl(1-(S.x+F0.c-RULE.rim)/80);FX.pushing=pushing;FX.edge=m==='play'?edge:0;
 for(let i=0;i<4;i++){spring(FS,'ln',pushing?.13:0,S.k===2?170:300,S.k===2?6:12,h);spring(FS,'sq',pushing?.05:0,420,13,h)}
 if(pushing&&S.k===0){FX.dr=(FX.dr||0)-dt;if(FX.dr<0){FX.dr=.24;PT.push({k:'drop',x:S.x+(vr()<.5?10:200),y:636,vx:vr()*160-80,vy:-170-vr()*110,g:900,l:.55,t:0})}}
 if(m==='play'){const c=S.x+F0.c,q=SCR[S.k]||(SCR[S.k]={a:F0.start+F0.c,b:c});q.b=Math.min(q.b,c)}
 for(const p of PT){p.t+=dt;p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='dust'){p.vx*=Math.exp(-dt*4);p.vy*=Math.exp(-dt*3)}}PT=PT.filter(p=>p.t<p.l);
 for(const r of REST)if(r)r.t+=dt;
 /* the human */
 if(S.boss!==B.was){if(S.boss==='look'){B.in=1;B.t=0}if(S.boss==='back'){B.act='type';B.a=0;B.next=.35+vr()*1.6}if(S.boss==='warn'){B.act='type';B.a=0;earFlick(K,'er')}B.was=S.boss}
 B.t+=dt;B.in*=Math.exp(-dt*26);
 if(S.boss==='back'&&!CUT[m]){if(B.act==='type'){B.typed+=dt*.75;B.next-=dt;if(B.next<0){B.act=vr()<.6?'sip':'stretch';B.a=0}}else{B.a+=dt/(B.act==='sip'?1.7:1.5);if(B.a>=1){B.act='type';B.next=2.2+vr()*3}}}else if(m==='c1')B.typed+=dt*.75;
 {const s=B.t<.35?0:B.t<.8?1:B.t%1.9<1?0:1,foe=P?[-.95,.75]:[-1,.45],cat=P?[.05,1]:[-.9,.35],w=S.boss==='panic'?[P?-.9:-1,.9]:m==='caught'?foe:m==='crash'?(B.t<.9?foe:cat):s?foe:cat,q=Math.min(1,dt*16);B.gx+=(w[0]-B.gx)*q;B.gy+=(w[1]-B.gy)*q}
 if(m==='play'&&S.boss==='back'){tickT-=dt;if(tickT<0){tickT=.92;SND.tick()}}
 /* the cat */
 const reach=S.x+F0.r,i={pose:'sit',face:'mad',tx:S.x+F0.c,ty:[730,800,640][S.k]+S.cy,ox:m==='c4'?Math.min(0,reach-452):m==='play'?Math.min(0,reach-(S.k===2?476:440)):m==='hop'||m==='taunt'||m==='cover'||m==='c1'||(m==='won'&&t>1.5)?0:undefined};actT+=dt;
 if(m==='cover'||m==='c1'||m==='c2'||m==='c3'){i.pose='sleep';i.face='shut'}
 else if(m==='won'&&t>1.45){i.pose='sleep';i.face='shut';i.slow=1}
 /* broken? she has already turned her back on it */
 else if(m==='stare'||m==='crash'||m==='won'){i.pose='back';if(K.pose!=='back')SND.zip()}
 else if(m==='play'&&S.boss==='look'&&!held){i.pose='loaf';/* spread out, but never on top of the other one */i.ox=Math.max(K.ox,S.x+[212,S.flat?134:114,304][S.k]-512);
  if(K.pose!=='loaf'){pickAct();SND.zip();if(act==='whistle'){SND.whistle(.12)}}
  i.face=act;i.lick=actT;if(act==='up'||act==='whistle'){i.tx=K.p[74]+K.ox+(act==='up'?60:300);i.ty=-900}if(act==='up')i.la=.1;if(act==='flat'){i.tx=K.p[74]+K.ox-30+(actT%1.4>1?300:0);i.ty=600}if(act==='yawn')i.la=-.08*Math.sin(cl(actT/1.2)*3.14);if(act==='lick'){i.la=.09;i.lx=8;i.tx=K.p[74]+K.ox+230;i.ty=K.p[75]-120}}
 else if(m==='c4'){const a=S.arm;i.arm=t>.3?1:0;i.pads=t<.95?1:0;i.push=t>1.6?1:0;const c=S.x+F0.r+40,u=sm(cl((t-.95)/.22)),r=sm(cl((t-.3)/.25));i.hx=mix(mix(700,600,r),c,u);i.hy=mix(mix(835,610,r),716,u);if(i.push)i.face='push';i.lx=t>.95?-24:t>.3?14:0;i.la=t>.95?-.06:.03;i.sq=i.push*.1}
 else if(m==='fall'){i.face='mad';i.lx=-34;i.la=-.13;i.arm=S.arm;i.hx=mix(700+K.ox,K.tx||400,S.arm);i.hy=mix(835,F0.y+14,S.arm)}
 else if(m==='caught'){i.arm=1;i.hx=K.tx;i.hy=K.ty;i.lx=-16;i.la=-.04;i.face='mad';i.tx=t<.22?S.x:L0.bx+276;i.ty=t<.22?700:-400}
 else if(m==='play'){const tip=S.x+F0.r;
  if(S.k===2){const w=S.arm,bo=Math.sin(T*3)*5;i.arm=1;i.hx=mix(Math.max(tip+44,618+K.ox),tip+40,w);i.hy=mix(664+bo,F0.y+4,w);i.pads=w>.35?0:1;i.lx=-26*w;i.la=-.05*w;i.sq=.1*w}
  else{const a=S.arm;i.arm=a;i.hx=mix(700+K.ox,tip+40,a);i.hy=mix(835,F0.y+14,Math.min(1,a*1.7));if(pushing){i.push=1;i.face='push';i.lx=-14;i.la=-.03+Math.sin(T*31)*.006;i.sq=.1+Math.sin(T*9)*.03}else if(held)i.lx=-12}
  if(S.boss==='warn'&&!held){i.tx=L0.bx+276;i.ty=-300}
  /* a sideways look at the human now and then, even while pushing */
  else if(T%3.4>2.7){i.tx=L0.bx+400;i.ty=300}}
 if(m==='caught')K.blink=0;stepCat(K,dt,i)}
/* where the paw really touches: used by nobody but the eyes */
function drawFoe(k,x,y,o){at(x,y,o.rot||0,(o.z||1)*(1+(o.sq||0)*.8),(o.z||1)*(1-(o.sq||0)),()=>[cup,o.flat?ball:pencil,cactus][k](o))}
function foe(){const k=S.k,m=S.mode,t=S.t,c=FOE[k].c,mid=S.x+c,o={lean:FS.ln*.6,sway:FS.ln*1.6,sq:FS.sq,gx:1,gy:-.15,blink:T%2.9<.12};let x=mid,y=860;
 if(m==='fall'){const w=t<.14,into=P?Math.min(70,S.t*80):0;o.face=k===1&&S.flat?'shock':k===0?'scream':'shock';o.gy=w?1:-.6;o.gx=w?-.3:.5;o.aL=-1;o.aR=-1+Math.sin(T*30)*.3;o.shiver=0;o.arm=1;const hh=[108,60,190][k];
  if(k===1){o.flat=1;at(mid+into,796+S.cy,0,1,1,()=>at(0,0,(S.x-FOE[1].start)/60+S.rot*2,1,1,()=>ball(o)));return}
  at(mid+into,y-hh+S.cy,S.rot,w?1.05:.95,w?.94:1.07,()=>at(0,hh,0,1,1,()=>[cup,pencil,cactus][k](o)));return}
 if(m==='hop'){const q=k===1?L0.pen:L0.cac,e=cl((t-.14)/.55),cr=t<.14?Math.sin(t/.14*3.14/2):0,a=Math.sin(e*Math.PI);x=mix(q[0],mid,sm(e)*.4+e*.6);y=mix(q[1],860,e)-a*(P?210:380);o.z=mix(q[2],1,e);o.sq=cr*.2-a*.13;o.small=e<.3&&q[2]<1;o.face='laugh';o.ha=1;o.arm=a;o.aL=o.aR=-a;o.rot=k===1?e*6.283*(e<1?1:0):Math.sin(e*3.14)*-.1;o.steam=0;
  if(k===1&&e>0&&e<1){at(x,y-140*o.z,-e*6.283,o.z,o.z,()=>at(0,140,0,1,1,()=>pencil(o)));return}drawFoe(k,x,y,o);return}
 if(m==='taunt'||m==='c2'){const u=m==='c2'?t:t,on=u>.12&&u<1.35;o.face='laugh';o.ha=.5+.5*Math.sin(u*(k===2?9:20));o.up=1;
  if(k===0){y-=on?Math.abs(Math.sin(u*10))*13:0;o.lean=.1+Math.sin(u*10)*.05;o.rot=Math.sin(u*10)*.03}
  if(k===1){y-=on?Math.abs(Math.sin(u*13))*46:0;o.sq+=on?(.5-Math.abs(Math.sin(u*13)))*.13:0;o.lean=.12+Math.sin(u*13)*.12;o.arm=.5+.5*Math.sin(u*26)}
  if(k===2){o.sway=.25*Math.sin(u*4.5)+.1;o.aL=-Math.max(0,Math.sin(u*4.5))*.9;o.aR=-Math.max(0,-Math.sin(u*4.5))*.9;if(u<.45){o.face='smug';o.brow=1}}
  drawFoe(k,x,y,o);return}
 /* play, c4, how, and the frozen moment */
 const push=FX.pushing||m==='c4'&&t>1.6,look=S.boss==='look'||S.boss==='warn'&&!held,e=FX.edge||0;
 if(k===1&&S.flat){const r=(S.x-FOE[1].start)/60;o.face=push?(e>.4?'shock':'dizzy'):S.v>8&&S.x<FOE[1].start?'tongue':m==='caught'?'tongue':S.x>=FOE[1].start?'tongue':'dizzy';at(mid,796,0,1+FS.sq,1-FS.sq,()=>at(0,0,r+(e>.3&&push?Math.sin(T*22)*.12:0),1,1,()=>ball(o)));return}
 const cy=T%3.8;
 if(k===0){if(push){o.lean=FS.ln*.9+Math.sin(T*29)*.012;o.rot=-.03+Math.sin(T*26)*.018-(e>.2?e*(.05+.06*Math.sin(T*11)):0);o.face=e>.35?'peek':'worry';o.gx=e>.35?-.8:Math.sin(T*7)>0?.9:-.8;o.gy=e>.35?.9:.1;o.belly=4}
  else if(m==='c4'){o.face=t<.3?'grin':'peek';o.gx=1;o.gy=t>.3&&t<.95?-.7:0}
  else if(m==='caught'){o.face='smug';o.gx=1}
  else{o.steam=1;o.face='grin';o.gx=1;if(look&&S.boss==='look'){o.face='smug';o.gy=-.8;o.gx=.5}else if(cy<1.3){o.tongue=1;o.rot=Math.sin(cy*14)*.025;o.up=1}else if(cy>2.4&&cy<3.1){o.face='laugh';o.ha=.5+.5*Math.sin(cy*22);y-=Math.abs(Math.sin((cy-2.4)*9))*12}}
  if(!push&&e>.25&&m==='play'){o.rot=(o.rot||0)-Math.sin(T*3)*.025}}
 if(k===1){if(look&&S.boss==='look'){o.face='grin2'}else{o.face=cy<1.7?'laugh':'grin2';o.ha=.5+.5*Math.sin(cy*22);y-=cy<1.7?Math.abs(Math.sin(cy*11))*16:0;o.lean=.05+Math.sin(cy*11)*.06*(cy<1.7?1:0);o.arm=cy<1.7?.5+.5*Math.sin(cy*22):0}}
 if(k===2){const hit=m==='play'&&S.ow>0;o.sway=FS.ln*1.6+Math.sin(T*1.4)*.05;o.face=hit?(e>.4?'shock':'hit'):m==='caught'?'laugh':e>.6?'hit':'smug';o.gx=e>.6&&!hit?-1:.8;o.gy=e>.6?.8:.1;o.shiver=hit&&S.ow>.2;o.aL=hit?-.7:-.12*Math.sin(T*1.4);o.aR=hit?-.5:.1*Math.sin(T*1.4+1)-(cy<1?.5*Math.abs(Math.sin(cy*6.2)):0);o.ha=1;o.brow=cy<1;if(e>.3)o.rot=-e*.05+Math.sin(T*8)*.02*e}
 drawFoe(k,x,y,o)}
function waiting(){const w=(k,p)=>{if(S.k>=k||REST[k])return;const sml=p[2]<1,b=S.mode==='crash'&&S.k===k-1&&S.t>.8?Math.abs(Math.sin(S.t*12))*12:0,o={small:sml,face:'laugh',ha:.6+.4*Math.sin(T*(k===1?9:5)),z:p[2],lean:Math.sin(T*2.2+k)*.03,sway:Math.sin(T*1.3)*.06,aL:-.1*Math.sin(T*1.7),aR:.1*Math.sin(T*1.5),blink:T%3<.1};if(!sml&&k===2)o.face='smug';drawFoe(k,p[0],p[1]-b,o)};w(1,L0.pen);w(2,L0.cac)}
/* a small quiet effect list */
function bits(){for(const p of PT)if(p.k==='dust'){const q=1-p.t/p.l;O(p.x,p.y,p.r*(.5+.5*q),CREAM,{w:.55*q+.15,off:0})}else at(p.x,p.y,Math.atan2(p.vx,-p.vy)*-.5,1,1,drop)}
function sleepy(x,y){for(const i of[0,1,2]){const p=(T*.3+i/3)%1,z=.35+p*.75;g.globalAlpha=cl(Math.sin(p*3.14)*2.2);at(x+p*70+Math.sin(p*9)*10,y-p*170,.1*Math.sin(p*7),z,z,zee);g.globalAlpha=1}}
function tune(x,y){for(const i of[0,1]){const p=(T*.7+i*.5)%1;g.globalAlpha=cl(Math.sin(p*3.14)*2.5);at(x+p*90,y-p*110+Math.sin(p*8)*10,.2*Math.sin(p*7),.75,.75,note);g.globalAlpha=1}}
function scene(){const m=S.mode,t=S.t,pan=S.boss==='panic',pop1=m==='caught';
 if(pop1){g.fillStyle=YEL;g.fillRect(LEFT-200,TOP-200,RIGHT-LEFT+400,BOT-TOP+400)}else{
 g.fillStyle=WALL;g.fillRect(LEFT-200,TOP-200,RIGHT-LEFT+400,BOT-TOP+400);const fy=P?300:770;g.fillStyle=FLOOR;g.fillRect(LEFT-200,fy,RIGHT-LEFT+400,BOT-fy+300);
 ink(()=>{g.beginPath();for(let x=LEFT-60;x<RIGHT+80;x+=22)g.lineTo(x,fy+4*n1(x*.012,8)+n1(x*.05,9+BF))});
 if(P){windowPane(50,-350,1);shelf(560,Math.max(-484,TOP+(RIGHT>1230?160:330)));lamp(470,TOP-60,TOP+Math.max(215,(ch/VS-2025)*.3+215));
  L('M206 200h72v82h-72Z',CREAM,{w:.8});L('M230 224v14M254 224v14M232 262h20',null,{w:.8});L('M242 276c10 60 120 20 240 40',null,{w:.8});deskBack(484,80,B)}
 else{windowPane(110,80,1);shelf(590,262);deskBack(1150,640,B);if(BOT-TOP>1300)lamp(1030,TOP-60,TOP+200)}}
 const o={mode:S.boss,act:B.act,a:B.a,gx:B.gx,gy:B.gy,in:B.in,blink:B.t%2.7>2.58,brow:m==='caught'?1:m==='crash'&&B.t>.9?.3:0};
 at(L0.bx,L0.by+(pan?Math.abs(Math.sin(cl(t*3)*3.14))*-26:0),0,.92,.92,()=>boss(o));
 if(S.boss==='look'||S.boss==='warn'){const w=S.boss==='warn',q=w?1:1+B.in*.3;at(L0.qx,L0.qy+(w?14:0),w?Math.sin(T*30)*.08:0,q,q,()=>qmark())}
 if(P)chair(618,154);
 if(P&&!pop1)waiting();
 desk(LEFT,RIGHT,FL,!P);if(!P&&!pop1)waiting();
 for(let i=0;i<3;i++)if(SCR[i])scratch(i,SCR[i].a,SCR[i].b);
 /* coffee ring: the cup used to live here */
 if(REST[0])at(394,874,0,1,1,()=>{g.beginPath();g.ellipse(0,0,66,8,0,.3,5.9);nib(.5,'#6d4626')});
 for(let i=0;i<3;i++)if(REST[i])rest(i,REST[i].t,REST[i].x,FL);
 if(m!=='won'&&m!=='crash'&&m!=='stare')foe();
 if(S.k===0&&(m==='cover'||m==='c1')&&0)cup({face:'sleep'});
 drawCat(K,{y:Math.max(0,Math.sin(cl(actT/1.25)*3.1416))});
 if(K.pose==='sleep'&&(m!=='won'||t>2))sleepy(K.p[74]+K.ox+90,K.p[75]-130);
 if(K.pose==='loaf'&&K.face==='whistle')tune(K.p[74]+K.ox+60,K.p[75]-150);
 bits();
 if(S.ow>0&&m==='play'){const q=pop(.4-S.ow);at(S.x+312,640,0,q,q,star)}
 if(m==='play'&&S.k!==1&&S.x>FOE[S.k].start-60){const q=P?1.05:.84,y=P?1010:985,tap=S.k===2;sign(tap?'TAP TAP':'HOLD',P&&RIGHT>1230?900:L0.sx,y,q,{d:tap?(S.tapT>0?1:Math.max(0,Math.sin(T*11))):held?1:Math.max(0,Math.sin(T*3.4))})}
 if(m==='won'&&t>2.6)again(P?(RIGHT>1230?1060:900):1700,P?FL-90:985,P?1.5:1.2)}
const again=(x,y,z)=>at(x,y,0,z,z,()=>finger(Math.max(0,Math.sin(T*4))));
const pop=(t,d)=>{const k=Math.min(1,t/(d||.18));return k<1?k*(2-k)*(1+.35*Math.sin(k*Math.PI)):1};
/* a piece of desk for the close-ups */
function slab(c){g.fillStyle=c||DEEP;g.fillRect(CL,880,CR-CL,CB-880);L(`M${Math.round(CL)-60} 860H${Math.round(CR)+60}V912H${Math.round(CL)-60}Z`,DESKTOP)}
function cutHead(){const m=S.mode,t=S.t,open=t<1.3?0:t<1.42?(t-1.3)/.12*.5:.5,e=open;
 close(RED,620,420,(P?1.04:1)*(1+.05*sm(cl(t/3))),t>1.3&&t<1.45&&!calm?Math.sin(t*160)*8:0,0);
 at(620,-120,0,1.9,1.9,()=>at(-303,0,0,1,1,()=>bigFace(e,{ear:Math.exp(-Math.abs(t-1)*9)*(t>1?1:0),er:t>1.3?Math.exp(-(t-1.3)*7)*Math.cos((t-1.3)*18):0,br:t>1.3?.3:Math.sin(T*2.4),px:mix(.6,-1,sm(cl((t-1.9)/.14))),})))}
/* something just broke. she has nothing to say */
function stare(){const t=S.t,k=S.k;close([YEL,BLUE,RED][k],620,430,(P?1.13:1.12)*(t<.07?1.05:1));at(620,-190,0,1.9,1.9,()=>at(-303,0,0,1,1,()=>bigFace(.5,{ear:Math.exp(-t*9),er:0,br:0,px:t<.2?-1:1})))}
function splash(){const u=T%7.5,doze=u>5.6&&u<6.7,e=doze?(u<5.75?mix(.5,0,(u-5.6)/.15):0):u>=6.7&&u<6.8?(u-6.7)*5:u>2.2&&u<2.31?0:.5,br=Math.sin(T*2.1),px=u<2.3?-1:u<4.2?.8:-.9;flat(BLUE);
 /* unfolded: she sits a little to the left, so the fold runs between nose and eye, and START stays on one half */
 const open=P&&cw/US-1080>200,x=open?450:P?540:1380,z=P?1.86:1.95,y=P?UH*.27-126:-70+(UH-1080)*.3,l=x-cw/2/US;
 at(x,y,0,z,z,()=>at(-303,0,0,1,1,()=>bigFace(e,{ear:Math.exp(-(T%5.2)*7),er:u>6.7?Math.exp(-(u-6.7)*7)*Math.cos((u-6.7)*16):0,br,px})));
 /* the two troublemakers peek in from below, and duck when she looks at them */
 const seen=px<0&&!doze&&e>.3,seenR=px>0&&!doze&&e>.3,cx=open?775:P?128:835,kx=open?1100:P?940:1790,q=n=>.5+.5*Math.sin(T*n);splash.a=mix(splash.a||0,seen?1:0,.12);splash.b=mix(splash.b||0,seenR?1:0,.12);const base=UH+10+(P?ins.b/US*.4:0);
 drawFoe(0,cx,base+splash.a*62,{face:seen?'smug':'grin',tongue:!seen,up:1,gx:seen?-.6:.9,gy:seen?-.8:-.6,rot:seen?0:Math.sin(T*8)*.035,z:1.08});
 drawFoe(2,kx,base+90+splash.b*70,{face:seenR?'smug':'hit',gx:-.9,gy:-.7,sway:Math.sin(T*2.4)*.07,aL:-.2-.2*q(5),aR:-.2-.2*q(4.3),z:1.02});
 const bo=Math.sin(T*2.1+.5)*5;
 if(P)at(x,UH*.27-262+bo,-.018,1.04,1.04,()=>{L('M-440 14C-200-8 220-8 440 16Q456 120 438 224C300 238 180 238 70 238L20 326L-30 240C-180 240-320 236-438 226Q-456 120-440 14Z','#fff');title(-386,120,176)});
 else at(40,90+(UH-1080)*.2+bo,-.02,1.36,1.36,()=>{L('M24 20C200-6 420-4 536 22Q556 200 534 356C500 370 470 372 440 374L566 470L330 378C220 382 110 378 26 366Q4 190 24 20Z','#fff');write("WASN'T",66,118,1.72,{w:1.9,gap:14});write('ME',176,276,1.72,{w:1.9,gap:14})});
 const k=(open?1.34:P?1.6:1.55)*(1+.025*Math.sin(T*4));at(open?215:P?540:410,P?UH<1850?UH*.87:Math.min(UH*.8,UH-ins.b/US-330):UH-250,-.022,1,1,()=>sign('START',0,0,k,{fill:YEL,d:Math.max(0,Math.sin(T*4))}))}
function title(x,y,x2){write("WASN'T",x,y,1.78,{w:1.9,gap:14});write('ME',x2,y,1.78,{w:1.9,gap:14})}
function how(){if(!KA)howCats();flat(WALL);const W=cw/US,H=UH,ox=((P?1080:1920)-W)/2,u=S.t%2.6,st=ins.t/US;
 const half=(x,y,w,h,bg,fn)=>{const z=Math.min(w/1330,(h-(P?330:330))/640),d=P?h-Math.min(150,h*.17):h-190;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=bg;g.fillRect(x,y,w,h);g.fillStyle=DEEP;g.fillRect(x,y+d+20,w,h);g.translate(x+w/2,y+d);g.scale(z,z);g.translate(-815,-860);fn();g.restore()};
 const c=()=>L('M-600 860H2400V912H-600Z',DESKTOP);
 half(ox,0,P?W:W/2,P?H/2:H,WALL,()=>{at(1070,240,0,.92,.92,()=>boss({mode:'back',act:'type'}));c();const e=cl((u-1.7)/.2);drawFoe(0,S.x+106,860,{face:'worry',rot:-.04+Math.sin(T*26)*.02,gx:Math.sin(T*7)>0?.9:-.8,lean:.08});drawCat(KA)});
 half(P?ox:960,P?H/2:0,P?W:W/2+2,P?H/2:H,YEL,()=>{at(1070,240,0,.92,.92,()=>boss({mode:'look',gx:Math.sin(T*2)>0?-.8:-.95,gy:Math.sin(T*2)>0?.3:.7,blink:T%2.7<.12}));at(1100,330,0,1,1,()=>qmark());c();drawFoe(0,394,860,{face:'smug',gx:.5,gy:-.8});drawCat(KB,{})});
 g.beginPath();if(P)for(let x=ox-30;x<ox+W+30;x+=30)g.lineTo(x,H/2+3*n1(x*.02,4));else for(let y=-20;y<H+30;y+=30)g.lineTo(960+3*n1(y*.02,4),y);nib(1.3);
 const z=P?1.35:1.2,ty=P?150+st:Math.max(130,H-310-640*Math.min(W/2/1330,(H-330)/640));sign('HOLD',P?540:480,ty,z,{d:.7+.3*Math.sin(T*5)});sign('LET GO',P?540:1440,P?H/2+140:ty,z,{no:1})}
function howCats(){KA=mkCat('sit');KB=mkCat('loaf');for(let i=0;i<40;i++)howStep(.016)}
function howStep(dt){if(!KA)return;const tip=S.x+204;stepCat(KA,dt,{pose:'sit',face:'push',tx:300,ty:740,arm:1,hx:tip+40,hy:714,push:1,lx:-14,la:-.03,sq:.1,ox:Math.min(0,tip-440)});stepCat(KB,dt,{pose:'loaf',face:'lick',lick:KB.ph,tx:900,ty:200})}
function lifted(){const t=S.t-GRAB;close(BLUE,960,P?500:560,P?.93:.68);const k=cl(t/.34),e=1-Math.pow(1-k,3),over=t<.9?Math.sin(cl((t-.2)/.7)*6.28*1.5)*Math.exp(-(t-.2)*4)*.12*(t>.2?1:0):0,sw=Math.sin(t*2.1)*Math.max(.18,Math.exp(-t*.5));
 K.face='held';K.gx+=((t<1.3?0:t%3.4<1.7?1:-1)-K.gx)*.12;K.gy=0;
 at(960,-70+(1-e)*1500+Math.sin(t*2.1)*5,sw*.02,1.35,1.35,()=>at(-268,90,0,1,1,()=>{longCat(K,sw,1+over+.02*Math.sin(t*2.6),1+Math.exp(-t*2)*2.5);
  /* two human hands */
  const y=Math.sin(t*2.6)*2;for(const s of[-1,1])at(269,y,0,s,1,()=>{L('M900 372C500 334 300 312 158 304V378C300 386 500 420 900 470Z',RED);L('M182 300q10 40 0 82',null);L('M160 310C120 292 70 298 64 322C60 340 76 348 92 346C74 354 76 372 94 372C82 384 96 398 114 392C132 388 150 384 160 378Z',SKIN)})}));
 /* her side of the story */
 if(t>.75){const q=pop(t-.75);at(960+(!P?310:ch>cw*1.4?150:200),!P?330:ch>cw*1.4?-60:120,Math.sin(T*3)*.01,q,q,()=>{L('M-60 -200C-60 -250 270 -252 274 -204V-70C270 -30 140 -36 60 -34L-10 34L0 -38C-46 -42-62 -56-60 -90Z','#fff');at(96,-62,0,.5,.5,()=>cup({face:'smug',gx:-1}));L('M176 -150l34 -12M182 -118h36M176 -86l32 14',null,{w:.9})})}
 if(t>.9){flatPos();again(P?(UH<1750?900:540):1700,P?UH-190-ins.b/US:UH-150,P?1.5:1.3)}}
function flatPos(){US=P?Math.min(cw/1080,ch/1700):Math.min(cw/1920,ch/1080);const x=(cw-(P?1080:1920)*US)/2;UH=ch/US;g.setTransform(US*D,0,0,US*D,x*D,0)}
function draw(){const m=S.mode,t=S.t;BF=Math.floor(T*3.2)%3;
 if(m==='cover')splash();
 else if(m==='c1'){g.setTransform(1,0,0,1,0,0);const k=sm(cl(t/1.7)),q=1+(P?(RIGHT>1230?.03:.09):.12)*k,px=P?1000:700,py=P?700:760;g.setTransform(VS*D*q,0,0,VS*D*q,(OX+px*VS*(1-q))*D,(OY+py*VS*(1-q))*D);c1()}
 else if(m==='c2'){const s=t<.3&&!calm?(1-t/.3)*16:0;close(YEL,P?700:719,P?640:643,t<.12?1.1:1+.03*t,Math.sin(t*90)*s,Math.cos(t*70)*s);slab();foe();drawCat(K);if(t>.4){const p=pop(t-.4);at(S.x+230,628,Math.sin(T*9)*.012,p,p,()=>bubble(0,Math.sin(t*20)))}}
 else if(m==='c3')cutHead();
 else if(m==='c4'){close(BLUE,P?690:680,P?560:638,t>.95&&t<1.1?1.04:1);slab();foe();drawCat(K);bits();if(t<.95&&t>.3)at(K.tx-6,K.ty-70,0,1,1,()=>L('M-40 0l-20-22M0 -8v-30M40 0l20-22'))}
 else if(m==='how')how();
 else if(m==='taunt'){const k=S.k;close([YEL,BLUE,RED][k],P?700:719,P?(k===2?540:600):600,t<.1?1.08:1+.025*t);slab();foe();drawCat(K);if(t>.25){const b=[[S.x+310,630],[560,448],[520,395]][k],q=pop(t-.25);at(b[0],b[1],Math.sin(T*9)*.012,q,q,()=>bubble(0,Math.sin(t*20)))}}
 else if(m==='stare')stare();
 else if(m==='caught'&&t>GRAB)lifted();
 else{world();scene()}
 icons()}
function c1(){const f=S.k;scene()}
/* small buttons drawn with the same pen */
function icons(){g.setTransform(D,0,0,D,0,0);const w=LW,k=.36;LW=Math.min(LW,4.6*D)*.72;const i=(b,fn)=>{if(b.hidden)return;at(b.at[0],b.at[1],0,k,k,()=>{O(0,0,58,CREAM);fn()})};
 if(paused){g.fillStyle='rgba(23,19,15,.6)';g.fillRect(0,0,cw,ch);LW=w;const z=Math.min(cw/1080,ch/1080)*1.7;at(cw/2,ch*.5-Math.min(ch*.16,110),0,z,z,()=>{L('M-150 -62H150V62H-150Z',YEL);write('PAUSE',0,0,1.15,{mid:1,w:1.3})});at(cw/2,ch*.5+10+z*30,0,z,z,()=>{at(0,30,0,1,1,()=>finger(Math.max(0,Math.sin(performance.now()/260))))});LW=Math.min(w,4.6*D)*.72}
 i(bp,()=>L('M-14 -22V22M14 -22V22',null,{w:1.7}));i(bs,()=>{L('M-32 -11H-18L2 -28V28L-18 11H-32Z',INK);mute?L('M16 -12l22 24M38 -12l-22 24'):L('M16 -14q12 14 0 28M28 -24q22 24 0 48')});i(bh,()=>{L('M-34 2L0 -30L34 2M-24 -4V28H24V-4');L('M-6 28V8H8V28')});LW=w}
const THEME={cover:'#3d6fc4',c2:'#f2c230',c3:'#e8553f',c4:'#3d6fc4',caught:'#3d6fc4',stare:'#f2c230'};let um='',tm=document.querySelector('meta[name=theme-color]');
function tick(dt){T+=dt;step(dt);anim(dt);if(S.mode==='how')howStep(dt);const u=S.mode+paused;if(u!==um){um=u;tm.content=THEME[S.mode]||WALL;ui()}}
function loop(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!paused)tick(dt);draw();requestAnimationFrame(loop)}
fit();reset(true);ui();window.CAT={ready:true};requestAnimationFrame(loop);
