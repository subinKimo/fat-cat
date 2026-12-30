/* the numbers of how hard it is, and TVHOLD, are in rule.js. here: screen, sound, buttons, pictures */
const CLOCK=true;
const el=i=>document.getElementById(i),bp=el('bp'),bs=el('bs'),bh=el('bh');
let cw=0,ch=0,D=1,P=true,VS=1,W=0,H=0,REF=0,GY=0,TV=false,ins={t:0,r:0,b:0,l:0},US=1,UH=0;
const noTouch=()=>/web0s|webos|tizen|smart-?tv|googletv|android tv|bravia|aft[a-z]/i.test(navigator.userAgent)||!navigator.maxTouchPoints&&!matchMedia('(pointer:coarse)').matches;
function fit(){cw=innerWidth;ch=innerHeight;D=Math.min(devicePixelRatio||1,3);const s=getComputedStyle(el('safe')),n=k=>parseFloat(s['padding'+k])||0;ins={t:n('Top'),r:n('Right'),b:n('Bottom'),l:n('Left')};
 const w=Math.round(cw*D),h=Math.round(ch*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 P=ch>cw*1.05;VS=Math.min(cw/1240,ch/1120);W=cw/VS;H=ch/VS;REF=500+(W-1240)*.25;GY=P?H*.7:H-170;
 /* exactly the pen of episode 1 at the same screen */const hv=P?Math.min(cw/1190,ch/1760):Math.min(cw/1760,ch/1080);LW=Math.max(2.8,Math.min(9.3*hv,4.1*Math.pow(hv/.32,.4)))*D;
 TV=!P&&cw*D>=1200&&noTouch();for(const b of[bp,bs,bh])b.tabIndex=TV?-1:0;place()}
const menu=()=>paused&&(TV||KEY);let KEY=false,PS=1;
function place(){const put=(b,x,y,w)=>{b.style.width=b.style.height=w+'px';b.style.left=x-w/2+'px';b.style.top=y-w/2+'px';b.at=[x,y]};
 if(menu()){const z=Math.min(cw,ch)/1080,q=Math.max(76,230*z),w=Math.max(52,140*z),y=ch*.5+Math.max(40,90*z);put(bh,cw/2-q,y,w);put(bs,cw/2+q,y,w);return}
 const r=cw-26-Math.max(10,ins.r+4),t=26+Math.max(10,ins.t+4);put(bs,r,t,52);put(bp,P?26+Math.max(10,ins.l+4):r-60,t,52);put(bh,cw/2,26+Math.min(ch-70-ins.b,ch*.5+Math.min(ch*.3,190)),52)}
function flat(bg){g.setTransform(1,0,0,1,0,0);g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);US=P?Math.min(cw/1080,ch/1700):Math.min(cw/1920,ch/1080);UH=ch/US;g.setTransform(US*D,0,0,US*D,(cw-(P?1080:1920)*US)/2*D,0)}

/* ---------- sound: all made by code ---------- */
let ac=null,out,noise,mute=false,hum=null,wet=null;try{mute=localStorage.getItem('wasntme-mute')==='1'}catch(e){}
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=mute?0:.9;const c=ac.createDynamicsCompressor();out.connect(c).connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=vr()*2-1;
  /* the vacuum is always there: a low motor. and the water */
  const o=ac.createOscillator(),f=ac.createBiquadFilter(),a=ac.createGain();o.type='sawtooth';o.frequency.value=70;f.type='lowpass';f.frequency.value=300;a.gain.value=0;o.connect(f).connect(a).connect(out);o.start();hum={o,f,a};
  const s=ac.createBufferSource(),b=ac.createBiquadFilter(),q=ac.createGain();s.buffer=noise;s.loop=true;b.type='bandpass';b.frequency.value=2300;b.Q.value=.6;q.gain.value=0;s.connect(b).connect(q).connect(out);s.start();wet=q}if(ac.state!=='running'&&!paused)ac.resume().catch(()=>{})}
function tone(f,to,len,v,type,at){if(!ac)return;const t=ac.currentTime+(at||0),o=ac.createOscillator(),a=ac.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);a.gain.setValueAtTime(.0008,t);a.gain.linearRampToValueAtTime(v,t+.006);a.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(a).connect(out);o.start(t);o.stop(t+len+.02)}
function hiss(f,len,v,at,q){if(!ac)return;const t=ac.currentTime+(at||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q||1;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(a).connect(out);s.start(t,vr()*.5,len+.02)}
const buzz=p=>{try{if(!mute&&navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))navigator.vibrate(p)}catch(e){}};
const SND={jump:()=>{tone(210,430,.16,.16);hiss(500,.1,.1)},jump2:()=>{tone(330,760,.17,.16);tone(165,300,.2,.1,'sine')},land:()=>{tone(120,55,.13,.3,'sine');hiss(300,.09,.2)},step:q=>hiss(q?620:520,.02,.045,0,3),
 poof:()=>{tone(90,900,.13,.2,'triangle');hiss(2600,.09,.25)},warn:()=>tone(520,700,.12,.12),on:()=>tone(880,440,.18,.12),beep:()=>{tone(1240,1240,.06,.07,'square');tone(1240,1240,.06,.07,'square',.11)},away:()=>{tone(500,900,.1,.08,'sine');tone(750,1300,.12,.08,'sine',.09)},
 lost:()=>{tone(300,70,.5,.16,'sawtooth');tone(151,40,.5,.12,'triangle')},stamp:()=>{tone(130,40,.3,.5,'sine');hiss(500,.16,.45);hiss(180,.3,.3)},huh:()=>{tone(300,520,.16,.12);tone(520,360,.2,.1,'triangle',.18)},
 hit:{puddle:()=>{hiss(900,.35,.45);hiss(2300,.25,.25,.05);tone(300,720,.12,.09,'sine')},pigeon:()=>{for(let i=0;i<7;i++)hiss(1100,.05,.28,i*.075,2);tone(420,330,.16,.09,'triangle',.1)},cuke:()=>{tone(700,1500,.09,.12,'square')},bag:()=>{for(let i=0;i<6;i++)hiss(3600+i*300,.06,.22,i*.05)},
  dogs:()=>{for(const a of[0,.16,.42])tone(620,900,.07,.12,'square',a);tone(300,210,.1,.14,'sawtooth',.3);for(let i=0;i<5;i++)hiss(800,.08,.16,.25+i*.16,2)},kid:()=>{for(let i=0;i<5;i++)tone(700+(i%2)*190,620,.08,.08,'triangle',i*.1)},hose:()=>{hiss(1300,.5,.4);tone(260,640,.14,.09,'sine')},cat:()=>{hiss(3300,.5,.35);tone(500,320,.35,.1,'sawtooth')}},
 near:{pigeon:()=>{for(const a of[0,.2])tone(330,290,.13,.05,'triangle',a)},dogs:()=>{tone(640,900,.06,.07,'square');tone(480,640,.07,.07,'square',.2);tone(260,190,.1,.09,'sawtooth',.4)},kid:()=>{tone(620,980,.16,.07,'triangle');tone(980,820,.2,.06,'triangle',.17)},bag:()=>{for(let i=0;i<4;i++)hiss(3400,.07,.08,i*.09)},puddle:()=>tone(700,1300,.07,.06,'sine'),cuke:()=>{}}};

/* ---------- the game ---------- */
let S,G,V,T0=0,last=0,paused=false,KP=null,PT=[],RUN={best:0,neu:0,skip:false},SH={x:0,y:0,vx:0,vy:0};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,BESTKEY='wasntme-alley-best';
try{RUN.best=+localStorage.getItem(BESTKEY)||0}catch(e){}
const DOOR=-560;/* the edge of the door at home */
const go=m=>{S.mode=m;S.t=0;S.cue=0};
function reset(){S={mode:'cover',t:0,cue:0};G=new Walk();RUN.skip=false;PT=[];V={p:0,amt:0,a:0,r:0,sq:0,vsq:0,jx:0,vjx:0,jy:0,vjy:0,poof:0,fur:0,wide:0,gx:.8,gy:.1,blink:0,bl:2,gap:0,hit:{},near:{},x:DOOR+8,bv:0,beep:0,st:0,sig:'',sigT:0,lastX:0,sign:null}}
const DIRTY=['puddle','cuke'];
/* what the walk just told us */
function hear(){for(const[e,f]of G.ev){
  if(e==='jump'){SND.jump();V.vsq-=4;puff2(-120,3)}
  if(e==='jump2'){SND.jump2();V.vsq-=5;V.vjy+=520;for(let i=0;i<3;i++)PT.push({k:'dust',x:G.x-110+i*105,y:-G.y+8,vx:-50+i*50,vy:70+vr()*40,l:.4,t:0,r:17})}
  if(e==='jump'||e==='jump2'){const q=G.foe;if(q&&DIRTY.includes(q.type)&&q.x-G.x<520&&!V.pop){V.pop=1;SND.poof()}}
  if(e==='land'){SND.land();V.vsq+=5.5;V.vjy+=430;puff2(-130,2);puff2(90,2);buzz(8);V.pop=0}
  if(e==='bump'||e==='lost'){V.hit[f.i]=0;V.pop=1;SND.poof();SND.hit[f.type]();buzz([30,30,40]);V.vsq+=6;V.wet=f.type==='puddle'||f.type==='hose'?1.6:0;if(!calm){SH.vx+=260;SH.vy+=200}if(V.wet)for(let i=0;i<14;i++)PT.push({k:'drop',x:G.x+vr()*200-100,y:-30,vx:vr()*620-310,vy:-330-vr()*330,g:1300,l:.9,t:0})}
  if(e==='lost'){go('ride');SND.lost()}
  if(e==='warn')SND.warn();if(e==='on'&&f.type==='cat')SND.on();if(e==='away')SND.away();
  if(e==='again'){for(const k in V.hit)if(+k>=f.i)delete V.hit[k];V.pop=0;V.wet=0}
  if(e==='home'){RUN.neu=!RUN.skip&&(!RUN.best||G.t<RUN.best);if(RUN.neu){RUN.best=G.t;try{localStorage.setItem(BESTKEY,String(RUN.best))}catch(e){}}go('patrol')}}G.ev=[]}
const puff2=(dx,n)=>{for(let i=0;i<n;i++)PT.push({k:'dust',x:G.x+dx+vr()*30-15,y:-6,vx:-90-vr()*90,vy:-20-vr()*50,l:.3+vr()*.2,t:0,r:8+vr()*7})};
/* one press, wherever it came from */
const NEXT={ride:1.3,face:.45,patrol:1.2,bed:1.2};
function press(){audio();const m=S.mode;
 if(m==='cover'){go('intro');SND.huh();return}
 if(m==='intro'){if(S.t>.5)begin();return}
 if(m==='play'){G.press();return}
 if(S.t<NEXT[m])return;if(m==='ride')go('face');else if(m==='face'){G.again();go('play');hear()}else if(m==='patrol')go('bed');else{reset();ui()}}
const begin=()=>{V.x=0;G.x=0;go('play')};
/* ---------- the button. a phone: down = walk, up = stand, always.
   a television: a long press works the same, a short one keeps her walking until the next press. some remotes never send "up", some send it at once, some send "down" again and again ---------- */
let down=false,downT=-9,lastD=-9,sawUp=false;
const both=()=>TV&&TVHOLD>0,clk=()=>performance.now()/1000;
function btnDown(){const n=clk();if(down&&(sawUp||n-lastD<.12)){lastD=n;return}lastD=n;down=true;downT=n;
 if(S.mode==='play'&&G.zone&&G.state==='walk'){audio();G.walk(both()?!G.go:true)}else press()}
function btnUp(){if(!down)return;down=false;sawUp=true;if(G&&G.go&&(!both()||clk()-downT>TVHOLD))G.walk(false)}
const release=()=>{down=false;if(G)G.walk(false)};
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
const RIDE=3.6,PATROL=6.6,THUD=3.4;
function step(dt){S.t+=dt;const m=S.mode,cue=(a,f)=>{if(S.t>a&&S.cue<a){S.cue=a;f()}};
 if(m==='intro'){V.x=mix(DOOR+8,0,Math.pow(cl(S.t/2.1),1.25));cue(.05,()=>SND.step());if(S.t>2.1)begin()}
 else if(m==='play'){G.step(dt);V.x=G.x;hear()}
 else if(m==='ride'){cue(.55,()=>{SND.land();V.vsq+=5});cue(1.25,SND.huh);if(S.t>RIDE)go('face')}
 else if(m==='face'){cue(.02,()=>{tone(180,240,.18,.16);tone(240,150,.3,.12,'triangle',.3)})}
 else if(m==='patrol'){cue(THUD,()=>{SND.stamp();buzz(60);if(!calm)SH.vy+=520});if(Math.floor(S.t*1.9)!==Math.floor((S.t-dt)*1.9))tone(90,60,.09,.13,'sine');if(S.t>PATROL)go('bed')}}
function spr(k,to,st,da,h){const v='v'+k;V[v]+=((to-V[k])*st-V[v]*da)*h;V[k]+=V[v]*h}
/* everything that only looks nice */
function anim(dt){const m=S.mode,h=dt/4,play=m==='play',f=play&&G.state!=='home'?G.foe:null;
 for(let i=0;i<4;i++){spring(SH,'x',0,900,20,h);spring(SH,'y',0,900,20,h);const ay=play?G.vy:0;spr('sq',play&&G.y>0?-.05*cl(G.vy/900,-1,1):0,330,15,h);spr('jy',cl(-ay*.055,-46,46),210,9,h);spr('jx',cl(-(play?G.v:m==='intro'?250:0)*.03,-20,20),160,9,h)}
 const dx=V.x-V.lastX;V.lastX=V.x;const sp=dt>0?Math.abs(dx)/dt:0,on=play?G.y<=0:true,q=Math.min(1,dt*12);
 V.amt+=((on&&sp>30?1:0)-V.amt)*Math.min(1,dt*14);if(on&&sp<1500)V.p+=dx/113;V.a+=((on?0:1)-V.a)*Math.min(1,dt*18);V.r+=(cl((play?G.vy:0)/700,-1,1)-V.r)*Math.min(1,dt*10);
 {const n=Math.floor(V.p*2);if(on&&V.amt>.5&&n!==V.st){V.st=n;SND.step(n&1)}}
 /* how near is the next thing */
 let near=0,d=9e3;if(f){d=G.fx(f)-G.x;near=cl(1-(d-150)/470);if(near>.02&&!V.near[f.i+':'+f.lost]&&SND.near[f.type]){V.near[f.i+':'+f.lost]=1;SND.near[f.type]()}}
 const dirty=f&&DIRTY.includes(f.type),bump=play&&G.state==='bump',zoneFear=G.zone&&(G.zone.sig!=='off')?.45:0;
 const fear=V.pop||bump||m==='ride'?1:dirty?near*.62:f&&!f.d.zone?near*.16:zoneFear;V.poof+=(fear-V.poof)*Math.min(1,dt*(fear>V.poof?(V.pop?26:7):3.2));V.fur+=((V.poof>.75?1:0)-V.fur)*Math.min(1,dt*(V.pop?22:4));
 const w=bump||V.pop?1:near>.25?cl((near-.25)*2.2)*(dirty?1:.7):zoneFear*1.4;V.wide+=(w-V.wide)*Math.min(1,dt*13);
 let gx=.75,gy=.15;if(m==='cover'){gx=T%4>2.6?-.9:.9;gy=.1}else if(f&&!f.d.zone&&d<700){gx=cl(d/260,-1,1);gy=DIRTY.includes(f.type)||f.type==='pigeon'?mix(.35,1,near):.1;if(G.y>60)gy=.95}else if(G.zone){const c=G.zone;gx=cl((c.x-G.x)/200,-1,1);gy=c.type==='cat'?-.8:-.2}else if(play&&G.hits===2&&T%2.6>1.9){gx=-1;gy=.3}
 V.gx+=(gx-V.gx)*q;V.gy+=(gy-V.gy)*q;V.bl-=dt;if(V.bl<0)V.bl=1.8+vr()*2.6;V.blink=V.bl>0&&V.bl<.11&&!bump;V.wet=Math.max(0,(V.wet||0)-dt);if(play&&G.y<=0&&G.state==='walk')V.pop=0;
 V.gap+=(G.hits-V.gap)*Math.min(1,dt*4.5);for(const k in V.hit)V.hit[k]+=dt;V.sigT+=dt;if(G.zone&&G.zone.sig!==V.sig){V.sig=G.zone.sig;V.sigT=0}if(!G.zone)V.sig='';
 for(const p of PT){p.t+=dt;p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='dust'){p.vx*=Math.exp(-dt*4);p.vy*=Math.exp(-dt*3)}}PT=PT.filter(p=>p.t<p.l);
 /* the nearer it is, the more in a hurry it sounds */
 V.beep-=dt;if(play&&G.hits>=1&&V.beep<0){V.beep=G.hits===2?.62:1.9;if(G.hits===2)SND.beep();else tone(620,620,.05,.04,'square')}
 if(hum){const n=ac.currentTime,k=play?[.035,.075,.15][G.hits]||.15:m==='ride'?.12:m==='intro'?.03:0;hum.a.gain.setTargetAtTime(k,n,.12);hum.o.frequency.setTargetAtTime([66,84,118][G.hits]||90,n,.15);hum.f.frequency.setTargetAtTime([260,420,800][G.hits]||500,n,.15);const z=play&&G.zone;wet.gain.setTargetAtTime(z&&z.type==='hose'&&z.sig==='on'?.12:0,n,.05)}}

/* ---------- pictures ---------- */
const pop=(t,d)=>{const k=Math.min(1,t/(d||.18));return k<1?k*(2-k)*(1+.35*Math.sin(k*Math.PI)):1};
const dusk=()=>cl(V.x/G.foes[G.foes.length-1].x);
let CA=0,CB=0;
/* cam = the spot of the way that stands at REF */
function world(cam,d){g.setTransform(VS*D,0,0,VS*D,((REF-cam)*VS+SH.x*VS)*D,(GY+SH.y)*VS*D);CA=cam-REF-30;CB=CA+W+60;place2(CA,CB,cam,d,-GY-30,H-GY+30)}
const cat=o=>sideCat({p:V.p,amt:V.amt,a:V.a,r:V.r,sq:V.sq,jx:V.jx,jy:V.jy,poof:V.poof,big:1,fur:Math.max(V.fur,V.wet?.8:0),wide:V.wide,gx:V.gx,gy:V.gy,blink:V.blink,...o});
const shadow=(x,w)=>F('M-100 0C-60 -14 60 -14 100 0C60 14 -60 14 -100 0Z',ROAD2,(a,b)=>{WX=x+a*w;WY=b});
/* where the front of the vacuum is: a little further each time */
const vacX=n=>{const rear=-299,a=REF+rear,p=[.5,.74,1.04],i=Math.min(1,Math.floor(n));return a*mix(p[i],p[i+1],cl(n-i))-REF-174};
function foes(front){for(const f of G.foes){const x=G.fx(f);if(x<CA-420||x>CB+420)continue;const h=V.hit[f.i]===undefined?9:V.hit[f.i],hitgone=f.hit;if((f.type==='hose'||f.type==='cat')===front)continue;
  at(f.type==='dogs'&&hitgone&&h<9?f.hx=f.hx||G.x+330:x,0,0,1,1,()=>{const z=G.zone===f,sig=z?f.sig:'off';if(!hitgone)f.hx=0;
   if(f.type==='puddle')puddle(h);else if(f.type==='pigeon'){if(!hitgone||h<2)pigeons(hitgone?h:9)}else if(f.type==='cuke')cuke();else if(f.type==='bag'){if(!hitgone||h<1.6)bag(hitgone?h:0)}else if(f.type==='dogs'){if(!hitgone||h<4)dogs(hitgone?h:9)}else if(f.type==='kid')kid(h);
   else if(f.type==='hose'){hose(sig,V.sigT);if(sig==='on')water(V.sigT)}
   else{at(0,-WH,0,1,1,()=>wallCat(sig,V.sigT,cl((G.x-f.x)/200,-1,1)));if(sig==='warn')at(210,-WH-250,Math.sin(T*30)*.08,1,1,()=>qmark())}})}}
function bits(){for(const p of PT)if(p.k==='dust'){const q=1-p.t/p.l;O(p.x,p.y,p.r*(.5+.5*q),CREAM,{w:.55*q+.15,off:0})}else at(p.x,p.y,Math.atan2(p.vx,-p.vy)*-.5,1,1,drop)}
/* the sign on the road. it only stays while a thing is new, or while she has to be held */
function signs(){const f=G.foe;if(!f||S.mode!=='play'||G.state!=='walk')return;let w,d=0,no=false;const left=(f.x-G.x)/G.speed(f);
 if(G.zone){w='HOLD';no=f.sig==='on'||f.sig==='warn'&&f.type==='cat';d=G.go?1:no?0:Math.max(0,Math.sin(T*3.4))}
 else if(!f.d.zone&&(f.first||f.lost)&&left<3.2){w=f.d.two?'JUMP x2':'JUMP';/* the finger shows when */if(f.d.two){const t=f.type==='dogs'?.8:.96;d=left<t&&left>t-.2||left<t-.45&&left>t-.65?1:0}else d=left<.56&&left>.28?1:0}
 if(!w)return;const z=P?Math.min(1.5,W/760):1.15,y=P?Math.min((H-GY)*.55,330):96;at(G.x-REF+W/2,y,0,1,1,()=>sign(w,0,0,z,{d,no}))}
function playPic(){world(V.x,dusk());foes(false);if(V.x<900)homeAt();shadow(V.x,2-.6*cl(G.y/400));foes(true);
 const o=G.state==='lost';at(V.x+vacX(V.gap),12,0,CZ,CZ,()=>vac(1,1));
 at(V.x,-G.y,-cl(G.vy*.00016,-.12,.12)*(G.y>0?1:0),1,1,()=>cat());bits();signs()}
const homeAt=()=>at(DOOR,0,0,1,1,()=>{homeBack();homeDoor()});
/* she slips out of the gap. liquid, as we know */
function doorPic(){const c=S.mode==='cover',u=c?0:S.t/2.1,shift=c?1:1-sm(cl(u*1.2-.1)),side=P||W<1600?0:330,mid=DOOR-(side?420:-40);world(mix(V.x,mid+REF-W/2,shift),0);at(DOOR,0,0,1,1,homeBack);
 const vx=mix(DOOR-560,V.x+vacX(0),sm(cl(u*1.5-.5)));
 g.save();g.beginPath();g.rect(DOOR-2,-2000,4000,2600);g.clip();const s=c?.5:cl(1-(V.x-DOOR)/330)*.5;if(u>.5)at(vx,12,0,CZ,CZ,()=>vac(1,1));shadow(V.x,2);at(V.x+(c?Math.sin(T*1.3)*7:0),0,0,1-s*.12,1+s*.1,()=>cat({poof:0,wide:0}));g.restore();
 at(DOOR,0,0,1,1,homeDoor);bits();
 if(c){const x=mid,z=P?1.5:1.35,top=-GY,ty=P?mix(top,-WH-160,.45)+ins.t/VS*.5:-WH-170;at(x+side,Math.max(ty,top+(P?320:210)),-.018,z*(P?.88:.86),z*(P?.88:.86),()=>{L('M-430 -86C-200 -108 220 -106 432 -86Q448 0 430 90C300 104 -300 106 -430 92Q-446 0 -430 -86Z','#fff');write("WASN'T",-374,2,1.6,{w:1.8,gap:14});write('ME',112,2,1.6,{w:1.8,gap:14});write('2',330,2,1.6,{w:1.8,c:RED})});
  const k=(P?Math.min(1.75,W/720):1.3)*(1+.025*Math.sin(T*4));at(x+side,P?(H-GY)*.52:78,-.02,1,1,()=>sign('START',0,0,k,{fill:YEL,d:Math.max(0,Math.sin(T*4))}))}}
const sitOn=(b)=>{at(0,0,0,CZ,CZ,()=>{vac(-1,1);at(0,-336+Math.sin(T*47)*1.4,.02*Math.sin(T*3),.96,.96,()=>rider(Math.sin(T*3),b))})};
/* scooped up, then slowly home. it does not even hurry */
function ridePic(){const t=S.t;
 if(t<1.05){const u=cl(t/.55);world(V.x,dusk());foes(false);foes(true);const vx=mix(vacX(V.gap),-70,sm(u));if(u<1){at(V.x+vx,12,0,CZ,CZ,()=>vac(1,1));at(V.x-u*60,-Math.max(G.y*(1-u),Math.sin(u*3.14)*210+u*60),Math.sin(u*6)*.16,1,1,()=>cat({a:1,poof:1,wide:1}))}else at(V.x-70,12,0,1,1+V.sq*-.4,()=>sitOn(0));bits();return}
 const u=t-1.05,cam=mix(620,170,cl(u/2.6));world(DOOR+cam,1);at(DOOR,0,0,1,1,()=>{homeBack();homeDoor()});const x=DOOR+cam+(W/2-REF)+(P?40:0);shadow(x,2);at(x,14,0,1,1,()=>sitOn(t%2.3>2.18));
 for(let i=0;i<3;i++){const q=(T*1.3+i*.33)%1;line(`M0 0h${[44,60,36][i]}`,{c:'#fff',warp:(a,b)=>{WX=x+230+q*50+a;WY=-10+i*30+b}})}}
function facePic(){const t=S.t;flat(BLUE);const X=P?540:960,z=(P?Math.min(1.95,UH/900):1.9)*(t<.09?1.08:1);at(X,P?UH*.47:560,.012*Math.sin(T*2),z,z,()=>{L('M-132 -196L-54 -112C-20 -122 30 -122 60 -112L136 -200L152 -60C250 0 300 200 300 900H-300C-300 200 -250 0 -150 -60C-150 -100 -142 -150 -132 -196Z',CREAM);F('M60 -112L136 -196L150 -62C118 -50 74 -66 60 -112Z',INK);what(t%2.7>2.58)});if(t>.7)at(P?870:1640,UH-190-ins.b/US,0,P?1.6:1.5,P?1.6:1.5,()=>finger(Math.max(0,Math.sin(T*4))))}
/* nobody is in her way any more. she thinks that is because of her */
function patrolPic(){const t=S.t;flat(DUSK);g.translate(SH.x,SH.y);const cx=P?540:960,w=cw/US,l=cx-w/2-30,r=cx+w/2+30,hz=P?UH*.36:UH*.36,b=UH+40;O(cx+(P?170:330),hz-70,P?96:92,YEL,{ns:1});
 g.fillStyle='#e09c7c';g.beginPath();g.moveTo(cx-190,hz);for(const[x,y]of[[-190,-60],[-120,-110],[-50,-60],[-50,-90],[30,-140],[110,-90],[110,-50],[190,-50],[190,0]])g.lineTo(cx+x,hz+y);g.fill();
 F(`M${Math.round(l)} ${Math.round(hz)}H${Math.round(r)}V${Math.round(b)}H${Math.round(l)}Z`,ROAD);
 const near=P?hz+(b-hz)*.62:hz+(b-hz)*.5,up=P?hz-UH*.27:hz-370;for(const s of[-1,1]){const e=s<0?l:r,f=(d,c)=>L(d,c),q=v=>Math.round(v);f(`M${q(cx+s*150)} ${q(hz+6)}L${q(cx+s*150)} ${q(hz-120)}L${q(e)} ${q(up)}V${q(near)}Z`,BRICK);f(`M${q(cx+s*150)} ${q(hz-120)}L${q(e)} ${q(up)}V${q(up+64)}L${q(cx+s*150)} ${q(hz-104)}Z`,BRICK2)}
 /* everybody she met, stepping aside, looking. depth: k 0 far .. 1 near */
 const ex=P?w*.5:w*.43,spot=(s,k,z,fn)=>{const y=mix(hz+36,near+(P?70:120),k),x=cx+s*mix(190,ex-(P?120:120),k),q=mix(.52,1,k)*z*(P?1.12:1.05);at(x,y,0,q*(s>0?1:1),q,fn)};
 spot(-1,.05,1,()=>pigeons(9));spot(1,.12,.95,()=>at(0,0,0,.62,.62,()=>{wallCat('on',9,-.6)}));spot(-1,.34,.95,()=>kid(9));spot(1,.46,1,()=>at(0,0,0,.84,.84,()=>pup(PUPS[0],0,2)));
 spot(1,.74,1,()=>at(-20,0,0,.62,.62,()=>pup(PUPS[1],0,2)));spot(-1,.68,1,()=>at(0,0,0,-.6,.6,()=>pup(PUPS[2],0,2)));spot(-1,.98,.95,()=>cuke());
 const u=cl(t/THUD),k=mix(.3,P?1.12:.92,Math.pow(u,1.35)),y=mix(hz+70,P?UH*.86:UH*.965,Math.pow(u,1.25)),p=Math.min(t,THUD+.1)*1.9*3.1416;g.save();at(cx,y,0,k,k,()=>{F('M-230 6C-120 -26 120 -26 230 6C120 34 -120 34 -230 6Z',ROAD2);proud(p)});g.restore();
 if(t>THUD){const v=t-THUD,z=(P?1.42:1.75)*(v<.1?mix(1.9,1,v/.1):1);at(cx,P?Math.max(290+ins.t/US,hz*.5):195,-.07,z,z,()=>{L('M-330 -62H330V62H-330Z','#fff',{w:1.1});L('M-314 -47H314V47H-314Z',null,{c:RED,w:.8});write('PATROL DONE',0,0,.98,{mid:1,w:1.35,c:RED,gap:12})})}}
/* home. no more questions */
const mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');let KS=null;
function bedPic(){const t=S.t;flat(WALL);const w=cw/US,cx=P?540:960,l=cx-w/2-30,fy=P?UH*.62:UH*.7;g.fillStyle=FLOOR;g.fillRect(l,fy,w+60,UH);ink(()=>{g.beginPath();for(let x=l-10;x<cx+w/2+60;x+=22)g.lineTo(x,fy+4*n1(x*.012,8))});
 at(P?800:1500,fy+6,0,P?1.05:1.1,P?1.05:1.1,door);const x=P?430:760,y=P?fy+300:fy+190,z=P?1.25:1.2;at(x,y,0,z,z,()=>{at(0,0,0,1.75,1.15,()=>cushion(1));at(0,-34,0,1.02,1.02,()=>at(-850,-860,0,1,1,()=>drawCat(KS)))});sleepy(x-90,y-(P?330:310));
 at(P?905:1330,P?Math.min(UH-90,y+270):y+110,0,.55,.55,()=>vac(-1,0));
 if(CLOCK&&t>.5){const q=pop(t-.5,.22),c=P?540:480,ty=P?Math.max(250+ins.t/US,fy*.36):250;at(c,ty,-.03,q,q,()=>write(mmss(G.t),0,0,P?4:3.7,{mid:1,w:2.5}));if(t>1.1&&(RUN.best||RUN.neu))at(c,ty+145,.015,1,1,()=>write(RUN.neu?'BEST':'BEST '+mmss(RUN.best),0,0,1.15,{mid:1,w:1.15}))}
 if(t>1.2)at(P?200:1730,P?UH-190-ins.b/US:UH-150,0,1.4,1.4,()=>finger(Math.max(0,Math.sin(T*4))))}
function sleepy(x,y){for(const i of[0,1,2]){const p=(T*.3+i/3)%1,z=.5+p*.9;g.globalAlpha=cl(Math.sin(p*3.14)*2.2);at(x+p*80+Math.sin(p*9)*10,y-p*190,.1*Math.sin(p*7),z,z,zee);g.globalAlpha=1}}
function draw(){const m=S.mode;BF=Math.floor(T*3.2)%3;({cover:doorPic,intro:doorPic,play:playPic,ride:ridePic,face:facePic,patrol:patrolPic,bed:bedPic})[m]();icons()}
function icons(){g.setTransform(D,0,0,D,0,0);const w=LW,k=.36;LW=Math.min(LW,4.6*D)*.72;const i=(b,fn)=>{if(b.hidden)return;const q=b===bp?k:pick(b.at,b===bh?0:2,1);at(b.at[0],b.at[1],0,q,q,()=>{O(0,0,58,CREAM);fn()})};
 const row=menu(),zz=Math.min(cw,ch)/1080,pick=(b,n,s)=>{if(!row)return k;const on=PS===n,q=s*Math.max(zz,.33)*(on?1.12+.03*Math.sin(performance.now()/160):.86);if(on)at(b[0],b[1],0,q,q,()=>{O(0,0,86,YEL);O(0,0,70,INK,{ns:1})});return q};
 if(paused){g.fillStyle='rgba(23,19,15,.6)';g.fillRect(0,0,cw,ch);LW=w;const z=Math.min(cw/1080,ch/1080)*1.7;at(cw/2,row?bh.at[1]-Math.max(105,250*zz):ch*.5-Math.min(ch*.16,110),0,z,z,()=>{L('M-150 -62H150V62H-150Z',YEL);write('PAUSE',0,0,1.15,{mid:1,w:1.3})});
  if(row){LW=Math.min(w,4.6*D);const b=[cw/2,bh.at[1]],q=pick(b,1,1.15);at(b[0],b[1],0,q,q,()=>{O(0,0,58,CREAM);L('M-16 -28L32 0L-16 28Z',INK)})}else{at(cw/2,ch*.5+10+z*30,0,z,z,()=>{at(0,30,0,1,1,()=>finger(Math.max(0,Math.sin(performance.now()/260))))});LW=Math.min(w,4.6*D)*.72}}
 i(bp,()=>L('M-14 -22V22M14 -22V22',null,{w:1.7}));i(bs,()=>{L('M-32 -11H-18L2 -28V28L-18 11H-32Z',INK);mute?L('M16 -12l22 24M38 -12l-22 24'):L('M16 -14q12 14 0 28M28 -24q22 24 0 48')});i(bh,()=>{L('M-34 2L0 -30L34 2M-24 -4V28H24V-4');L('M-6 28V8H8V28')});LW=w}
const THEME={face:'#3d6fc4',patrol:'#f3c39b',bed:WALL};let um='',tm=document.querySelector('meta[name=theme-color]');
function tick(dt){T+=dt;step(dt);anim(dt);if(S.mode==='bed')stepCat(KS,dt,{pose:'sleep',face:'shut',tx:700,ty:900});const u=S.mode+paused;if(u!==um){um=u;tm.content=THEME[S.mode]||SKY;ui()}}
function loop(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!paused)tick(dt);draw();requestAnimationFrame(loop)}
KS=mkCat('sleep');KS.face='shut';fit();reset();ui();window.CAT={ready:true};requestAnimationFrame(loop);
