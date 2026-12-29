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
function mkCat(pose){const p=POSE[pose];return{pose,p:Float64Array.from(p),v:new Float64Array(86),hx:0,hy:0,ha:0,vhx:0,vhy:0,vha:0,sq:0,vsq:0,jig:0,vjig:0,el:0,er:0,elT:2,erT:3,gx:0,gy:0,blink:0,blT:2,zip:0,tail:0,arm:0,ox:0,vox:0,face:'mad',mood:0,pf:0,pt:0,ph:vr()*6,lick:0}}
const spring=(o,k,to,st,da,h)=>{const v='v'+k;o[v]+=((to-o[k])*st-o[v]*da)*h;o[k]+=o[v]*h};
/* i: pose, face, tx ty (what she looks at), arm 0..1, hx hy (where the paw goes), push (effort) */
function stepCat(K,dt,i){if(i.pose!==K.pose){K.was=K.pose;K.pose=i.pose;K.pt=0;K.zip=i.pose==='loaf'?.16:.1;K.vsq+=i.pose==='loaf'?-7:5;K.dir=i.pose==='sit'?-1:1}
 K.pt+=dt;K.zip-=dt;K.face=i.face;K.arm=i.arm||0;K.tx=i.hx;K.ty=i.hy;K.push=i.push||0;K.ph+=dt;K.pf=i.pads||0;K.lick=i.lick||0;
 const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n,to=POSE[K.pose],slow=i.slow?.22:1;
 for(let s=0;s<n;s++){for(let k=0;k<86;k++){const hd=HEADW(k>>1),st=(k>=78?260:hd?2100:1300)*slow,da=(k>=78?17:hd?64:46)*Math.sqrt(slow);K.v[k]+=((to[k]-K.p[k])*st-K.v[k]*da)*h;K.p[k]+=K.v[k]*h}
  spring(K,'hx',i.lx||0,170,17,h);spring(K,'hy',i.ly||0,170,17,h);spring(K,'ha',i.la||0,150,15,h);spring(K,'sq',i.sq||0,330,17,h);spring(K,'jig',(i.push||0)*-9,240,9,h);spring(K,'ox',i.ox===undefined?K.ox:i.ox,130,20,h)}
 const nx=K.p[74]+K.hx+K.ox,ny=K.p[75]+K.hy,ax=cl((i.tx-nx)/260,-1,1),ay=cl((i.ty-ny)/260,-1,1),q=Math.min(1,dt*14);K.gx+=(ax-K.gx)*q;K.gy+=(ay-K.gy)*q;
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
const CP=Array.from({length:43},()=>[0,0]);
function outline(K){const P=CP;g.beginPath();g.moveTo(P[0][0],P[0][1]);let n=0;for(let s=0;s<12;s++){const a=P[s*3],b=P[s*3+1],c=P[s*3+2],d=P[s*3+3],line=s<5&&s!==2,m=line?14:s===9?26:16;
  for(let k=1;k<=m;k++){n++;const t=k/m,e=s===11&&k>m-5?(m-k)/5:1;g.lineTo(bez(a[0],b[0],c[0],d[0],t)+(4*n1(n*.13,51)+1.6*n1(n*.45,61+BF))*e,bez(a[1],b[1],c[1],d[1],t)+(4*n1(n*.13,52)+1.6*n1(n*.45,71+BF))*e)}}g.closePath()}
/* the face lives around the nose; sizes are those of the approved drawing */
function eyeW(x,y,r,K){O(x,y,r,'#fff');O(x+K.gx*r*.56,y+K.gy*r*.5,r*.3,INK,{ns:1})}
/* heavy lid, black half pupil hanging under it. tilt = how cross */
function sulk(K,tilt,ex){const b=K.blink>0;for(const e of[-1,1])at(e*ex,-34,0,1,1,()=>{const y=x=>e*x*-tilt;if(b)L(`M-29 ${Math.round(y(-29)+7)}L29 ${Math.round(y(29)+7)}`);else{const px=K.gx*9,r=15;g.beginPath();g.moveTo(px-r,y(px-r));g.lineTo(px+r,y(px+r));for(let k=0;k<=10;k++){const a=k/10*Math.PI,x=px+Math.cos(a)*r*1.05;g.lineTo(x,y(x)+3+Math.sin(a)*(20+cl(K.gy,-.5,1)*3))}g.closePath();g.fillStyle=INK;g.fill()}
 L(`M-29 ${Math.round(y(-29))}L29 ${Math.round(y(29))}`)})}
function face(K,o){const f=K.face,b=K.blink>0,wh=Math.sin(K.ph*2.4+.6)*3-(K.push?4:0),wx=o.wx,W=(x,y)=>{const q=(Math.abs(x)-137)/46;WX=x+(x<0?1:-1)*(137-wx);WY=y+q*wh};
 L('M-137 -11l-47-8M-137 16l-48 8M137 -13l46-10M138 15l46 6',null,{warp:W});
 F('M-15 -7h30l-15 17Z',INK);
 if(f==='mad'||f==='push'){at(f==='push'?Math.sin(T*33)*.8:0,0,0,1,1,()=>sulk(K,.275,53));L(f==='push'?'M-27 34q27-15 54 0':'M-26 33q26-13 52 0')}
 else if(f==='held'){sulk(K,.03,50);L('M-26 35q26-12 52 0')}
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
 limb([P[39][0],P[39][1],P[40][0]+m*8*k,P[40][1]+(slp?m*5:0),P[41][0]+m2*15*k,P[41][1]+(slp?0:m*6*k),P[42][0]+m2*18*k+fl*9*k,P[42][1]+m2*(slp?5:-9)*k-fl*7*k],u=>bk?20:mix(20,17,u),CREAM);
 const base=859;paint(()=>outline(K),CREAM);
 /* the black ear: on her other side when she turns round */
 const e=bk?[6,3,0]:[9,12,15],A=P[e[0]],B=P[e[1]],C=P[e[2]];const ear=()=>{g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);const d=bk?.2:.27,cx=mix(B[0],C[0],1-d),cy=mix(B[1],C[1],1-d),s=bk?-1:1;if(bk||sit||loaf){g.lineTo(cx,cy);g.bezierCurveTo(cx-42*z*s,cy+8*z,A[0]+6*s,A[1]+44*z,A[0],A[1])}else{g.lineTo(C[0],C[1]);g.bezierCurveTo(C[0]-26,C[1]+7,C[0]-62,C[1]-2,A[0],A[1])}g.closePath()};ear();g.fillStyle=INK;g.fill();
 ink(()=>outline(K));
 if(bk){at(P[37][0],P[37][1],0,z,z,()=>{L('M-156 -33l-46-10M-158 1l-46 8M156 -33l44-12M158 -1l46 8')});at(P[38][0],P[38][1],0,z,z,()=>L('M-10 0q10 12 20 0'));return}
 if(!loaf)at(P[38][0],P[38][1],0,1,1,()=>L('M0 -8v16'));
 if(sit)for(const x of[332,470])at(314+x*z+K.ox,base,0,z,z*(1-K.sq*.2),()=>L('M-32 0C-34 -43 34 -43 32 0',CREAM,{off:0}));
 {const q=z*(slp?1:1);at(P[37][0],P[37][1],K.ha,q,q*(1-K.sq*.08),()=>face(K,{y:o.y,wx:sit?135:loaf?146:112}))}
 if(loaf&&K.face==='lick'){const q=Math.sin(K.lick*9)*7;at(P[37][0],P[37][1]+K.sq*20,0,z,z,()=>L('M69 173C75 95 61 55 27 49C-15 43-27 87 1 99C19 105 11 137 9 173M-5 60l12 11M19 52l5 14',CREAM,{off:.4,warp:(x,y)=>{const u=cl((173-y)/110);WX=x-q*.35*u;WY=y+q*u}}))}
 if(K.arm>.05&&sit)arm(K);
 if(K.zip>0&&K.was){const q=K.zip/.16,s=K.dir;g.globalAlpha=cl(q*1.6);at(810+K.ox+s*-270,700,0,s,1,()=>{L('M-90 -90h110M-120 -20h96M-80 60h120')});g.globalAlpha=1}}
/* held up in the air: extra long, swings from the armpits */
function longCat(K,sw,st,wig){const W=(x,y)=>{const u=Math.max(0,(y-320)/400);WX=x+sw*150*u*u*1.1+sw*30*u;WY=y<320?y:320+(y-320)*st},W2=(ph)=>(x,y)=>{const u=Math.max(0,(y-640)/80);W(x+Math.sin(T*5.2+ph)*10*u*wig,y)};
 const tx=Math.sin(T*2.6)*16;L('M330 560C400 590 420 640 396 700C386 722 360 712 366 690C378 650 360 626 326 616Z',CREAM,{warp:(x,y)=>{const u=Math.max(0,(y-580)/130);W(x+tx*u+30*sw*u,y)}});
 L('M216 610C214 640 214 670 218 694C222 724 258 720 258 692V620Z',CREAM,{warp:W2(0)});L('M276 620V692C276 720 312 724 316 694V610Z',CREAM,{warp:W2(2)});
 L('M136 196L148 76L224 138Q269 130 314 138L390 76L402 196C414 240 396 272 366 294C374 390 384 500 378 584C372 640 336 648 268 648S166 640 160 584C154 500 164 390 172 294C142 272 124 240 136 196Z',CREAM,{warp:W});
 F('M314 138L390 76L402 196C370 200 336 182 314 138Z',INK,W);L('M269 556v12',null,{warp:W});
 at(269,240,0,1.06,1.06,()=>face(K,{wx:128}))}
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
 at(ln*110,0,0,1,1,()=>{const f=o.face;if(o.small||f==='laugh'){L(o.small?'M-26 -206l16 9-16 9M26 -206l-16 9 16 9':'M-32 -210l22 11-22 11M32 -210l-22 11 22 11');at(0,-158,0,1,o.ha===undefined?1:.55+.45*o.ha,()=>L('M-28 0H28C30 48-30 48-28 0Z',WINE))}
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
function windowPane(x,y,s){at(x,y,0,1,1,()=>{F('M0 0H340V340H0Z','#2f4a86');g.save();g.beginPath();g.rect(-2,-2,343,343);g.clip();
  const mt=(T*.004+.6)%1.3-.12,mx=mt*340,my=150-Math.sin(cl(mt)*3.14)*70;O(mx,my,42,CREAM,{ns:1});O(mx+12,my-8,9,'#e6d5b4',{ns:1});O(mx-14,my+12,6,'#e6d5b4',{ns:1});
  for(const[sx,sy,p]of[[40,40,0],[120,90,2],[210,36,4],[300,150,1]]){const z=2.5+1.6*Math.sin(T*1.3+p);O(sx,sy,z,CREAM,{ns:1})}
  F('M-8 340V240H70V190H140V260H200V220H262V270H350V340Z','#20345f');
  /* neighbours: lights go on and off, one of them has a cat too */
  const W=[[86,212,0],[112,212,3],[86,244,7],[20,262,2],[46,262,5],[214,240,4],[238,240,1],[214,274,8],[290,288,6],[160,280,9]];for(const[a,b,k]of W){const on=n1(T*.11+k*7.3,90+k)>-.1;g.fillStyle=on?YEL:'#2a437a';g.fillRect(a,b,17,19);if(k===4&&on){g.fillStyle=INK;g.beginPath();g.moveTo(a+3,b+19);g.lineTo(a+3,b+7);g.lineTo(a+7,b+11);g.lineTo(a+10,b+11);g.lineTo(a+14,b+7);g.lineTo(a+14,b+19);g.fill()}}
  g.restore();L('M0 0H340V340H0ZM170 0V340M0 170H340');L('M-26 352H366',null,{w:1.3})})}
function shelf(x,y){at(x,y,0,1,1,()=>{L('M32 -112H72V0H32Z',DEEP);L('M72 -134H114V0H72Z',CREAM);L('M114 -100H162V0H114Z',SEA);L('M44 -84h14M86 -100h14M86 -86h14');L('M246 -138H390V0H246Z',CREAM);at(316,-74,0,1,1,()=>L(FISH));L('M0 0H420V24H0Z',SEA);L('M54 26v20M364 26v20')})}
function lamp(x,top,y){const s=Math.sin(T*.9)*.018;at(x,top,s,1,1,()=>{L(`M0 0V${Math.round(y-top)}`);at(0,y-top,0,1,1,()=>{O(0,62,20,CREAM);L('M-22 0H22L66 60H-66Z',DEEP)})})}
function deskBack(x,y,o){at(x,y,0,1,1,()=>{L('M40 30V260M640 30V260');
 L('M100 -240H550V-20H100Z',CREAM);
 /* she really is typing */
 const n=o.typed%9;g.save();g.beginPath();g.rect(106,-186,438,160);g.clip();for(let i=0;i<4;i++){const k=Math.floor(n)-3+i,yy=-164+i*38,lw=k<0?0:(i===3?n%1:1);if(lw<=0)continue;const a=40+((k*37+500)%5)*13,b=30+((k*23+500)%4)*16;L(`M136 ${yy}h${Math.max(1,Math.round(a*Math.min(1,lw*2)))}`);if(lw>.5)L(`M446 ${yy}h${Math.max(1,Math.round(b*(lw*2-1)))}`)}g.restore();
 L('M300 -20v14M260 -4h130');
 L('M0 0H680V32H0Z',SEA)})}
function chair(x,y){at(x,y,0,1,1,()=>{L('M182 180V262M82 282Q182 212 282 282');O(82,290,9,INK,{ns:1});O(282,290,9,INK,{ns:1});L('M16 0H348Q366 0 364 20L354 170Q352 188 334 188H30Q12 188 10 170L0 20Q-2 0 16 0Z',DEEP);L('M60 40h70',null,{w:.8})})}
/* the big desk in front. TR = marks that stay */
function desk(l,r,fl,low){L(`M176 900H${Math.round(r)+60}V${Math.round(fl)}H176Z`,DEEP);
 const rows=low?0:Math.min(2,Math.floor((fl-940)/215));for(let i=0;i<rows;i++)at(770,952+i*212,0,1,1,()=>{L('M0 0H380V176H0Z',SEA);O(190,84,15,CREAM)});
 if(low)L('M700 990H1220'),O(960,1016,16,CREAM);
 if(fl>1130||low&&0)L('M206 1010q10 40 0 84M226 1004q12 46 2 96M246 1012q8 36 0 70',null,{w:.8});
 L(`M130 860H${Math.round(r)+60}V912H130Z`,DESKTOP)}
const DESKTOP='#d9a066';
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
function finger(d,z){at(0,0,0,z||1,z||1,()=>{if(d>.02){g.globalAlpha=.25+.5*d;O(-2,-28,24+16*d,null);g.globalAlpha=1}at(4,10-d*8,-.12,1,1-d*.08,()=>L('M-14 20V-34C-14 -52 12 -52 12 -34V-4C26 -10 34 -6 36 0C50 -4 58 4 58 16C58 48 50 70 40 82H-8C-20 62-40 46-46 30C-46 14-26 12-14 26Z','#fff'))})}
function sign(w,x,y,z,o){o=o||{};const t=wide(w,15),W=Math.round(t+172);at(x,y,0,z,z,()=>{L(`M${-W/2} -58H${W/2}V58H${-W/2}Z`,o.fill||CREAM);at(-W/2+50,-6,0,.74,.74,()=>finger(o.d||0));if(o.no)L(`M${-W/2+14} 44L${-W/2+88} -44`,null,{c:RED,w:1.7});write(w,-W/2+126,0,1,{w:1.15})})}
/* what is left on the floor. t = time since it landed, all by formula so it can stay there forever */
const hopTo=(t,x0,x1,h,d)=>{const u=cl(t/d),v=cl((t-d)/(d*.5)),m=mix(x0,x1,.8);return v<=0?[mix(x0,m,u),-h*4*u*(1-u),u*.8]:[mix(m,x1,v),-h*.8*v*(1-v),.8+.2*v]};
function rest(k,t,X,fl){const sh=()=>{};
 if(k===0){let p=hopTo(t,X,X+410,150,.42);F('M-70 6C-60 -10 60 -12 96 2C110 14-50 20-70 6Z','#4b2c1b',(x,y)=>{const q=cl(t*3);WX=X+400+x*q*1.4;WY=fl+12+y*q});
  sh(p[0],40);at(p[0],fl+p[1]-26,p[2]*6.28+.3,1,1,()=>L('M-34 -10L30 -26L22 24L-22 28Z',RED));
  p=hopTo(t,X-20,X+520,210,.5);at(p[0],fl+p[1]-26,p[2]*12.4,1,1,()=>L('M20 -30c-54-8-54 76 0 66'));
  p=hopTo(t,X,X+290,120,.4);sh(p[0],80);const ha=t<1.7&&t>.6?Math.abs(Math.sin(t*14)):0;at(p[0],fl+p[1]-48-ha*5,p[2]*6.283-.1,1,1,()=>{L('M-88 -44L-40 -56L-12 -36L34 -62L82 -50L64 24L30 50L-14 34L-58 48L-78 20Z',RED);const b=(t%4.1)<.14||t<.6;for(const x of[-32,32]){if(b)L(`M${x-15} -14h30`);else{O(x,-14,19,'#fff');O(x+7,-17,6,INK,{ns:1})}}ha>.3?L('M-26 16Q4 22 30 12C26 38-18 42-26 16Z',WINE):L('M-22 20q24 13 46-5')})}
 if(k===1){const p=hopTo(t,X,X+165,330,.55),v=cl((t-.82)*20),w=Math.sin((t-.82)*42)*Math.exp(-(t-.82)*3.4)*.24*v,spin=t<.82?p[2]*15.7:3.1416;sh(p[0],34);at(p[0],fl+p[1]+10-(t<.82?90:0),(t<.82?spin:0)+w,.72,t<.82?.72:-.72,()=>pencil({face:t<1.05?'shock':'grin2',gx:.6,gy:.2,blink:t>1.1&&t%3.3<.14,arm:t<1?1:0}));if(t>.82)F('M-40 0L-14 -12L0 -4L16 -14L42 0L10 8Z','#3f7a69',(x,y)=>{WX=p[0]+x;WY=fl+6+y})}
 if(k===2){const q=cl(t/.12),bo=t<.5?Math.abs(Math.cos(t*9))*Math.exp(-t*5)*40:0;for(const[a,b,h,s]of[[-52,-1,90,1],[170,1,120,-1]]){const p=hopTo(t,X,X+a*1,h,.4);at(p[0],fl+p[1]-22,p[2]*6.283*s,1,1,()=>L('M-34 -26L26 -30L34 4L10 28L-26 24Z',CLAY))}
  F('M-120 6C-90 -46-40 -52 0 -52C50 -52 96 -40 126 6Z','#5b3a22',(x,y)=>{WX=X+50+x*q;WY=fl+8+y*q});const ha=t>.7&&t<2?Math.abs(Math.sin(t*9)):0;at(X+50,fl+44-bo,Math.sin(t*20)*Math.exp(-t*4)*.12+.06,.8,.8*(1-Math.exp(-t*9)*.3),()=>cactus({nopot:1,face:t<.6?'hit':ha>.2?'laugh':'smug',ha,aL:-.3-ha*.5,aR:.5,gx:.6,blink:t%3.7<.13}));F('M-110 14C-60 -24 70 -24 116 14Z','#5b3a22',(x,y)=>{WX=X+50+x*q;WY=fl+6+y})}}
