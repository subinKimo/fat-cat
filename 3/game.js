/* the numbers of how hard it is, and TVHOLD, are in rule.js. here: screen, sound, buttons, pictures */
const CLOCK=true;
const el=i=>document.getElementById(i),bp=el('bp'),bs=el('bs'),bh=el('bh');
let cw=0,ch=0,D=1,P=true,VS=1,W=0,H=0,TV=false,ins={t:0,r:0,b:0,l:0},US=1,UH=0;
const noTouch=()=>/web0s|webos|tizen|smart-?tv|googletv|android tv|bravia|aft[a-z]/i.test(navigator.userAgent)||!navigator.maxTouchPoints&&!matchMedia('(pointer:coarse)').matches;
function fit(){cw=innerWidth;ch=innerHeight;D=Math.min(devicePixelRatio||1,3);const s=getComputedStyle(el('safe')),n=k=>parseFloat(s['padding'+k])||0;ins={t:n('Top'),r:n('Right'),b:n('Bottom'),l:n('Left')};
 const w=Math.round(cw*D),h=Math.round(ch*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 /* the approved picture is 1000 x 1300. it always fits, a phone may cut a little at the sides */
 P=ch>cw*1.05;VS=Math.min(cw/870,ch/1270);W=cw/VS;H=ch/VS;
 /* exactly the pen of episode 1 at the same screen */const hv=P?Math.min(cw/1190,ch/1760):Math.min(cw/1760,ch/1080);LW=Math.max(2.8,Math.min(9.3*hv,4.1*Math.pow(hv/.32,.4)))*D;
 TV=!P&&cw*D>=1200&&noTouch();for(const b of[bp,bs,bh])b.tabIndex=TV?-1:0;place()}
const menu=()=>paused&&(TV||KEY);let KEY=false,PS=1;
function place(){const put=(b,x,y,w)=>{b.style.width=b.style.height=w+'px';b.style.left=x-w/2+'px';b.style.top=y-w/2+'px';b.at=[x,y]};
 if(menu()){const z=Math.min(cw,ch)/1080,q=Math.max(76,230*z),w=Math.max(52,140*z),y=ch*.5+Math.max(40,90*z);put(bh,cw/2-q,y,w);put(bs,cw/2+q,y,w);return}
 const r=cw-26-Math.max(10,ins.r+4),t=26+Math.max(10,ins.t+4);put(bs,r,t,52);put(bp,P?26+Math.max(10,ins.l+4):r-60,t,52);put(bh,cw/2,26+Math.min(ch-70-ins.b,ch*.5+Math.min(ch*.3,190)),52)}
function flat(bg){g.setTransform(1,0,0,1,0,0);g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);US=P?Math.min(cw/1080,ch/1700):Math.min(cw/1920,ch/1080);UH=ch/US;g.setTransform(US*D,0,0,US*D,(cw-(P?1080:1920)*US)/2*D,0)}

/* ---------- sound: all made by code ---------- */
let ac=null,out,noise,mute=false,rub=null;try{mute=localStorage.getItem('wasntme-mute')==='1'}catch(e){}
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=mute?0:.9;const c=ac.createDynamicsCompressor();out.connect(c).connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=vr()*2-1;
  /* the brush in the fur, or cotton in the ear: only there while the hand moves */
  const s=ac.createBufferSource(),b=ac.createBiquadFilter(),q=ac.createGain();s.buffer=noise;s.loop=true;b.type='bandpass';b.frequency.value=2300;b.Q.value=.8;q.gain.value=0;s.connect(b).connect(q).connect(out);s.start();rub={q,b}}if(ac.state!=='running'&&!paused)ac.resume().catch(()=>{})}
function tone(f,to,len,v,type,at){if(!ac)return;const t=ac.currentTime+(at||0),o=ac.createOscillator(),a=ac.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);a.gain.setValueAtTime(.0008,t);a.gain.linearRampToValueAtTime(v,t+.006);a.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(a).connect(out);o.start(t);o.stop(t+len+.02)}
function hiss(f,len,v,at,q){if(!ac)return;const t=ac.currentTime+(at||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q||1;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(a).connect(out);s.start(t,vr()*.5,len+.02)}
const buzz=p=>{try{if(!mute&&navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))navigator.vibrate(p)}catch(e){}};
/* one snore, len seconds: a rattle on the way out, then a little whistle */
function rattle(len,v){if(!ac)return;const n=Math.max(5,Math.round(len*17));for(let i=0;i<n;i++){const k=Math.sin(i/n*3.1);tone(74+18*k,52,.05,v*(.35+.65*k),'sawtooth',i/17);if(i%2)hiss(420,.05,v*.7*k,i/17,2)}}
const SND={snore:l=>rattle(l*.92,.2),snooze:()=>{rattle(.8,.055);tone(620,480,.35,.018,'sine',1)},stop:()=>tone(240,210,.05,.03,'sine'),tail:()=>{tone(120,60,.1,.34,'sine');hiss(700,.07,.3)},eyes:()=>{tone(880,1320,.09,.14);tone(1320,1320,.14,.1,'sine',.09)},shut:()=>tone(420,260,.22,.05,'sine'),
 snip:()=>{hiss(4200,.03,.35,0,2);tone(1500,900,.04,.1,'square')},clack:()=>{hiss(3000,.06,.6,0,1);tone(1900,700,.12,.2,'square')},good:()=>{tone(620,930,.09,.1);tone(930,1240,.12,.08,'sine',.08)},bit:()=>tone(420,360,.12,.07),deepin:()=>{for(let i=0;i<5;i++)hiss(900,.04,.4,i*.055,2);tone(500,1100,.12,.14)},
 tuft:()=>{hiss(1700,.08,.08);tone(300,520,.09,.04,'sine')},whoosh:()=>hiss(700,.22,.3),pow:()=>{tone(150,38,.3,.55,'sine');hiss(420,.16,.55);hiss(2400,.05,.3)},fall:()=>tone(900,170,.55,.08,'sine'),sit:()=>{tone(95,30,.6,.6,'sine');hiss(240,.5,.5);tone(170,120,.3,.12,'triangle',.12)},dark:()=>tone(130,45,.9,.12,'triangle'),
 card:i=>{tone([330,392,440][i]||330,[494,587,660][i]||494,.13,.1);tone(990,990,.05,.04,'sine',.16)},done:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.16,.09,'triangle',i*.08)),shine:()=>{for(let i=0;i<7;i++)tone(1300+i*210,1500+i*210,.22,.04,'sine',i*.09)},huh:()=>{tone(300,520,.16,.1);tone(520,360,.2,.08,'triangle',.18)}};

/* ---------- the game ---------- */
let S,G,V,last=0,paused=false,PT=[],KP=null,RUN={best:0,neu:0,skip:false},SH={x:0,y:0,vx:0,vy:0};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,BESTKEY='wasntme-lap-best';
try{RUN.best=+localStorage.getItem(BESTKEY)||0}catch(e){}
const go=m=>{S.mode=m;S.t=0;S.cue=0};
function reset(){S={mode:'cover',t:0,cue:0};G=new Nap();RUN.skip=false;PT=[];V={open:0,tk:9,zt:0,zf:1,m:1,br:0,gx:0,gy:0,pw:0,er:0,slide:0,sn:9,st:-1,hint:[0,0,0],stops:0,fresh:9,snT:1,el:0,shook:0,idle:0,face:0,bad:0}}
/* what the nap just told us */
function hear(){for(const[e,f]of G.ev){
  if(e==='snore')SND.snore(f);
  if(e==='quiet')SND.stop();
  if(e==='tail'||e==='fake'){V.tk=0;SND.tail();buzz(18)}
  if(e==='open'){SND.eyes();V.stops++}if(e==='shut')SND.shut();
  if(e==='snip'){SND.snip();buzz(10);V.sn=0;const c=clawAt(f&3),m=f>3;PT.push({k:'claw',x:m?1000-c[0]:c[0],y:c[1]+40,vx:(m?-1:1)*(170+vr()*160),vy:-420-vr()*120,g:1500,l:1.1,t:0,s:9});V.hint[1]++;if(f===3)V.flip=.6}
  if(e==='clack'){SND.clack();V.sn=0;V.bad=1;if(!calm)SH.vx+=200}
  if(e==='good'){SND.good();buzz(14);V.hint[2]++}if(e==='bit')SND.bit();
  if(e==='deepin'){SND.deepin();V.el=1}
  if(e==='ear')V.flip=.35;
  if(e==='caught'){go('gasp');buzz([30,30,60])}
  if(e==='done'){go('swap');SND.done()}}G.ev=[]}
/* one press, wherever it came from */
function press(){audio();const m=S.mode,t=S.t;
 if(m==='cover'){go('intro');SND.huh()}
 else if(m==='intro'){if(t>.5)begin()}
 else if(m==='card'){if(t>.45)begin()}
 else if(m==='play'){if(G.tool===1)G.tap();hear()}
 else if(m==='sit'){if(t>DARK+.5){G.again();V.fresh=9;PT=[];V.pw=V.er=0;V.bad=0;go('card');SND.card(G.tool)}}
 else if((m==='shine'||m==='dream')&&t>1.5){reset();ui()}}
/* a finger that is already down starts right away. on a television it has to be a new press */
const begin=()=>{go('play');V.idle=0;if(down&&!both()&&G.tool!==1)G.hold(true);hear()};
const card=()=>{G.next();V.pw=V.er=0;V.bad=0;V.sn=9;PT=[];go('card');SND.card(G.tool)};
function end(){RUN.neu=!RUN.skip&&(!RUN.best||G.t<RUN.best);if(RUN.neu){RUN.best=G.t;try{localStorage.setItem(BESTKEY,String(RUN.best))}catch(e){}}go(G.all?'shine':'dream');SND.shine()}
/* ---------- the button. a phone: down = the hand moves, up = it stops, always.
   a television: a long press works the same, a short one keeps it moving until the next press. some remotes never send "up", some send it at once, some send "down" again and again ---------- */
let down=false,downT=-9,lastD=-9,sawUp=false;
const both=()=>TV&&TVHOLD>0,clk=()=>performance.now()/1000;
function btnDown(){const n=clk();if(down&&(sawUp||n-lastD<.12)){lastD=n;return}lastD=n;down=true;downT=n;
 if(S.mode==='play'&&G.tool!==1){audio();G.hold(both()?!G.on:true);hear()}else press()}
function btnUp(){if(!down)return;down=false;sawUp=true;if(G&&G.on&&(!both()||clk()-downT>TVHOLD))G.hold(false)}
const release=()=>{down=false;if(G)G.hold(false)};
function pause(q){paused=q;PS=1;release();if(ac)q?ac.suspend():ac.resume().catch(()=>{});ui()}
function ui(){place();bp.hidden=S.mode==='cover'||paused;bh.hidden=!paused;bs.setAttribute('aria-pressed',mute);bs.setAttribute('aria-label',mute?'Sound is off':'Sound is on')}
bp.onclick=()=>{pause(true);bp.blur()};bh.onclick=()=>{pause(false);reset();ui();bh.blur()};
bs.onclick=()=>{mute=!mute;try{localStorage.setItem('wasntme-mute',mute?'1':'0')}catch(e){}audio();if(out)out.gain.value=mute?0:.9;if(!mute&&!paused)tone(900,1300,.09,.08,'sine');ui();bs.blur()};
document.addEventListener('visibilitychange',()=>{if(!S)return;if(document.hidden){release();if(S.mode==='cover'){if(ac)ac.suspend()}else pause(true)}else if(ac&&!paused)ac.resume().catch(()=>{})});
addEventListener('pagehide',()=>{if(S&&S.mode!=='cover')pause(true)});
const okKey=e=>e.key==='Enter'||e.key===' '||e.keyCode===13,onB=e=>!TV&&(e.target===bp||e.target===bs||e.target===bh),
 backKey=e=>e.key==='Escape'||e.key==='Backspace'||e.key==='GoBack'||e.keyCode===461,ARROW={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1};
addEventListener('keydown',e=>{if(!S)return;const a=ARROW[e.key];
 if(backKey(e)){if(S.mode==='cover')return;e.preventDefault();if(!e.repeat){KEY=true;pause(!paused)}}
 else if(a){e.preventDefault();if(paused){if(!KEY){KEY=true;place()}PS=cl(PS+a,0,2)}}
 else if(okKey(e)&&!onB(e)){e.preventDefault();if(e.repeat)return;if(!paused)btnDown();else if(menu()&&PS!==1)(PS?bs:bh).onclick();else pause(false)}});
addEventListener('keyup',e=>{if(okKey(e))btnUp()});addEventListener('blur',release);
for(const n of['contextmenu','gesturestart','dblclick','selectstart','dragstart'])addEventListener(n,e=>e.preventDefault());
for(const n of['touchstart','touchmove','touchend'])cv.addEventListener(n,e=>e.preventDefault(),{passive:false});
let fid=null;cv.addEventListener('pointerdown',e=>{if(!S||(fid!==null&&e.pointerType==='touch'&&!e.isPrimary))return;fid=e.pointerId;if(!TV)KEY=false;if(paused){pause(false);return}down=false;btnDown()});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(ac&&!paused&&ac.state!=='running')audio();if(e.pointerId===fid||fid===null){fid=null;btnUp()}});
const refit=()=>{fid=null;release();fit()};addEventListener('resize',refit);addEventListener('orientationchange',refit);
/* ---------- time ---------- */
const GASP=.75,PUNCH=1.05,SWAP=1.3,CARD=1.25,DARK=3.7,INTRO=2.1;
function step(dt){S.t+=dt;const m=S.mode,t=S.t,cue=(a,f)=>{if(t>a&&S.cue<a){S.cue=a;f()}};
 if(m==='intro'){cue(1.1,()=>SND.card(0));if(t>INTRO)begin()}
 else if(m==='card'){if(t>CARD)begin()}
 else if(m==='play'){G.step(dt);hear()}
 else if(m==='gasp'){if(t>GASP){go('punch');SND.whoosh()}}
 else if(m==='punch'){cue(HIT,()=>{SND.pow();buzz(70);if(!calm){SH.vy+=900;SH.vx+=500}});if(t>PUNCH){V.bad=0;V.el=0;V.sn=9;if(G.state==='lost'){go('sit');SND.fall()}else{G.resume();V.fresh=0;V.idle=0;go('play')}}}
 else if(m==='sit'){cue(DROP,()=>{SND.sit();buzz(90);V.vsq=7;if(!calm)SH.vy+=1100});cue(DARK-.8,SND.dark)}
 else if(m==='swap'){if(t>SWAP){if(G.tool<2)card();else{G.next();end()}}}}
const HIT=.4,DROP=.62;
/* everything that only looks nice */
function anim(dt){const m=S.mode,n=G.nap,h=dt/4,play=m==='play'||m==='swap',deep=!play||n==='deep',gasp=m==='gasp';
 for(let i=0;i<4;i++){spring(SH,'x',0,900,20,h);spring(SH,'y',0,900,20,h);V.vsq=(V.vsq||0)+(-(V.sq||0)*220-(V.vsq||0)*9)*h;V.sq=(V.sq||0)+V.vsq*h}
 V.open=gasp||play&&(n==='open'||n==='startle'&&G.k>1)?1:0;V.tk+=dt;V.fresh+=dt;V.sn+=dt;V.el*=Math.exp(-dt*2.2);
 /* zz: they float, then they hang still, then they are gone */
 if(deep){if(play)V.zt+=dt*(G.tool===1&&m==='play'?(G.snore?1.5:.35):1);else V.zt+=dt;V.zf=Math.min(1,V.zf+dt*4)}else if(n!=='quiet'||G.nt>.22)V.zf=Math.max(0,V.zf-dt*7);
 const nail=G.tool===1&&m==='play';let mo=1+.16*Math.sin(T*1.7),br=Math.sin(T*1.7);
 if(nail&&n==='deep'){if(G.snore){mo=1.62+.12*Math.sin(T*46);br=-.4+.25*Math.sin(T*46)}else{const u=cl(1-G.bt/1.1);mo=.5;br=mix(-.6,2,sm(u))}}else if(!deep){mo=.55;br=.2}
 V.m+=(mo-V.m)*Math.min(1,dt*(nail?22:8));V.br+=(br-V.br)*Math.min(1,dt*(nail?14:5));
 /* the eye looks round the room, and at the hand once it is too late */
 let gx=0,gy=0;if(gasp){gx=G.tool?.9:.95;gy=.3}else if(n==='open'){const u=G.nt;gx=u<.35?0:Math.sin((u-.35)*4.4);gy=.25*Math.sin(u*3)}if(gasp&&(G.tool===1?V.pw===0:G.tool===2?V.er===0:false))gx*=1;else if(gasp)gx=-Math.abs(gx);V.gx+=(gx-V.gx)*Math.min(1,dt*16);V.gy+=(gy-V.gy)*Math.min(1,dt*16);
 V.idle=G.moving?0:V.idle+dt;if(G.moving)V.hint[G.tool]+=G.tool===0?dt:0;
 if(V.flip>0){V.flip-=dt;if(V.flip<=0){V.pw=G.paw;V.er=G.ear;V.slide=1}}V.slide*=Math.exp(-dt*9);
 if(ac&&play&&G.tool!==1&&n==='deep'){V.snT-=dt;if(V.snT<0){V.snT=2.9;SND.snooze()}}
 if(G.tool===0&&m==='play'){const b=brushAt(G.work);if(b.k!==V.st&&b.u>.7){V.st=b.k;SND.tuft();for(let i=0;i<4;i++)PT.push({k:'puff',x:b.x-90+vr()*50,y:b.y-60+vr()*120,x1:BALL[0],y1:BALL[1]-20,l:.55+i*.07,t:0,r:vr()*6})}}
 if(rub&&ac){const on=G.moving&&m==='play',u=G.tool===0?brushAt(G.work).u:0;rub.q.gain.setTargetAtTime(on?G.tool===0?(u<.7?.075:.012):.03:0,ac.currentTime,.04);rub.b.frequency.setTargetAtTime(G.tool===0?1500+900*u:700,ac.currentTime,.05)}
 for(const p of PT){p.t+=dt;if(p.g){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}}PT=PT.filter(p=>p.t<p.l)}
const flick=()=>{const t=V.tk;return t<.13?sm(t/.13):t<.21?mix(1,-.35,(t-.13)/.08):-.35*Math.exp(-(t-.21)*5)*Math.cos((t-.21)*22)};

/* ---------- pictures ---------- */
const pop=(t,d)=>{const k=Math.min(1,t/(d||.18));return k<1?k*(2-k)*(1+.35*Math.sin(k*Math.PI)):1};
let VL=0,VR=0,VT=0,VB=0;
/* z = how near, cx cy = what stands in the middle of the screen */
function look(z,cx,cy){const q=VS*z;g.setTransform(q*D,0,0,q*D,(cw/2-cx*q+SH.x*VS)*D,(ch/2-cy*q+SH.y*VS)*D);VL=cx-cw/2/q;VR=cx+cw/2/q;VT=cy-ch/2/q;VB=cy+ch/2/q}
const zees=(x,y,big)=>{if(V.zf<.02)return;g.globalAlpha=V.zf;const b=big?1.45:1;for(const i of[0,1]){const w=Math.sin(V.zt*1.7+i*1.4);at(x-i*46*b+w*7+(big?Math.sin(T*50)*3:0),y-i*102*b-8*Math.sin(V.zt*1.1+i),-.1+w*.08,(1-.25*i)*b,(1-.25*i)*b,zee)}g.globalAlpha=1};
const her=o=>({br:V.br,bend:V.open?0:1,open:V.open,gx:V.gx,gy:V.gy,m:V.m,tg:G.snore&&S.mode==='play'?Math.sin(T*46)*.8:Math.sin(T*1.7),cross:S.mode==='gasp',tf:flick(),el:0,er:0,...o});
/* combing: 4 rows, each twice. where the comb is now, and what it has been over */
const BY=[245,425,600,768],BW=[285,300,278,240],BALL=[838,1165];
function brushAt(w){const n=Math.min(7.999,w*8),k=Math.floor(n),u=n-k,r=k>>1,x0=500+BW[r]+30,x1=500-BW[r]+92;if(u<.7){const x=mix(x0,x1,sm(u/.7));return{k,u,r,x,y:BY[r]+7*Math.sin(u*40),lift:0,front:(500-x+70)/1.1}}
 const v=sm((u-.7)/.3),q=Math.min(3,(k+1)>>1);return{k,u,r,x:mix(x1,500+BW[q]+30,v),y:mix(BY[r],BY[q],v),lift:Math.sin(v*3.14),front:999}}
const furOf=(w,b)=>w>=1?null:(x,r)=>r<b.r?0:r>b.r?1:1-.5*Math.min(2,(b.k&1)+(x<b.front+20?1:0));
const prints=a=>{const n=Math.min(2,S.mode==='gasp'?G.hits-1:G.hits);for(let i=0;i<n;i++){const[x,y,r]=a[i],z=1.3*(i===n-1?pop(V.fresh,.16):1);print(x,y,r,z)}};
const sweat=(x,y,s=1)=>{const j=Math.sin(T*9)*4;at(x-30*s,y+j,.3*s,1.3,1.3,drop);at(x+62*s,y+44-j,-.2*s,1.2,1.2,drop)};
const bits=()=>{for(const p of PT)if(p.k==='claw')at(p.x,p.y,p.t*p.s,.95,.95,()=>L(CLAW,'#fff'));else{const u=sm(p.t/p.l);at(mix(p.x,p.x1,u),mix(p.y,p.y1,u)-Math.sin(u*3.14)*130,p.r+u*3,1,1,puffs)}};
const catLap=(o,s)=>at(500,1010,Math.PI-.05*(1-V.open),1.1,1.1,()=>lying(her({tail:tailUp(flick(),Math.sin(T*1.3)),...o})));
/* the lap from above. c = 0 cover .. 1 near */
function lapPic(){const m=S.mode,w=G.work,b=brushAt(w),gasp=m==='gasp',c=m==='cover'?0:m==='intro'?sm(cl(S.t/1.1)):1,cz=Math.min(1,W/1180,H/2060),near=P&&H>1500?590:640;look(mix(cz,1,c),500,mix(610,near,c));still(room);
 catLap({fur:furOf(w,b),gloss:w>=1?1:0});if(V.tk>.17&&V.tk<.5)at(440,78,-1,1,1,slap);
 armL(Math.max(108,VL+45),1184);at(Math.max(108,VL+45),1184,-.75,1.25,1.25,hand);
 if(c>0){prints([[190,330,-.35],[812,985,.4]]);if(w>.02)at(BALL[0],BALL[1],.1*Math.sin(T*1.3),1,1+.03*Math.sin(T*1.7),()=>ball(26+54*w));bits()}
 zees(Math.max(128,VL+92),810);
 /* the hand. it keeps still when it is told to */
 let x=b.x,y=b.y,r=-1.35,l=b.lift;if(m==='intro'){const u=sm(cl((S.t-.9)/1));x=mix(1250,x,u);y=mix(900,y,u);r=-1.35+.5*(1-u)}else if(m==='cover')return coverPic();
 if(m==='swap'){const u=sm(cl(S.t/.5));x=mix(x,770,u);y=mix(y,560,u)}
 if(gasp){const u=sm(cl(S.t/.14));armR(x+190*u+130,y+34+110*u);bigR(x+190*u+130,y+34+110*u);at(x-8,y-20,-2,.95,.95,()=>comb('shock'));sweat(Math.min(VR-120,x+150),y-90)}
 else{const hx=x+138,hy=y+32-l*16,j=V.open?Math.sin(T*40)*1.6:0;armR(hx,hy);at(x+j,y-l*16,r,.95+.05*l,.95+.05*l,()=>comb(V.open?'shock':0));at(hx+j,hy,.42,1.25,1.25,hand);if(V.open)sweat(Math.min(VR-110,hx-10),hy-160)}
 if(m==='swap')for(let i=0;i<5;i++)spark([260,720,330,640,480][i],[330,250,640,700,180][i],cl(S.t*5-i*.5)*(.9+.25*Math.sin(T*6+i*2)))}
function coverPic(){const top=VT+ins.t/VS,q=cw/(VR-VL),tight=525*q>cw/2-70,/* never under the sound button */z=tight?1.06:1.22,ty=Math.max(mix(top,-40,(VB-VT)>2300?.55:.5),tight?VT+(ins.t+72)/q+105:-9e9);at(500,ty,-.018,z,z,()=>{L('M-430 -86C-200 -108 220 -106 432 -86Q448 0 430 90C300 104 -300 106 -430 92Q-446 0 -430 -86Z','#fff');write("WASN'T",-374,2,1.6,{w:1.6,gap:14});write('ME',112,2,1.6,{w:1.6,gap:14});write('3',330,2,1.6,{w:1.6,c:RED})});
 const k=1.75*(1+.025*Math.sin(T*4));sign('START',500,Math.min(mix(1240,VB,.52),1530),k,{fill:YEL,d:Math.max(0,Math.sin(T*4))})}
/* the paw, near. the second paw is the same picture from the other side */
const NZ=1.62,NX=770,NY=850,PX=NX-284*NZ,PY=NY-14*NZ,CA=[-.95,-.33,.33,.95];
const clawAt=i=>[PX+Math.sin(CA[i])*112,PY+8+Math.cos(CA[i])*112];
function nailPic(){const p=V.pw,s=p?-1:1,m=S.mode,gasp=m==='gasp',sd=s*V.slide*760;look(1,500-sd,P&&H>1500?640:650);still(lapNear);
 at(p?1000-NX:NX,NY,Math.PI-.03*s*(1-V.open),NZ,NZ,()=>lying(her({s,held:1,gloss:.8,tail:tailSide(s,300,385,flick(),Math.sin(T*1.3))})));
 const mir=f=>at(p?1000:0,0,0,s,1,f);if(V.tk>.17&&V.tk<.5)mir(()=>at(262,262,3.3,1.1,1.1,slap));
 prints(p?[[230,215,.3],[250,1175,-.3]]:[[770,215,-.3],[750,1175,.3]]);
 const done=Math.max(0,Math.min(4,(G.claws>4||p)?G.claws-4*p:G.claws)),n=Math.min(3,done),sn=V.sn;
 mir(()=>{CA.forEach((a,i)=>claw(PX+Math.sin(a)*76,PY+8+Math.cos(a)*76,Math.PI-a,i<done));
  O(PX,PY+4,82,CREAM);O(PX-4,PY-60,70,CREAM,{ns:1});at(PX,PY,0,NZ,NZ,()=>pads(0,-6,0,.95));
  limb([-560,2000,-470,820,-130,570,130,676],()=>80,RED);at(206,712,0,1.4,1.4,hand);
  /* the clippers wait in front of the next claw, and snap */
  const snap=sn<.3,q=snap?Math.max(0,done-1):n,[cx,cy]=clawAt(q),r=.35-CA[q]*.25,back=gasp?120*sm(cl(S.t/.15)):m==='swap'?60:snap?(sn<.12?0:46*(sn-.12)/.18):46+4*Math.sin(T*2),k=snap&&sn<.12?.05:G.snore?.26:.2,ox=cx+Math.sin(-r)*(100+back),oy=cy+Math.cos(r)*(100+back)-20,hx=ox-78,hy=oy+187,j=V.open?Math.sin(T*40)*1.6:0;
  limb([-120,2000,-20,1700,hx-120,hy+190,hx-52,hy+50],()=>80,RED);at(ox+j,oy,r,1.1,1.1,()=>clip(k,V.open||V.bad?'shock':0));at(hx+j,hy,0,1.4,1.4,hand);
  if(snap&&sn<.22&&!V.bad)line('M0 0l34 -14M10 50l40 8M-10 100l30 26',{c:'#fff',w:1.2,warp:(x,y)=>{WX=x+cx+90;WY=y+cy+40}});
  if(V.bad&&sn<.5)at(cx+110,cy+30,.1*Math.sin(T*40),1.2,1.2,()=>line('M0 -40l16 -30M30 -14l36 -16M34 16l36 6M16 40l20 28',{w:1.5,c:RED}));
  if(V.open)sweat(90,930)});
 bits();const zx=p?Math.min(VR-90,870):Math.max(VL+118,150);zees(zx,372,G.snore&&m==='play');
 /* the snore itself, for people without sound */
 if(G.snore&&m==='play')at(p?1000-NX:NX,NY,Math.PI,NZ,NZ,()=>{const v=1+.12*Math.sin(T*46);line('M-74 52l-34 6M-66 84l-30 18M-34 108l-14 26',{w:1.2,warp:(x,y)=>{WX=2+x*v;WY=y*v}});line('M122 74l30 10M116 104l24 20',{w:1.2,warp:(x,y)=>{WX=x*v;WY=y*v}})});
 if(m==='swap')for(let i=0;i<4;i++)spark((p?-1:1)*([230,390,300,430][i]-500)+500,[930,900,1010,760][i],cl(S.t*5-i*.5)*(.8+.25*Math.sin(T*6+i*2)))}
/* the ear, near */
const EZ=2.4,EX=690,EY=565,ES=1.35,TR=240,T0D=72,STICK=282;
function earPic(){const e=V.er,s=e?-1:1,m=S.mode,gasp=m==='gasp',sd=s*V.slide*760;look(1,500-sd,P&&H>1500?640:650);still(lapNear);const cx=e?1000-EX:EX,f=V.el*Math.cos(T*34)*1.1+(G.d>.32&&m==='play'?.05*Math.sin(T*5):0);
 at(cx,EY,Math.PI-.03*(1-V.open),EZ,EZ,()=>lying(her({s:-s,gloss:.8,front:1,tail:tailOn(s,205,108,flick(),Math.sin(T*1.3)),el:e?0:f,er:e?f:0})));
 const mir=f=>at(e?1000:0,0,0,s,1,f);if(V.tk>.17&&V.tk<.5)mir(()=>at(84,335,3.3,1.1,1.1,slap));
 prints(e?[[215,190,.3],[190,1090,-.3]]:[[785,190,-.3],[810,1090,.3]]);
 mir(()=>{const hx=EX-108*EZ,hy=EY+108*EZ,r=.5,dx=-Math.sin(r),dy=Math.cos(r),ready=G.sw==='ready',nu=G.sw==='new',far=nu?320*(1-sm(cl(G.swT/G.R.fresh))):gasp?150*sm(cl(S.t/.15)):m==='swap'?60:0,d=gasp?0:G.d,tip=T0D-TR*d+far,b=G.band,y=G.sw==='out'?G.dirt:0;
  at(hx,hy,r,ES,ES,()=>{const k=G.sw==='out'?mix(G.clean[e]+(G.got?.25:0),G.clean[e],cl(d/.3)):G.clean[e];earHole(!e,V.er===G.ear||G.clean[e]>=1?Math.min(1,k):1);g.save();g.beginPath();g.rect(-500,-7,1000,1600);g.clip();at(0,tip,0,1,1,()=>swab(y,b[0]*TR-T0D,b[1]*TR-T0D,V.open||G.nap==='startle'?'shock':y>.5?'sick':0));g.restore()});
  const j=V.open?Math.sin(T*40)*1.6:0,q=(tip+STICK)*ES,X=hx+dx*q+j,Y=hy+dy*q;limb([-330,2000,-250,1700,X-130,Y+230,X-44,Y+58],()=>80,RED);at(X,Y,0,1.35,1.35,hand);if(V.open)sweat(Math.max(X-120,110),Y-170)});
 zees(e?Math.min(VR-60,905):Math.max(VL+105,135),800);bits();
 if(m==='swap')for(let i=0;i<4;i++)spark([e?700:300,e?560:440,e?780:220,e?640:380][i],[740,900,860,1010][i],cl(S.t*5-i*.5)*(.9+.25*Math.sin(T*6+i*2)))}
/* the sign. only while a thing is new, or when nothing has happened for a while */
function signs(){if(S.mode!=='play')return;const t=G.tool,n=G.nap,y=VB-92-ins.b/VS,z=.98;let w,d=0,no=false,x=t===0?500:(t===1?V.pw:V.er)?400:600;x+=(VL+VR)/2-500;
 if(n!=='deep'&&n!=='shut'&&n!=='startle'&&n!=='quiet'&&(V.stops<(t?1:2)||G.lost[t]))w='STOP',no=true;
 else if(n!=='deep')return;
 else if(t===0&&(V.hint[0]<1.6||V.idle>3))w='HOLD',d=G.on?1:Math.max(0,Math.sin(T*3.4));
 else if(t===1&&(V.hint[1]<2||V.sn>6))w='TAP',d=G.snore?Math.max(0,Math.sin(T*9)):0;
 else if(t===2&&(V.hint[2]<1||V.idle>4)){const b=G.band;if(G.d>b[0])w='LET GO';else w='HOLD',d=G.on?1:Math.max(0,Math.sin(T*3.4))}
 if(w)sign(w,x,y,z,{d,no,fill:w==='LET GO'||t===1&&G.snore?YEL:CREAM})}
const playPic=()=>{[lapPic,nailPic,earPic][G.tool]();signs()};
/* which one comes next. it does not want to */
function cardPic(){const t=S.t,i=G.tool;flat([BLUE,GREEN,RED][i]);const z=(P?2.5:2.3)*pop(t,.24),x=P?540:960,y=UH*.5+Math.sin(T*3)*6;at(x,y,Math.sin(T*5)*.05,z,z,()=>{if(i===0)at(0,-60,.2,1.15,1.15,comb);else if(i===1)at(0,-60,.2,1.25,1.25,()=>clip(.1+.12*Math.abs(Math.sin(T*7))));else at(0,-170,.2,1.15,1.15,()=>swab(0,120,205))});
 if(t>.25)for(const[a,b,c]of[[-330,-300,.9],[340,-210,1.1],[-300,330,.7]])spark(x+a,y+b,c*pop(t-.25,.2)*(.8+.2*Math.sin(T*6+a)))}
const box=(z,cy,x)=>[(x||(P?540:960))-335*z,UH*.5-cy*z,z];
function punchView(){const t=S.t;flat(BLUE);const[x,y,z]=box(P?1.5:1.1,600),u=t<.16?-.1*sm(t/.16):cl((t-.16)/(HIT-.16)),k=u<0?.42+u:t<HIT?mix(.32,2.5,u*u):mix(2.5,2.3,cl((t-HIT)*5));KP.face='cross';at(x+SH.x,y+SH.y,0,z,z,()=>punchPic(KP,k,0))}
function sitView(){const t=S.t;if(t>DARK){flat(INK);const x=P?540:960,y=UH*.44,b=t%2.7>2.55||t-DARK<.25;for(const s of[-1,1])if(b)at(x+s*92,y,0,1.5,1.5,()=>line('M-34 0h68',{c:'#fff',w:1.4}));else{O(x+s*92,y,62,'#fff');O(x+s*92+14*Math.sin(t*2),y-24,13,INK,{ns:1})}if(t>DARK+.5)at(P?870:1640,UH-190-ins.b/US,0,1.5,1.5,()=>finger(Math.max(0,Math.sin(T*4))));return}
 flat(NAVY);const u=cl(t/DROP),dy=-1500*(1-u*u),v=cl((t-(DARK-1))/.9),q=1+11*v*v*v,z=P?1.62:1.02;g.translate(SH.x,SH.y);
 at(P?540:960,UH-(1090-918)*z,0,q,q,()=>at(-335*z,-918*z+dy,0,z,z,()=>rumpPic(Math.sin(T*2.6),G.tool,t%2.1>1.96,V.sq||0)));
 if(v>.55){g.fillStyle=`rgba(23,19,15,${cl((v-.55)*2.4)})`;g.setTransform(1,0,0,1,0,0);g.fillRect(0,0,cv.width,cv.height)}}
function score(c,y,z,col){const q=pop(S.t-.4,.22);if(S.t<.4)return;if(CLOCK)at(c,y,-.03,q*z,q*z,()=>write(mmss(G.t),0,0,3.5,{mid:1,w:2.3,c:col}));
 if(S.t>.8){const p=pop(S.t-.8,.2)*z,w='x '+G.all,l=wide(w,15)*1.35;at(c,y+168*z,.015,p,p,()=>{at(-l/2-30,8,-.12,.62,.62,()=>{O(0,8,46,PINK,{ry:36,w:.9});for(const[a,b]of[[-62,-30],[-23,-62],[23,-62],[62,-30]])O(a,b,18,PINK,{ry:22,w:.9})});write(w,-l/2+44,0,1.35,{w:1.3,c:col})})}
 if(S.t>1.2&&(RUN.best||RUN.neu))at(c,y+282*z,-.01,z,z,()=>write(RUN.neu?'BEST':'BEST '+mmss(RUN.best),0,0,1,{mid:1,w:1.1,c:col}))}
const more=()=>{if(S.t>1.5)at(P?930:1740,UH-150-ins.b/US,0,1.3,1.3,()=>finger(Math.max(0,Math.sin(T*4))))};
/* so shiny. so offended */
function shineView(){const t=S.t;flat(YEL);const z=P?1.34:1.02,x=P?540:1290,cy=P?Math.max(UH*.5+230,UH*.6):600;KP.face='cross';at(x-335*z,cy-640*z,0,z,z,()=>shinePic(KP,t));score(P?540:520,P?Math.max(230+ins.t/US,(cy-560*z)*.42):400,P?1:1.25);more()}
/* never woken. nobody will ever know, and nobody can get up either */
function dreamPic(){const t=S.t,z=Math.min(1,W/1180,H/2060);look(z,500,330);still(room);catLap({gloss:1});armL(108,1184);at(108,1184,-.75,1.25,1.25,hand);armR(742,610);bigR(742,610);
 g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(24,34,86,.34)';g.fillRect(0,0,cv.width,cv.height);g.restore();
 for(const[i,x,y,q]of[[0,330,300,1],[1,640,360,.8],[2,300,620,.7],[3,560,760,.9],[4,820,250,.6]])spark(x,y,cl(t*3-i*.4)*q*(.75+.3*Math.sin(t*2.6+i*2)));zees(150,810);
 flatTo();score(P?540:430,P?205+ins.t/US:330,P?.86:1.15,'#fff');more()}
/* page units on top of the picture */
const flatTo=()=>{US=P?Math.min(cw/1080,ch/1700):Math.min(cw/1920,ch/1080);UH=ch/US;g.setTransform(US*D,0,0,US*D,(cw-(P?1080:1920)*US)/2*D,0)};
const mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function icons(){g.setTransform(D,0,0,D,0,0);const w=LW,k=.36;LW=Math.min(LW,4.6*D)*.72;const i=(b,fn)=>{if(b.hidden)return;const q=b===bp?k:pick(b.at,b===bh?0:2,1);at(b.at[0],b.at[1],0,q,q,()=>{O(0,0,58,CREAM);fn()})};
 const row=menu(),zz=Math.min(cw,ch)/1080,pick=(b,n,s)=>{if(!row)return k;const on=PS===n,q=s*Math.max(zz,.33)*(on?1.12+.03*Math.sin(performance.now()/160):.86);if(on)at(b[0],b[1],0,q,q,()=>{O(0,0,86,YEL);O(0,0,70,INK,{ns:1})});return q};
 if(paused){g.fillStyle='rgba(23,19,15,.6)';g.fillRect(0,0,cw,ch);LW=w;const z=Math.min(cw/1080,ch/1080)*1.7;at(cw/2,row?bh.at[1]-Math.max(105,250*zz):ch*.5-Math.min(ch*.16,110),0,z,z,()=>{L('M-150 -62H150V62H-150Z',YEL);write('PAUSE',0,0,1.15,{mid:1,w:1.3})});
  if(row){LW=Math.min(w,4.6*D);const b=[cw/2,bh.at[1]],q=pick(b,1,1.15);at(b[0],b[1],0,q,q,()=>{O(0,0,58,CREAM);L('M-16 -28L32 0L-16 28Z',INK)})}else{at(cw/2,ch*.5+10+z*30,0,z,z,()=>{at(0,30,0,1,1,()=>finger(Math.max(0,Math.sin(performance.now()/260))))});LW=Math.min(w,4.6*D)*.72}}
 i(bp,()=>L('M-14 -22V22M14 -22V22',null,{w:1.7}));i(bs,()=>{L('M-32 -11H-18L2 -28V28L-18 11H-32Z',INK);mute?L('M16 -12l22 24M38 -12l-22 24'):L('M16 -14q12 14 0 28M28 -24q22 24 0 48')});i(bh,()=>{L('M-34 2L0 -30L34 2M-24 -4V28H24V-4');L('M-6 28V8H8V28')});LW=w}
function draw(){const m=S.mode;BF=Math.floor(T*3.2)%3;({cover:lapPic,intro:lapPic,play:playPic,gasp:playPic,swap:playPic,card:cardPic,punch:punchView,sit:sitView,shine:shineView,dream:dreamPic})[m]();icons()}
const THEME={card:BLUE,punch:BLUE,sit:NAVY,shine:YEL,dream:'#3d4a75'};let um='',tm=document.querySelector('meta[name=theme-color]');
function tick(dt){T+=dt;step(dt);anim(dt);stepCat(KP,dt,{pose:'sit',face:'cross',tx:805,ty:900});const u=S.mode+paused+G.tool;if(u!==um){um=u;tm.content=THEME[S.mode]||(G.tool&&S.mode!=='cover'?DEEP:NAVY);ui()}}
function loop(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!paused)tick(dt);draw();requestAnimationFrame(loop)}
KP=mkCat('sit');KP.face='cross';fit();reset();ui();window.CAT={ready:true};requestAnimationFrame(loop);
