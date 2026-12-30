/* pretty things use their own dice, so they can never change the rules */
let vs_=7;const vr=()=>{vs_=Math.imul(vs_^vs_>>>15,1|vs_)+0x6D2B79F5|0;return((vs_^vs_>>>14)>>>0)/4294967296};
/* ---------- the cat ---------- */
const CS=1.15;
/* three bodies made of the same 12 bends, so one can melt into another. extras: nose, belly button, tail (4) */
function body(d,ox,oy,split,ex,z=CS){let s=cubics(d)[0].s.map(q=>q.slice(0,8));
 for(const[i,n]of split){const q=s[i],out=[];let r=q;for(let k=n;k>1;k--){const t=1/k,m=(a,b)=>mix(a,b,t),A=[m(r[0],r[2]),m(r[1],r[3])],B=[m(r[2],r[4]),m(r[3],r[5])],C=[m(r[4],r[6]),m(r[5],r[7])],D=[m(A[0],B[0]),m(A[1],B[1])],E=[m(B[0],C[0]),m(B[1],C[1])],P=[m(D[0],E[0]),m(D[1],E[1])];out.push([r[0],r[1],...A,...D,...P]);r=[...P,...E,...C,r[6],r[7]]}out.push(r);s.splice(i,1,...out)}
 const p=[s[0][0],s[0][1]];for(const q of s)p.push(...q.slice(2));p.push(...ex);return p.map((v,i)=>i%2?oy+z*v:ox+z*v)}
const Z={sit:1.23,loaf:1.12,back:1.2,sleep:1.15},SP=[[5,4],[10,2]];
/* the approved drawing: sulky sitting, bread bun, turned away */
const POSE={
 sit:body('M280 286L272 140L340 196C370 188 402 188 430 195L500 136L496 284C572 326 606 408 574 500L232 500C196 400 226 322 280 286',314,245,SP,[388,307,410,443, 540,470,622,486,632,430,590,410],Z.sit),
 loaf:body('M194 246L196 140L262 198C296 190 330 190 362 197L430 136L434 246C540 264 610 356 552 498L66 498C14 350 104 268 194 246',476,302,SP,[311,325,311,440, 480,470,500,470,500,470,480,470],Z.loaf),
 back:body('M156 268L150 120L220 180C252 172 284 172 312 178L382 116L380 266C446 302 476 396 440 500L96 500C60 392 96 300 156 268',488,260,SP,[268,285,268,470, 420,480,640,506,392,372,503,328],Z.back),
 sleep:body('M22 120L14 30L82 72Q116 60 150 66L204 4L230 84C320 36 460 76 488 180C494 220 476 240 440 242C400 246 410 292 340 296C260 300 260 246 210 242L50 242C-2 228-8 164 22 120',548,582,[[10,2]],[122,161,350,205, 440,214,530,196,522,290,486,322],Z.sleep)};
for(const k in POSE)if(POSE[k].length!==86)throw new Error('pose '+k+' '+POSE[k].length);
const HEADW=i=>i<=15||i===36||i===37?1:i===16||i===35?.6:i===17||i===34?.3:0;
/* fat cheeks: only the outline round the face goes sideways. the nose, the belly and the paw stay where they were */
const cheeks=(p,a,b)=>{const nx=p[74],ny=p[75];for(let i=0;i<37;i++){const y=p[i*2+1]-ny;p[i*2]=nx+(p[i*2]-nx)*(1+a*Math.exp(-Math.pow((y+5)/75,2))+b*HEADW(i))}};
cheeks(POSE.sit,.2,.1);cheeks(POSE.loaf,.1,.07);cheeks(POSE.back,.17,.1);
function mkCat(pose){const p=POSE[pose];return{pose,p:Float64Array.from(p),v:new Float64Array(86),hx:0,hy:0,ha:0,vhx:0,vhy:0,vha:0,sq:0,vsq:0,jig:0,vjig:0,el:0,er:0,elT:2,erT:3,gx:0,gy:0,blink:0,blT:2,zip:0,tail:0,arm:0,fur:0,ox:0,vox:0,face:'mad',mood:0,pf:0,pt:0,ph:vr()*6,lick:0}}
const spring=(o,k,to,st,da,h)=>{const v='v'+k;o[v]+=((to-o[k])*st-o[v]*da)*h;o[k]+=o[v]*h};
/* i: pose, face, tx ty (what she looks at), arm 0..1, hx hy (where the paw goes), push (effort) */
function stepCat(K,dt,i){if(i.pose!==K.pose){K.was=K.pose;K.pose=i.pose;K.pt=0;K.zip=i.pose==='loaf'?.16:.1;K.vsq+=i.pose==='loaf'?-7:5;K.dir=i.pose==='sit'?-1:1}
 K.pt+=dt;K.zip-=dt;K.face=i.face;K.arm=i.arm||0;K.tx=i.hx;K.ty=i.hy;K.push=i.push||0;K.ph+=dt;K.pf=i.pads||0;K.lick=i.lick||0;
 const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n,to=POSE[K.pose],slow=i.slow?.22:1;
 for(let s=0;s<n;s++){for(let k=0;k<86;k++){const hd=HEADW(k>>1),st=(k>=78?260:hd?2100:1300)*slow,da=(k>=78?17:hd?64:46)*Math.sqrt(slow);K.v[k]+=((to[k]-K.p[k])*st-K.v[k]*da)*h;K.p[k]+=K.v[k]*h}
  spring(K,'hx',i.lx||0,170,17,h);spring(K,'hy',i.ly||0,170,17,h);spring(K,'ha',i.la||0,150,15,h);spring(K,'sq',i.sq||0,330,17,h);spring(K,'jig',(i.push||0)*-9,240,9,h);spring(K,'ox',i.ox===undefined?K.ox:i.ox,130,20,h)}
 const nx=K.p[74]+K.hx+K.ox,ny=K.p[75]+K.hy,ax=cl((i.tx-nx)/260,-1,1),ay=cl((i.ty-ny)/260,-1,1),q=Math.min(1,dt*14);K.gx+=(ax-K.gx)*q;K.gy+=(ay-K.gy)*q;
 /* nothing to look at: a glance to the side, never straight ahead */if(Math.abs(K.gx)>.3)K.side=K.gx<0?-1:1;{const s=K.side||1,w=s*Math.max(.75,s*K.gx);K.ex=K.ex===undefined?w:K.ex+(w-K.ex)*Math.min(1,dt*22)}
 K.blT-=dt;if(K.blT<0){K.blink=.13;K.blT=vr()<.2?.24:1.6+vr()*3}K.blink-=dt;
 K.elT-=dt;if(K.elT<0){K.el=1;K.elT=2+vr()*4}K.erT-=dt;if(K.erT<0){K.er=1;K.erT=2+vr()*5}K.el*=Math.exp(-dt*7);K.er*=Math.exp(-dt*7)}
const earFlick=(K,s)=>{K[s]=1;K[s+'T']=2.5};
/* where a body point really is right now */
function catPt(K,i,o){let x=K.p[i*2],y=K.p[i*2+1];const w=HEADW(i),nx=K.p[74],ny=K.p[75]+70;
 if(w){const a=K.ha*w,c=Math.cos(a),s=Math.sin(a),dx=x-nx,dy=y-ny;x=nx+dx*c-dy*s+K.hx*w;y=ny+dx*s+dy*c+K.hy*w}
 const f=K.el*Math.cos(K.el*16),r=K.er*Math.cos(K.er*16);if(i>0&&i<6){const q=[0,.33,.67,1,.67,.33][i];x-=13*f*q;y+=20*f*q}if(i>9&&i<15){const q=[.33,.67,1,.67,.33][i-10];x+=13*r*q;y+=20*r*q}
 const cx=K.pose==='sleep'?850:810,by=860,slp=K.pose==='sleep',br=Math.sin(K.ph*(slp?1.7:2.4)),up=(by-y);let bell=w<1?Math.max(0,Math.sin(cl((up+30)/330)*3.1416))*(1-w):0;
 x+=(x-cx)*bell*(.014*br*(slp?1.5:1)-K.sq*.12)+K.jig*bell;y-=up*(.012*br*(slp?2.2:1)*(w?.8:1)+K.sq*.16);if(up<0&&slp)y+=br*2;
 o[0]=x+K.ox;o[1]=y-Math.max(0,Math.sin(K.ox*.1))*Math.min(5,Math.abs(K.vox)*.05)*(up>40?1:0)}
/* wet or drying: the whole outline goes through the bristles */
function furBody(K){const P=CP,o=[];for(let s=0;s<12;s++){const a=P[s*3],b=P[s*3+1],c=P[s*3+2],d=P[s*3+3];for(let k=0;k<12;k++)o.push([bez(a[0],b[0],c[0],d[0],k/12),bez(a[1],b[1],c[1],d[1],k/12)])}
 const ey=Math.max(P[0][1],P[15][1])-40,m=K.fur>.6?20:17;return bristle(o,m,(x,y)=>y>846?0:K.fur*(y<ey?16:46)*Math.min(1,(858-y)/60))}
const CP=Array.from({length:43},()=>[0,0]);
function outline(K){const P=CP;g.beginPath();g.moveTo(P[0][0],P[0][1]);let n=0;for(let s=0;s<12;s++){const a=P[s*3],b=P[s*3+1],c=P[s*3+2],d=P[s*3+3],line=s<5&&s!==2,m=line?14:s===9?26:16;
  for(let k=1;k<=m;k++){n++;const t=k/m,e=s===11&&k>m-5?(m-k)/5:1;g.lineTo(bez(a[0],b[0],c[0],d[0],t)+(4*n1(n*.13,51)+1.6*n1(n*.45,61+BF))*e,bez(a[1],b[1],c[1],d[1],t)+(4*n1(n*.13,52)+1.6*n1(n*.45,71+BF))*e)}}g.closePath()}
/* the face lives around the nose; sizes are those of the approved drawing */
function eyeW(x,y,r,K){O(x,y,r,'#fff');O(x+K.gx*r*.56,y+K.gy*r*.5,r*.3,INK,{ns:1})}
/* heavy lid, black half pupil hanging under it. tilt = how cross */
function sulk(K,tilt,ex){const b=K.blink>0;for(const e of[-1,1])at(e*ex,-34,0,1,1,()=>{const y=x=>e*x*-tilt;if(b)L(`M-29 ${Math.round(y(-29)+7)}L29 ${Math.round(y(29)+7)}`);else{const px=K.gx*9,r=15;g.beginPath();g.moveTo(px-r,y(px-r));g.lineTo(px+r,y(px+r));for(let k=0;k<=10;k++){const a=k/10*Math.PI,x=px+Math.cos(a)*r*1.05;g.lineTo(x,y(x)+3+Math.sin(a)*(20+cl(K.gy,-.5,1)*3))}g.closePath();g.fillStyle=INK;g.fill()}
 L(`M-29 ${Math.round(y(-29))}L29 ${Math.round(y(29))}`)})}
/* her new eyes: white ball, a flat heavy lid half way down. the ball is cut off, so the lid never hides the black ear. d = where the lid hangs */
function lids(K,d){const r=36,b=K.blink>0,gx=(K.ex===undefined?1:K.ex)*.42*r,gy=cl(.16+K.gy*.2,.02,.36)*r+Math.max(0,d+4);for(const e of[-1,1])at(e*71,-32,0,1,1,()=>{if(b){L('M-37 4H37');return}
 const h=Math.sqrt(r*r-d*d)+3;g.save();g.beginPath();g.rect(-90,d,180,100);g.clip();O(0,0,r,'#fff');O(gx,gy,r*.3,INK,{ns:1});g.restore();at(0,d,0,1,1,()=>L(`M${-Math.round(h)} 0H${Math.round(h)}`))})}
function face(K,o){const f=K.face,b=K.blink>0,wh=Math.sin(K.ph*2.4+.6)*3-(K.push?4:0),wx=o.wx,W=(x,y)=>{const q=(Math.abs(x)-137)/46;WX=x+(x<0?1:-1)*(137-(x>0&&o.wr||wx));WY=y+q*wh};
 L('M-137 -11l-47-8M-137 16l-48 8M137 -13l46-10M138 15l46 6',null,{warp:W});
 F('M-15 -7h30l-15 17Z',INK);
 if(f==='mad')lids(K,-8),L('M-24 38h48');
 else if(f==='push'){lids(K,-1+Math.sin(T*33)*1.6);L('M-24 38h48')}
 else if(f==='sulk'){sulk(K,.275,53);L('M-26 33q26-13 52 0')}
 else if(f==='held'){for(const e of[-1,1])if(b)L(`M${e*71-34} -26h68`);else{O(e*71,-28,35,'#fff');O(e*71,-28,9,INK,{ns:1})}L('M-24 40h48')}
 else if(f==='shut')L('M-72 -29q23 17 46 0M24 -31q23 17 46 0M-24 27q24-5 48 1');
 else if(f==='lick'){L('M-105 -30q31 19 62 0');if(b)L('M40 -30h62');else eyeW(71,-33,34,K);const q=.5+.5*Math.sin(K.lick*9);F(`M-23 26q22 12 46 0q2 ${20+Math.round(q*12)}-20 ${24+Math.round(q*12)}C-14 ${50+Math.round(q*12)}-23 42-23 26Z`,RED);L(`M-27 25q26 14 54 0M-21 29C-19 ${54+Math.round(q*12)} 21 ${54+Math.round(q*12)} 23 29`,null,{w:.85})}
 else if(f==='yawn'){const q=o.y;L('M-100 -50l46 17l-46 17M100 -50l-46 17l46 17');if(q>.12)at(0,30,0,.5+.5*q,q,()=>{L('M-56 6C-56 -14 56 -14 56 6C62 74 34 102 0 102S-62 74-56 6Z',WINE);F('M-34 -4l11 23 12-24ZM10 -5l12 25 12-24Z','#fff')});else L('M-22 36h44')}
 else{if(b)L('M-102 -33h62M40 -33h62');else{eyeW(-71,-33,34,K);eyeW(71,-33,34,K)}
  if(f==='flat')L('M-28 38h56');else if(f==='up')L('M-14 38h30');else{const p=1+.25*Math.sin(K.ph*11);O(16,38,8*p,INK,{ry:10*p})}}
}
/* the reaching arm: shoulder, elbow, wrist, paw with toes; pads show when the paw is up */
function arm(K,a){const hx=K.tx,hy=K.ty,sx=Math.max(CP[37][0]-78,hx+128),sy=CP[37][1]+118+K.push*3,dx=hx-sx,dy=hy-sy;
 limb([sx,sy,sx+dx*.35,sy+dy*.3-4,sx+dx*.7,sy+dy*.75+(K.pf>.3?26:5),hx,hy],u=>mix(33,39,cl(u*1.3)),CREAM);
 at(hx,hy,Math.atan2(dy*.25-(K.pf>.3?0:5),dx*.3),1,1,()=>paw(K.pf))}
function paw(p){if(p>.3){O(-4,0,14*p,PINK,{ns:1,ry:16*p});for(const[x,y]of[[14,-23],[25,-9],[25,8],[14,22]])O(x,y,6.4*p,PINK,{ns:1})}else L('M40 -11l-23 -3M41 11l-24 2')}
function drawCat(K,o){o=o||{};for(let i=0;i<43;i++)catPt(K,i,CP[i]);const P=CP,p=K.pose,sit=p==='sit',loaf=p==='loaf',slp=p==='sleep',bk=p==='back',z=Z[p];
 /* tail with a mind of its own (tucked away while she is a bun) */
 const m=Math.sin(K.ph*(slp?1.1:2.1)),m2=Math.sin(K.ph*(slp?1.1:2.1)-1),fl=Math.max(0,Math.sin(K.ph*.83+2)-.7)*3.3*Math.sin(K.ph*15),k=(K.push?1.6:1)*(loaf?0:bk?1.5:1);
 limb([P[39][0],P[39][1],P[40][0]+m*8*k,P[40][1]+(slp?m*5:0),P[41][0]+m2*15*k,P[41][1]+(slp?0:m*6*k),P[42][0]+m2*18*k+fl*9*k,P[42][1]+m2*(slp?5:-9)*k-fl*7*k],u=>(bk?20:mix(20,17,u))+(K.fur>.04?K.fur*(4+13*(Math.round(u*26)%2)):0),CREAM);
 const base=859,FU=K.fur>.04?furBody(K):0,line=()=>FU?poly(FU):outline(K);paint(line,CREAM);
 /* the black ear: on her other side when she turns round */
 const e=bk?[6,3,0]:[9,12,15],A=P[e[0]],B=P[e[1]],C=P[e[2]];const ear=()=>{g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);const d=bk?.2:.27,cx=mix(B[0],C[0],1-d),cy=mix(B[1],C[1],1-d),s=bk?-1:1;if(bk||sit||loaf){g.lineTo(cx,cy);g.bezierCurveTo(cx-42*z*s,cy+8*z,A[0]+6*s,A[1]+44*z,A[0],A[1])}else{g.lineTo(C[0],C[1]);g.bezierCurveTo(C[0]-26,C[1]+7,C[0]-62,C[1]-2,A[0],A[1])}g.closePath()};ear();g.fillStyle=INK;g.fill();
 ink(line);
 if(bk){at(P[37][0],P[37][1],0,z,z,()=>{L('M-176 -33l-46-10M-178 1l-46 8M176 -33l44-12M178 -1l46 8')});at(P[38][0],P[38][1],0,z,z,()=>L('M-10 0q10 12 20 0'));return}
 if(!loaf)at(P[38][0],P[38][1],0,1,1,()=>L('M0 -8v16'));
 if(sit)for(const x of[332,470])at(314+x*z+K.ox,base,0,z,z*(1-K.sq*.2),()=>L('M-32 0C-34 -43 34 -43 32 0',CREAM,{off:0}));
 {const q=z*(slp?1:1);at(P[37][0],P[37][1],K.ha,q,q*(1-K.sq*.08),()=>face(K,{y:o.y,wx:sit?158:loaf?158:112}))}
 if(loaf&&K.face==='lick'){const q=Math.sin(K.lick*9)*7;at(P[37][0],P[37][1]+K.sq*20,0,z,z,()=>L('M69 173C75 95 61 55 27 49C-15 43-27 87 1 99C19 105 11 137 9 173M-5 60l12 11M19 52l5 14',CREAM,{off:.4,warp:(x,y)=>{const u=cl((173-y)/110);WX=x-q*.35*u;WY=y+q*u}}))}
 if(K.arm>.05&&sit)arm(K);
 if(K.zip>0&&K.was){const q=K.zip/.16,s=K.dir;g.globalAlpha=cl(q*1.6);at(810+K.ox+s*-270,700,0,s,1,()=>{L('M-90 -90h110M-120 -20h96M-80 60h120')});g.globalAlpha=1}}
/* held up in the air: cats are liquid. everything runs down into the belly. ears at y 76, toes at LONG, middle is x 269 */
const LONG=1078;
function longCat(K,sw,st,wig){const s1=1+(st-1)*.6,bob=Math.sin(T*2.6+1)*.022*(1+wig*.4),W=(x,y)=>{const u=Math.max(0,(y-320)/740),b=cl((y-520)/360);/* slim body, fat cheeks */const q=sm(cl((y-318)/212)),k=1-.27*q+.27*Math.exp(-Math.pow((y-250)/62,2))+.07*cl((330-y)/60);WX=269+(x-269)*k+sw*(120*u*u+24*u)+(x-269)*bob*b;WY=y<320?y:320+(y-320)*s1},W2=ph=>(x,y)=>{const u=Math.max(0,(y-1000)/70);W(x+Math.sin(T*5.2+ph)*7*u*wig,y)};
 const tx=Math.sin(T*2.6)*14;L('M424 868C500 900 536 966 510 1030C500 1056 464 1048 470 1022C482 984 462 958 410 948Z',CREAM,{warp:(x,y)=>{const u=Math.max(0,(y-890)/140);W(x+tx*u+24*sw*u,y)}});
 /* short fat feet */
 for(const s of[-1,1]){const w=W2(s),m=(x,y)=>{w(269+s*68,y);WX+=s*(x-81)};L('M30 960C24 1010 20 1036 34 1056C52 1078 112 1078 128 1054C140 1032 134 1000 132 960Z',CREAM,{warp:m});L('M64 1050v18M96 1050v18',null,{warp:m,w:.85})}
 /* the hands squeeze the armpits (y 334), so she comes out above and below them */
 const LB='M136 196L148 76L224 138Q269 130 314 138L390 76L402 196C414 238 402 266 378 284C416 274 430 306 392 332C374 346 376 372 396 386C434 394 446 424 444 474C440 556 440 610 456 690C474 776 496 838 484 904C468 992 390 1014 269 1014S70 992 54 904C42 838 64 776 82 690C98 610 98 556 94 474C92 424 104 394 142 386C162 372 164 346 146 332C108 306 122 274 160 284C136 266 124 238 136 196Z';if(K.fur>.1)furFill(bristle(flatDots(LB,W),19,()=>K.fur*44),CREAM);else L(LB,CREAM,{warp:W});
 F('M314 138L390 76L402 196C370 200 336 182 314 138Z',INK,W);L('M269 872v16',null,{warp:W});L('M104 938q34 34 82 42M434 938q-34 34-82 42',null,{warp:W,w:.8});
 at(269,240,0,1.06,1.06,()=>face(K,{wx:160}))}
/* the big face of the first picture. e: 0 shut, .5 = heavy lid half way. px = where she glances. middle is x 303 */
function bigFace(e,o){const w=1.3,fl=o.ear*Math.cos(o.ear*16),br=o.br,W=(x,y)=>{WX=x;WY=y;if(y<200){const q=cl((200-y)/110);if(x<210){WX-=15*fl*q;WY+=22*fl*q}else if(x>400){WX+=15*(o.er||0)*q;WY+=22*(o.er||0)*q}}if(y>500)WX+=(x-303)*.02*br*cl((y-500)/300);else WY-=(560-y)*.009*br},Q={warp:W,w};
 L('M-60 2400C-60 1500 84 860 62 640C48 500 56 390 74 296L92 92L212 202C272 190 342 190 398 200L512 84L528 296C550 400 556 520 548 640C530 860 660 1500 660 2400Z',CREAM,Q);
 F('M398 200L512 84L524 276C470 292 414 262 398 200Z',INK,W);
 L('M20 392l86 12M24 458l84-14M500 404l84-14M502 446l80 14',null,{w,warp:(x,y)=>{W(x,y);WY+=(x<110?110-x:x-500)*.05*Math.sin(T*2.4+.7)}});
 L('M140 352q48 26 98 0',null,Q);F('M272 398h48l-24 27Z',INK,W);L('M238 476h112',null,Q);if(o.crease)L('M300 800v18',null,Q);
 if(e<.1)L('M376 354q48 26 98 0',null,Q);
 else at(424,352,0,1,1,()=>{O(0,0,50,'#fff',{w});const y=mix(46,-46,cl(e));O(cl(o.px===undefined?-1:o.px,-1,1)*26,Math.max(16,y+18),14.5,INK,{ns:1});if(y<44){const d=`M-55 ${Math.round(y)}C-58 -68 58 -68 55 ${Math.round(y)}Z`;L(d,CREAM,{off:0,w})}})}

/* ---------- the three who start it. (0,0) = middle of the foot ---------- */
const mug=(o,s)=>{const f=o.face,gx=(o.gx||0)*11,gy=(o.gy||0)*11,b=o.blink;
 if(f==='sleep'){L('M-54 -140h34M20 -140h34M-16 -86h30');return}
 const r=f==='scream'?28:24;if(f==='laugh'&&o.ha>.5)L('M-56 -160l34 14l-34 14M62 -160l-34 14l34 14');else if(b)L('M-54 -148h44M16 -148h44');else{for(const x of[-32,38]){O(x,-150,r,'#fff');O(x+gx,-150+gy,f==='scream'?6:7.5,INK,{ns:1})}}
 if(f==='grin'||f==='laugh')L(o.up?'M-62 -196l46 12M68 -202l-44 16':'M-62 -188l46 13M68 -192l-44 17');
 if(f==='worry'||f==='peek')L('M-60 -182l38-10M66 -184l-38-10');
 if(f==='grin'){L('M-36 -96q42 26 80-6');L(o.tongue?'M-6 -84c-6 62 48 62 42-6Z':'M0 -84c-2 34 34 34 32-4Z',PINK)}
 else if(f==='laugh')at(6,-98,0,1,.7+.3*(o.ha||0),()=>{L('M-52 0L52 -8C54 56-36 68-52 0Z',WINE);F('M-22 34C-12 16 22 14 28 28C16 44-10 48-22 34Z',PINK)});
 else if(f==='worry')L('M-34 -78q11-15 22 0t22 0 22 0');
 else if(f==='peek')O(6,-80,9,WINE,{ry:9});
 else if(f==='scream'){O(6,-74,23,WINE,{ry:33});F('M-8 -56q14-14 28 0q-14 14-28 0Z',PINK)}
 else if(f==='smug')L('M-28 -86q30 18 60-10')};
function cup(o){const ln=o.lean||0,W=(x,y)=>{const u=-y/216;WX=x+ln*u*u*216+(o.belly||0)*Math.sin(cl(u)*3.14)*(x>0?1:-1);WY=y};
 L('M-96 -160c-62-10-62 100 6 92',null,{warp:W});L('M-106 -216H104L84 0H-84Z',RED,{warp:W});
 at(ln*110,0,0,1,1,()=>mug(o));
 if(o.steam)for(const i of[0,1]){const p=(T*.45+i*.5)%1,w=Math.sin(T*2+i*3)*7;g.globalAlpha=.7*Math.sin(p*3.14);L('M0 0c-14-14 14-24 0-40',null,{c:'#fff',w:.8,warp:(x,y)=>{WX=x-22+i*46+w*p;WY=y-232-p*34}});g.globalAlpha=1}}
function pencil(o){at(0,0,0,.8,.8,()=>{const ln=o.lean||0,a=o.arm||0,W=(x,y)=>{WX=x+ln*(-y/360)*(-y/360)*300;WY=y};
 L('M46 -100q44 20 22 54',null,{warp:(x,y)=>{W(x,y);WX+=(x-46)*.9;WY-=(x-46)*(.3+a*2.6)}});L('M-46 -100q-44 20-22 54',null,{warp:(x,y)=>{W(x,y);WX+=(x+46)*(.9+a*.3);WY+=(x+46)*(o.point?1.1:.3+a*2.6)}});
 L('M-46 -270L0 -362L46 -270V0H-46Z',YEL,{warp:W});L('M-46 -270L0 -362L46 -270Q24 -284 0 -268Q-24 -284-46 -270Z',CREAM,{warp:W});F('M-16 -330L0 -364L16 -330Z',INK,W);
 at(ln*110,0,0,1,1,()=>{const f=o.face;/* far away: a finer pen and more air between eyes and mouth, or it grows a moustache */if(o.small){thin(.46,()=>{L('M-31 -226l20 13-20 13M31 -226l-20 13 20 13');at(0,-172,0,1,.75+.25*(o.ha===undefined?1:o.ha),()=>L('M-29 0H29C31 58-31 58-29 0Z',RED))});return}if(f==='laugh'){L('M-32 -210l22 11-22 11M32 -210l-22 11 22 11');at(0,-158,0,1,o.ha===undefined?1:.55+.45*o.ha,()=>L('M-28 0H28C30 48-30 48-28 0Z',WINE))}
  else{for(const x of[-19,19]){if(o.blink)L(`M${x-12} -196h24`);else{O(x,-196,17,'#fff');O(x+(o.gx||0)*7,-196+(o.gy||0)*7,5.5,INK,{ns:1})}}if(f==='shock')O(0,-142,13,WINE,{ry:17});else L('M-18 -150q18 12 38-4')}})})}
/* rolling: seen from its end */
function ball(o){O(0,0,60,YEL);O(0,0,46,CREAM,{w:.55});at(0,0,0,1,1,()=>{const f=o.face;
 if(f==='dizzy')L('M-32 -22l16 9-16 9M32 -22l-16 9 16 9');else if(f==='shock'){O(-16,-14,13,'#fff',{w:.8});O(16,-14,13,'#fff',{w:.8});O(-16,-14,4.5,INK,{ns:1});O(16,-14,4.5,INK,{ns:1})}else{L('M-28 -14q8-9 16 0M12 -14q8-9 16 0')}
 O(0,3,6,INK,{ns:1});f==='tongue'?L('M-16 20q16 10 32 0M-4 24c0 20 18 20 16 0',PINK):O(0,25,f==='shock'?14:11,WINE,{ry:f==='shock'?16:9})})}
function cactus(o){const s=o.sway||0,aL=o.aL||0,aR=o.aR||0,W=(x,y)=>{const u=cl((-y-90)/300);WX=x+s*u*u*150;WY=y;if(x<-62){const q=cl((-62-x)/50);WY+=aL*q*70;WX+=aL*q*16}if(x>62){const q=cl((x-62)/50);WY+=aR*q*70;WX-=aR*q*16}if(o.shiver)WX+=Math.sin(T*70+y*.1)*2.4};
 L('M-32 -350l-10-22M0 -362v-26M32 -350l10-22M-116 -262l-14-14M116 -232l14-12',null,{warp:W});
 L('M-100 -180C-150 -180-154 -260-120 -264C-90 -264-102 -224-60 -228V-300C-60 -380 60 -380 60 -300V-190C100 -188 90 -234 120 -234C154 -230 150 -144 100 -142H60V-90H-60V-180Z',GREEN,{warp:W});
 if(!o.nopot){L('M-94 -104H94L72 0H-72Z',CLAY);if(!o.small)L('M-88 -72H88',null,{w:.8})}
 at(s*105,0,0,1,1,()=>{const f=o.face;
  if(f==='hit'||f==='shock'){for(const x of[-28,28]){O(x,-282,22,'#fff');O(x+(o.gx||0)*8,-282+(o.gy||0)*8,6,INK,{ns:1})}f==='shock'?O(0,-226,15,WINE,{ry:19}):L('M-30 -218q10-14 20 0t20 0 20 0')}
  else if(o.small){L('M-40 -290h28M12 -290h28M-22 -240q28 20 50-8')}
  else{const up=o.brow?-14:0;L(`M-46 ${-294+up}h36M10 -292h36`);if(o.blink)L('M-42 -280h28M14 -280h28');else{at(-28+(o.gx||0)*5,-288,0,1,1,()=>F('M-12 -2C-12 16 12 16 12 -2Z',INK));at(28+(o.gx||0)*5,-287,0,1,1,()=>F('M-12 -2C-12 16 12 16 12 -2Z',INK))}
   if(f==='laugh')at(0,-236,0,1,.5+.5*(o.ha||0),()=>L('M-34 0Q0 14 38 -10C38 34-20 42-34 0Z',WINE));else L('M-30 -232q36 26 66-14')}
  if(!o.small)L('M0 -152v12')})}

/* ---------- the human ---------- */
const HEADB='M192 300C184 190 230 144 300 144S416 190 408 300C408 380 360 420 300 420S192 380 192 300Z',HAIRF='M186 308C170 190 220 144 300 144S430 190 414 308C396 280 390 256 384 236C340 252 270 246 232 222C220 256 206 280 186 308Z';
/* o: mode back warn look panic, act type sip stretch, a = progress of the act, gx gy, blink, in = turning in */
function boss(o){const m=o.mode,ty=m==='back'&&o.act==='type'?Math.sin(T*21):0,st=o.act==='stretch'&&m==='back'?Math.sin(cl(o.a)*3.1416):0,q=sm(cl(st*1.5)),sip=o.act==='sip'&&m==='back'?sm(cl(Math.sin(cl(o.a)*3.1416)*2.2)):0,br=Math.sin(T*1.9)*2;
 const jit=m==='warn'?Math.sin(T*46)*.022:0,hr=jit+(m==='warn'?.09:0)-sip*.07+st*.05,hy=-q*16+br+(m==='warn'?-8:0)+ty*1.1;
 if(q>.03){for(const s of[-1,1])limb([300+s*118,560,300+s*(190+50*q),470-60*q,300+s*(150+70*q),440-280*q,300+s*(80+90*q),420-370*q],u=>mix(42,24,u),RED);for(const s of[-1,1])O(300+s*(82+90*q),406-372*q,30,SKIN)}
 L('M120 712C104 540 160 438 300 434C440 438 496 540 480 712Z',RED,{warp:(x,y)=>{WX=x+(x-300)*.006*br;WY=y+br*.6-(y<600?q*18:0)+(y<560?(x<250?ty*5:x>350?-ty*5:0):0)}});
 if(m!=='panic')L('M180 590q-8 50 0 105M420 590q8 50 0 105');
 if(sip>.02){limb([468,600,540,570,520,mix(600,430,sip),mix(470,424,sip),mix(560,378,sip)],u=>mix(42,24,u),RED)}
 at(300,430,hr,1,1,()=>at(-300,-430+hy,0,1,1,()=>{const bun=Math.sin(T*3)*2+(m==='warn'?Math.sin(T*46)*4:0)+(o.in||0)*26;
  O(192,338,22,SKIN);O(408,338,22,SKIN);
  if(m==='back'||m==='warn')F('M264 396h72v50q-36 22-72 0Z',SKIN);
  O(300+bun,106,46,HAIR);L('M344 82l26-18M262 78l-20-20',null,{warp:(x,y)=>{WX=x+bun;WY=y}});
  if(m==='back'||m==='warn'){L(HEADB,HAIR);L('M300 176v40M256 190q-14 30-10 60M344 190q14 30 10 60M262 412v24M338 412v24')}
  else{L('M196 300C196 420 240 452 300 452S404 420 404 300V240H196Z',SKIN);L(HAIRF,HAIR);const dx=(o.in||0)*60;
   at(dx,0,0,1,1,()=>{if(m==='look'){for(const x of[252,340]){O(x,318,34,'#fff');if(o.blink)L(`M${x-20} 320h40`);else O(x+(o.gx||0)*18,320+(o.gy||0)*17,8.5,INK,{ns:1})}L('M286 314h20');const b=o.brow||0;L('M226 270l44-6M318 252l46 8',null,{warp:(x,y)=>{WX=x;WY=y-(x>300?b*10:-b*4)}});L(o.brow>.5?'M274 406h46':'M276 404l44-8')}
   else{const j=Math.sin(T*38)*2;for(const x of[254,346]){O(x,306,36,'#fff');O(x+j+(o.gx||0)*12,308+(o.gy||0)*14,6.5,INK,{ns:1})}L('M291 302h18');O(300,404+j*.5,33,WINE,{ry:42});F('M280 424q20-16 40 0q-18 18-40 0Z',PINK)}})}}));
 if(m==='panic'){const j=Math.sin(T*38)*3;for(const s of[-1,1]){limb([300+s*150,690,300+s*216,630,300+s*190,520,300+s*122,430],u=>mix(48,30,u),RED);at(300+s*(112+j*.3),384+j,s*.12,s,1,()=>L('M-34 34C-40 0-34 -34-14 -46C2 -52 10 -34 4 -18C24 -26 30 -4 24 16C22 34 14 48 4 58C-10 62-26 54-34 34Z',SKIN))}}
 if(sip>.02)at(mix(470,414,sip),mix(560,346,sip)+hy,-sip*.42,1,1,()=>{L('M30 -20c40-4 40 50 2 46',null);L('M-34 -40H34L28 40H-28Z',BLUE);O(-24,16,17,SKIN)})}
const qmark=z=>L('M-32 -22c4-40 74-34 66 14c-6 30-34 30-34 52M0 72v2',null,{w:1.25});

/* ---------- the room ---------- */
const FISH='M-44 6q34-34 66 0q-32 34-66 0M22 6l22-20v40Z';
/* day: 0-2 night, 3 first light, 4 morning. on = the car is shouting */
function windowPane(x,y,s,day,on,parked){const am=day===4,dawn=day===3;at(x,y,0,1,1,()=>{F('M0 0H340V340H0Z',am?'#9fd4f0':dawn?'#f0a58c':'#2f4a86');g.save();g.beginPath();g.rect(-2,-2,343,343);g.clip();
  if(am)O(248,74,36,YEL);else if(dawn)O(262,196,40,YEL,{ns:1});else{const mt=(T*.004+.6)%1.3-.12,mx=mt*340,my=150-Math.sin(cl(mt)*3.14)*70;O(mx,my,42,CREAM,{ns:1});O(mx+12,my-8,9,'#e6d5b4',{ns:1});O(mx-14,my+12,6,'#e6d5b4',{ns:1});
  for(const[sx,sy,p]of[[40,40,0],[120,90,2],[210,36,4],[300,150,1]]){const z=2.5+1.6*Math.sin(T*1.3+p);O(sx,sy,z,CREAM,{ns:1})}}
  F('M-8 340V240H70V190H140V260H200V220H262V270H350V340Z',am?'#5f9fc4':dawn?'#8a5f86':'#20345f');
  /* neighbours: lights go on and off, one of them has a cat too */
  const W=[[86,212,0],[112,212,3],[86,244,7],[20,262,2],[46,262,5],[214,240,4],[238,240,1],[214,274,8],[290,288,6],[160,280,9]];for(const[a,b,k]of W){const lit=!am&&n1(T*.11+k*7.3,90+k)>(dawn?.35:-.1);g.fillStyle=lit?YEL:am?'#82b9d8':dawn?'#9d7097':'#2a437a';g.fillRect(a,b,17,19);if(k===4&&lit){g.fillStyle=INK;g.beginPath();g.moveTo(a+3,b+19);g.lineTo(a+3,b+7);g.lineTo(a+7,b+11);g.lineTo(a+10,b+11);g.lineTo(a+14,b+7);g.lineTo(a+14,b+19);g.fill()}}
  if(parked)at(236,334,0,.95,.95,()=>car(on));g.restore();L('M0 0H340V340H0ZM170 0V340M0 170H340');if(on)L('M140 270q-16 20 0 42M116 258q-26 32 0 66M332 270q16 20 0 42M356 258q26 32 0 66',null,{c:RED,w:1.1});L('M-26 352H366',null,{w:1.3})})}
function shelf(x,y){at(x,y,0,1,1,()=>{L('M32 -112H72V0H32Z',DEEP);L('M72 -134H114V0H72Z',CREAM);L('M114 -100H162V0H114Z',SEA);L('M44 -84h14M86 -100h14M86 -86h14');L('M0 0H420V24H0Z',SEA);L('M54 26v20M364 26v20')})}
function lamp(x,top,y){const s=Math.sin(T*.9)*.018;at(x,top,s,1,1,()=>{L(`M0 0V${Math.round(y-top)}`);at(0,y-top,0,1,1,()=>{O(0,62,20,CREAM);L('M-22 0H22L66 60H-66Z',DEEP)})})}
function deskBack(x,y,o){at(x,y,0,1,1,()=>{L('M40 30V260M640 30V260');
 L('M100 -240H550V-20H100Z',CREAM);
 /* she really is typing */
 const n=o.typed%9;g.save();g.beginPath();g.rect(106,-186,438,160);g.clip();for(let i=0;i<4;i++){const k=Math.floor(n)-3+i,yy=-164+i*38,lw=k<0?0:(i===3?n%1:1);if(lw<=0)continue;const a=40+((k*37+500)%5)*13,b=30+((k*23+500)%4)*16;L(`M136 ${yy}h${Math.max(1,Math.round(a*Math.min(1,lw*2)))}`);if(lw>.5)L(`M446 ${yy}h${Math.max(1,Math.round(b*(lw*2-1)))}`)}g.restore();
 L('M300 -20v14M260 -4h130');
 L('M0 0H680V32H0Z',SEA)})}
function chair(x,y){at(x,y,0,1,1,()=>{L('M182 180V262M82 282Q182 212 282 282');O(82,290,9,INK,{ns:1});O(282,290,9,INK,{ns:1});L('M16 0H348Q366 0 364 20L354 170Q352 188 334 188H30Q12 188 10 170L0 20Q-2 0 16 0Z',DEEP);L('M60 40h70',null,{w:.8})})}
/* the big desk in front: a top with two ends, four legs on the floor, air in between, one small drawer. r = its right end */
function desk(r,fl){r=Math.round(r);fl=Math.round(fl);const dh=Math.round(Math.min(136,(fl-912)*.55)),b=Math.round(Math.min(74,(fl-912)*.3));
 for(const x of[286,r-196])L(`M${x} 930H${x+34}V${fl-b}H${x+4}Z`,WOODD);
 L(`M196 908H${r-66}V944H196Z`,WOODD);
 L(`M${r-420} 908H${r-128}V${912+dh}H${r-420}Z`,DESKTOP);L(`M${r-398} 932H${r-150}V${892+dh}H${r-398}Z`,null,{w:.75});O(r-274,912+dh/2,13,CREAM);
 L(`M172 908H234L224 ${fl}H184Z`,DESKTOP);L(`M${r-104} 908H${r-42}L${r-54} ${fl}H${r-94}Z`,DESKTOP);
 L(`M130 860H${r}V912H130Z`,DESKTOP)}
function rug(r,fl){O((130+r)/2+40,fl-14,Math.min(430,(r-130)*.4),'#7ab5a4',{ns:1,ry:Math.min(46,(fl-912)*.2)})}
/* the only thing that lives on the desk */
function deskLamp(x){at(x,860,0,1,1,()=>{L('M-4 -14L34 -170L-30 -318',null,{w:1.5});O(34,-170,9,CREAM);at(-30,-318,.42,1,1,()=>{O(0,34,19,CREAM);L('M-20 -30H20L58 30H-58Z',SEA)});L('M-52 0C-50 -26 46 -26 48 0Z',SEA)})}
const DESKTOP='#d9a066',WOODD='#b97f45';
function scratch(i,a,b){if(a-b<6)return;const y=884+i*8,c='#8a5a2c';g.beginPath();for(const k of i===1?[0]:[0,1]){let x=a;g.moveTo(x,y+k*9);while(x>b){x=Math.max(b,x-13);g.lineTo(x,y+k*9+2.6*n1(x*.06,80+i*3+k))}}nib(i===1?.45:.6,c)}
const drop=()=>L('M0 0c-20 28-18 42 0 42s20-14 0-42Z','#9fd4f0');
const note=()=>{L('M14 0V-80l50-14v78');O(0,2,20,INK,{ns:1,ry:15});O(50,-14,20,INK,{ns:1,ry:15})};
const zee=()=>L('M-24 -26h50l-52 52h54');
const star=()=>L('M0-44L12-14L42-20L20 4L36 34L4 20L-20 42L-16 10L-44-4L-14-12Z',RED);
/* bubble: tail tip at 0,0. f = tail on the other side */
function bubble(f,ha){const m=(x,y)=>{WX=f?-x:x;WY=y};L('M-60 -180C-60 -222 330 -228 336 -174V-70C332 -26 170 -34 80 -32L0 0L0 -36C-48 -40-62 -52-60 -90Z','#fff',{warp:m});const s=f?-1:1;
 at(s*138,-126+ha*6,0,1,1,()=>{L('M-60 20C-66 -14-54 -22-54 -28L-54 -64L-16 -40Q2 -42 16 -40L54 -64L54 -26C56 -20 66 -12 62 20C56 62-54 62-60 20Z',CREAM);F('M14 -40L54 -66L56 -20Q30 -30 14 -40Z',INK);L('M-30 0q8 7 16 0M14 0q8 7 16 0M-14 26h28')});
 L('M-10 -166v52M-10 -84v2M286 -166v52M286 -84v2',null,{warp:m,w:1.15})}
/* finger: down 0..1 */
/* on a television there is no finger, only the round button of the remote */
function finger(d,z){if(TV){at(4,6,0,z||1,z||1,()=>{if(d>.02){g.globalAlpha=.25+.5*d;O(0,0,54+10*d,null);g.globalAlpha=1}at(0,d*4,0,1-d*.09,1-d*.09,()=>{O(0,0,50,'#fff');write('OK',0,0,.9,{mid:1,w:1.25,gap:12})})});return}at(0,0,0,z||1,z||1,()=>{if(d>.02){g.globalAlpha=.25+.5*d;O(-2,-28,24+16*d,null);g.globalAlpha=1}at(4,10-d*8,-.12,1,1-d*.08,()=>L('M-14 20V-34C-14 -52 12 -52 12 -34V-4C26 -10 34 -6 36 0C50 -4 58 4 58 16C58 48 50 70 40 82H-8C-20 62-40 46-46 30C-46 14-26 12-14 26Z','#fff'))})}
function sign(w,x,y,z,o){o=o||{};const t=wide(w,15),W=Math.round(t+172);at(x,y,0,z,z,()=>{L(`M${-W/2} -58H${W/2}V58H${-W/2}Z`,o.fill||CREAM);at(-W/2+50,-6,0,.74,.74,()=>finger(o.d||0));if(o.no)L(`M${-W/2+14} 44L${-W/2+88} -44`,null,{c:RED,w:1.7});write(w,-W/2+126,0,1,{w:1.15})})}
/* what is left on the floor. t = time since it landed, all by formula so it can stay there forever */
const hopTo=(t,x0,x1,h,d)=>{const u=cl(t/d),v=cl((t-d)/(d*.5)),m=mix(x0,x1,.8);return v<=0?[mix(x0,m,u),-h*4*u*(1-u),u*.8]:[mix(m,x1,v),-h*.8*v*(1-v),.8+.2*v]};
function rest(k,t,X,fl){const sh=()=>{};
 if(k===4){const b=t<.6?Math.abs(Math.cos(t*8))*Math.exp(-t*5)*60:0;at(X+140,fl+50-b,Math.sin(t*22)*Math.exp(-t*5)*.2,.95,.95,()=>key({face:t<.7?'shock':'smug',gx:.6,gy:-.7,squeak:Math.exp(-t*6)*.4,blink:t%3.4<.13}));return}
 if(k===0){let p=hopTo(t,X,X+410,150,.42);F('M-70 6C-60 -10 60 -12 96 2C110 14-50 20-70 6Z','#4b2c1b',(x,y)=>{const q=cl(t*3);WX=X+400+x*q*1.4;WY=fl+12+y*q});
  sh(p[0],40);at(p[0],fl+p[1]-26,p[2]*6.28+.3,1,1,()=>L('M-34 -10L30 -26L22 24L-22 28Z',RED));
  p=hopTo(t,X-20,X+520,210,.5);at(p[0],fl+p[1]-26,p[2]*12.4,1,1,()=>L('M20 -30c-54-8-54 76 0 66'));
  p=hopTo(t,X,X+290,120,.4);sh(p[0],80);const ha=t<1.7&&t>.6?Math.abs(Math.sin(t*14)):0;at(p[0],fl+p[1]-48-ha*5,p[2]*6.283-.1,1,1,()=>{L('M-88 -44L-40 -56L-12 -36L34 -62L82 -50L64 24L30 50L-14 34L-58 48L-78 20Z',RED);const b=(t%4.1)<.14||t<.6;for(const x of[-32,32]){if(b)L(`M${x-15} -14h30`);else{O(x,-14,19,'#fff');O(x+7,-17,6,INK,{ns:1})}}ha>.3?L('M-26 16Q4 22 30 12C26 38-18 42-26 16Z',WINE):L('M-22 20q24 13 46-5')})}
 if(k===1){/* lands on its nose: the point is in the floor, the rest stands on it. fy = the hole, z = small enough to stand under the desk */
  const p=hopTo(t,X,X+606,330,.55),fy=fl+40,z=cl((fy-882)/290,.6,.72),N=290*z,sink=34,in_=t>=.82,v=cl((t-.82)*20),w=Math.sin((t-.82)*42)*Math.exp(-(t-.82)*3.4)*.2*v+.05,o={face:t<1.05?'shock':'grin2',gx:-.6,gy:.3,blink:t>1.1&&t%3.3<.14,arm:t<1?1:0};
  if(!in_)at(p[0],fy+p[1]-N/2+sink,p[2]*15.708,z,z,()=>at(0,145,0,1,1,()=>pencil(o)));
  else{O(p[0],fy,30,'#3f7a69',{ns:1,ry:8});g.save();g.beginPath();g.rect(p[0]-400,fy-900,800,902);g.clip();at(p[0],fy,w,1,1,()=>at(0,sink-N,Math.PI,z,z,()=>pencil(o)));g.restore();
   F('M-52 6L-34 -12L-24 -1L-12 -9L0 2L14 -10L24 0L38 -14L50 5L22 11L-20 12Z','#3f7a69',(x,y)=>{WX=p[0]+x;WY=fy+4+y});L('M-44 10l-26 8M42 10l28 6M6 14l4 12',null,{w:.6,warp:(x,y)=>{WX=p[0]+x;WY=fy+y}})}}
 if(k===2){const q=cl(t/.12),bo=t<.5?Math.abs(Math.cos(t*9))*Math.exp(-t*5)*40:0;for(const[a,b,h,s]of[[-52,-1,90,1],[170,1,120,-1]]){const p=hopTo(t,X,X+a*1,h,.4);at(p[0],fl+p[1]-22,p[2]*6.283*s,1,1,()=>L('M-34 -26L26 -30L34 4L10 28L-26 24Z',CLAY))}
  F('M-120 6C-90 -46-40 -52 0 -52C50 -52 96 -40 126 6Z','#5b3a22',(x,y)=>{WX=X+50+x*q;WY=fl+8+y*q});const ha=t>.7&&t<2?Math.abs(Math.sin(t*9)):0;at(X+50,fl+44-bo,Math.sin(t*20)*Math.exp(-t*4)*.12+.06,.8,.8*(1-Math.exp(-t*9)*.3),()=>cactus({nopot:1,face:t<.6?'hit':ha>.2?'laugh':'smug',ha,aL:-.3-ha*.5,aR:.5,gx:.6,blink:t%3.7<.13}));F('M-110 14C-60 -24 70 -24 116 14Z','#5b3a22',(x,y)=>{WX=X+50+x*q;WY=fl+6+y})}}

/* ================= HOME: everything new in episode 1 ================= */
const WATER='#9fd4f0',WATER2='#6fb6e0',GLASS='#dcefee';
/* path text -> plain list of dots (first piece only) */
/* small things get a thinner pen, or they drown in ink */
const thin=(q,fn)=>{const w=LW;LW*=q;fn();LW=w};
const flatDots=(d,warp)=>{const p=dots(d)[0].v[BF],o=[];for(let i=0;i<p.length;i+=2){if(warp){warp(p[i],p[i+1]);o.push([WX,WY])}else o.push([p[i],p[i+1]])}return o};
const poly=(p,open)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));if(!open)g.closePath()};
/* wet fur standing up: walk along the outline, every other dot jumps outward. amp(x,y) = how far */
function bristle(p,st,amp){const step0=typeof st==='function'?st:()=>st;let step=step0(p[0][1]);let A=0;const n=p.length;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1]}const s=A>0?1:-1,o=[];let left=0,k=0;
 for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<.01)continue;step=step0(a[1]);let u=left;while(u<l){const x=a[0]+dx*u/l,y=a[1]+dy*u/l,h=amp(x,y);if(h<=0)o.push([x,y]);else{const q=k%2?h*(.72+.42*hash(k,77)):-h*.1;o.push([x+dy/l*s*q+dx/l*h*.16*hash(k,78),y-dx/l*s*q+dy/l*h*.16*hash(k,79)])}k++;u+=step*(1+.22*hash(k,80))}left=u-l}
 return o}
const furFill=(p,fill,w)=>{paint(()=>poly(p),fill,w);poly(p);nib(w)};
/* the big face, soaked. a: 0 flat, 1 every hair up. She does not mind. Or she does. Nobody can tell */
function furFace(e,a,o){const br=0,body='M-60 2400C-60 1500 84 860 62 640C48 500 56 390 74 296L92 92L212 202C272 190 342 190 398 200L512 84L528 296C550 400 556 520 548 640C530 860 660 1500 660 2400Z';
 const p=bristle(flatDots(body).filter(q=>q[1]<1500),y=>(y<205?18:26)*(.4+.6*Math.min(1,a)),(x,y)=>y>1200?0:a*(y<205&&(x<205||x>405)?50:80)),W=(x,y)=>{WX=x+Math.sin(x*.05+y*.09)*7*a;WY=y+(x<110?-(110-x):x>500?-(x-500):0)*.3*a};
 paint(()=>poly(p),CREAM,1.3);g.save();poly(p);g.clip();F('M396 214C414 262 470 292 524 280L700 270V-60H400L372 120Z',INK);g.restore();poly(p);nib(1.3);
 L('M20 392l86 12M24 458l84-14M500 404l84-14M502 446l80 14',null,{w:1.3,warp:W});
 L('M140 352q48 26 98 0',null,{w:1.3});F('M272 398h48l-24 27Z',INK);L('M238 476h112',null,{w:1.3});
 at(424,352,0,1,1,()=>{if(e<.1){L('M-48 2q48 26 98 0',null,{w:1.3});return}O(0,0,50,'#fff',{w:1.3});const y=mix(46,-46,cl(e));O(cl(o.px,-1,1)*26,Math.max(16,y+18),14.5,INK,{ns:1});L(`M-55 ${Math.round(y)}C-58 -68 58 -68 55 ${Math.round(y)}Z`,CREAM,{off:0,w:1.3})});
 /* little tufts inside, so she looks wet and not just sharp */
 if(a>.5)L('M286 640l16 34l18 -36M168 720l18 36l16 -38M420 716l16 36l20 -36M300 250l8 26l12 -28',null,{w:1})}

/* ---------- the fish. it lives behind glass and it knows it. (0,0) = its middle, looks right ---------- */
function fish(o){const f=o.face,w=Math.sin(T*(o.fast?22:9))*.35,b=o.blink;
 at(-44,0,w,1,1,()=>L('M4 0L-40 -32Q-26 0-40 32Z',RED));
 L('M-52 2C-40 -46 28 -52 54 -8C58 6 50 30 24 38C-12 48-42 32-52 2Z',RED);
 at(-14,12,w*.8,1,1,()=>L('M0 -8Q-26 -6-28 12Q-8 18 4 6',RED,{w:.8}));
 L('M-20 -40Q-6 -62 14 -44',RED);
 const gx=(o.gx===undefined?1:o.gx)*5,gy=(o.gy||0)*5;
 if(f==='blep'||f==='press'){if(f==='press')L('M-2 -30l20 9-20 9M54 -30l-18 9 18 9');else for(const x of[8,38]){if(b)L(`M${x-10} -18h20`);else{O(x,-18,14,'#fff',{w:.8});O(x+gx,-18+gy,5,INK,{ns:1})}}
  const q=o.ha===undefined?.6:o.ha;L(`M14 8q16 10 34 -2M20 12C16 ${Math.round(34+q*20)} 48 ${Math.round(34+q*20)} 44 8`,null);F(`M21 12C17 ${Math.round(32+q*20)} 47 ${Math.round(32+q*20)} 43 9Z`,PINK);L(`M20 12C16 ${Math.round(34+q*20)} 48 ${Math.round(34+q*20)} 44 8M32 14v${Math.round(8+q*8)}`,null,{w:.8})}
 else if(f==='shock'){for(const x of[6,40]){O(x,-18,16,'#fff',{w:.8});O(x+gx*.4,-18+gy,4,INK,{ns:1})}O(26,16,9,WINE,{ry:11})}
 else{L('M-6 -20h24M28 -20h24');F('M0 -19C0 -4 16 -4 16 -19ZM34 -19C34 -4 50 -4 50 -19Z',INK);L('M12 10q18 14 36-6')}}
/* o.tilt: water high on the left (-) or on her side (+). o.lv: how full */
const BOWL='M-64 -196C-138 -178-150 -26-58 0H58C150 -26 138 -178 64 -196Z';
function bowl(o){const lv=o.lv===undefined?1:o.lv,ti=o.tilt||0,W=(x,y)=>{WX=x+(o.lean||0)*y*-.2;WY=y};
 L(BOWL,GLASS,{warp:W,off:.4});const top=mix(-60,-142,lv),sf=x=>top-ti*x*.55+Math.sin(x*.06+T*7)*(2+Math.abs(ti)*3);
 g.save();poly(flatDots(BOWL,W));g.clip();g.fillStyle=WATER;g.beginPath();g.moveTo(-150,20);for(let x=-150;x<=150;x+=10)g.lineTo(x,sf(x));g.lineTo(150,20);g.closePath();g.fill();
 if(!o.small)F('M-90 6Q-60 -22-20 -12Q30 -26 60 -10L90 10Z',YEL);
 g.beginPath();for(let x=-150;x<=150;x+=10)g.lineTo(x,sf(x));nib(.8);
 const fx=(o.fx===undefined?4-ti*20:o.fx),fy=o.fy||0;at(fx,mix(-46,-74,lv)+fy+Math.sin(T*2.3)*4-ti*fx*.3,-ti*.3+(o.fr||0),o.fz||.92,o.fz||.92,()=>thin(o.fz>1.2?.9:.74,()=>fish(o)));
 for(const i of[0,1]){const p=(T*.5+i*.5)%1;if(!o.small)O(52-i*96,mix(-20,top+16,p),5+i*2,null,{w:.55})}g.restore();
 L(BOWL,null,{warp:W});L('M-70 -196Q0 -184 70 -196',null,{w:.9});L('M-96 -132Q-108 -98-98 -66',null,{c:'#fff',w:.9})}
/* her own cushion. she has never used it */
const cushion=q=>L('M-150 -44C-166 -62-140 -78-120 -62Q0 -86 120 -62C140 -78 166 -62 150 -44Q168 -20 150 -2C160 20 134 26 118 8Q0 24-118 8C-134 26-160 20-150 -2Q-168 -22-150 -44Z',YEL,{warp:(x,y)=>{const u=Math.max(0,1-Math.abs(x)/110);WX=x*(1+q*.06);WY=y+(y<-30?u*q*26:0)}});
/* the wave that goes the wrong way: from the bowl, up, and onto her. u 0..1 */
function wave(u,x0,y0,x1,y1){const n=16,A=[],B=[],h=cl(u*1.35),t0=Math.min(.62,cl(u*1.5-.6));for(let i=0;i<=n;i++){const k=mix(t0,h,i/n),x=mix(x0,x1,k),y=mix(y0,y1,k)-Math.sin(k*3.14)*250,r=(26+128*Math.sin(i/n*2.6))*(.5+.8*u)+n1(i*.8+T*9,4)*13;const tx=x1-x0,ty=y1-y0-Math.cos(k*3.14)*785,l=Math.hypot(tx,ty);A.push([x+ty/l*r,y-tx/l*r]);B.push([x-ty/l*r*.8,y+tx/l*r*.8])}
 const p=A.concat(B.reverse());paint(()=>poly(p),WATER,.4);poly(p);nib(1);for(let i=0;i<6;i++){const k=cl(h+hash(i,5)*.16),x=mix(x0,x1,k)+hash(i,6)*120,y=mix(y0,y1,k)-Math.sin(k*3.14)*250-90+hash(i,7)*70;at(x,y,hash(i,8),1,1,drop)}}

/* ---------- drawn by the pencil: her portrait, stroke by stroke ---------- */
const DOODLE=['M-150 60C-190 -90-90 -130 0 -130C100 -130 190 -80 150 60C130 124-130 124-150 60Z','M-84 -116L-78 -186L-30 -132M36 -132L82 -188L90 -112','M-62 -50l44 14M62 -52l-44 16','M-20 6q20-16 40 0','M-60 106v26M-26 112v26M30 112v26M64 106v26','M152 50C210 40 200 -30 172 -20'];
function doodle(p){const n=DOODLE.length;DOODLE.forEach((d,i)=>{const q=cl(p*n-i);if(q<=0)return;for(const s of dots(d)){const v=s.v[BF],m=Math.max(4,Math.round(v.length/2*q)*2);g.beginPath();for(let k=0;k<m&&k<v.length;k+=2)k?g.lineTo(v[k],v[k+1]):g.moveTo(v[k],v[k+1]);if(q===1&&s.z)g.closePath();nib(1.1,'#fff')}})}

/* ---------- CAR KEY (one idea, one block: switch it off with CARKEY=false in game.js) ---------- */
function duck(o){const s=o.sq||0;at(0,0,0,1+s*.5,1-s,()=>{L('M-78 -42C-84 -6-50 0-6 0C46 0 66 -18 62 -52Q44 -40 30 -58C44 -92 16 -134-24 -126C-60 -118-66 -84-48 -64Q-72 -66-78 -42Z',YEL);L('M-54 -92Q-92 -98-92 -86Q-90 -76-54 -78Z',CLAY);
 L('M-34 -102h28');F('M-30 -101C-30 -86-14 -86-14 -101Z',INK);L('M2 -42Q24 -18 46 -40',null,{w:.85})})}
function key(o){const f=o.face,ln=o.lean||0,j=o.jig||0,W=(x,y)=>{WX=x+ln*-y*.3;WY=y};
 at(-64,0,j*.5,1,1,()=>duck({sq:o.squeak||0}));
 L('M-22 -28C-20 -66 0 -84 26 -74',null,{w:.9});
 at(62,0,j,1,1,()=>{L('M-14 -128V-222L2 -238L18 -222V-206L8 -196L18 -186V-172L8 -162L18 -152V-128Z','#e4ddcd',{warp:W});
  L('M-54 -122Q-56 -136-40 -136H40Q56 -136 54 -122L48 -14Q46 0 32 0H-32Q-46 0-48 -14Z',BLUE,{warp:W});
  at(ln*30,0,0,1,1,()=>thin(.8,()=>{const on=o.led;if(on)L('M0 -146v-14M-30 -138l-10-12M30 -138l10-12',null,{c:RED,w:1.1});O(0,-116,on?12:8,on?RED:'#24458a',{w:.75});
  if(f==='laugh'){L('M-32 -88l20 9-20 9M32 -88l-20 9 20 9');at(0,-52,0,1,.5+.5*(o.ha||0),()=>L('M-24 0H24C26 40-26 40-24 0Z',WINE))}
  else{for(const x of[-20,20]){if(o.blink)L(`M${x-11} -78h22`);else{O(x,-78,f==='shock'?18:15,'#fff',{w:.85});O(x+(o.gx||0)*6,-78+(o.gy||0)*6,5,INK,{ns:1})}}
   if(f==='shock')O(0,-36,10,WINE,{ry:13});else if(f==='worry')L('M-20 -36q10-12 20 0t20 0');else L('M-18 -42q18 14 38-6')}}))})}
/* seen through the window: small, round, and very loud when touched. (0,0) = middle of the bumper on the ground */
function car(on){const sh=on?Math.sin(T*60)*2:0;at(sh,0,0,1,1,()=>{F('M-64 -8h26V6h-26ZM38 -8h26V6h-26Z',INK);L('M-52 -62L-38 -104H38L52 -62Z',on?'#fff':GLASS);L('M-78 -8V-46Q-78 -62-62 -62H62Q78 -62 78 -46V-8Z',RED);for(const x of[-50,50])O(x,-36,14,on?YEL:CREAM,{w:.8});L('M-22 -26h44',null,{w:.8})})}
/* ---------- end of CAR KEY ---------- */

function clock(h,m,z,ring,p){at((p?p[0]:0)+(ring?Math.sin(T*70)*4:0),p?p[1]:0,0,z,z,()=>{O(0,0,64,CREAM);L('M0 -50v8M50 0h-8M0 50v-8M-50 0h8',null,{w:.8});const a=(h+m/60)/12*6.2832,b=m/60*6.2832;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*24,-Math.cos(a)*24);nib(1.2);g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(b)*40,-Math.cos(b)*40);nib(.85);O(0,0,5,INK,{ns:1})})}
/* late, toast in the mouth, no key. (0,0) = the ground under her, runs to the right. p = steps */
const RUNK=[[0,68,72,-4],[.12,50,52,-2],[.25,20,46,4],[.4,-18,36,40],[.5,-25,79,102],[.75,24,98,72]]; /* one leg, one round: when, thigh, knee, foot */
const legAt=u=>{u=((u%1)+1)%1;const K=RUNK,n=K.length;let i=n-1;while(i&&K[i][0]>u)i--;const a=K[i],b=K[(i+1)%n],t=(u-a[0])/((i+1<n?b[0]:1)-a[0]),s=t+(sm(t)-t)*.5;return[1,2,3].map(k=>mix(a[k],b[k],s)*Math.PI/180)};
/* two bones and a round joint, one outline: arms and legs that bend like arms and legs. open at the body */
function bone(h,k,a,r0,r1,r2,fill){const ux=k[0]-h[0],uy=k[1]-h[1],vx=a[0]-k[0],vy=a[1]-k[1],l=Math.hypot(ux,uy),m=Math.hypot(vx,vy),a1=Math.atan2(uy,ux),a2=Math.atan2(vy,vx);let f=a2-a1;f=Math.atan2(Math.sin(f),Math.cos(f));const s=f<0?1:-1,q=Math.PI/2*s,/* outer side */
 P=(c,t,r)=>[c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r],A=[],B=[],add=(o,p,z)=>{for(let i=0;i<=8;i++)o.push([mix(p[0],z[0],i/8),mix(p[1],z[1],i/8)])};
 add(A,P(h,a1+q,r0),P(k,a1+q,r1));for(let i=1;i<8;i++)A.push(P(k,a1+q+f*i/8,r1));add(A,P(k,a2+q,r1),P(a,a2+q,r2));
 const c=P(k,a1+f/2-q,r1/Math.cos(f/2)),d=Math.min(26,l*.3),p=[c[0]-ux/l*d,c[1]-uy/l*d],z=[c[0]+vx/m*d,c[1]+vy/m*d];add(B,P(h,a1-q,r0),p);for(let i=1;i<6;i++){const t=i/6,w=1-t;B.push([w*w*p[0]+2*w*t*c[0]+t*t*z[0],w*w*p[1]+2*w*t*c[1]+t*t*z[1]])}add(B,z,P(a,a2-q,r2));
 const all=A.concat(B.reverse()),build=()=>{g.beginPath();all.forEach((p,i)=>{const x=p[0]+2.4*n1(i*.35,31+BF),y=p[1]+2.4*n1(i*.35,41+BF);i?g.lineTo(x,y):g.moveTo(x,y)})};paint(build,fill,.6);ink(build)}
/* late for work: leaning in, one arm ahead, the bag flying behind, toast by one corner, one shoe already lost. (0,0) = the ground under the hips */
function runner(p,small){const u=p/6.2832,air=Math.cos(p*2),hip=-(342+8*air),sw=.5+.5*Math.cos(p),R=Math.PI/180,dir=(c,a,l)=>[c[0]+Math.sin(a)*l,c[1]+Math.cos(a)*l],
 leg=(u,sock)=>{const[t,n,f]=legAt(u),h=[sock?-8:10,hip],k=dir(h,t,150),a=dir(k,t-n,138);bone(h,k,a,41,38,31,DEEP);
  at(a[0],a[1],f,1,1,()=>sock?(L('M-27 -16L27 -12L30 26L66 40C86 50 82 78 60 78L-8 74C-30 72 -32 50 -29 30Z',CREAM),small||L('M-28 6L28 10',null,{w:.8})):L('M-34 -8L32 -8L92 28C110 42 100 64 78 62L-36 60Z',INK))},
 arm=(s,a,b,l,m,hand)=>{const e=dir(s,a*R,l),w=dir(e,b*R,m);bone(s,e,w,32,31,27,RED);hand(w,dir(w,b*R,16))};
 at(0,0,0,.79,.79,()=>{
  /* the shoe hops after her */
  if(!small){const q=Math.abs(Math.sin(p*.5+.6));at(-268,-62-q*46,-.45*q,.92,.92,()=>L('M-34 -8L32 -8L92 28C110 42 100 64 78 62L-36 60Z',INK))}
  arm([58,hip-214],mix(-48,-76,sw),mix(-34,-64,sw),116,104,(w,h)=>{const f=Math.sin(p+1)*.16;at(h[0],h[1],f,1,1,()=>{L('M0 0C-34 -8 -52 -44 -78 -54',null);at(-206,-452,0,1,1,()=>{L('M40 372L122 340L158 424L74 458Z',YEL);small||L('M52 400L130 368',null,{w:.8})})});O(h[0],h[1],24,SKIN)});
  leg(u);leg(u+.5,1);
  at(-334,hip-640,0,1,1,()=>{L('M392 356C440 340 494 366 492 408L424 664C396 690 300 672 272 636Z',RED);const w=Math.sin(p*2)*7;
   at(0,-air*4,0,1,1,()=>{L('M420 214C420 150 640 150 646 236C654 330 624 388 536 384C450 380 412 320 420 214Z',SKIN);
    at(0,w,0,1,1,()=>{L('M402 208C368 164 320 190 334 232C340 266 390 274 416 248Z',HAIR);L('M334 204L296 186M340 244L300 256M356 178L342 142',null)});
    L('M430 344C388 312 378 252 392 208C414 130 620 112 652 222C590 236 530 214 510 190C500 256 462 268 450 340Z',HAIR);
    L('M530 236L570 220M614 216L642 230',null,{w:.9});for(const x of[558,630]){O(x,278,small?34:32,'#fff');O(x+11,281,small?9:7,INK,{ns:1})}
    L('M612 346L676 322C700 318 716 332 712 352L722 424C722 440 706 446 692 440L632 424C618 418 616 408 616 396Z',DESKTOP);F('M640 354L690 338L700 420L642 404Z','#f7dfae');
    small||L('M586 344C598 334 622 334 634 348M592 362C604 370 620 370 630 364',null,{w:.8});
    small||at(296,300,.5,1,1,()=>L('M0 26C-16 6 -2 -12 8 -28C20 -8 26 14 0 26Z','#cfe8f7',{w:.8}))})});
  arm([108,hip-204],mix(-8,47,sw),mix(62,103,sw),122,100,(w,h)=>O(h[0]+4,h[1],27,SKIN))})}
/* a door that somebody forgot to close. (0,0) = left foot of the frame */
function door(){F('M0 0V-520H260V0Z','#fff6cf');F('M0 -4L88 30L-60 230H-330Z','#fff6cf');L('M0 0V-520H260V0');L('M88 34V-548L260 -520V0Z',DEEP);L('M120 -20V-230L228 -222V-22ZM120 -290V-486L228 -468V-282Z',null,{w:.8});O(112,-258,13,YEL)}
