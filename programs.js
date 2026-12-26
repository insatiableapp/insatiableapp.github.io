// 4 seviyeli program. Hareket satırı: [id, set, en az tekrar, en çok tekrar]
const D_=(n,...x)=>({n,x});
const LV=[
 {n:'Başlangıç',c:'#5a5a63',ink:'#fff',who:'Spora yeni başlayan ya da uzun ara vermiş olanlar',exp:'0-3 ay',rec:3,wd:[0,2,4],need:24,rir:'Her setin sonunda 3 tekrar daha yapabilecek durumda ol.',why:'Tüm vücut, çoğu makineyle. Amaç hareketleri doğru öğrenmek ve alışkanlık kazanmak.',days:[
  D_('Tüm vücut A',['legpress',2,10,12],['machpress',2,10,12],['pulldown',2,10,12],['seatedcurl',2,10,12],['machshoulder',2,10,12],['plank',2,20,40]),
  D_('Tüm vücut B',['goblet',2,8,12],['dbbench',2,10,12],['cablerow',2,10,12],['glutebridge',2,10,15],['lateral',2,12,15],['crunch',2,10,15]),
  D_('Tüm vücut C',['legext',2,10,15],['machpress',2,10,12],['machrow',2,10,12],['lyingcurl',2,10,12],['dbcurl',2,10,12],['pushdown',2,10,12])]},
 {n:'Temel',c:'#d0d0d6',ink:'#141416',who:'Hareketleri bilen, düzenli çalışmaya başlayanlar',exp:'3-12 ay',rec:3,wd:[0,2,4],need:48,rir:'Her setin sonunda 2-3 tekrar payın kalsın.',why:'Tüm vücut, temel serbest ağırlık hareketleri. Amaç kiloyu düzenli artırmak.',days:[
  D_('Tüm vücut A',['squat',3,6,10],['bench',3,6,10],['cablerow',3,8,12],['lyingcurl',3,10,12],['lateral',3,12,15],['plank',3,30,60]),
  D_('Tüm vücut B',['rdl',3,8,10],['ohp',3,6,10],['pulldown',3,8,12],['legpress',3,10,12],['dbcurl',3,10,12],['pushdown',3,10,12]),
  D_('Tüm vücut C',['lunge',3,8,12],['dbincline',3,8,12],['dbrow',3,8,12],['hipthrust',3,8,12],['facepull',3,12,15],['calfraise',3,10,15],['kneeraise',3,8,15])]},
 {n:'Orta',c:'#96152a',ink:'#fff',who:'Temel hareketlerde formu oturmuş, ilerlemesi yavaşlayanlar',exp:'1-3 yıl',rec:4,wd:[0,1,3,4],need:96,rir:'Büyük hareketlerde 2, küçük hareketlerde 1 tekrar payın kalsın.',why:'Üst ve alt vücut ayrılır. Her kas haftada iki kez, daha çok setle çalışır.',days:[
  D_('Üst vücut A',['bench',4,5,8],['row',4,6,10],['dbshoulder',3,8,12],['pulldown',3,8,12],['lateral',3,12,15],['pushdown',3,10,12],['curl',3,8,12]),
  D_('Alt vücut A',['squat',4,5,8],['rdl',3,8,10],['legpress',3,10,12],['lyingcurl',3,10,12],['calfraise',4,10,15],['kneeraise',3,10,15]),
  D_('Üst vücut B',['dbincline',4,8,12],['pullup',4,5,10],['machpress',3,10,12],['cablerow',3,10,12],['facepull',3,12,15],['ohext',3,10,12],['hammer',3,10,12]),
  D_('Alt vücut B',['deadlift',3,4,6],['bulgarian',3,8,12],['hipthrust',3,8,12],['legext',3,12,15],['seatedcurl',3,10,12],['seatedcalf',4,12,15],['cablecrunch',3,10,15])]},
 {n:'İleri',c:'#e51c33',ink:'#fff',who:'Yıllardır düzenli çalışan, toparlanmasını bilenler',exp:'3 yıldan fazla',rec:5,wd:[0,1,2,4,5],need:0,rir:'Büyük hareketlerde 1-2 tekrar pay bırak, küçük hareketlerin son setinde sınıra yaklaşabilirsin.',why:'İtiş, çekiş, bacak, üst ve alt vücut günleri. Set sayısı yüksek, uyku ve beslenme şart.',days:[
  D_('İtiş',['bench',4,4,6],['ohp',3,6,8],['dbincline',4,8,10],['crossover',3,12,15],['lateral',4,12,15],['pushdown',3,10,12],['ohext',3,10,12]),
  D_('Çekiş',['deadlift',3,3,5],['pullup',4,6,10],['row',4,6,10],['facepull',3,12,15],['curl',3,8,10],['hammer',3,10,12]),
  D_('Bacak',['squat',4,4,6],['rdl',3,6,10],['legpress',3,10,12],['lyingcurl',4,10,12],['calfraise',4,10,15],['kneeraise',3,10,15]),
  D_('Üst vücut',['incline',4,6,8],['cablerow',4,8,12],['machshoulder',3,8,12],['pulldown',3,10,12],['revpec',3,12,15],['preacher',3,10,12],['rope',3,10,12]),
  D_('Alt vücut',['frontsquat',4,6,8],['hipthrust',4,6,10],['legext',3,12,15],['seatedcurl',3,10,12],['seatedcalf',4,12,15],['cablecrunch',3,10,15])]}
];
