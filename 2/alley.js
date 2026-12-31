/* ================= THE ALLEY: everything new in episode 2. (0,0) of every drawing = the ground under its middle ================= */
Object.assign(PEN,{J:[24,'M22-22V8C22 27-1 27-2 8'],x:[24,'M1-6L23 21M23-6L1 21']});
const SKY='#a9d8ee',DUSK='#f3c39b',BRICK='#dc8f63',BRICK2='#c4744d',BRICK3='#a85c39',ROAD='#8b9db3',ROAD2='#74879e',WATERB='#4f8fd0',GOLD='#e0a04e',ORANGE='#e0893f',STEEL='#5d6a7c';
const line=(d,o)=>L(d,null,o),dot=(x,y,r)=>O(x,y,r||9,INK,{ns:1});
/* noon, a pale afternoon, evening */
const three=(a,m,b,t)=>t<.5?blend(a,m,t*2):blend(m,b,t*2-1);
const blend=(a,b,t)=>'rgb('+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)))+')';

/* ---------- her, from the side. fat, short legs, nothing shows in the face ---------- */
const CZ=.62,SIDE='M-132 -196L-54 -112C-20 -122 30 -122 60 -112L138 -200L156 -62C216 -46 240 6 220 58C234 100 230 150 214 196C194 290 90 322 -50 324H-210C-390 324 -486 226 -482 84C-478 -70 -390 -172 -272 -170C-210 -168 -170 -120 -150 -60C-150 -100 -142 -150 -132 -196Z';
/* the tail tells the truth. s: 0 smooth, 1 a bottle brush */
function tail(q,R,s){const A=[],B=[],n=24;for(let i=0;i<=n;i++){const u=i/n,x=bez(q[0],q[2],q[4],q[6],u),y=bez(q[1],q[3],q[5],q[7],u),v=Math.min(1,u+.03),w=v-.03;let dx=bez(q[0],q[2],q[4],q[6],v)-bez(q[0],q[2],q[4],q[6],w),dy=bez(q[1],q[3],q[5],q[7],v)-bez(q[1],q[3],q[5],q[7],w);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  const r=(26+(R-26)*Math.pow(Math.sin(cl(u*1.05)*2.3),.8))*(1+s*(i%2?.16:-.2))*(1+.09*s*hash(i,7)),b=i%2?14*s:0;A.push([x-dy*r+dx*b,y+dx*r+dy*b]);B.push([x+dy*r+dx*b,y-dx*r+dy*b]);
  if(i===n){const a=Math.atan2(dy,dx);for(let k=1;k<8;k++){const t=a+Math.PI/2-k/8*Math.PI,z=r*(1+s*(k%2?.35:-.05));A.push([x+Math.cos(t)*z,y+Math.sin(t)*z])}}}
 const P=A.concat(B.reverse()),f=()=>poly(P,true);paint(f,CREAM,.5);ink(f)}
const whisk=(wl,wr,ph)=>L('M-137 -11l-47-8M-137 16l-48 8M137 -13l46-10M138 15l46 6',null,{warp:(x,y)=>{WX=x+(x<0?137-wl:wr-137);WY=y+(Math.abs(x)-137)/46*Math.sin(ph*2.4)*3}});
/* scared or not: the mouth stays a straight line, only the eyes grow */
function sideFace(o){if(o.wide<.12){face({face:'mad',ex:o.gx,gx:o.gx,gy:o.gy,blink:o.blink?1:0,ph:T,push:0,lick:0},{wx:124,wr:186});return}
 whisk(124,186,T);F('M-15 -7h30l-15 17Z',INK);const r=33+9*o.wide;for(const x of[-71,71])if(o.blink)L(`M${x-34} -30h68`);else{O(x,-33,r,'#fff');O(x+o.gx*r*.52,-33+o.gy*r*.5,r*(.34-.08*o.wide),INK,{ns:1})}L('M-26 40h52')}
/* p: steps, amt: 0 standing 1 walking, a: 0 on the ground 1 in the air, r: -1 falling 1 rising, fur, poof 0..1, jx jy: the belly comes a beat later */
const LEGS=[[130,270,372,.5],[-390,270,372,0],[40,296,388,0],[-290,296,388,.5]];
function sideCat(o){const leg=i=>{const[hx,hy,fy,ph]=LEGS[i],front=i%2===0,u=((o.p+ph)%1+1)%1,A=50*o.amt,t=(u-.55)/.45;let dx=u<.55?mix(A,-A,u/.55):mix(-A,A,sm(t)),up=u<.55?0:Math.sin(t*Math.PI)*32*o.amt;
  /* in the air: reaching forward and back like a flying cushion, then feeling for the ground */
  const ax=front?mix(26,92,cl(o.r*.5+.5)):mix(-34,-96,cl(o.r*.5+.5)),ay=mix(4,front?52:26,cl(o.r*.5+.5));dx=mix(dx,ax,o.a);up=mix(up,ay,o.a);const x=hx+dx,y=fy-up;
  limb([hx,hy-24,hx+dx*.1,hy+16,x-dx*.3,y-30,x,y],u=>37-u*2,CREAM)};
 at(134*CZ,-424*CZ,0,CZ,CZ,()=>{const roll=Math.sin(o.p*6.283)*.024*o.amt,bob=-Math.abs(Math.sin(o.p*6.283))*9*o.amt;
  leg(0);leg(1);
  at(-134,300+bob,roll,1+o.sq*.5,1-o.sq,()=>at(134,-300,0,1,1,()=>{const s=o.poof,W=(x,y)=>{const k=cl((y-20)/280),c=Math.max(0,1-Math.pow((x+134)/370,2)),b=cl((-x-150)/300);WX=x+o.jx*k;WY=y+o.jy*k*c+o.jy*.25*b*(1-k)},w=Math.sin(T*2.3)*(1-s),w2=Math.sin(T*2.3-1)*(1-s);
   tail([-428,30,mix(-560,-522,s)+w*6,mix(40,-80,s),mix(-590,-540,s)+w2*12,mix(-150,-250,s),mix(-520,-430,s)+w2*26,mix(-170,-390,s)+w*8],mix(27,o.big?112:92,s),cl(s*1.6));
   if(o.fur>.04)furFill(bristle(flatDots(SIDE,W),24,(x,y)=>x<-160&&y<210?34*o.fur:0),CREAM);else L(SIDE,CREAM,{warp:W});
   F('M60 -112L138 -200L153 -66C118 -50 74 -66 60 -112Z',INK);at(0,0,o.nod||0,1.1,1.1,()=>sideFace(o))}));
  leg(2);leg(3)})}

/* ---------- on the vacuum: the only time anything shows in her face ---------- */
const BUN='M-132 -196L-54 -112C-20 -122 30 -122 60 -112L136 -200L152 -60C250 0 286 120 250 222H-250C-286 120 -250 0 -150 -60C-150 -100 -142 -150 -132 -196Z';
function what(b){whisk(144,144,0);F('M-15 -7h30l-15 17Z',INK);const j=Math.sin(T*31)*1.2;if(b){L('M-114 -34h82M40 -32h64')}else{O(-73,-36,43,'#fff');O(71,-32,33,'#fff');dot(-70+j,-34,7);dot(70+j,-31,7)}L('M-112 -104Q-78 -126 -44 -106',null,{w:1.1});L('M-30 68C-34 42 -14 32 4 34C24 34 36 46 30 72C12 58 -12 56 -30 68Z',WINE)}
function rider(s,b){tail([200,170,300,150,330+s*8,40,300+s*22,-70],54,1);L(BUN,CREAM);F('M60 -112L136 -196L150 -62C118 -50 74 -66 60 -112Z',INK);what(b);L('M-92 222C-92 176 -22 176 -22 222',CREAM);L('M22 222C22 176 92 176 92 222',CREAM)}
/* it has no opinion. f = 1 looks right (following), -1 looks left (going home) */
function vac(f,on){F('M-300 10C-180 -16 200 -16 320 10C200 34 -180 34 -300 10Z',ROAD2);at(0,on?Math.sin(T*47)*1.6:0,0,f,1,()=>{L('M-280 -110C-280 -14 -180 0 0 0S280 -14 280 -110Z',STEEL);O(0,-116,280,CREAM,{ry:66});O(-20,-122,74,DEEP,{ry:19});L('M96 -50h54M196 -62h48',null,{c:'#fff',w:1.5});L('M136 -24h44',null,{c:'#fff'})})}

/* ---------- what lives in the alley ---------- */
function puddle(h){const k=h<1?1+Math.sin(h*18)*.06*(1-h):1;at(0,-4,0,k,1,()=>{L('M-142 0C-150 -26 -70 -38 4 -36C80 -38 150 -24 142 2C134 28 66 36 -2 34C-74 36 -138 26 -142 0Z',WATERB);L('M-84 -12h44M10 14h60',null,{c:'#cfe8f7',w:.85})})}
function pigeon1(q,p,fly){const pk=fly?0:Math.max(0,Math.sin(p))*.5,fl=Math.sin(T*38);if(!fly)L('M-10 -60V0h34M44 -66V0h34',null,{c:RED,w:1.1});else L('M0 -56l-26 26M40 -60l-20 26',null,{c:RED,w:1.1});
 L('M-214 -96L-128 -150C-110 -210 -40 -234 16 -226C10 -300 44 -344 96 -338C150 -330 164 -280 142 -232C152 -120 90 -58 -20 -56C-90 -56 -140 -70 -214 -96Z',q,{warp:(x,y)=>{const u=cl((-190-y)/110)*(x>0?1:0);WX=x+pk*u*50;WY=y+pk*u*74}});
 if(fly)L('M-90 -150C-110 -250 -90 -330 -40 -390C0 -320 40 -230 30 -150C0 -110 -60 -110 -90 -150Z',ROAD2,{warp:(x,y)=>{WX=x;WY=-150+(y+150)*fl}});else L('M-150 -120C-110 -190 -20 -190 40 -150C10 -100 -70 -90 -150 -120Z',ROAD2);
 at(pk*50,pk*74,0,1,1,()=>{L('M150 -300l46 16-48 16Z',YEL);O(108,-292,19,'#fff');dot(112,-290,7)})}
/* they walk about as if the road was theirs. fly: seconds since she ran into them */
function pigeons(fly){const f=fly<9,u=f?fly:0;at(62-u*150,-u*u*260-u*170,0,-.34,.34,()=>pigeon1('#b9c4d2',T*3.1+1,f));at(-34+u*240,-u*u*330-u*210,0,-.44,.44,()=>pigeon1('#93a4ba',T*4,f))}
/* does nothing. to the very end */
function cuke(){F('M-118 6C-60 -8 70 -8 124 6C70 18 -60 18 -118 6Z',ROAD2);at(0,0,.02,.5,.5,()=>{L('M-230 -6C-250 -58-200 -92-140 -88C-40 -78 60 -78 150 -92C214 -98 250 -62 236 -20C222 14 160 6 90 2C0 -4-60 0-130 10C-184 18-220 16-230 -6Z',GREEN);line('M236 -56l34 -18',{w:1.4});for(const[x,y]of[[-170,-62],[-120,-20],[170,-66],[120,-22],[190,-30]])dot(x,y,6);line('M-60 -60h38M22 -62h38M-26 -26h52')})}
/* only a bag. it looks at nothing in particular */
function bag(a){const b=Math.sin(T*3.1)*12,h=a?a*a*520+a*120:0;F('M-90 0C-40 -13 60 -13 110 0C60 12 -40 12 -90 0Z',ROAD2);at(a?-a*500:0,-24+b-h,.1*Math.sin(T*2.3)+.08+a*2,.78,.78,()=>at(0,30,0,1,1,()=>{L('M-112 -60C-142 -150 -112 -230 -92 -262L-104 -350C-96 -384 -62 -376 -50 -340L-38 -280C-14 -268 14 -268 38 -280L50 -340C62 -378 98 -376 104 -346L92 -260C122 -200 142 -120 112 -60C60 -30 -60 -30 -112 -60Z','#fff',{warp:(x,y)=>{const u=cl((-y-260)/100);WX=x+Math.sin(T*9+y*.02)*7*u;WY=y}});line('M-70 -240l14 60M74 -236l-18 50M-10 -262l4 40',{w:.7});dot(-34,-140,10);dot(34,-140,10);line('M-20 -106h40')}))}
/* the three of the family, running because they like her. never angry, never hurt */
const PUPS=[{x:138,z:.8,ph:0,fur:GOLD,face:1},{x:0,z:.6,ph:.37,fur:'#fff',earR:INK,patch:1},{x:-140,z:.56,ph:.7,fur:CREAM,fluff:1}];
function pupHead(o,lick,p){const f=o.fur,ef=Math.sin(p*6.283)*.16;
 if(o.fluff){L('M-90 -290l-10 -70 60 38M90 -290l10 -70-60 38',f);const e=bristle(flatDots('M0 -330C80 -330 124 -270 120 -210C116 -140 70 -110 0 -110S-116 -140 -120 -210C-124 -270 -80 -330 0 -330Z'),24,()=>20),h=()=>poly(e);paint(h,f);ink(h)}
 else{L('M0 -320C74 -320 106 -270 100 -210C94 -140 60 -112 0 -112S-94 -140 -100 -210C-106 -270 -74 -320 0 -320Z',f);if(o.face)F('M0 -262C40 -262 62 -220 58 -180C50 -130 30 -120 0 -120S-50 -130 -58 -180C-62 -220 -40 -262 0 -262Z','#fff');if(o.patch)F('M20 -306C80 -304 98 -250 88 -214C60 -196 20 -206 14 -244Z',INK);
  at(-86,-284,ef,1,1,()=>at(86,284,0,1,1,()=>L('M-88 -290C-140 -280 -146 -200 -124 -160C-100 -160 -88 -210 -84 -250Z',f)));at(86,-284,-ef,1,1,()=>at(-86,284,0,1,1,()=>L('M88 -290C140 -280 146 -200 124 -160C100 -160 88 -210 84 -250Z',o.earR||f)))}
 for(const x of[-40,40])if(lick)L(`M${x-15} -228q15 -14 30 0`);else if(o.patch&&x>0){O(x,-232,17,'#fff');dot(x,-230,8)}else dot(x,-232,12);
 F('M-17 -206h34l-17 20Z',INK);L('M-34 -176Q0 -150 34 -176');L('M-16 -164C-20 -120 20 -120 18 -164',PINK,{warp:(x,y)=>{const u=cl((y+164)/40);WX=x-(lick?u*(26+16*Math.sin(T*15)):0);WY=y+(lick?u*8:0)}})}
/* bodies from the side, heads towards us, like hers. they run to the left */
function pup(o,p,lick){const f=o.fur,go=lick===2?0:1,b=-Math.abs(Math.sin(p*6.283))*20*go,leg=(x,ph,far)=>{const s=Math.sin((p+ph)*6.283)*34*go,u=Math.max(0,Math.cos((p+ph)*6.283))*18*go;limb([x,-74+b,x,-54+b,x+s*.6,-36-u,x+s,(far?-26:-20)-u],()=>19,f)};
 leg(-6,.5,1);leg(150,0,1);
 at(0,b,0,1,1,()=>{const w=Math.sin(T*22)*20;limb([172,-140,206,-160,226+w*.4,-190,218+w,-226],u=>mix(18,o.fluff?26:13,u),f);
  const B='M-50 -150C20 -184 130 -182 176 -146C206 -112 196 -52 150 -46C90 -36 10 -38 -40 -46C-80 -60 -86 -130 -50 -150Z';if(o.fluff)furFill(bristle(flatDots(B),24,()=>14),f);else L(B,f)});
 leg(16,0);leg(128,.5);at(-46,b-6+(lick?Math.sin(T*15)*4:0),lick?-.08:0,1,1,()=>at(0,24,0,.96,.96,()=>pupHead(o,lick,p)))}
/* hit: seconds since they reached her. first they lick, then they run on */
function dogs(hit){for(const o of PUPS){const l=hit<9,u=l?hit:0,st=l&&u<1.15,run=l?Math.max(0,u-1.15)*900:0;at(st||l?mix(o.x,o.x*.62+[10,-10,-30][PUPS.indexOf(o)],cl(u*5))-run:o.x,0,0,o.z,o.z,()=>pup(o,T*2.9+o.ph,st?2:0))}}
/* wants a hug. that is all */
function kid(h){const w=Math.sin(T*7)*12,j=Math.abs(Math.sin(T*5.5))*10,c=h<1?Math.sin(h*Math.PI):0;F('M-80 4C-40 -8 50 -8 90 4C50 14 -40 14 -80 4Z',ROAD2);at(0,-j,0,.66,.66,()=>{const X=mix(192,96,c),Y=mix(262,190,c);limb([-50,-170,-110,-190,-150,-220+w*.5,-X,-Y+w],()=>24,YEL);limb([50,-170,110,-190,150,-220-w*.5,X,-Y-w],()=>24,YEL);O(-X-6,-Y-8+w,28,SKIN);O(X+6,-Y-8-w,28,SKIN);L('M-44 -60V0h-34M44 -60V0h34',null,{w:2.4});L('M-62 -190H62L84 -50H-84Z',YEL);L('M0 -430C92 -430 122 -360 114 -292C106 -220 60 -186 0 -186S-106 -220 -114 -292C-122 -360 -92 -430 0 -430Z',SKIN);L('M-116 -300C-130 -400 -70 -450 0 -450S130 -400 116 -300C96 -340 60 -352 0 -352S-96 -340 -116 -300Z',HAIR);dot(-46,-300,14);dot(46,-300,14);L('M-44 -262Q0 -274 44 -262C40 -206 -40 -206 -44 -262Z',WINE);O(-78,-262,14,PINK,{ns:1});O(78,-262,14,PINK,{ns:1})})}
/* the hose lies behind the path, the water comes down on it. sig: off warn on. the wet place shows where not to stand */
const pipe=(d,c)=>{line(d,{w:4.4});line(d,{w:2.4,c})};
function hose(sig,t){const on=sig==='on',w=sig==='warn',j=on?Math.sin(T*34)*.05:w?Math.sin(T*52)*.12:Math.sin(T*1.7)*.03;
 L('M-138 -4C-140 -26 -80 -34 -36 -33C20 -34 62 -24 60 -3C56 18 6 25 -40 24C-90 25 -134 18 -138 -4Z','#7d95b4',{w:.7});
 pipe('M560 -70C470 -40 380 -60 330 -72C250 -90 300 -190 230 -200C160 -206 190 -96 140 -92C96 -92 118 -190 108 -236',GREEN);
 at(100,-250,-1.95+j,.86,.86,()=>{L('M-26 0H26L34 -64H-34Z',YEL);L('M-20 -64H20V-92H-20Z',RED);dot(-13,-36,w?9:7);dot(13,-36,w?9:7);line(w||on?'M-8 -14h16':'M-10 -14h20',{w:.7})});
 if(w)for(let i=0;i<2;i++){const u=(t*2.6+i*.5)%1;at(18-u*8,-222+u*u*200,0,.6,.6,drop)}}
function water(t){const u=cl(t*5);for(let i=0;i<4;i++){const ex=[-128,-78,-24,34][i],a=[];for(let k=0;k<=16;k++){const q=k/16*u,x=mix(22,ex,q),y=mix(-228,-6,q*q*(1.05-.05*i))-Math.sin(q*3.14)*[70,46,24,4][i];a.push([x+n1(k*.6-T*14,60+i)*7,y])}poly(a,true);nib(1.7,i%2?WATERB:'#8cc6ee')}
 if(u===1)for(let i=0;i<6;i++){const q=(T*2.3+hash(i,3)*.5+i*.17)%1;at(-44+hash(i,4)*110+(q-.5)*hash(i,5)*60,-10-Math.sin(q*3.14)*(46+20*hash(i,6)),hash(i,5)*.6,.6,.6,drop)}}
/* she owns the wall. sig: off = back turned, warn = the ears turn first, on = looks. (0,0) = the top of the wall */
function wallCat(sig,t,gx){const on=sig==='on',w=sig==='warn',e=w?Math.sin(T*30)*7:0,B='M-132 -196L-54 -112C-20 -122 30 -122 60 -112L136 -200L152 -60C250 10 270 130 236 210H-236C-270 130 -250 10 -150 -60C-150 -100 -142 -150 -132 -196Z',W=(x,y)=>{WX=x+(y<-112?e*cl((-112-y)/80):0);WY=y},q=on&&t<.12?1.07:1;
 at(0,-126,0,.6*q,.6*q,()=>{if(!on)limb([170,190,260,230,270,300,220+Math.sin(T*1.9)*16,360],()=>19,ORANGE);L(B,'#fff',{warp:W});const m=on?1:-1;at(0,0,0,m,1,()=>{const V=(x,y)=>{W(x,y);WX=x+(WX-x)*m};F('M-54 -112C-20 -122 0 -122 10 -118C10 -76 -40 -60 -96 -62L-140 -70L-132 -196Z',ORANGE,V);F('M60 -112L136 -200L150 -62C118 -50 74 -66 60 -112Z',INK,V);F('M120 60C190 40 246 90 246 160L236 206H150C110 160 90 90 120 60Z',ORANGE);F('M-240 120C-200 80 -140 120 -120 206H-236Z',INK)});L(B,null,{warp:W});
  if(on)face({face:'sulk',blink:0,ph:T,push:0,gx,gy:.7,lick:0},{wx:150});else whisk(158,158,T)})}

/* ---------- the place ---------- */
const WH=470;
const wavy=(y,s,a,b)=>()=>{g.beginPath();for(let x=Math.floor(a/24)*24-24;x<b+48;x+=24)g.lineTo(x,y+4*n1(x*.012,s)+n1(x*.05,s+1+BF))};
/* a..b = what can be seen, x = how far she is, d = 0 noon 1 evening, top = upper edge of the screen */
function place2(a,b,x,d,top,bot){g.fillStyle=three(SKY,'#f4e6c4',DUSK,d);g.fillRect(a-50,top-50,b-a+100,bot-top+100);const sx=mix(a,b,.76),sy=mix(Math.max(top+190,-1050),-WH-150,d*.8);O(sx,sy,64,YEL,{ns:1});
 /* far roofs move slower */
 const o=x*.72;g.fillStyle=three('#8dc3dd','#e6cfa4','#e09c7c',d);for(let i=Math.floor((a-o)/300)-1;i<(b-o)/300+1;i++){const w=210+60*hash(i,71),h=70+70*(1+hash(i,72)),X=i*300+o+40*hash(i,73);g.beginPath();g.moveTo(X,-WH);g.lineTo(X,-WH-h);g.lineTo(X+w/2,-WH-h-60);g.lineTo(X+w,-WH-h);g.lineTo(X+w,-WH);g.fill()}
 for(let i=Math.floor(a/1900)-1;i<b/1900+1;i++){const X=i*1900+980;if(X>a-300&&X<b+300)at(X,0,0,1,1,()=>{L('M0 -60V-1040',null,{w:1.7});L('M-90 -960H90M-66 -900H70',null,{w:1.6})})}
 g.beginPath();for(let i=Math.floor(a/1900)-1;i<b/1900+1;i++){const X=i*1900+980;for(const[k,y]of[[-84,-964],[62,-904]]){g.moveTo(X+k,y);g.quadraticCurveTo(X+k+950,y+130,X+k+1900,y)}}nib(.55);
 g.fillStyle=BRICK;g.fillRect(a-50,-WH,b-a+100,WH-60);g.fillStyle=BRICK2;g.fillRect(a-50,-WH,b-a+100,48);ink(wavy(-WH,8,a,b));ink(wavy(-WH+48,18,a,b));
 for(let i=Math.floor(a/210)-1;i<b/210+1;i++){if(hash(i,81)>.35)continue;at(i*210+60*hash(i,82),-WH+100+Math.round((hash(i,83)+1)*2.4)*52,0,1,1,()=>L('M0 0h80v34h-80Z',null,{w:.6,c:BRICK3}))}
 g.fillStyle=ROAD;g.fillRect(a-50,-62,b-a+100,bot+120);ink(wavy(-62,28,a,b))}
/* home. (0,0) = the edge of the door she comes out of. open 0..1 */
function homeBack(){F('M-640 -62V-560H330V-62Z',WALL);L('M-640 -62V-560M330 -62V-560');L('M-700 -540L-160 -850L400 -540Z',DEEP);F('M-170 -62V-430H70V-62Z','#fff6cf');L('M70 -62V-430H-170');L('M150 -400H270V-270H150ZM210 -400V-270M150 -335H270','#fff6cf',{w:.8})}
function homeDoor(){L('M-172 -58L-176 -432L0 -456V-34Z',DEEP);L('M-140 -92V-240L-36 -248V-82ZM-140 -290V-392L-36 -406V-296Z',null,{w:.75});O(-22,-236,10,YEL)}

/* ---------- the last walk: from the front, chest out ---------- */
const PROUD='M-132 -196L-54 -112C-20 -122 30 -122 60 -112L136 -200L154 -62C214 -46 234 8 214 52C246 110 244 210 196 282C150 330 -150 330 -196 282C-244 210 -246 110 -214 52C-234 8 -214 -46 -154 -62C-150 -100 -142 -150 -132 -196Z';
function proud(p){const s=Math.sin(p),st=k=>Math.max(0,k*s)*40;at(0,-424,0,1,1,()=>{limb([20,240,150,60,130,-160,150+s*10,-430],u=>mix(30,25,u),CREAM);
  const leg=(x,u)=>{limb([x,250,x,300,x,340-u*.6,x*1.04,378-u],()=>46,CREAM);L(`M${x-16} 404v14M${x+16} 404v14`,null,{w:.8,warp:(X,Y)=>{WX=X;WY=Y-u}})};leg(-96,st(1));leg(96,st(-1));
  at(0,300,s*.035,1,1,()=>at(0,-300-Math.abs(s)*8,0,1,1,()=>{L(PROUD,CREAM,{warp:(x,y)=>{const k=cl((y-60)/200);WX=x-s*14*k;WY=y+Math.abs(s)*8*k}});F('M60 -112L136 -200L152 -66C118 -50 74 -66 60 -112Z',INK);
   L('M0 226v14');at(0,-12,0,1.12,1.12,()=>face({face:'mad',ex:.85*Math.sin(T*.8),gx:0,gy:-.3,blink:T%3.1<.12,ph:T,push:0,lick:0},{wx:176}))}))})}
