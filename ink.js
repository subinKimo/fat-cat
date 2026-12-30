/* the pen: every line is drawn live, a little crooked, always equally thick on the screen */
const cv=document.getElementById('c');let g=cv.getContext('2d');
const INK='#17130f',CREAM='#f7ead2',RED='#e8553f',SKIN='#f2b48c',HAIR='#7a4a2e',BLUE='#3d6fc4',YEL='#f2c230',WOOD='#b98a5e',DARKW='#96693f',WALL='#a6d3c5',FLOOR='#8cc3b2',DEEP='#5a9c8c',SEA='#74b0a0',WINE='#b5342a',PINK='#f39a9a',GREEN='#4fa36b',CLAY='#d98a4a',SHADE='rgba(23,19,15,.14)';
let LW=12,T=0,BF=0; /* line width in real pixels, clock, which of the three hand copies is showing */
const hash=(a,b)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/2147483648-1};
const sm=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
function n1(x,s){const i=Math.floor(x),t=sm(x-i);return mix(hash(i,s),hash(i+1,s),t)}
function n2(x,y,s){const i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j);return mix(mix(hash(i+j*57,s),hash(i+1+j*57,s),u),mix(hash(i+j*57+57,s),hash(i+58+j*57,s),u),v)}
/* path text -> crooked dots, kept so it is worked out only once. Knows M L H V C S Q T Z, big and small */
const PC=new Map();
function cubics(d){const k=d.match(/[a-zA-Z]|-?\d*\.?\d+/g),out=[];let i=0,c='',qx=0,qy=0,x=0,y=0,sx=0,sy=0,sub;const n=()=>parseFloat(k[i++]);
 const seg=(a,b,e,f,X,Y,line)=>{sub.s.push([x,y,a,b,e,f,X,Y,line]);x=X;y=Y};
 while(i<k.length){if(/[a-zA-Z]/.test(k[i]))c=k[i++];const r=c===c.toLowerCase(),ox=r?x:0,oy=r?y:0,C=c.toUpperCase();
  if(C==='M'){x=n()+ox;y=n()+oy;sx=x;sy=y;sub={s:[],z:false};out.push(sub);c=r?'l':'L'}
  else if(C==='Z'){sub.z=true;if(Math.hypot(x-sx,y-sy)>1)seg(mix(x,sx,.33),mix(y,sy,.33),mix(x,sx,.67),mix(y,sy,.67),sx,sy,1);x=sx;y=sy}
  else if(C==='C'){const a=n()+ox,b=n()+oy,e=n()+ox,f=n()+oy,X=n()+ox,Y=n()+oy;seg(a,b,e,f,X,Y)}
  else if(C==='S'){const p=sub.s[sub.s.length-1],a=p?2*x-p[4]:x,b=p?2*y-p[5]:y,e=n()+ox,f=n()+oy,X=n()+ox,Y=n()+oy;seg(a,b,e,f,X,Y)}
  else if(C==='Q'||C==='T'){const a=C==='T'?2*x-qx:n()+ox,b=C==='T'?2*y-qy:n()+oy,X=n()+ox,Y=n()+oy;qx=a;qy=b;seg(x+(a-x)*2/3,y+(b-y)*2/3,X+(a-X)*2/3,Y+(b-Y)*2/3,X,Y)}
  else{let X=x,Y=y;if(C==='H')X=n()+ox;else if(C==='V')Y=n()+oy;else{X=n()+ox;Y=n()+oy}seg(mix(x,X,.33),mix(y,Y,.33),mix(x,X,.67),mix(y,Y,.67),X,Y,1)}}
 return out}
const bez=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d};
function dots(d){let r=PC.get(d);if(r)return r;r=cubics(d).map(sub=>{const p=[];if(!sub.s.length)return null;p.push(sub.s[0][0],sub.s[0][1]);
  for(const q of sub.s){const len=Math.hypot(q[6]-q[0],q[7]-q[1])*.4+(Math.hypot(q[2]-q[0],q[3]-q[1])+Math.hypot(q[4]-q[2],q[5]-q[3])+Math.hypot(q[6]-q[4],q[7]-q[5]))*.6,m=Math.max(2,Math.min(90,Math.round(len/6)));
   for(let i=1;i<=m;i++)p.push(bez(q[0],q[2],q[4],q[6],i/m),bez(q[1],q[3],q[5],q[7],i/m))}
  return{z:sub.z,v:[0,1,2].map(s=>{const o=new Float32Array(p.length);for(let i=0;i<p.length;i+=2){const x=p[i],y=p[i+1];o[i]=x+4.2*n2(x/58,y/58,5)+1.5*n2(x/19,y/19,11+s);o[i+1]=y+4.2*n2(x/58,y/58,6)+1.5*n2(x/19,y/19,21+s)}return o})}}).filter(Boolean);PC.set(d,r);return r}
let WX=0,WY=0;
/* the nib is a slanted oval, so lines swell and thin a little like a real marker */
function nib(w,col){g.save();g.setTransform(1.08*.82,1.08*.57,-.92*.57,.92*.82,0,0);g.lineWidth=LW*(w||1);g.lineCap=g.lineJoin='round';g.strokeStyle=col||INK;g.stroke();g.restore()}
/* marker on paper: the colour goes down a little beside the line, so a sliver stays empty on one side and spills on the other */
function paint(build,fill,k){if(!fill)return;if(fill===INK||fill==='#fff'||k===0){build();g.fillStyle=fill;g.fill();return}const m=g.getTransform(),q=LW*(k||1);g.setTransform(m.a,m.b,m.c,m.d,m.e+q*.7,m.f+q*.56);build();g.setTransform(m);g.fillStyle=fill;g.fill()}
function ink(build,w,c){build();nib(w,c);const b=BF;BF=(b+1)%3;build();BF=b;nib((w||1)*.86,c)}
function L(d,fill,o){const w=o&&o.warp,q=dots(d),build=()=>{g.beginPath();for(const s of q){const p=s.v[BF];for(let i=0;i<p.length;i+=2){let x=p[i],y=p[i+1];if(w){w(x,y);x=WX;y=WY}i?g.lineTo(x,y):g.moveTo(x,y)}if(s.z)g.closePath()}};
 if(o&&o.ns){build();g.fillStyle=fill;g.fill();return}paint(build,fill,o&&o.off);ink(build,o&&o.w,o&&o.c)}
const F=(d,fill,warp)=>L(d,fill,{ns:1,warp});
function O(x,y,r,fill,o){const ry=o&&o.ry||r,n=Math.max(14,Math.min(44,r*.9|0)),am=r>12?.075:.04,build=()=>{g.beginPath();for(let i=0;i<n;i++){const a=i/n*6.2832,q=1+am*n1(i/n*5,3+(r|0))*Math.sin(i/n*3.1416)+(r>12?.02:0)*n1(i*.7,BF+9);g.lineTo(x+Math.cos(a)*r*q,y+Math.sin(a)*ry*q)}g.closePath()};
 if(o&&o.ns){build();g.fillStyle=fill;g.fill();return}paint(build,fill,o&&o.off);ink(build,o&&o.w)}
function at(x,y,r,sx,sy,fn){g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!==1||sy!==1)g.scale(sx,sy);fn();g.restore()}
/* a soft limb: a bent middle line with its own thickness. q = 4 bend points, rad(u) = half thickness; open at the shoulder */
function limb(q,rad,fill,o){o=o||{};const build=()=>{const n=26,A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,x=bez(q[0],q[2],q[4],q[6],u),y=bez(q[1],q[3],q[5],q[7],u),v=Math.min(1,u+.02),w=v-.02;let dx=bez(q[0],q[2],q[4],q[6],v)-bez(q[0],q[2],q[4],q[6],w),dy=bez(q[1],q[3],q[5],q[7],v)-bez(q[1],q[3],q[5],q[7],w);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const r=rad(u)+2.2*n1(i*.4,31+BF),r2=rad(u)+2.2*n1(i*.4,41+BF);A.push([x-dy*r,y+dx*r]);B.push([x+dy*r2,y-dx*r2]);if(i===n){const a=Math.atan2(dy,dx),R=rad(1);for(let k=1;k<9;k++){const t=a+Math.PI/2-k/9*Math.PI;A.push([x+Math.cos(t)*R*(o.cap||1),y+Math.sin(t)*R])}}}
 const P=A.concat(B.reverse());g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};paint(build,fill,.5);ink(build,o.w)}
/* words written with the same pen: letters are strokes, 44 tall */
const PEN={P:[26,'M0 22V-22C34-22 34 4 0 4'],A:[32,'M0 22L16-22L32 22M6 7H26'],U:[28,'M0-22V8C0 26 28 26 28 8V-22'],S:[28,'M27-14C20-28-2-24 1-10C5 2 27-2 28 11C28 27 4 27-2 14'],E:[24,'M24-22H0V22H24M0 0H20'],T:[32,'M0-22H32M16-22V22'],N:[28,'M0 22V-22L28 22V-22'],O:[30,'M15-22C36-22 36 22 15 22C-6 22-6-22 15-22Z'],W:[42,'M0-22L11 22L21-6L31 22L42-22'],M:[36,'M0 22V-22L18 6L36-22V22'],"'":[6,'M3-24V-10'],H:[28,'M0-22V22M28-22V22M0 0H28'],L:[24,'M0-22V22H24'],K:[29,'M0-22V22M28-22L2 3L29 22'],D:[30,'M0-22V22C40 20 40-20 0-22Z'],0:[27,'M13-22C33-22 33 22 13 22C-6 22-6-22 13-22Z'],1:[16,'M0-12L12-22V22'],2:[28,'M1-12C2-27 28-27 27-8C26 4 8 12 0 22H29'],3:[28,'M1-17C10-27 28-22 26-10C25-2 16-1 10-1C22-1 30 4 28 12C25 26 6 25-1 14'],4:[30,'M20 22V-22L0 8H31'],5:[28,'M26-22H4L2-3C14-10 29-4 28 8C27 25 6 26-1 15'],6:[28,'M23-21C6-16 0 0 1 9C3 26 27 26 28 9C28-7 7-7 2 6'],7:[28,'M0-22H28C20-8 13 6 11 22'],8:[28,'M14-1C-2-5 0-23 14-23C28-23 30-5 14-1C-3 3-3 23 14 23C31 23 31 3 14-1Z'],9:[28,'M26-6C22 7 1 5 1-9C1-26 27-27 27-8C27 6 20 16 10 22'],':':[8,'M3-10v2M3 10v2'],B:[28,'M0-22V22C34 24 34-1 8-1C30-2 28-23 0-22'],Y:[30,'M0-22L15 0L30-22M15 0V22'],G:[32,'M31-14C22-28-2-24-1 0C0 26 32 28 32 4H18'],R:[30,'M0 22V-22C36-22 36 2 0 2L30 22'],' ':[14,'']};
const wide=(w,gap)=>[...w].reduce((s,c)=>s+PEN[c][0]+gap,-gap);
function write(w,x,y,z,o){o=o||{};const gap=o.gap||15;let u=o.mid?-wide(w,gap)/2:0;[...w].forEach((c,i)=>{const l=PEN[c];if(l[1]){const h=k=>hash(i*7+c.charCodeAt(0),k);at(x+(u+l[0]/2)*z,y+h(3)*4.5*z,h(4)*.075,z*(1+h(5)*.07),z*(1+h(6)*.09),()=>at(-l[0]/2,0,0,1,1,()=>L(l[1],null,{w:o.w||1.1,c:o.c})))};u+=l[0]+gap})}
