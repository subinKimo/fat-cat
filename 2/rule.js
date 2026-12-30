/* ---------- rules of the walk: every number of how hard it is lives here. no drawing, no sound in this file ---------- */
/* TVHOLD: only on a television. held longer than this many seconds = stops when the button is let go, shorter = walks on until the next press. 0 = off, hold only */
const TVHOLD=.25;
/* lengths are picture units: the cat is about 430 long and 390 high. x = middle of the cat, y = height of her feet */
const RULE={
 up:1750,down:2300,jump:907,jump2:860,       /* one jump is 235 high, the second adds 211 */
 early:.17,late:.12,                          /* pressed a little before landing, or a little after touching: still counts */
 half:58,                                     /* how much of her can bump into things: much less than the drawing */
 hits:3,clean:5,                              /* bumps until the vacuum has her; clean ones in a row to shake it off by one step */
 back:250,stun:.55,ready:1.3,                 /* bump: how far back, how long she stands there, time she always gets before the same thing comes again */
 hold:300,                                    /* walking speed where she has to be held */
 close:505,                                   /* nothing ever comes nearer faster than this, so everything is seen 1.2 s before */
 kind:[3,.05,.8,.09,.3],                      /* lost 3 times at the same thing: each time 5% slower and smaller (at least 80%), signs .09 s longer (at most .3) */
 /* what is in the way. box: [x, half width, top]. two = needs the second jump. go = gone after a bump. k = comes towards her */
 foe:{puddle:{box:[[0,52,10]]},pigeon:{box:[[0,42,95]],go:1},cuke:{box:[[0,66,34]]},
  bag:{box:[[0,46,262]],two:1,go:1,k:.1},dogs:{box:[[-140,32,100],[0,32,105],[138,42,165]],two:1,go:1,k:.22},kid:{box:[[0,46,268]],two:1},
  hose:{zone:[430,250],hit:[-125,45]},cat:{zone:[470,240]}},
 /* the way: speed, size of the things, then [what, seconds after the one before]. each part brings one new thing, alone first, then mixed */
 way:[
  {v:375,s:.85,run:[['puddle',3.4],['puddle',3]]},
  {v:385,s:.92,run:[['pigeon',3.1],['puddle',2.5],['pigeon',2.3]]},
  {v:396,s:1.04,run:[['cuke',3.1],['pigeon',2.2],['cuke',2]]},
  {v:402,s:.92,run:[['bag',3.4],['cuke',2.5],['bag',2.4]]},
  {v:415,s:.96,run:[['hose',2.4],['bag',2.1],['cuke',2],['bag',2.1]],off:[1.35,2.1],on:[1.2,1.7],warn:.5},
  {v:428,s:1,  run:[['dogs',3.2],['cuke',2],['bag',2.1],['dogs',2.1]]},
  {v:450,s:1.1,run:[['cat',2.4],['pigeon',1.8],['dogs',2],['cuke',1.8],['bag',1.9],['dogs',2]],off:[.9,1.8],on:[1,1.7],warn:.5},
  {v:460,s:1.08,run:[['kid',3.2],['cuke',1.8],['kid',1.9],['pigeon',1.7],['dogs',1.9],['bag',1.9],['kid',1.9]]}],
 end:2.6};
/* the whole way laid out: where everything stands */
const layWay=()=>{let x=0;const out=[];RULE.way.forEach((p,n)=>p.run.forEach(([type,gap],j)=>{const d=RULE.foe[type];x+=gap*p.v+(d.zone?d.zone[0]:0);out.push({type,d,sec:n,part:p,first:j===0,x,v:j?p.v:p.v*.94,s:p.s,k:Math.min(d.k||0,RULE.close/p.v-1),lost:0,done:false,touch:0,i:out.length});if(d.zone)x+=d.zone[1]}));return out};
/* one walk. ev collects what just happened, for the sounds and the drawing */
class Walk{
 constructor(rnd){this.rnd=rnd||Math.random;this.foes=layWay();this.x=0;this.y=0;this.vy=0;this.v=0;this.jumps=0;this.hits=0;this.clean=0;this.i=0;this.t=0;this.buf=0;this.air=0;this.state='walk';this.st=0;this.zone=null;this.go=false;this.ev=[];this.bumps=0}
 say(e,f){this.ev.push([e,f])}
 get foe(){return this.foes[this.i]}
 kindOf(f){return Math.max(0,f.lost-RULE.kind[0]+1)}
 size(f){return f.s*Math.max(RULE.kind[2],1-RULE.kind[1]*this.kindOf(f))}
 speed(f){return f?f.v*Math.max(RULE.kind[2],1-RULE.kind[1]*this.kindOf(f)):RULE.way[RULE.way.length-1].v}
 warn(f){return f.part.warn+Math.min(RULE.kind[4],RULE.kind[3]*this.kindOf(f))}
 fx(f){return f.x+f.k*(f.x-this.x)}
 hop(){this.y=Math.max(this.y,.01);this.vy=RULE.jump;this.jumps=1;this.buf=0;this.air=0;this.say('jump')}
 /* the one button, outside the places where she has to stop */
 press(){if(this.state!=='walk'||this.zone)return;if(this.y<=0&&this.jumps===0)this.hop();else if(this.jumps===1){this.jumps=2;this.vy=RULE.jump2;this.say('jump2')}else this.buf=RULE.early}
 /* inside them: walk or stand. a button that was already down when she came in does not count */
 walk(on){if(this.zone&&this.state==='walk'){if(on&&!this.go)this.say('step');this.go=on}else this.go=false}
 rnd2(r){return r[0]+(r[1]-r[0])*this.rnd()}
 enter(f){this.zone=f;this.go=false;f.sig='off';f.wt=this.rnd2(f.part.off)+.4;f.see=0;this.say('zone',f)}
 pass(f){f.done=true;this.i=f.i+1;this.clean++;this.say('pass',f);if(this.clean>=RULE.clean){this.clean=0;if(this.hits>0){this.hits--;this.say('away')}}if(this.i>=this.foes.length)this.endX=this.x+RULE.end*this.speed()}
 bump(f){this.hits++;this.bumps++;this.clean=0;this.go=false;f.touch=0;this.hitFoe=f;this.st=0;this.jumps=2;this.buf=0;
  const prev=this.foes[f.i-1],lo=prev?prev.x+(prev.d.zone?prev.d.zone[1]:150):-1e9;
  if(this.hits>=RULE.hits){f.lost++;this.state='lost';this.say('lost',f);return}
  this.state='bump';this.x0=this.x;this.x1=f.d.zone?Math.min(this.x,Math.max(f.x-f.d.zone[0]+20,this.x-RULE.back)):Math.max(Math.min(this.x,lo),this.x-RULE.back);
  if(f.type==='hose')this.x1=Math.min(this.x1,f.x+f.d.hit[0]-RULE.half-40);
  /* she always gets the same time to look at it again */
  this.wait=f.d.go||f.d.zone?RULE.stun:Math.max(RULE.stun,RULE.ready-(f.x-this.x1-f.d.box[0][1]-RULE.half)/this.speed(f));this.vy=520;this.y=Math.max(this.y,.01);
  if(f.d.go){f.done=true;f.hit=true;this.i=f.i+1;if(this.i>=this.foes.length)this.endX=this.x+RULE.end*this.speed()}
  if(f.d.zone){f.sig='off';f.wt=this.rnd2(f.part.off)+this.wait+.5;f.see=0}
  this.say('bump',f)}
 /* after losing: not from the start, only from in front of the same thing */
 again(){const f=this.hitFoe;f.done=false;f.hit=false;f.touch=0;this.i=f.i;for(const q of this.foes)if(q.i>f.i)q.done=false;const prev=this.foes[f.i-1],lo=prev?prev.x+(prev.d.zone?prev.d.zone[1]:170):-1e9;
  this.x=f.d.zone?f.x-f.d.zone[0]-60:Math.max(lo,f.x-f.v*1.9);this.y=this.vy=0;this.jumps=0;this.v=0;this.hits=0;this.clean=0;this.zone=null;this.go=false;this.state='walk';this.st=0;this.buf=0;this.endX=undefined;this.pause=.45;this.say('again',f)}
 /* look-around version: this one counts as done, stand in front of the next */
 skip(){if(this.state==='lost'||this.state==='bump')this.again();if(this.state!=='walk'||!this.foe)return;const f=this.foe,n=this.foes[f.i+1];this.zone=null;this.go=false;f.done=true;this.i=f.i+1;this.y=this.vy=0;this.jumps=0;if(n)this.x=Math.max(f.x+(f.d.zone?f.d.zone[1]:170),n.d.zone?n.x-n.d.zone[0]-60:n.x-n.v*1.9);else{this.x=f.x+200;this.endX=this.x+300}}
 step(dt){this.st+=dt;if(this.state==='lost'||this.state==='home')return;this.t+=dt;this.buf-=dt;
  /* up and down */
  if(this.y>0||this.vy>0){this.air+=dt;this.vy-=(this.vy>0?RULE.up:RULE.down)*dt;this.y+=this.vy*dt;if(this.y<=0){this.y=0;this.vy=0;this.jumps=0;this.say('land');if(this.buf>0&&this.state==='walk'&&!this.zone)this.hop()}}
  if(this.state==='bump'){const u=Math.min(1,this.st/.42);this.x=this.x0+(this.x1-this.x0)*u*(2-u);if(this.st>.42+this.wait){this.state='walk';this.v=0}return}
  if(this.pause>0){this.pause-=dt;return}
  const f=this.foe;let to=this.speed(f);
  if(!f){if(this.x>this.endX){this.state='home';this.st=0;this.say('home')}}
  else if(f.d.zone){if(!this.zone&&this.x>=f.x-f.d.zone[0])this.enter(f);if(this.zone){to=this.go?RULE.hold:0;this.v+=(to-this.v)*Math.min(1,dt*22);if(this.zoneStep(f,dt))return;this.x+=this.v*dt;if(this.x>f.x+f.d.zone[1]){this.zone=null;this.go=false;this.pass(f)}return}}
  this.v+=(to-this.v)*Math.min(1,dt*(this.v<to?6:8));this.x+=this.v*dt;
  if(f&&!f.d.zone){const s=this.size(f),fx=this.fx(f);let on=false,end=0;for(const[bx,w,top]of f.d.box){end=Math.max(end,bx+w*s);if(Math.abs(this.x-fx-bx*s)<w*s+RULE.half*s&&this.y<top*(f.d.two?.5+.5*Math.min(1,s):s))on=true}
   /* pressed a moment too late: she is on her way up already, let it be */
   if(on){f.touch+=dt;if(f.touch>RULE.late&&!(this.vy>0&&this.jumps===1&&this.air<.1&&!f.d.two))this.bump(f)}else f.touch=0;
   if(this.state==='walk'&&!f.done&&this.x>fx+end+RULE.half*s)this.pass(f)}}
 /* water: off, warn, on. street cat: turned away, warn, looking. returns true when it got her */
 zoneStep(f,dt){f.wt-=dt;if(f.wt<=0){if(f.sig==='off'){f.sig='warn';f.wt=this.warn(f);this.say('warn',f)}else if(f.sig==='warn'){f.sig='on';f.wt=this.rnd2(f.part.on);f.see=0;this.say('on',f)}else{f.sig='off';f.wt=this.rnd2(f.part.off);this.say('off',f)}}
  if(f.sig==='on'){const s=this.size(f),bad=f.type==='hose'?this.x>f.x+f.d.hit[0]*s-RULE.half&&this.x<f.x+f.d.hit[1]*s+RULE.half:this.v>60&&this.x<f.x+f.d.zone[1]-40;if(bad)f.see+=dt;if(f.see>RULE.late){this.bump(f);return true}}return false}
}
if(typeof module!=='undefined')module.exports={RULE,Walk,TVHOLD,layWay};
