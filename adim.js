// Adım algılayıcı: hareket sensörünün toplam ivmesindeki adım vuruşlarını sayar. Veri cihazdan çıkmaz.
// Rastgele sallanmayı saymamak için art arda 8 düzenli vuruş bekler, sonra o 8 adımı da ekler.
const Adim=()=>{let g=null,x=0,last=0,amp=0,up=false,pk=0,pt=0,ls=0,iv=[],seq=0,n=0,on=false;
 const beat=t=>{const d=t-ls;ls=t;if(d>1600||!d){seq=1;iv=[];on=false;return}iv.push(d);if(iv.length>7)iv.shift();seq++;
  if(on){n++;return}
  if(seq>=8){const m=[...iv].sort((a,b)=>a-b)[3];if(iv.filter(q=>Math.abs(q-m)<Math.max(q,m)*.45).length>=6){on=true;n+=8}}};
 return{get n(){return n},push(ax,ay,az,t){const m=Math.hypot(ax,ay,az);if(!isFinite(m))return n;if(g===null){g=m;last=t;return n}const dt=Math.min(.2,Math.max(.001,(t-last)/1000));last=t;
  g+=(m-g)*(1-Math.exp(-dt/.9));x+=((m-g)-x)*(1-Math.exp(-dt/.1));amp*=Math.exp(-dt/2.5);
  const th=Math.max(.55,amp*.45);
  if(!up&&x>th){up=true;pk=x;pt=t}else if(up){if(x>pk){pk=x;pt=t}if(x<th*.3){up=false;if(pt-ls>=300){amp=amp?amp+(pk-amp)*.3:pk;beat(pt)}}}
  if(on&&t-ls>1600)on=false;
  return n}}};
if(typeof module!=='undefined')module.exports=Adim;
