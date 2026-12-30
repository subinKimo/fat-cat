/* ---------- episode 3: her on the lap, the round hands, the three tools. the approved drawings, now they move. no rules in this file ---------- */
Object.assign(PEN,{x:[24,'M1-6L23 21M23-6L1 21']});
const NAVY='#5d6f9e',RUG='#cf6a55',SOCK='#8a7bb8',WAX='#e0a92e',TEAR='#9fd4f0';
const line=(d,o)=>L(d,null,o),dot=(x,y,r)=>O(x,y,r||9,INK,{ns:1}),R0=Math.round;
const soft=(q,a,b)=>limb(q,u=>a+(b-a)*u,CREAM);
const pads=(x,y,r,z)=>at(x,y,r,z||1,z||1,()=>{O(0,0,25,PINK,{ns:1,ry:19});for(const[a,b]of[[-34,24],[-13,38],[13,38],[34,24]])O(a,b,10,PINK,{ns:1})});
const whisk=w=>{const d=w-137;line(`M${-137-d} -11l-47 -8M${-137-d} 16l-48 8M${137+d} -13l46 -10M${138+d} 15l46 6`);F('M-15 -7h30l-15 17Z',INK)};
/* a cross eye: the lid is tilted */
const lid=(x,r,d,a,gx,gy,b)=>{const s=x<0?1:-1,l=-32+d-a*s,q=-32+d+a*s,h=Math.sqrt(Math.max(0,r*r-d*d))+1,m=(q-l)/(2*(r+5));
 if(!b){g.save();g.beginPath();g.moveTo(x-90,-32+d-m*90);g.lineTo(x+90,-32+d+m*90);g.lineTo(x+90,60);g.lineTo(x-90,60);g.closePath();g.clip();O(x,-32,r,'#fff');O(x+gx*r,-32+gy*r,r*.3,INK,{ns:1});g.restore()}
 line(`M${R0(x-h)-3} ${R0(-32+d-m*h)}L${R0(x+h)+3} ${R0(-32+d+m*h)}`)};
const cross=(w,b,gx)=>{lid(-71,36,-9,9,gx||.12,.3,b);lid(71,36,-9,9,gx||.12,.3,b);whisk(w);line('M-28 42q28 -18 56 0')};
{const f0=face;face=(K,o)=>K.face==='cross'?cross(158,K.blink>0,.12+.2*K.gx):f0(K,o)}

/* ---------- lying down. one body, no line at the neck, wide at the back ---------- */
const LIE='M-150 -66C-152 -104 -142 -150 -132 -196L-56 -114C-20 -124 30 -124 62 -114L136 -200L154 -66C190 -40 204 -4 194 40C212 92 226 160 238 250C252 350 280 430 286 530C290 650 214 704 110 708C40 712 -40 712 -110 708C-214 704 -290 650 -286 530C-280 430 -252 350 -238 250C-226 160 -212 92 -194 40C-204 -4 -190 -40 -150 -66Z',LEAR='M62 -114L136 -200L154 -66C122 -52 78 -68 62 -114Z';
/* where the fur stands up: x, y on the body, which row of the comb */
const ROWY=[695,532,373,225],TUFT=[[-205,640,0],[-110,655,0],[-20,628,0],[80,660,0],[170,628,0],[235,600,0],[-240,560,1],[-150,520,1],[-60,560,1],[45,540,1],[130,500,1],[225,520,1],[-200,410,2],[-90,390,2],[60,420,2],[150,370,2],[220,420,2],[10,350,2],[-30,240,3],[60,270,3],[140,230,3],[190,290,3],[80,170,3],[-190,300,3]];
const TUFTD=['M-26 12q4 -20 -4 -34q22 8 22 32q6 -24 22 -32q-4 20 4 36','M-20 14q2 -20 -8 -30q20 4 24 28q10 -22 28 -24'];
const rowOf=y=>y>614?0:y>452?1:y>300?2:3;
/* o: bend, br breath, open (0 asleep, 1 one eye), gx gy, m mouth 0..1.6, tg tongue, el er ears, s which arm is up, tail [8], tf flick, fur(x,row) 0..1, gloss, held (paw is drawn elsewhere) */
function lying(o){const s=o.s||1,br=o.br||0,W=(x,y)=>{const u=cl((y-60)/650),b=Math.sin(cl((y-80)/640)*3.1416);WX=x*(1+.02*br*b)+34*(o.bend||0)*Math.sin(u*3.1);WY=y+3*br*u;if(y<-68){const q=cl((-68-y)/110)*cl((Math.abs(x)-52)/45),f=x>0?o.el||0:o.er||0;WX+=(x>0?1:-1)*30*f*q;WY+=34*Math.abs(f)*q}},Q={warp:W};
 const t=o.tail,f=o.tf||0;if(!o.front)limb(t,u=>38-10*u,CREAM);
 for(const m of[-1,1]){const k=m*Math.sin(T*1.1+m)*.02;at(m*168,690+3*br,-m*(.42-.32*(o.open||0))+k,1,1,()=>{L('M-72 -60C-78 40 -78 84 -46 108C-20 124 24 124 48 108C78 84 78 40 72 -60Z',CREAM);pads(0,62,0,.98)})}
 soft([(s>0?210:160)*s,150,262*s,120,286*s,70,284*s,20],56,50);if(!o.held)pads(284*s,14,Math.PI,.78);
 if(o.fur){const p=bristle(flatDots(LIE,W),15,(x,y)=>y<118?0:30*o.fur(x,rowOf(y)));furFill(p,CREAM)}else L(LIE,CREAM,Q);
 F(LEAR,INK,W);snout(o);
 line('M0 440v26',Q);line('M-214 596q18 54 78 70M214 596q-18 54 -78 70',{...Q,w:.85});
 if(o.fur){/* all tufts in one stroke of the pen: quicker */const all=[];TUFT.forEach(([x,y,r],i)=>{const q=o.fur(x,r);if(q<.05||q<.6&&i%2)return;W(x,y);const a=hash(i,3)*1.3+Math.sin(T*2+i)*.03;all.push([WX,WY,Math.cos(a)*1.15,Math.sin(a)*1.15,dots(TUFTD[i%3?0:1])[0].v])});
  ink(()=>{g.beginPath();for(const[x,y,c,s,v]of all){const p=v[BF];for(let k=0;k<p.length;k+=2){const X=x+p[k]*c-p[k+1]*s,Y=y+p[k]*s+p[k+1]*c;k?g.lineTo(X,Y):g.moveTo(X,Y)}}},.85)}
 if(o.gloss){const k=o.gloss;for(const d of['M-226 330C-240 390 -252 440 -256 500','M-196 372C-206 410 -212 436 -214 462','M206 250C214 300 224 344 234 384'])line(d,{...Q,c:'#fff',w:1.7*k})}
 if(o.front)limb(t,u=>30-7*u,CREAM);
 at(-128*s,196+3*br,-.5*s+(o.pawR||0),1,1,()=>{L('M-52 -44C-60 30 -58 84 0 86C58 84 60 30 52 -44',CREAM);line('M-16 54v22M16 54v22',{w:.8})})}
function snout(o){const p=o.open||0;
 if(p<.5){/* half shut: only a sliver of white, never a pupil */for(const x of[-72,72])L(`M${x-36} -34Q${x} -22 ${x+36} -34Q${x} 12 ${x-36} -34Z`,'#fff');whisk(172);
  const m=o.m===undefined?1:o.m,t=o.tg||0;at(2,32,0,.86+.14*m,m,()=>L('M-42 0C-20 -10 20 -10 42 0C40 40 20 54 0 54S-40 40 -42 0Z',WINE));
  at(4,58+(m-1)*24,t*.3,1,1,()=>at(-4,-58,0,1,1,()=>L('M4 58C30 44 58 52 74 66C90 82 82 108 62 108C42 108 24 94 4 80Z',PINK)));
  at(76,86+(m-1)*24,t*.16,1,1+.08*Math.sin(T*1.6),()=>at(-76,-86,0,1,1,()=>L('M70 72C82 58 88 44 90 30C90 14 108 14 107 30C106 52 96 74 82 86Z',TEAR)))}
 else{line('M-104 -30q31 19 62 0');O(71,-32,38,'#fff');O(70+(o.gx||0)*17,-33+(o.gy||0)*15,11,INK,{ns:1});whisk(172);line(o.cross?'M-28 44q28 -18 56 0':'M-26 38h52');}}
/* the tail: free above her, or round her side when the picture is close. f = how far it is lifted */
const tailUp=(f,w)=>[60,650,60+10*w,770,-20+30*w-150*f,800+30*w,-60+120*w-250*f,880+20*w-60*Math.abs(f)],
 tailSide=(s,x,y,f,w)=>[90*s,670,(350+30*f)*s,1010,(400+70*f)*s,y+300,(x+8*w+95*f)*s,y-55*f];
const tailOn=(s,x,y,f,w)=>[60*s,690,(300+30*f)*s,700,(x-95+90*f)*s,y+190,(x+45+9*w+110*f)*s,y-40*f];
const slap=()=>line('M-52 -20l-34 -12M-30 -48l-20 -30M4 -56l4 -34',{w:1.1});

/* ---------- the owner ---------- */
const hand=()=>O(0,0,60,SKIN);
/* arms come up from below, from the one whose lap it is */
const armR=(x,y,r=66)=>limb([1330,2000,1330,y+520,x+230,y+190,x+58,y+34],()=>r,RED);
const armL=(x,y)=>limb([-330,2000,-190,y+330,x-90,y+110,x-42,y+38],()=>66,RED);
const bigR=(x,y)=>at(x,y,0,1.25,1.25,hand);
/* what never moves is drawn once for each of the three hand copies and kept as a picture. not while the view is moving */
const KEEP={k:'',s:[]};
function still(fn){const m=g.getTransform(),k=[fn.name,m.a,m.e,m.f,LW,cv.width,cv.height].join();if(k!==KEEP.k){KEEP.k=k;KEEP.s.length=0;fn();return}
 let c=KEEP.s[BF];if(!c){c=(KEEP.c=KEEP.c||[])[BF]=(KEEP.c[BF]||document.createElement('canvas'));if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}const o=g;g=c.getContext('2d');g.setTransform(m);fn();g=o;KEEP.s[BF]=c}
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0);g.restore()}
function room(){F('M-1600 -1600H2600V2600H-1600Z',NAVY);line('M-250 -1600V2600M1250 -1600V2600',{w:.7,c:'#4a5a86'});
 F('M60 -1200H940V470H60Z',RUG);line('M60 -1200V470H940V-1200');
 for(const m of[-1,1])at(500,0,0,m,1,()=>{L('M112 -430C92 -610 290 -610 262 -430Z',SOCK);line('M112 -470q74 24 146 0',{w:.8})});
 L('M50 2000C50 1200 100 420 150 -60L212 -450H400L440 -60C470 420 494 900 496 2000Z',DEEP);L('M504 2000C506 900 530 420 560 -60L600 -450H788L850 -60C900 420 950 1200 950 2000Z',DEEP);
 L('M-120 2600C-160 1760 160 1500 500 1500C840 1500 1160 1760 1120 2600Z',RED);line('M130 1700q370 -140 740 0',{w:.8})}
/* the thighs, near */
const lapNear=()=>{F('M-1600 -1600H2600V2600H-1600Z',NAVY);L('M-90 2600C-30 900 0 420 20 -1300H560V2600Z',DEEP);L('M560 -1300H1190C1210 420 1240 900 1290 2600H560Z',DEEP)};

/* ---------- the three tools. small faces, they know it is a bad idea ---------- */
const COMBF=f=>{if(f==='shock'){O(-26,-6,13,'#fff',{w:.7});O(26,-6,13,'#fff',{w:.7});dot(-26,-6,4);dot(26,-6,4);O(0,24,8,WINE,{w:.7})}else{dot(-26,-4,7);dot(26,-4,7);line('M-14 20h28',{w:.8})}};
function comb(f){L('M-22 40H22L18 190H-18Z',YEL);L('M-96 -40H96V44H-96Z',BLUE);for(let i=0;i<8;i++)line(`M${-80+i*23} -44v-46`,{w:.9});COMBF(f)}
function clip(k,f){for(const m of[-1,1])at(0,0,m*k,m,1,()=>{L('M-4 10C-14 -40 -8 -96 -2 -112C26 -92 40 -48 34 10Z','#c9d6df');L('M4 14C46 60 62 120 58 190C56 214 26 212 24 190C24 140 14 90 -8 40Z',m<0?BLUE:'#345fae')});O(0,14,30,YEL);dot(-10,10,5);dot(10,10,5);f==='shock'?O(0,27,6,INK,{ns:1}):line('M-8 24h16',{w:.7})}
const CLAW='M-16 14C-14 -20 -4 -48 12 -66C22 -40 20 -8 16 14Z',claw=(x,y,r,cut)=>at(x,y,r,1,1,()=>L(cut?'M-17 14C-20 -26 20 -26 17 14Z':CLAW,'#fff'));
/* tip at 0,0, stick goes down. y = how yellow, a..b = the red part */
function swab(y,a,b,f){L(`M-11 60H11V400H-11Z`,'#fff',{w:.9});if(b)F(`M-11 ${R0(a)}H11V${R0(b)}H-11Z`,RED),line(`M-14 ${R0(a)}h28M-14 ${R0(b)}h28`,{w:.8});
 L('M0 0C34 0 40 32 36 62C32 92 22 104 0 104C-22 104 -32 92 -36 62C-40 32 -34 0 0 0Z',y>.05?`rgb(${R0(255-20*y)},${R0(255-68*y)},${R0(255-185*y)})`:'#fff');
 thin(.8,()=>{if(f==='sick')L('M-24 34l14 8l-14 8M24 34l-14 8l14 8M-12 70q6 -8 12 0t12 0');else if(f==='shock'){dot(-13,44,5);dot(13,44,5);O(0,68,7,WINE)}else{dot(-13,44,5);dot(13,44,5);line('M-9 66h18')}})}
/* everything that was brushed off. it is asleep too */
function ball(r){const p=[];for(let i=0;i<46;i++){const a=i/46*6.2832,q=r*(1+(i%2?.14:-.05)+.09*hash(i,5));p.push([Math.cos(a)*q,Math.sin(a)*q*.92])}furFill(p,CREAM,.9);if(r>34)at(0,0,0,r/78,r/78,()=>thin(.85,()=>line('M-34 -8q10 8 20 0M14 -8q10 8 20 0M-8 18h16')))}
const puffs=()=>line('M-16 6q-2 -18 12 -18q12 0 10 12q-2 10 -12 8M8 10q14 0 14 -14',{w:.8});
/* what a paw leaves on the glass */
const print=(x,y,r,z)=>{g.save();g.globalAlpha=.8;at(x,y,r,z,z,()=>{F('M0 -46C44 -46 78 -8 70 32C62 66 28 52 0 52S-62 66 -70 32C-78 -8 -44 -46 0 -46Z',PINK);for(const[a,b,c]of[[-86,-46,-.4],[-34,-94,-.12],[34,-94,.12],[86,-46,.4]])at(a,b,c,1,1,()=>O(0,0,25,PINK,{ns:1,ry:32}))});g.restore()};
const spark=(x,y,z)=>at(x,y,0,z,z,()=>L('M0 -50C6 -14 14 -6 50 0C14 6 6 14 0 50C-6 14 -14 6 -50 0C-14 -6 -6 -14 0 -50Z','#fff'));

/* ---------- the ear, near. (0,0) = the hole, y = outwards along the swab ---------- */
function earHole(black,clean){const c=black?'#4b4038':'#e6cfae';O(0,0,40,c,{w:.8,ry:30});O(0,0,25,INK,{ns:1,ry:17});
 [[-46,8,13],[42,12,12],[-30,30,10],[26,34,13],[-2,40,9],[50,-12,9],[-50,-16,10],[8,-32,10]].forEach(([x,y,r],i,a)=>{if(i<Math.round((1-clean)*a.length))O(x,y,r,WAX,{w:.7})})}

/* ---------- whole pictures, 670 x 1110 as they were approved ---------- */
/* the punch. k = how near the paw is */
function punchPic(K,k,sh){at(330,480,0,1.2,1.2,()=>at(-805,-640,0,1,1,()=>drawCat(K)));
 if(k<.05)return;if(k<1.2)line('M56 560C26 620 26 690 50 750M612 560C642 620 642 690 618 750',{c:'#fff',w:1.4});
 at(330+sh,mix(760,830,cl(k)),0,k,k,()=>at(-330,-830,0,1,1,()=>{L('M330 560C500 560 590 680 580 820C570 980 460 1060 330 1060C190 1060 90 980 80 820C70 680 170 560 330 560Z',CREAM);
  at(330,840,0,1,1,()=>{L('M0 -61C70 -61 127 -5 113 56C99 113 47 89 0 89S-99 113 -113 56C-127 -5 -70 -61 0 -61Z',PINK);for(const[a,b,c]of[[-150,-80,-.4],[-59,-164,-.12],[59,-164,.12],[150,-80,.4]])at(a,b,c,1,1,()=>L('M0 -54C24 -54 42 -30 42 0C42 30 24 54 0 54C-24 54 -42 30 -42 0C-42 -30 -24 -54 0 -54Z',PINK))})}))}
/* sitting down on the owner, tool in the mouth. sw = tail, tool = which one she took */
function rumpPic(sw,tool,b,sq){const W=(x,y)=>{const u=cl((y-420)/500);WX=x+(x-330)*.07*sq*u;WY=y+(y<900?26*sq*(1-u):0)},Q={warp:W};
 L('M186 172L200 56L276 142Q330 130 396 142L464 52L484 186C530 232 536 290 516 344C650 410 762 570 770 800C780 1020 600 1160 330 1160S-120 1020 -110 800C-102 570 10 410 144 344C124 290 130 232 176 186C182 182 186 178 186 172Z',CREAM,Q);
 F('M396 142L464 52L484 186C446 200 408 186 396 142Z',INK,W);
 at(356,258+26*sq,.04,.9,.95,()=>{lid(-62,35,-7,4,.1,.36,b);lid(66,35,-7,4,.1,.36,b);F('M-13 -7h30l-15 17Z',INK);line('M156 -13l46 -10M157 15l46 6M-172 -11l-40 -8M-172 16l-40 8');
  if(tool===0)at(4,60,1.57,.66,.66,comb);else if(tool===1)at(30,62,1.57,.72,.72,()=>clip(.12));else at(-120,62,-1.57,.75,.75,()=>swab(.8,0,0,'sick'));line('M-46 38Q2 58 48 38')});
 line('M150 420q-34 22 -56 54M512 420q34 22 56 54',{...Q,w:.8});line('M36 1010C10 860 90 760 210 770M624 1010C650 860 570 760 450 770',Q);
 soft([330,850,300-20*sw,720,420+30*sw,680-20*sw,520+50*sw,590-40*sw],56,38);line('M318 906l24 26M342 906l-24 26');
 for(const m of[-1,1])at(330,0,0,m,1,()=>{L('M96 1130C84 1010 140 950 206 960C276 970 306 1050 280 1140Z',CREAM);pads(190,1062,.12,1.5)})}
/* clean, shining, offended */
function shinePic(K,t){at(330,600,0,1.2,1.2,()=>at(-805,-640,0,1,1,()=>drawCat(K)));
 ['M98 740C88 780 86 810 90 842','M130 728C122 766 120 792 122 818','M560 732C570 770 572 800 568 834'].forEach((d,i)=>line(d,{c:'#fff',w:1.7*(.75+.25*Math.sin(t*3+i))}));
 [[90,300,1.15],[590,240,1.35],[618,440,.7],[52,470,.7],[440,1000,1],[130,1010,.75]].forEach(([x,y,z],i)=>{const q=cl((t-.15-i*.12)*5)*(.72+.28*Math.sin(t*3.4+i*1.9));if(q>.05)spark(x,y,z*q)})}
