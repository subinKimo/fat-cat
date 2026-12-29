const cv=document.getElementById('c'),g=cv.getContext('2d'),IMG={};
/* screen: wide (TV, laptop, phone on its side) or upright (phone). In upright she sits above and behind the cat */
const WIDE={bx:1190,by:240,qx:805,qy:140,pen:[1066,382,1],cac:[190,260,1],sx:890,ok:[1760,1000],mid:960},TALL={bx:524,by:-320,qx:70,qy:-490,pen:[426,-398,.6],cac:[-492,-520,.6],sx:640,ok:[590,994],mid:590};
let W=1920,H=1080,P=false,L=WIDE,VS=1,TOP=0,BOT=1080;
function fit(){P=innerHeight>innerWidth*1.05;W=P?1080:1920;H=P?Math.max(1400,Math.min(2340,Math.round(1080*innerHeight/innerWidth))):1080;L=P?TALL:WIDE;
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 VS=P?Math.min(1080/1140,H/1620):1;const w=H/VS;TOP=P?-500-(w-1620)*.45:0;BOT=TOP+w}
addEventListener('resize',fit);fit();
const cam=fn=>{g.save();if(P){g.translate(W/2,0);g.scale(VS,VS);g.translate(-590,-TOP)}fn();g.restore()};
/* numbers to tune the difficulty */
/* the three that pick a fight: start = where it stands, r = where the paw touches, c = its middle, y = height of the paw */
const FOE=[{start:288,r:204,c:106,y:700},{start:444,r:136,c:70,y:766},{start:262,r:290,c:154,y:700}];
const RULE={rim:120,speed:64,roll:128,back:52,tap:31,grace:.1,
 /* cup, pencil, cactus: how long she works, how long the warning lasts, how long she looks, chance of a trick (warning without turning, or looking again at once) */
 lv:[{work:[1,2.7],warn:.5,look:[.8,1.7],trick:.12},{work:[.8,2.3],warn:.43,look:[.7,1.8],trick:.28},{work:[.7,2],warn:.38,look:[.7,1.9],trick:.36}]};
let miss=0; /* caught many times in a row: the warning gets a little longer */
const LV=()=>RULE.lv[S.k],warnFor=()=>LV().warn+Math.min(.18,Math.max(0,miss-2)*.06);
const rnd=(a,b)=>a+Math.random()*(b-a);
/* phones get a finger picture instead of the remote's OK */
const TOUCH=!/web0?os|smart-?tv|tizen/i.test(navigator.userAgent)&&matchMedia('(pointer: coarse)').matches,OKN=TOUCH?'finger':'ok';
const CUT={c1:1.7,c2:2.1,c3:3,c4:2.3,how:6.5};let told=false; /* the two pictures that explain the game, shown once */
function ready(){go('play');S.arm=0;S.x=FOE[0].start;S.boss='back';S.bt=rnd(...LV().work)+.5}
let S,held=false,last=0,T=0,ac=null,noise;
function reset(intro,k){k=k||0;S={mode:intro?'cover':'play',k,t:0,x:FOE[k].start,v:0,tapT:0,ow:0,flat:false,arm:0,boss:'back',bt:rnd(...RULE.lv[k].work)+.5,pose:0,seen:0,vy:0,cy:0,rot:0,bits:[],type:0,scr:0}}
/* sound: everything is made by code */
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac.state==='suspended')ac.resume()}
function tone(f,to,len,v,type,at){if(!ac)return;const t=ac.currentTime+(at||0),o=ac.createOscillator(),a=ac.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+len)}
function hiss(f,len,v,at){if(!ac)return;const t=ac.currentTime+(at||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(a).connect(ac.destination);s.start(t,Math.random()*.5,len)}
const F2=()=>FOE[S.k].r+22;
const go=(m)=>{S.mode=m;S.t=0;if(m==='caught')miss++;if(m==='fall')miss=0};
function press(){audio();if(held)return;held=true;
 if(S.mode==='cover'){go('c1');held=false;hiss(260,.9,.16);return}
 if(CUT[S.mode]){if(S.mode==='how'){if(S.t>.6)ready()}else if(S.t>.25||S.mode!=='c1'){if(told)ready();else{told=true;go('how')}}held=false;return}
 if((S.mode==='won'&&S.t>2.2)||(S.mode==='caught'&&S.t>1)){S.mode==='won'?reset(true):reset(false,S.k);held=false;return}
 if(S.mode==='play'&&S.k===2&&S.tapT<=0){if(S.boss==='look'){go('caught');tone(300,70,.6,.2,'sawtooth');return}S.tapT=.3;S.ow=.4;S.goal=(S.goal===undefined?S.x:S.goal)-RULE.tap;hiss(900,.07,.25);tone(1500,1900,.07,.08,'square',.05)}}
const release=()=>{held=false};
const isOK=e=>e.key==='Enter'||e.key===' '||e.keyCode===13;
addEventListener('keydown',e=>{if(isOK(e)){e.preventDefault();if(!e.repeat)press()}});
addEventListener('keyup',e=>{if(isOK(e))release()});
addEventListener('blur',release);addEventListener('contextmenu',e=>e.preventDefault());cv.addEventListener('pointerdown',press);addEventListener('pointerup',release);addEventListener('pointercancel',release);
function step(dt){S.t+=dt;const m=S.mode;
 if(CUT[m]){
  if(m==='c3'&&S.t>1.3&&!S.eye){S.eye=1;tone(180,240,.18,.16)}
  if(m==='c3'&&S.t>1.9&&S.eye===1){S.eye=2;tone(240,150,.3,.12)}
  if(m==='c4'){S.arm=Math.min(.93,Math.max(0,(S.t-.35)/1.7));S.scr-=dt;if(S.scr<0&&S.t>.35){S.scr=.28;tone(110+S.t*30,90,.12,.14)}}
  if(m==='how'){S.arm=.95;S.x=FOE[0].start-45+45*Math.cos(S.t*2)}
  if(S.t>CUT[m]){let n={c1:'c2',c2:'c3',c3:'c4',c4:'how',how:'play'}[m];if(n==='how'){if(told)n='play';told=true}go(n);if(n==='c2'){hiss(180,.3,.5);tone(90,45,.3,.3);tone(260,520,.12,.12,'square',.35);tone(420,240,.25,.1,'square',.5)}if(n==='c4')tone(120,70,.4,.2);if(n==='play'){ready();held=false}}}
 else if(m==='taunt'&&S.t>1.5)go('play');
 else if(m==='play'){
  const push=S.k<2&&held;if(S.k===2){S.tapT-=dt;S.ow-=dt;S.arm=S.tapT>0?Math.sin(S.tapT/.3*Math.PI):0;if(S.goal!==undefined)S.x+=(S.goal-S.x)*Math.min(1,dt*16)}else S.arm+=((push?1:0)-S.arm)*Math.min(1,dt*18);
  S.bt-=dt;
  if(S.boss==='back'){S.type-=dt;if(S.type<0){S.type=rnd(.09,.2);hiss(rnd(1800,2600),.03,.07)}if(S.bt<0){S.boss='warn';S.bt=warnFor();tone(520,700,.12,.09)}}
  else if(S.boss==='warn'){if(S.bt<0&&Math.random()<LV().trick){S.boss='back';S.bt=rnd(.35,1.1)}else if(S.bt<0){S.boss='look';S.bt=rnd(...LV().look);S.seen=0;S.pose=Math.floor(Math.random()*4);tone(880,440,.18,.12)}}
  else if(S.bt<0){S.boss='back';S.bt=Math.random()<LV().trick?rnd(.3,.6):rnd(...LV().work)}
  if(push&&S.boss==='look'){S.seen+=dt;if(S.seen>RULE.grace){go('caught');tone(300,70,.6,.2,'sawtooth');return}}
  const on=push&&S.arm>.8&&S.boss!=='look';
  if(S.k===1){if(on&&!S.flat){S.flat=true;tone(500,200,.12,.14)}S.v+=((on?-RULE.roll:RULE.back)-S.v)*Math.min(1,dt*(on?3:2.2));if(S.flat)S.x=Math.min(FOE[1].start,S.x+S.v*dt);if(S.x>=FOE[1].start)S.v=Math.min(0,S.v)}
  if(on){if(S.k===0)S.x-=RULE.speed*dt;S.scr-=dt;if(S.scr<0){S.scr=.11;hiss(rnd(420,620),.1,.13)}}
  if(S.x+FOE[S.k].c<RULE.rim){go('fall');held=false;S.ow=0;S.vy=-120;tone(900,180,.7,.12)}
 }
 else if(m==='fall'){S.vy+=1900*dt;S.cy+=S.vy*dt;S.x-=70*dt;S.rot-=2.6*dt;S.arm*=.8;
  if(S.cy>BOT-560){go(S.k<2?'crash':'won');S.boss=S.k<2?'look':'panic';S.pose=[2,1,3][S.k];hiss(3200,.5,.4);hiss(6000,.35,.3,.03);tone(1900,1300,.12,.12,'triangle',.04);tone(2500,1700,.1,.1,'triangle',.1);
   for(let i=0;i<9;i++)S.bits.push({x:rnd(10,120),y:BOT-20,vx:rnd(-110,160),vy:rnd(-950,-480),r:rnd(0,6),w:rnd(-6,6)})}}
 else if(m==='crash'&&S.t>1.7){const b=S.bits;reset(false,S.k+1);S.bits=[];go('hop');tone(300,620,.3,.12,'square')}
 else if(m==='hop'&&S.t>.75){go('taunt');hiss(300,.12,.3);tone(260,520,.12,.12,'square',.15);tone(420,240,.25,.1,'square',.3)}
 for(const b of S.bits){b.vy+=1700*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.w*dt}
}
/* draw picture so that the drawing's own (0,0) lands on x,y ; sx,sy,rot around px,py given in screen px */
function put(n,x,y,o){o=o||{};const a=ART[n],f=IMG[n],im=f[Math.floor(T*3.2)%f.length];g.save();
 if(o.px!==undefined){g.translate(o.px,o.py);g.rotate(o.rot||0);g.scale(o.sx||1,o.sy||1);g.translate(-o.px,-o.py)}
 g.drawImage(im,Math.round(x-a[2]),Math.round(y-a[3]));g.restore()}
const pop=(t,d)=>{const k=Math.min(1,t/(d||.18));return k<1?1+.18*Math.sin(k*Math.PI):1};
/* the opening: four cuts, like a comic */
function cut(bg,z,x0,y0,fn,pz,cx,cy){g.fillStyle=bg;g.fillRect(0,0,W,H);g.save();if(P){const k=pz*z/1.55;g.translate(W/2,H*.52);g.scale(k,k);g.translate(-cx-(x0-(cut.x||x0)),-cy)}else{g.scale(z,z);g.translate(-x0,-y0)}fn();g.restore()}
const slab=()=>{if(P){g.fillStyle='#96693f';g.fillRect(-400,1000,2400,1600)}};
function draw(){const m=S.mode,t=S.t,br=1+Math.sin(T*2.4)*.012;
 if(m==='cover'){splash();return}
 if(m==='c1'){const k=Math.min(1,t/1.5),z=1+.5*k*k*(3-2*k);cam(()=>{const q=P?1+(z-1)*.25:z;g.translate(560,760);g.scale(q,q);g.translate(-560,-760);scene('sleep')});return}
 if(m==='c2'){const s=t<.3?(1-t/.3)*16:0;cut('#f2c230',1.55*(t<.12?1.12:1),(cut.x=100)+Math.sin(t*90)*s,295+Math.cos(t*70)*s,()=>{slab();if(P)put('edge',-400,860);put('edge',90,860);put('sleep',548,582,{px:800,py:860,sy:br});put('cup2',S.x,644,{px:S.x+105,py:860,rot:.05+Math.sin(T*16)*.05});if(t>.3){const p=pop(t-.3);put('bub',S.x+10,390,{px:S.x+310,py:630,sx:p,sy:p})}},1.04,694,640);cut.x=0;return}
 if(m==='c3'){cut('#e8553f',1.55,0,0,()=>{if(P){g.fillStyle='#f7ead2';g.fillRect(182,690,864,1500);g.fillStyle='#17130f';g.fillRect(174,690,13,1500);g.fillRect(1041,690,13,1500)}const n=t>1.3?'faceB':'faceA';put(n,90,20,{px:620,py:700,sy:t>1.3?1:br});if(t>1.3){const e=Math.min(1,Math.max(0,(t-1.9)/.25));put('pup',90+1.18*(640-52*e),20+1.18*374)}},1.08,620,420);return}
 if(m==='c4'){cut('#3d6fc4',1.55,60,290,()=>{slab();if(P)put('edge',-400,860);put('edge',50,860);put('cup3',S.x,644,{px:S.x+105,py:860,rot:Math.sin(T*34)*.025});put('drop',S.x-14,600);put('drop',S.x+216,586);put('sit',425,216,{px:810,py:860,sy:br});put('mad',515,216);reach()},1.0,680,560);return}
 if(m==='caught'){g.fillStyle='#3d6fc4';g.fillRect(0,0,W,H);const k=Math.min(1,t/.35),e=1-Math.pow(1-k,3);g.save();if(P){g.translate(W/2,H*.5);g.scale(1.12,1.12);g.translate(-960,-480)}put('caught',690+Math.sin(T*2)*5,-50+(1-e)*1400,{px:960,py:200,rot:Math.sin(T*2)*.02,sy:1+.03*Math.sin(T*2.6)});g.restore();if(t>1)put(OKN,P?W/2:1760,P?H-150:960);return}
 if(m==='how'){half(0,0,'#8fc7b5',()=>{put('back',1190,240);put('edge',1400,860);put('edge',200,860);put('cup3',S.x,644,{px:S.x+22,py:860,rot:-.04+Math.sin(T*26)*.02});put('sit',425,216,{px:810,py:860,sy:br});reach()});
  half(P?0:960,P?H/2:0,'#f2c230',()=>{put('look',1190,240);put('what',805,140);put('edge',1400,860);put('edge',200,860);put('cup1',FOE[0].start,644);put('loaf2',534,216,{px:810,py:860,sy:br});put('note',610,230+Math.sin(T*4)*8)});
  g.fillStyle='#17130f';P?g.fillRect(0,H/2-7,W,14):g.fillRect(953,0,14,1080);
  const b=1.3+.05*Math.sin(T*5);const ax=P?540:400,cx=P?540:1360,ay=P?140:170,cy=P?H/2+140:170;sign('hold',ax,ay,b);sign('letgo',cx,cy,1.3);put('slash',cx-91,cy,{px:cx-91,py:cy,sx:1.2,sy:1.2});return}
 cam(()=>scene(m))}
function half(x,y,bg,fn){const w=P?W:960,h=P?H/2:1080,z=P?Math.min(w/1540,(h-440)/570):.7,d=P?h-170:730;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=bg;g.fillRect(x,y,w,h);g.fillStyle='#96693f';g.fillRect(x,y+d+20,w,h);g.translate(x+w/2,y+d);g.scale(z,z);g.translate(-908,-860);fn();g.restore()}
function sign(n,x,y,z){put(n,x,y,{px:x,py:y,sx:1.3,sy:1.3});put(OKN,x-91,y,{px:x-91,py:y,sx:z,sy:z})}
/* first picture: a big sleeping face that peeks now and then, and START */
function splash(){const z=P?1.06:1.24,x=W/2,y=P?H*.2:0,wake=T%6>4.3,foot=H+10;g.fillStyle='#3d6fc4';g.fillRect(0,0,W,H);
 g.save();g.translate(x,y);g.scale(z,z);g.translate(-615,0);g.fillStyle='#f7ead2';g.fillRect(182,690,864,2000);g.fillStyle='#17130f';g.fillRect(174,690,13,2000);g.fillRect(1041,690,13,2000);
 put(wake?'faceB':'faceA',90,20,{px:620,py:700,sy:wake?1:1+Math.sin(T*2.4)*.01});if(wake)put('pup',90+1.18*(T%6>5.1?588:640),20+1.18*374);g.restore();
 if(!P){put(wake?'cup1':'cup2',110,foot-216,{px:215,py:foot,rot:wake?0:Math.sin(T*9)*.04});put(wake?'cactus2':'cactus',170,foot-600,{px:1700,py:foot,rot:wake?0:Math.sin(T*7)*.03})}
 const k=(P?1.75:1.6)*(1+.03*Math.sin(T*4)),sy=P?H*.84:960,sx=x-75*k;put('start',sx,sy,{px:sx,py:sy,sx:k,sy:k});put(OKN,sx-70*k,sy,{px:sx-70*k,py:sy,sx:k,sy:k})}
function reach(){if(S.arm<=.05)return;/* the paw keeps its size, only the arm gets longer */
 const F=FOE[S.k],f=IMG.arm[Math.floor(T*3.2)%IMG.arm.length],end=690,hand=end-S.arm*(end-(S.x+F.r)),y=F.y;g.drawImage(f,0,0,80,110,hand-20,y-24,80,110);const L=end-hand-30;if(L>0)g.drawImage(f,80,0,320,110,hand+60,y-24,L,110)}
function scene(m){const br=1+Math.sin(T*2.4)*.012;
 
 if(P){g.fillStyle='#8fc7b5';g.fillRect(-200,TOP-20,1800,BOT-TOP+40);g.fillStyle='#6aa898';g.fillRect(-200,300,1800,BOT);g.fillStyle='#17130f';g.fillRect(-200,294,1800,13);put('win',-60,-430);put('shelf',0,-770);put('mon',-666,-560)}else put('room',0,0);
 const {bx,by}=L;
 if(S.boss==='warn')put('back',bx,by,{px:bx+276,py:860,rot:Math.sin(T*30)*.012});
 else put(S.boss,bx,by,{px:bx+276,py:900,sy:S.boss==='back'?1:pop(S.boss==='look'?.2-Math.min(.2,.2):S.t)});
 if(S.boss==='look'||S.boss==='warn')put('what',L.qx,L.qy+(S.boss==='warn'?25:0));
 if(P)put('chair',-666,-560);
 if(P){g.fillStyle='#96693f';g.fillRect(176,1080,1800,BOT);g.fillStyle='#17130f';g.fillRect(170,1080,13,BOT)}
 put('desk',0,0);
 const wait=(n,p,ox,oy)=>put(n,p[0],p[1],{px:p[0]+ox,py:p[1]+oy,sx:p[2],sy:p[2]});if(S.k<1)wait('pencil',L.pen,114,478);if(S.k<2)wait('cactus',L.cac,1530,600);
 const foe=()=>{const F=FOE[S.k],mid=S.x+F.c,shake=m==='taunt'?Math.sin(T*16)*.05:0;
  if(S.k===1){if(S.flat)put('ball',mid,796+S.cy,{px:mid,py:796+S.cy,rot:(S.x-F.start)/60+S.rot});else{let x=400,y=382,z=1;if(m==='hop'){const e=Math.min(1,S.t/.7),q=L.pen;x=q[0]+(400-q[0])*e;y=q[1]+(382-q[1])*e-Math.sin(e*Math.PI)*(P?180:430);z=q[2]+(1-q[2])*e}put('pencil',x,y,{px:x+114,py:y+478,rot:shake,sx:z,sy:z})}}
  else{let x=S.x-1376,y=260+S.cy,z=1;if(m==='hop'){const e=Math.min(1,S.t/.7),q=L.cac;x=q[0]+(x-q[0])*e;y=q[1]+(260-q[1])*e-Math.sin(e*Math.PI)*(P?180:330);z=q[2]+(1-q[2])*e}put(m==='fall'||(m==='play'&&S.ow>0)?'cactus2':'cactus',x,y,{px:m==='fall'?mid:x+1530,py:m==='fall'?y+400:y+600,sx:z,sy:z,rot:shake+S.rot-(m==='play'&&S.tapT>0?.07:0)})}};
 const cup=()=>{const face=m==='sleep'?'cup0':m==='taunt'?'cup2':m==='wake'?'cup1':m==='fall'?'cup4':held&&S.arm>.5?'cup3':'cup1';
  const y=644+S.cy,wob=m==='play'&&held&&S.arm>.8?-.05+Math.sin(T*26)*.02:m==='taunt'?Math.sin(T*16)*.04:0;
  put(face,S.x,y,{px:S.x+(m==='fall'?106:22),py:y+(m==='fall'?108:216),rot:S.rot+wob});
  if(m==='play'&&held&&S.arm>.8){put('drop',S.x-14,y-44);put('drop',S.x+216,y-58)}};
 const cx=425;
 if(m!=='won'&&m!=='crash')(S.k?foe:cup)();
 if(m==='sleep'||(m==='taunt'&&!S.k)||(m==='won'&&S.t>1.1)){put('sleep',548,582,{px:800,py:860,sy:br});if(m!=='taunt')put('zz',270-Math.sin(T)*8,350+Math.sin(T*1.6)*10)}
 else if(m==='won')put('loaf2',534,216,{px:810,py:860,sy:br}),put('note',610,230+Math.sin(T*4)*8);
 else if(m==='wake')put('sit',cx,216,{px:810,py:860,sy:pop(S.t,.3)}),put('mad',cx+90,216);
 else if((m==='play'&&S.boss==='look'&&!held)||m==='crash'){put('loaf'+S.pose,534,216,{px:810,py:860,sy:br});if(S.pose===2)put('note',610,230+Math.sin(T*4)*8)}
 else{put('sit',cx,216,{px:810,py:860,sy:br});reach()}
 if(S.ow>0&&m==='play')put('ow',S.x+F2(),640,{px:S.x+F2(),py:640,sx:pop(.4-S.ow),sy:pop(.4-S.ow)});
 if(m==='taunt'&&S.t>.35){const p=pop(S.t-.35),b=[[S.x+310,630],[504,556],[402,462]][S.k],n=S.k?'bubL':'bub',o=S.k?596:300;put(n,b[0]-o,b[1]-240,{px:b[0],py:b[1],sx:p,sy:p})}
 for(const b of S.bits)put('shard'+S.k,b.x,b.y,{px:b.x,py:b.y,rot:b.r});
 if(m==='play'&&S.k!==1&&S.x>FOE[S.k].start-60){put(S.k===2?'tap':'hold',L.sx,994);put(OKN,L.sx-70,994)}
 if(m==='won'&&S.t>2.2)put(OKN,...L.ok);
}
function loop(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;T+=dt;step(dt);draw();requestAnimationFrame(loop)}
Promise.all(Object.keys(ART).map(async n=>{IMG[n]=await Promise.all((FLAT[n]?[9]:[9,23]).map(s=>bake(n,s)))})).then(()=>{reset(true);window.CAT={get s(){return S},press,release,step,draw,rule:RULE,ready:true};requestAnimationFrame(loop)}).catch(e=>{document.title='ERROR '+e.message;throw e});
