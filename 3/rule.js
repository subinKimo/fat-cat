/* ---------- rules of the nap: every number of how hard it is lives here. no drawing, no sound in this file ---------- */
/* TVHOLD: only on a television. held longer than this many seconds = stops when the button is let go, shorter = goes on until the next press. 0 = off, hold only */
const TVHOLD=.25;
const RULE={
 hits:3,see:.12,                              /* times caught until it is over; how long a hand may still move under an open eye */
 floor:.68,                                   /* from the tail to the eyes: never shorter than this. a slow hand needs .55 */
 light:[1,.86,.74],nerve:.04,                 /* every time she was woken she sleeps shorter, and the tail comes a little later */
 shut:.45,startle:[.14,.42,.62],              /* closing the eyes again; a clumsy hand: tail, eyes, punch */
 kind:[.12,.18,3],                            /* lost at the same tool: tail this much earlier each time, sleeps this much longer, at most 3 steps */
 /* deep = seconds of sleep, quiet = zz stopped, warn = after the tail, look = eyes open, trick = only the tail, nothing more */
 tool:[
  {deep:[3.6,5.4],quiet:.7,warn:1.1,look:[1.2,1.7],trick:0,first:3.6,work:27},
  /* two paws. in = breathing in, out = the snore: only then nobody hears the clippers. naps = snores before she stirs. edge = a little early or late still counts */
  {quiet:.5,warn:.9,look:[1.2,1.8],trick:.15,naps:[2,4],in:[[1.2,1.4],[.8,1.8]],out:[[1.2,1.35],[.95,1.15]],edge:.1,gap:.5},
  /* two ears, four swabs each. v = how fast it goes in, band = the right depth, over = a little too deep still counts */
  {deep:[2,3.4],quiet:.32,warn:.68,look:[1.2,1.9],trick:.3,first:4,v:[.43,.52],band:[[[.68,1],[.72,1.02],[.68,.96],[.74,1.01]],[[.68,.95],[.76,1.01],[.66,.9],[.76,.99]]],over:.02,some:.34,bit:.1,out:.5,fresh:.45}]};
class Nap{
 constructor(rnd){this.rnd=rnd||Math.random;this.t=0;this.hits=0;this.all=0;this.tool=0;this.since=9;this.lost=[0,0,0];this.state='play';this.ev=[];this.start()}
 say(e,f){this.ev.push([e,f])}
 get R(){return RULE.tool[this.tool]}
 get kind(){return Math.min(RULE.kind[2],this.lost[this.tool])}
 r2(r){return r[0]+(r[1]-r[0])*this.rnd()}
 start(){this.work=0;this.claws=0;this.clean=[0,0];this.swab=0;this.fresh();this.rest(this.R.first)}
 fresh(){this.on=false;this.see=0;this.d=0;this.sw='ready';this.swT=0;this.dirt=0;this.cool=0}
 get paw(){return Math.min(1,this.claws>>2)}
 get ear(){return this.clean[0]<.99?0:1}
 get band(){const b=this.R.band[this.ear];return b[this.swab%b.length]}
 /* asleep again. in the claw game sleep is counted in snores */
 rest(first){this.nap='deep';this.nt=0;const k=RULE.light[Math.min(2,this.hits)]*(1+RULE.kind[1]*this.kind);if(this.tool===1){this.naps=Math.max(2,Math.round(this.r2(this.R.naps)*k));this.br='in';this.bt=this.r2(this.R.in[this.paw])}else this.wt=first||this.r2(this.R.deep)*k}
 get warn(){return Math.max(RULE.floor,this.R.warn-RULE.nerve*this.hits)+RULE.kind[0]*this.kind}
 get snore(){return this.tool===1&&this.nap==='deep'&&this.br==='out'}
 get moving(){return this.on&&(this.tool!==2||this.sw==='ready')}
 /* hold or let go: the brush and the swab */
 hold(on){if(this.state!=='play'||this.tool===1||this.nap==='startle'){this.on=false;return}if(on!==this.on){this.on=on;this.say(on?'go':'still')}}
 /* one tap, one claw */
 tap(){if(this.state!=='play'||this.tool!==1||this.nap==='startle'||this.cool>0)return;this.cool=this.R.gap;const e=this.R.edge*(1+this.kind);
  if(this.snore||this.nap==='deep'&&(this.br==='in'&&this.bt<e||this.since<e)||this.nap==='quiet'&&this.nt<e){this.claws++;if(this.claws===4)this.cool=1.2;this.say('snip',this.claws-1);if(this.claws>=8)this.finish()}else{this.say('clack');this.startle()}}
 startle(){this.on=false;this.nap='startle';this.nt=0;this.k=0;this.say('startle')}
 finish(){this.on=false;this.state='swap';this.say('done',this.tool)}
 caught(){this.on=false;this.hits++;this.all++;if(this.hits>=RULE.hits){this.lost[this.tool]++;this.state='lost'}else this.state='caught';this.say('caught',this.hits)}
 /* after the punch: what is done stays done */
 resume(){this.state='play';this.fresh();this.rest()}
 /* after losing: the same tool from the start, no prints */
 again(){this.hits=0;this.state='play';this.start()}
 next(){if(this.tool>=2){this.state='end';return}this.tool++;this.state='play';this.start()}
 step(dt){if(this.state!=='play')return;this.t+=dt;this.nt+=dt;this.cool-=dt;this.since=(this.since||0)+dt;const to=n=>{this.nap=n;this.nt=0;this.say(n)};
  if(this.nap==='deep'){if(this.tool===1){this.bt-=dt;if(this.bt<=0){if(this.br==='in'){this.br='out';this.bt=this.r2(this.R.out[this.paw])*(1+.1*this.kind);this.say('snore',this.bt)}else{this.since=0;if(--this.naps<=0)to('quiet');else{this.br='in';this.bt=this.r2(this.R.in[this.paw])}}}}else if(this.nt>=this.wt)to('quiet')}
  else if(this.nap==='quiet'){if(this.nt>=this.R.quiet)to(this.rnd()<this.R.trick?'fake':'tail')}
  else if(this.nap==='fake'){if(this.nt>=this.warn+.25){this.rest();this.say('deep')}}
  else if(this.nap==='tail'){if(this.nt>=this.warn){this.lk=this.r2(this.R.look)*(1+.12*this.hits);this.see=0;to('open')}}
  else if(this.nap==='open'){if(this.moving){this.see+=dt;if(this.see>RULE.see){this.caught();return}}if(this.nt>=this.lk)to('shut')}
  else if(this.nap==='shut'){if(this.nt>=RULE.shut){this.rest();this.say('deep')}}
  else{const q=RULE.startle;if(this.k===0&&this.nt>q[0]){this.k=1;this.say('tail')}if(this.k===1&&this.nt>q[1]){this.k=2;this.say('open')}if(this.nt>q[2])this.caught();return}
  if(this.tool===0){if(this.on){this.work+=dt/this.R.work;if(this.work>=1){this.work=1;this.finish()}}}
  else if(this.tool===2)this.swabStep(dt)}
 swabStep(dt){const R=this.R,b=this.band;this.swT+=dt;
  if(this.sw==='ready'){if(this.on){this.d+=R.v[this.ear]*dt;if(this.d>b[1]+R.over*(1+this.kind)){this.say('deepin');this.startle()}}
   /* let go. while she is stirring the hand only waits */
   else if(this.d>0&&(this.nap==='deep'||this.nap==='shut')){const good=this.d>=b[0]-.02;this.dirt=good?1:this.d>R.some?.35:0;this.got=good;this.sw='out';this.swT=0;this.d0=this.d;this.say(good?'good':'bit')}}
  else if(this.sw==='out'){this.d=this.d0*Math.max(0,1-this.swT/R.out);if(this.swT>=R.out){const e=this.ear;this.clean[e]+=this.got?.25:this.dirt?R.bit:0;if(this.got)this.swab++;this.d=0;this.sw='new';this.swT=0;if(this.clean[e]>=.99){this.clean[e]=1;this.swab=0;if(e===1){this.finish();return}this.swT=-.55;this.say('ear')}}}
  else if(this.swT>=R.fresh){this.sw='ready';this.swT=0;this.dirt=0}}
}
if(typeof module!=='undefined')module.exports={RULE,Nap,TVHOLD};
