// Hareket figürünü canvas'a çizer. Sahne 320 x 250 birim, zemin y=214.
const Fig=(()=>{
const RD=Math.PI/180,TO=58,UA=33,FA=31,TH=46,SH=46;
const C={edge:'#b5b5bd',skin:'#f4f4f5',far:'#9a9aa3',short:'#4a4a52',shortF:'#38383f',hair:'#4a4a52',iron:'#3d3d45',ironL:'#7a7a85',pad:'#2f2f35',padL:'#62626c',cable:'#c9c9d0',p:'#e51c33',s:'#f4a0ab',plate:'#8b8b96'};
const dir=a=>[Math.sin(a*RD),Math.cos(a*RD)],add=(a,d,l)=>[a[0]+d[0]*l,a[1]+d[1]*l],mid=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
const unit=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[x/l,y/l,l]};
const mix=(A,B,k)=>{const o={};for(const i in A)o[i]=Array.isArray(A[i])?A[i].map((v,j)=>v+(B[i][j]-v)*k):A[i]+(B[i]-A[i])*k;
 for(const i in B)if(!(i in A))o[i]=i==='e'?null:(i.startsWith('ft')?B[i]*k:B[i]);return o};
const ik=(a,b,l1,l2,s)=>{let[x,y,d]=unit(a,b);d=Math.min(d,l1+l2-.01);const c=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-c*c));return[[a[0]+x*c+y*s*h,a[1]+y*c-x*s*h],[a[0]+x*d,a[1]+y*d]]};
let c;
const circ=(p,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill()};
const cap=(a,b,r,q,f)=>{const[x,y]=unit(a,b);c.fillStyle=f;c.beginPath();c.moveTo(a[0]+y*r,a[1]-x*r);c.lineTo(b[0]+y*q,b[1]-x*q);c.lineTo(b[0]-y*q,b[1]+x*q);c.lineTo(a[0]-y*r,a[1]+x*r);c.fill();circ(a,r,f);circ(b,q,f)};
const line=(a,b,w,f)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()};
// a->b parçası üstünde kas: k konum, o yana kayma (+ ön), rl/rw yarıçap
const mus=(a,b,k,o,rl,rw,f)=>{const[x,y]=unit(a,b),m=mid(a,b,k);c.fillStyle=f;c.beginPath();c.ellipse(m[0]+y*o,m[1]-x*o,rl,rw,Math.atan2(y,x),0,7);c.fill()};
const foot=(an,ft,f)=>{const d=[Math.cos(ft*RD),Math.sin(ft*RD)],n=[-d[1],d[0]],h=add(add(an,n,2.5),d,-3),t=add(add(an,n,3.5),d,15);cap(h,t,4.8,3.4,f)};
const plate=(p,r)=>{circ(p,r,C.iron);circ(p,r-2,C.plate);circ(p,r*.62,'#6f6f7a');circ(p,r*.3,C.iron);circ(p,2.6,'#e2e2e6')};
const dumb=(p,ang)=>{const d=[Math.cos(ang),Math.sin(ang)],a=add(p,d,-11),b=add(p,d,11);line(a,b,3.4,'#e2e2e6');for(const q of[a,b])cap(add(q,[-d[1],d[0]],5),add(q,[-d[1],d[0]],-5),3.8,3.8,C.plate)};
const box=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
function side(e,p,has){
 const col=m=>e.p.includes(m)?C.p:e.s.includes(m)?C.s:0,hp=p.h,td=[Math.sin(p.t*RD),-Math.cos(p.t*RD)],sh=add(hp,td,TO),hd=add(add(sh,td,23),[td[1],-td[0]],-2);
 const arm=(o,H,el,a,ra)=>{const s=add(sh,td,-5);s[0]+=o[0];s[1]+=o[1];if(ra)a=[ra[0]-p.t,ra[1]-p.t];if(a){const m=add(s,dir(a[0]),UA);return[s,m,add(m,dir(a[1]),FA)]}
  const T=[H[0]+o[0],H[1]+o[1]];if(el)return[s,[el[0]+o[0],el[1]+o[1]],T];const r=ik(s,T,UA,FA,-1);return[s,...r]};
 const leg=(o,f,k,l)=>{const s=[hp[0]+o[0],hp[1]+o[1]];if(l){const m=add(s,dir(l[0]),TH);return[s,m,add(m,dir(l[1]),SH)]}const T=[f[0]+o[0],f[1]+o[1]];if(k)return[s,[k[0]+o[0],k[1]+o[1]],T];return[s,...ik(s,T,TH,SH,1)]};
 const O=[5,-3],A=arm([0,0],p.H,p.e,p.a,p.ra),A2=p.H2?arm([2,-2],p.H2,null):arm(O,p.H,p.e,p.a,p.ra),L=leg([0,0],p.f,p.k,p.l),sep=p.f2||p.l2,L2=sep?leg([2,-2],p.f2,null,p.l2):leg(O,p.f,p.k,p.l);
 const ftOf=(L,l,ft)=>l?90-l[1]-90:(ft||0);
 const wd=(()=>{const[x,y]=unit(A[1],A[2]),b=Math.atan2(x,y)/RD+(p.w||0);return dir(b)})(),gr=add(A[2],wd,p.w!==undefined?9:2),gr2=add(A2[2],wd,2);
 const back=[-Math.cos(p.t*RD),-Math.sin(p.t*RD)];
 // arkadaki ekipman
 for(const[q,...v]of e.q){
  if(q==='mat')box(40,210,250,5,2.5,C.padL);
  if(q==='bench'){box(v[0]+10,v[2]+6,5,214-v[2]-6,1,C.iron);box(v[1]-15,v[2]+6,5,214-v[2]-6,1,C.iron);box(v[0],v[2],v[1]-v[0],9,4,C.padL)}
  if(q==='chair'){const o=[back[0]*17,back[1]*17],a=add([hp[0]+o[0],hp[1]+o[1]],td,2),b=add(a,td,TO+4);line([hp[0]-4,hp[1]+18],[hp[0]-4,212],7,C.iron);line([hp[0]-26,212],[hp[0]+20,212],5,C.iron);line(a,b,9,C.padL);line([hp[0]-12,hp[1]+17],[hp[0]+26,hp[1]+17],9,C.padL)}
  if(q==='backpad'){const o=add(hp,back,17);line(o,add(o,td,TO+4),9,C.padL)}
  if(q==='stool'){line([hp[0],hp[1]+18],[hp[0],212],7,C.iron);line([hp[0]-18,hp[1]+17],[hp[0]+20,hp[1]+17],9,C.padL)}
  if(q==='line')line([v[0],v[1]],[v[2],v[3]],6,C.ironL);
  if(q==='hyper'){line([140,150],[150,212],6,C.iron);line([70,212],[190,212],6,C.iron);line([126,164],[156,144],11,C.padL);line([76,206],[100,206],5,C.iron)}
  if(q==='cable'){box(v[0]-3,v[1]<100?v[1]:40,6,v[1]<100?214-v[1]:174,2,C.iron);circ([v[0],v[1]],7,C.ironL);line(v,gr,1.8,C.cable)}
  if(q==='cableA'){box(v[0]-3,20,6,194,2,C.iron);circ([v[0],v[1]],7,C.ironL);line(v,L[2],1.8,C.cable)}
  if(q==='lever'){box(v[0]-4,v[1],8,214-v[1],2,C.iron);line([v[0],v[1]+4],[gr[0]+18,gr[1]-4],5,C.ironL);line([gr[0]+18,gr[1]-4],gr,5,C.ironL)}
  if(q==='sled'){const[x,y]=unit(hp,p.f),m=add(p.f,[x,y],9);line([m[0]-y*26,m[1]+x*26],[m[0]+y*26,m[1]-x*26],8,C.ironL);line(m,add(m,[x,y],22),10,C.plate);line([150,206],[258,104],4,C.iron)}
  if(q==='preach'){line([add(A[0],[1,0],12)[0]+8,A[0][1]+34],[166,212],7,C.iron)}
  if(q==='bar'&&!(v[0]))plate(gr,e.big?28:21);if(q==='bar'&&v[0])plate(gr,v[0]);
  if(q==='barSh')plate(add(add(sh,td,-1),back,11),27);
  if(q==='barHip')plate(add(add(hp,back,-15),td,-2),26);
  if(q==='wheel'){circ(gr,11,C.iron);circ(gr,7,C.plate)}
  if(q==='db'&&!p.H2)dumb(gr2,0);
 }
 // uzak kol ve bacak
 cap(A2[0],A2[1],7,5.6,C.far);cap(A2[1],A2[2],5.4,3.8,C.far);circ(A2[2],4.4,C.far);
 foot(L2[2],p.l2||(!sep&&p.l)?ftOf(L2,p.l2||p.l):sep?(p.ft2||0):(p.ft||0),C.far);cap(L2[1],L2[2],7,4.4,C.far);cap(L2[0],L2[1],10.5,7.2,C.far);cap(L2[0],mid(L2[0],L2[1],.55),11,9.4,C.shortF);
 // gövde
 const ws=mid(sh,hp,.62);cap(add(sh,td,9),add(sh,td,18),6,6,C.skin);cap(add(sh,td,-9),ws,12.6,9.4,C.skin);cap(ws,hp,9.4,11.4,C.skin);
 const T=(m,k,o,l,w)=>{const f=col(m);if(f)mus(sh,hp,k,o,l,w,f)};
 T('gogus',.3,6.5,10,5.8);T('ustgogus',.2,6.2,8,5.4);T('karin',.68,6,14,3.6);T('yankarin',.66,1,11,4);T('sirt',.42,-5.5,14,5.6);T('ortasirt',.26,-7.5,9,4.4);T('trapez',.02,-6,9,4);T('bel',.76,-6.4,10,3.6);
 // kafa
 circ(hd,11.5,C.skin);c.fillStyle=C.hair;c.beginPath();const an=Math.atan2(td[1],td[0]);c.arc(hd[0],hd[1],12,an-2.15,an+.55);c.fill();
 // yakın bacak
 foot(L[2],p.l?ftOf(L,p.l):(p.ft||0),C.plate);cap(L[1],L[2],7.2,4.6,C.skin);cap(L[0],L[1],11.5,7.4,C.skin);
 let f=col('ham');if(f)mus(L[0],L[1],.62,-4.4,13,4.2,f);f=col('quad');if(f)mus(L[0],L[1],.64,3.6,14,4.6,f);f=col('baldir');if(f)mus(L[1],L[2],.3,-3,11,4.2,f);
 cap(L[0],mid(L[0],L[1],.42),12,10.4,C.short);f=col('kalca');if(f)mus(sh,hp,1.02,-6,9.5,6.6,f);f=col('adduktor');if(f)mus(L[0],L[1],.5,0,10,3,f);
 for(const[q,...v]of e.q){
  if(q==='roll'){const[x,y]=unit(L[1],L[2]),m=add(L[2],[x,y],-7),o=[m[0]+y*10*v[0],m[1]-x*10*v[0]];circ(o,7,C.iron);circ(o,4.6,C.padL)}
  if(q==='kneew'){const k=[L[1][0]-6,L[1][1]-14];line([k[0]-12,k[1]],[k[0]+10,k[1]],8,C.padL);line([k[0]+8,k[1]],[k[0]+58,k[1]+8],5,C.iron);plate([k[0]+54,k[1]+8],13)}
  if(q==='preach'){const[x,y]=unit(A[0],A[1]);line([A[0][0]+x*8-y*11,A[0][1]+y*8+x*11],[A[1][0]+x*9-y*11,A[1][1]+y*9+x*11],9,C.padL)}
  if(q==='db'||q==='db1')dumb(gr,0);if(q==='dbv')dumb(gr,Math.atan2(wd[1],wd[0])+Math.PI/2);
 }
 // yakın kol
 cap(A[0],A[1],9,7.2,C.edge);cap(A[1],A[2],7.1,5.2,C.edge);cap(A[0],A[1],7.8,6,C.skin);cap(A[1],A[2],5.9,4,C.skin);
 f=col('triceps');if(f)mus(A[0],A[1],.55,-2.7,11.5,3.9,f);f=col('biceps');if(f)mus(A[0],A[1],.58,2.5,10.5,3.8,f);f=col('onkol');if(f)mus(A[1],A[2],.34,0,10,4.2,f);
 f=col('onomuz')||col('yanomuz')||col('arkaomuz');if(f){const o=add(A[0],back,col('onomuz')===C.p?-1.6:col('arkaomuz')===C.p?2.6:0);circ(o,6.6,f)}
 circ(gr,4.7,C.skin);
}
function front(e,p){
 const col=m=>e.p.includes(m)?C.p:e.s.includes(m)?C.s:0,bk=e.v==='K',X=160,hp=[X+p.h[0],p.h[1]],td=[Math.sin((p.t||0)*RD),-Math.cos((p.t||0)*RD)],sd=[-td[1],td[0]],sc=add(hp,td,56),hd=add(sc,td,26);
 const S=[1,-1].map(m=>{const s=add(add(sc,sd,m*21),td,-3+(p.su||0)),hj=[hp[0]+m*9,hp[1]];let el,ha;
  if(p.a){el=add(s,[m*dir(p.a[0])[0],dir(p.a[0])[1]],UA);ha=add(el,[m*dir(p.a[1])[0],dir(p.a[1])[1]],FA)}
  else{const T=[X+m*p.H[0],p.H[1]];if(p.e){el=[X+m*p.e[0],p.e[1]];ha=T}else[el,ha]=ik(s,T,UA,FA,-m)}
  const F=[X+m*p.f[0],p.f[1]],kn=p.k?[X+m*p.k[0],p.k[1]]:ik(hj,F,TH,SH,m)[0];return{m,s,hj,el,ha,kn,F}});
 const[a,b]=S;
 for(const[q,...v]of e.q){
  if(q==='benchT'){box(X-17,24,34,136,8,C.padL)}
  if(q==='seatF'){box(X-4,176,8,36,1,C.iron);box(X-30,209,60,5,2,C.iron);if(!bk)box(X-19,hp[1]-78,38,84,8,C.padL);box(X-24,hp[1]+12,48,11,5,C.padL)}
  if(q==='pullF'){line([X,-34],[X,a.ha[1]-4],1.8,C.cable);line([a.ha[0]+14,a.ha[1]+4],[a.ha[0],a.ha[1]-4],4.5,C.ironL);line([b.ha[0]-14,b.ha[1]+4],[b.ha[0],b.ha[1]-4],4.5,C.ironL);line([a.ha[0],a.ha[1]-4],[b.ha[0],b.ha[1]-4],4.5,C.ironL)}
  if(q==='fixF'){line([60,v[0]],[260,v[0]],6,C.ironL);line([62,v[0]],[62,213],6,C.iron);line([258,v[0]],[258,213],6,C.iron)}
  if(q==='cablesF')for(const s of S){const u=[X+s.m*v[0],v[1]];box(u[0]-4,u[1],8,214-u[1],2,C.iron);circ(u,7,C.ironL);line(u,s.ha,1.8,C.cable)}
 }
 const leg=s=>{const dn=e.v==='T';cap([s.F[0],s.F[1]+1],[s.F[0]+s.m*3,s.F[1]+(dn?9:5)],5,4.6,C.plate);cap(s.kn,s.F,7.4,4.6,C.skin);cap(s.hj,s.kn,11,7.6,C.skin);let f=col(bk?'ham':'quad');if(f)mus(s.hj,s.kn,.6,0,14,5.6,f);f=col('adduktor');if(f)mus(s.hj,s.kn,.5,-s.m*4.5,14,4,f);f=col('baldir');if(f)mus(s.kn,s.F,.3,0,11,5,f)};
 const arm=s=>{if(!bk||!p.e){cap(add(s.s,unit(s.s,s.el),5),s.el,9,7.2,C.edge);cap(s.el,s.ha,7,5.2,C.edge)}cap(s.s,s.el,7.8,6,C.skin);cap(s.el,s.ha,5.8,4,C.skin);let f=col(bk?'triceps':'biceps');if(f)mus(s.s,s.el,.55,0,10,4.2,f);else if(f=col(bk?'biceps':'triceps'))mus(s.s,s.el,.55,-s.m*3.6,10,2.6,f);f=col('onkol');if(f)mus(s.el,s.ha,.34,0,9.5,4,f);f=bk?(col('arkaomuz')||col('yanomuz')):(col('yanomuz')===C.p?C.p:col('onomuz')||col('yanomuz'));if(f)circ(s.s,7,f);circ(s.ha,4.7,C.skin)};
 const torso=()=>{const P=(x,y)=>{const q=add(add(sc,sd,x),td,-y);return q};const su=p.su||0;c.fillStyle=C.skin;c.beginPath();c.moveTo(...P(-6,-13));c.lineTo(...P(-22,-4-su));c.quadraticCurveTo(...P(-26,12),...P(-19,24));c.quadraticCurveTo(...P(-14,38),...P(-17,58));c.lineTo(...P(17,58));c.quadraticCurveTo(...P(14,38),...P(19,24));c.quadraticCurveTo(...P(26,12),...P(22,-4-su));c.lineTo(...P(6,-13));c.fill();
  const el=(m,x,y,rx,ry,r=0)=>{const f=col(m);if(!f)return;for(const s of[1,-1]){const q=P(s*x,y);c.fillStyle=f;c.beginPath();c.ellipse(q[0],q[1],rx,ry,(p.t||0)*RD+s*r,0,7);c.fill()}};
  if(bk){el('trapez',9,-3-su*.7,10,4.6,.35);el('sirt',11,25,6.4,14,.22);el('ortasirt',6.5,12,5.6,8);el('bel',5,43,3.8,9)}
  else{el('trapez',10,-6,8,3,.35);el('gogus',10,13,9.4,7.6,-.15);el('ustgogus',9,8,9,5);if(col('karin'))for(const y of[27,36,45])el('karin',4.6,y,3.9,3.6);el('yankarin',13,37,3.4,10,.1)}
  const q=P(0,60);cap([hp[0]-8,hp[1]+1],[hp[0]+8,hp[1]+1],11,11,C.short);if(e.v!=='T'||1)for(const s of S)cap(s.hj,mid(s.hj,s.kn,.38),11.6,10.2,C.short);const f=col('kalca');if(f)for(const s of[1,-1]){c.fillStyle=f;c.beginPath();c.ellipse(hp[0]+s*(bk?8.5:16),hp[1]+(bk?5:2),bk?7.4:5,8,0,0,7);c.fill()}
  circ(hd,11.5,C.skin);c.fillStyle=C.hair;c.beginPath();if(bk)c.arc(hd[0],hd[1]-.5,12,0,7);else c.arc(hd[0],hd[1],12,Math.PI+.15,-.15);c.fill()};
 for(const s of S)leg(s);
 if(bk&&p.e){for(const s of S)arm(s);torso();for(const s of S){const f=col('arkaomuz');if(f)circ(s.s,7,f)}}else{torso();for(const s of S)arm(s)}
 for(const[q]of e.q){
  if(q==='barF'){line([a.ha[0]+44,a.ha[1]],[b.ha[0]-44,b.ha[1]],3.6,'#e2e2e6');for(const s of S){const x=s.ha[0]+s.m*36;box(x-3.5,s.ha[1]-22,7,44,2.5,C.plate);box(x+s.m*6-2.5,s.ha[1]-15,5,30,2,C.iron);circ(s.ha,4.7,C.skin)}}
  if(q==='db')for(const s of S){dumb(s.ha,e.id==='lateral'||e.id==='shrug'?Math.PI/2*(e.id==='shrug'?1:0)+(e.id==='lateral'?.25*s.m:0):0);circ(s.ha,4,C.skin)}
  if(q==='dbR'){dumb(a.ha,Math.PI/2);circ(a.ha,4,C.skin)}
  if(q==='pads')for(const s of S)line([s.el[0]+s.m*5,s.el[1]],[s.ha[0]+s.m*6,s.ha[1]],8,C.padL);
  if(q==='kpadO'||q==='kpadI')for(const s of S){const x=s.kn[0]+s.m*(q==='kpadO'?11:-10);line([x,s.kn[1]-10],[x,s.kn[1]+10],8,C.padL)}
 }
}
// 0..1 döngü: 1 sn kaldırış, kısa bekleme, 1,8 sn indiriş
const ease=x=>x<.5?2*x*x:1-(2*(1-x))**2/2;
const phase=t=>{const u=t%3400;return u<1000?ease(u/1000):u<1300?1:u<3100?1-ease((u-1300)/1800):0};
// sahnenin boş üst kısmını kırpmak için en yüksek nokta
const tops=new WeakMap(),top=e=>{let v=tops.get(e);if(v===undefined)tops.set(e,v=calcTop(e));return v},calcTop=e=>{if(e.v!=='S'||e.q.some(q=>/cable|lever|rod|line|sled/.test(q[0])))return -34;let m=214;for(const p of[e.A,e.B]){const y=p.h[1]-TO*Math.cos(p.t*RD);m=Math.min(m,y-24*Math.cos(p.t*RD)-14);if(p.H)m=Math.min(m,p.H[1]-30);const a=p.a||(p.ra&&p.ra.map(v=>v-p.t));if(a){const el=y+UA*Math.cos(a[0]*RD);m=Math.min(m,el-12,el+FA*Math.cos(a[1]*RD)-26)}}return Math.max(-34,Math.min(m,70))};
function draw(cv,e,k){
 const r=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
 paint(cv,r,w,h,e,k)}
// boyutu verilen herhangi bir tuvale çizer (paylaşım kartı da bunu kullanır)
function paint(cv,r,w,h,e,k){
 c=cv.getContext('2d');c.setTransform(r,0,0,r,0,0);c.fillStyle='#0a0a0a';c.fillRect(0,0,w,h);const tp=top(e),z=254*(222-tp)/256,s=Math.min(w/(tp>-34?250:300),h/z),oy=h-222*s-Math.max(0,(h-z*s)*.3),ox=w/2-160*s;
 if(e.v!=='T'){c.fillStyle='#1f1f23';c.fillRect(0,oy+214*s,w,h)}
 c.setTransform(r*s,0,0,r*s,r*ox,r*oy);const p=mix(e.A,e.B,k);e.v==='S'?side(e,p):front(e,p)}
return{draw,paint,phase}})();
