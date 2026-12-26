// Kaslar, gruplar ve hareketler. Pozlar: h kalça, t gövde açısı, a/ra kol açıları, H el, e dirsek, l bacak açıları, f ayak, k diz.
// Açı: 0 aşağı, 90 öne, 180 yukarı. v: S yan, F ön, K arka, T üstten.
const M={gogus:'Göğüs',ustgogus:'Üst göğüs',onomuz:'Ön omuz',yanomuz:'Yan omuz',arkaomuz:'Arka omuz',trapez:'Trapez',sirt:'Kanat (lat)',ortasirt:'Orta sırt',bel:'Bel',biceps:'Biceps',triceps:'Triceps',onkol:'Bilek ve ön kol',karin:'Karın',yankarin:'Yan karın',kalca:'Kalça',quad:'Ön bacak',ham:'Arka bacak',adduktor:'İç bacak',baldir:'Baldır'};
const G=[
 ['gogus','Göğüs',['gogus','ustgogus']],['sirt','Sırt',['sirt','ortasirt','trapez','bel']],['omuz','Omuz',['onomuz','yanomuz','arkaomuz']],
 ['biceps','Biceps',['biceps']],['triceps','Triceps',['triceps']],['bilek','Bilek ve ön kol',['onkol']],['karin','Karın',['karin','yankarin']],
 ['kalca','Kalça',['kalca','adduktor']],['quad','Ön bacak',['quad']],['ham','Arka bacak',['ham']],['baldir','Baldır',['baldir']]
];
const EX=[];
const E=(id,g,z,n,tr,eq,p,s,v,A,B,q,st,er,o={})=>EX.push({id,g,z,n,tr,eq,p,s,v,A,B:{...A,...B},q,st,er,...o});
const stand={h:[150,116],t:0,f:[150,207]},supine={h:[176,150],t:-90,f:[222,207]},FR={h:[0,115.6],t:0,f:[12,207]};
const sitF={h:[0,150],t:0,k:[19,172],f:[20,207]},topF={h:[0,122],t:0,k:[20,160],f:[24,196]};
const seat={h:[128,160],t:-8,f:[174,207]},inc={h:[168,164],t:-50,f:[216,207]};

// GÖĞÜS
E('bench','gogus','Orta göğüs','Bench Press','Halterle göğüs itiş','Halter',['gogus'],['triceps','onomuz'],'S',{...supine,H:[122,88],e:[121,119]},{H:[130,137],e:[135,167]},[['bench',76,192,162],['bar']],
 ['Sırt üstü yat, gözlerin barın altında, ayakların yerde sağlam dursun.','Kürek kemiklerini geriye sık, barı omuzdan biraz geniş tut.','Barı göğsünün ortasına kontrollü indir, sonra yukarı it.'],'Barı göğse çarptırıp sektirmek ve dirsekleri 90 derece yana açmak.');
E('dbbench','gogus','Orta göğüs','Dumbbell Bench Press','Dumbbell göğüs itiş','Dumbbell',['gogus'],['triceps','onomuz'],'S',{...supine,H:[122,88],e:[121,119]},{H:[134,140],e:[136,168]},[['bench',76,192,162],['db']],
 ['Dumbbell’ları dizinden destek alarak kaldır, sırt üstü yat.','Dirsekler gövdeyle yaklaşık 45 derece olsun, göğüs hizasına indir.','Yukarı iterken dumbbell’ları göğüs üstünde birleştir.'],'Dumbbell’ları yüzün üzerinde itmek. Hat göğüs hizasında kalmalı.');
E('fly','gogus','Orta göğüs','Dumbbell Fly','Dumbbell göğüs açış','Dumbbell',['gogus'],['onomuz'],'T',{...topF,e:[53,70],H:[82,64]},{e:[30,76],H:[9,66]},[['benchT'],['db']],
 ['Sırt üstü yat, dumbbell’ları göğsünün üstünde tut.','Dirsekleri hafif kırık sabitle, kolları yana doğru geniş bir yay çizerek aç.','Göğüste gerilme hissedince aynı yaydan geri kapat.'],'Çok ağır kilo seçip hareketi itişe çevirmek.');
E('machpress','gogus','Orta göğüs','Machine Chest Press','Makinede göğüs itiş','Makine',['gogus'],['triceps','onomuz'],'S',{...seat,H:[146,116],e:[118,132]},{H:[182,110],e:[151,111]},[['chair'],['lever',240,40]],
 ['Koltuğu, tutamaklar göğüs ortası hizasına gelecek şekilde ayarla.','Sırtını yastığa yasla, tutamakları öne it.','Dirsekleri kilitlemeden dur, yavaşça geri dön.'],'Omuzları öne yuvarlayıp sırtı yastıktan ayırmak.');
E('pecdeck','gogus','Orta göğüs','Pec Deck','Kelebek makinesi','Makine',['gogus'],['onomuz'],'F',{...sitF,e:[54,96],H:[56,66]},{e:[17,98],H:[9,68]},[['seatF'],['pads']],
 ['Dirsekler omuz hizasının biraz altında olacak şekilde otur.','Kolları göğsünün önünde birleştir, 1 saniye sık.','Ağırlığı bırakmadan yavaşça geri aç.'],'Geri dönüşte kolları omuzun çok arkasına kaçırmak.');
E('crossover','gogus','Alt ve iç göğüs','Cable Crossover','Kabloda göğüs kapama','Kablo',['gogus'],['onomuz'],'F',{...FR,e:[52,56],H:[80,46]},{e:[34,92],H:[6,112]},[['cablesF',150,-22]],
 ['İki yüksek makaranın ortasında dur, bir adım öne çık.','Dirsekleri hafif kırık tut, elleri aşağıda önünde birleştir.','Göğsü sık, kontrollü şekilde geri aç.'],'Gövdeyi sallayarak ağırlığı çekmek.');
E('incline','gogus','Üst göğüs','Incline Bench Press','Eğimli halter göğüs itiş','Halter',['ustgogus'],['onomuz','triceps'],'S',{...inc,H:[128,64],e:[127,96]},{H:[143,112],e:[137,146]},[['chair'],['bar']],
 ['Sehpayı 30-45 derece eğime ayarla.','Barı köprücük kemiğinin hemen altına kontrollü indir.','Barı dik bir hatta yukarı it.'],'Sehpayı çok dik ayarlamak. O zaman yük omuza kayar.');
E('dbincline','gogus','Üst göğüs','Incline Dumbbell Press','Eğimli dumbbell itiş','Dumbbell',['ustgogus'],['onomuz','triceps'],'S',{...inc,H:[128,64],e:[127,96]},{H:[146,116],e:[138,147]},[['chair'],['db']],
 ['30-45 derece eğimli sehpaya sırtını tam yasla.','Dumbbell’ları üst göğsün yanlarına indir.','Yukarı iterken bilekleri dirseklerin üstünde tut.'],'Beli sehpadan aşırı kaldırıp köprü kurmak.');
E('pushup','gogus','Orta göğüs','Push-up','Şınav','Vücut ağırlığı',['gogus'],['triceps','onomuz','karin'],'S',{h:[153,168],t:66.5,H:[208,205],f:[70,202],ft:75},{h:[159.5,191],t:82},[],
 ['Eller omuzdan biraz geniş, vücut baştan topuğa düz bir çizgi.','Göğsün yere yaklaşana kadar in.','Karnını sıkı tutarak yukarı it.'],'Kalçayı düşürmek ya da havaya dikmek.',{bw:1});
E('dips','gogus','Alt ve iç göğüs','Chest Dips','Paralel bar','Vücut ağırlığı',['gogus'],['triceps','onomuz'],'S',{h:[152,116],t:6,H:[162,118],l:[8,-75]},{h:[142,146],t:26},[['line',112,121,222,121]],
 ['Paralel barda kollar düz başla, gövdeyi hafif öne eğ.','Dirsekler yaklaşık 90 derece olana kadar in.','Göğsü sıkarak yukarı it.'],'Omuzda ağrı varken çok derine inmek.',{bw:1});

// SIRT
E('pulldown','sirt','Kanat','Lat Pulldown','Önden bar çekiş','Kablo',['sirt'],['biceps','ortasirt','arkaomuz'],'K',{...sitF,H:[50,32]},{H:[48,92]},[['seatF'],['pullF']],
 ['Dizlerini yastığın altına sabitle, barı omuzdan geniş tut.','Göğsünü kaldır, barı üst göğse doğru çek.','Dirsekleri aşağı, arka cebine doğru indirdiğini düşün.'],'Geriye yatıp barı sallanarak çekmek.');
E('pullup','sirt','Kanat','Pull-up','Barfiks','Vücut ağırlığı',['sirt'],['biceps','ortasirt'],'K',{h:[0,102],t:0,H:[42,-16],f:[9,192]},{h:[0,58],f:[9,148]},[['fixF',-16]],
 ['Barı omuzdan biraz geniş tut, kollar düz asıl.','Kürek kemiklerini aşağı çekerek başla, çeneni bara taşı.','Kontrollü şekilde tamamen aşağı in.'],'Yarım tekrar yapmak ve bacakla savrulmak.',{bw:1});
E('straightarm','sirt','Kanat','Straight-Arm Pulldown','Düz kol kablo indirme','Kablo',['sirt'],['triceps','arkaomuz'],'S',{...stand,h:[136,117],t:20,a:[128,132]},{a:[14,18]},[['cable',262,-24]],
 ['Yüksek makaraya dön, gövdeyi hafif öne eğ.','Dirsekleri hafif kırık sabitle, barı uyluğa kadar indir.','Kanatları sıkıp yavaşça geri çık.'],'Dirsekleri bükerek hareketi triceps’e çevirmek.');
E('row','sirt','Orta sırt','Barbell Row','Eğilerek halter çekiş','Halter',['ortasirt','sirt'],['biceps','arkaomuz','bel'],'S',{h:[126,126],t:58,H:[176,156],f:[148,207]},{H:[158,120]},[['bar']],
 ['Kalçadan öne eğil, sırtın düz, dizler hafif kırık.','Barı göbek hizasına çek, kürekleri birleştir.','Sırtı oynatmadan barı aşağı indir.'],'Beli yuvarlamak ve gövdeyi her tekrarda kaldırmak.');
E('dbrow','sirt','Kanat','One-Arm Dumbbell Row','Tek kol dumbbell çekiş','Dumbbell',['sirt','ortasirt'],['biceps','arkaomuz'],'S',{h:[126,122],t:78,H:[186,170],H2:[206,166],f:[118,207],l2:[0,-88]},{H:[160,122]},[['bench',86,238,176],['db1']],
 ['Bir elini ve dizini sehpaya koy, sırtın yere paralel.','Dumbbell’ı kalçana doğru çek.','Üstte kısa bekle, tam uzanana kadar indir.'],'Gövdeyi döndürerek ağırlığı savurmak.');
E('cablerow','sirt','Orta sırt','Seated Cable Row','Oturarak kablo çekiş','Kablo',['ortasirt','sirt'],['biceps','arkaomuz'],'S',{h:[106,176],t:14,H:[180,136],f:[186,184],ft:-75},{t:-4,H:[128,146]},[['bench',70,136,188],['line',196,160,196,208],['cable',300,146]],
 ['Dizler hafif kırık otur, göğsün dik olsun.','Tutamağı karnına çek, kürekleri sık.','Omuzların öne uzanmasına izin vererek geri dön.'],'Belden ileri geri sallanmak.');
E('shrug','sirt','Trapez','Dumbbell Shrug','Omuz silkme','Dumbbell',['trapez'],['onkol'],'K',{...FR,a:[7,4],su:0},{su:11},[['db']],
 ['Dumbbell’lar yanda, kollar düz dur.','Omuzlarını kulaklarına doğru dümdüz kaldır.','Üstte 1 saniye sık, yavaş indir.'],'Omuzları daire çizerek çevirmek.');
E('deadlift','sirt','Bel ve arka zincir','Deadlift','Yerden halter kaldırma','Halter',['bel','kalca'],['ham','trapez','quad','onkol'],'S',{h:[112,150],t:58,H:[163,184],f:[150,207]},{h:[148,116],t:0,H:[154,124]},[['bar']],
 ['Bar ayak ortasının üstünde, omuzlar barın biraz önünde.','Karnını sık, sırtını düz tut, yeri iterek kalk.','Barı vücuduna yakın tutarak aynı yoldan indir.'],'Sırtı yuvarlamak. Form bozulduğu an seti bitir.',{big:1});
E('backext','sirt','Bel ve arka zincir','Back Extension','Hiperekstansiyon','Vücut ağırlığı',['bel'],['kalca','ham'],'S',{h:[152,132],t:132,ra:[48,150],f:[82,190],ft:40},{t:51},[['hyper']],
 ['Kalça kemiğin yastığın hemen üstünde kalsın.','Sırtın düz, öne doğru eğil.','Vücudun düz çizgi olana kadar kalk.'],'Üstte beli aşırı geriye bükmek.',{bw:1});

// OMUZ
E('ohp','omuz','Ön omuz','Overhead Press','Ayakta halter omuz itiş','Halter',['onomuz'],['yanomuz','triceps','trapez'],'F',{...FR,H:[33,64]},{H:[33,0]},[['barF']],
 ['Bar köprücük kemiğinde, eller omuzdan biraz geniş.','Karnını ve kalçanı sık, barı başının üstüne it.','Kontrollü şekilde omuz hizasına indir.'],'Beli geriye büküp hareketi göğüs itişine çevirmek.');
E('dbshoulder','omuz','Ön omuz','Dumbbell Shoulder Press','Oturarak dumbbell omuz itiş','Dumbbell',['onomuz'],['yanomuz','triceps'],'F',{...sitF,H:[50,78]},{H:[30,34]},[['seatF'],['db']],
 ['Sırtını dik sehpaya yasla, dumbbell’lar kulak hizasında.','Yukarı doğru it, üstte çarptırma.','Dirsekler omuz hizasının biraz altına inene kadar indir.'],'Belini sehpadan ayırmak.');
E('machshoulder','omuz','Ön omuz','Machine Shoulder Press','Makinede omuz itiş','Makine',['onomuz'],['yanomuz','triceps'],'S',{...seat,H:[142,90],e:[132,122]},{H:[132,42],e:[136,74]},[['chair'],['lever',230,20]],
 ['Tutamaklar omuz hizasında olacak şekilde koltuğu ayarla.','Sırtını yaslayıp yukarı it.','Ağırlık yığınını çarptırmadan indir.'],'Koltuğu çok alçakta bırakıp omzu zorlamak.');
E('lateral','omuz','Yan omuz','Lateral Raise','Yana açış','Dumbbell',['yanomuz'],['trapez'],'F',{...FR,a:[8,12]},{a:[86,82]},[['db']],
 ['Dumbbell’lar yanda, dirsekler hafif kırık.','Kolları omuz hizasına kadar yana aç.','Yavaşça indir, altta tamamen bırakma.'],'Ağır kilo alıp gövdeyle savurmak.');
E('frontraise','omuz','Ön omuz','Front Raise','Öne açış','Dumbbell',['onomuz'],['yanomuz','ustgogus'],'S',{...stand,a:[4,8]},{a:[88,90]},[['db']],
 ['Dumbbell’lar uyluğun önünde.','Kolu omuz hizasına kadar öne kaldır.','Sallanmadan indir.'],'Belden destek alarak kaldırmak.');
E('revpec','omuz','Arka omuz','Reverse Pec Deck','Ters kelebek','Makine',['arkaomuz'],['ortasirt','trapez'],'K',{...sitF,e:[22,98],H:[8,98]},{e:[54,96],H:[84,92]},[['seatF']],
 ['Göğsünü yastığa yasla, tutamakları omuz hizasında tut.','Kolları geriye ve yana aç.','Kürekleri sıkmadan önce arka omzu hisset, yavaş dön.'],'Omuzları kulağa çekmek.');
E('facepull','omuz','Arka omuz','Face Pull','Yüze çekiş','Kablo',['arkaomuz'],['trapez','ortasirt'],'S',{...stand,h:[140,117],H:[202,66]},{t:-4,H:[158,44],e:[132,60]},[['cable',296,48]],
 ['Halatı yüz hizasındaki makaraya tak.','Halatı alnına doğru çek, dirsekler yüksekte.','Ellerin kulak yanında biterken 1 saniye sık.'],'Çok ağır seçip gövdeyle geriye yatmak.');

// BICEPS
E('curl','biceps','Genel','Barbell Curl','Halterle biceps büküş','Halter',['biceps'],['onkol'],'S',{...stand,a:[0,12]},{a:[12,142]},[['bar',13]],
 ['Barı omuz genişliğinde, avuç içi yukarı tut.','Dirsekleri gövdenin yanında sabitle, barı kaldır.','2-3 saniyede yavaşça indir.'],'Belden sallanarak barı savurmak.');
E('dbcurl','biceps','Genel','Dumbbell Curl','Dumbbell biceps büküş','Dumbbell',['biceps'],['onkol'],'S',{...stand,a:[0,8]},{a:[8,142]},[['db']],
 ['Ayakta dik dur, dumbbell’lar yanda.','Kaldırırken avuç içini yukarı çevir.','Kolu tamamen açana kadar indir.'],'Dirsekleri öne kaydırmak.');
E('hammer','biceps','Dış biceps','Hammer Curl','Çekiç büküş','Dumbbell',['biceps','onkol'],[],'S',{...stand,a:[0,6]},{a:[6,136]},[['dbv']],
 ['Avuç içleri birbirine baksın.','Bileği çevirmeden dumbbell’ı omzuna kaldır.','Kontrollü indir.'],'Bilekleri bükmek.');
E('preacher','biceps','Alt biceps','Preacher Curl','Sehpada biceps büküş','Halter',['biceps'],['onkol'],'S',{h:[112,158],t:16,a:[46,54],f:[160,207]},{a:[46,150]},[['stool'],['preach'],['bar',13]],
 ['Koltuk altını sehpanın üst kenarına yasla.','Üst kolu sehpadan ayırmadan barı kaldır.','Dirseği kilitlemeden önce dur.'],'Altta ağırlığı bırakıp dirseği zorlamak.');
E('cablecurl','biceps','Genel','Cable Curl','Kabloda biceps büküş','Kablo',['biceps'],['onkol'],'S',{...stand,a:[2,16]},{a:[10,142]},[['cable',246,204]],
 ['Makara en altta, bir adım geride dur.','Dirsekler sabit, barı göğse doğru kaldır.','Kablonun gerginliğini kaybetmeden indir.'],'Omuzları öne düşürmek.');
E('inccurl','biceps','Uzun baş','Incline Dumbbell Curl','Eğimli sehpada büküş','Dumbbell',['biceps'],['onkol'],'S',{h:[158,164],t:-38,f:[206,207],a:[-6,2]},{a:[0,132]},[['chair'],['db']],
 ['Sehpayı 50-60 dereceye ayarla, sırtını yasla.','Kollar gövdenin arkasında serbest sarksın.','Üst kolu oynatmadan kaldır.'],'Başı ve omuzları sehpadan kaldırmak.');

// TRICEPS
E('pushdown','triceps','Dış baş','Triceps Pushdown','Kabloda aşağı itiş','Kablo',['triceps'],[],'S',{...stand,t:6,h:[146,116],a:[6,112]},{a:[2,8]},[['cable',212,-26]],
 ['Dirsekleri gövdenin yanına sabitle.','Barı uyluğa doğru aşağı it, kolu tam aç.','Ön kol yere paralel olana kadar geri çık.'],'Dirsekleri öne arkaya oynatmak.');
E('ohext','triceps','Uzun baş','Overhead Triceps Extension','Baş üstü triceps açış','Dumbbell',['triceps'],[],'S',{...stand,a:[172,304]},{a:[176,184]},[['dbv']],
 ['Dumbbell’ı iki elle başının üstünde tut.','Dirsekler tavana baksın, ağırlığı ensene indir.','Kolları açarak yukarı uzat.'],'Dirsekleri yana açmak ve beli kavislendirmek.');
E('skull','triceps','Uzun baş','Skull Crusher','Yatarak triceps açış','Z bar',['triceps'],[],'S',{...supine,a:[186,284]},{a:[184,186]},[['bench',76,192,162],['bar',13]],
 ['Sırt üstü yat, barı göğsünün üstünde dar tut.','Sadece dirsekten bükerek barı alnına doğru indir.','Üst kolu oynatmadan geri aç.'],'Barı kontrolsüz indirmek. Hafif kiloyla başla.');
E('closegrip','triceps','Genel','Close-Grip Bench Press','Dar tutuş bench press','Halter',['triceps'],['gogus','onomuz'],'S',{...supine,H:[124,88],e:[126,119]},{H:[138,137],e:[158,158]},[['bench',76,192,162],['bar']],
 ['Barı omuz genişliğinde tut, daha dar tutma.','Dirsekler gövdeye yakın, barı alt göğse indir.','Kolu tam açarak it.'],'Çok dar tutup bilekleri zorlamak.');
E('benchdip','triceps','Genel','Bench Dip','Sehpada dips','Vücut ağırlığı',['triceps'],['onomuz','gogus'],'S',{h:[152,156],t:0,H:[130,158],f:[232,203],ft:-40},{h:[152,184]},[['bench',70,136,164]],
 ['Eller sehpanın kenarında, kalça önde.','Dirsekler yaklaşık 90 derece olana kadar in.','Avuçlarınla iterek yukarı çık.'],'Omuz ağrısına rağmen derine inmek.',{bw:1});
E('kickback','triceps','Dış baş','Triceps Kickback','Geriye açış','Dumbbell',['triceps'],['arkaomuz'],'S',{h:[126,126],t:64,f:[148,207],a:[-72,4]},{a:[-72,-76]},[['db']],
 ['Öne eğil, üst kolu gövdeye paralel tut.','Sadece dirsekten açarak dumbbell’ı geriye uzat.','Üstte 1 saniye sık.'],'Üst kolu düşürüp ağırlığı sallamak.');

// BİLEK
E('wristcurl','bilek','Ön kol içi','Wrist Curl','Bilek büküş','Halter',['onkol'],[],'S',{h:[112,162],t:34,k:[158,164],f:[160,207],e:[138,146],H:[168,150],w:-55},{w:50},[['stool'],['bar',11]],
 ['Ön kolları uyluğa koy, avuç içi yukarı.','Barı parmaklara doğru indir.','Sadece bileği bükerek kaldır.'],'Ön kolu bacaktan ayırmak.');
E('revcurl','bilek','Ön kol dışı','Reverse Curl','Ters tutuş büküş','Halter',['onkol'],['biceps'],'S',{...stand,a:[0,12]},{a:[8,126]},[['bar',13]],
 ['Barı avuç içi aşağı bakacak şekilde tut.','Bilekler düz, dirsekler sabit, barı kaldır.','Yavaş indir.'],'Bilekleri geriye kırmak.');
E('farmer','bilek','Kavrama','Farmer’s Walk','Çiftçi yürüyüşü','Dumbbell',['onkol','trapez'],['karin','kalca'],'S',{h:[150,119],t:2,a:[0,2],l:[24,6],l2:[-14,-30]},{l:[-14,-30],l2:[24,6]},[['db']],
 ['Ağır dumbbell’ları yanında tut, dik dur.','Karnını sık, küçük ve dengeli adımlarla yürü.','Tuttuğun süreyi saniye olarak kaydet.'],'Omuzları düşürüp öne eğilmek.',{sec:1});

// KARIN
E('crunch','karin','Üst karın','Crunch','Mekik','Vücut ağırlığı',['karin'],[],'S',{h:[166,199],t:-90,ra:[118,252],f:[212,207]},{t:-58},[['mat']],
 ['Sırt üstü yat, dizlerin kırık.','Kürek kemiklerin yerden kalkana kadar kıvrıl.','Belin yerde kalsın, yavaş in.'],'Boynu elle çekmek.',{bw:1});
E('legraise','karin','Alt karın','Hanging Leg Raise','Asılarak bacak kaldırma','Vücut ağırlığı',['karin'],['onkol'],'S',{h:[150,104],t:0,H:[152,-17],l:[0,-6]},{h:[144,103],t:-6,l:[92,80]},[['rod',152,-19]],
 ['Barda kollar düz asıl.','Kalçayı yukarı kıvırarak bacakları kaldır.','Sallanmadan yavaşça indir.'],'Bacakları savurarak kaldırmak. Zor gelirse dizini bük.',{bw:1});
E('plank','karin','Genel','Plank','Plank duruşu','Vücut ağırlığı',['karin'],['yankarin','bel','kalca'],'S',{h:[149.6,182],t:76,e:[207,202],H:[236,204],f:[62,202],ft:75},{h:[149.6,179.5]},[['mat']],
 ['Dirsekler omuzların altında.','Kalça, sırt ve baş aynı çizgide.','Nefesini tutmadan süreyi tamamla.'],'Kalçayı düşürüp beli çökertmek.',{bw:1,sec:1});
E('cablecrunch','karin','Üst karın','Cable Crunch','Kabloda mekik','Kablo',['karin'],['yankarin'],'S',{h:[126,162],t:12,ra:[122,246],k:[134,206],f:[90,207],ft:30},{t:78},[['cable',214,-26],['mat']],
 ['Makaranın önünde diz çök, halatı başının yanında tut.','Kalçayı sabitle, göğsünü uyluğuna kıvır.','Karnı sıkıp yavaş yüksel.'],'Hareketi kalçadan otur kalk yapmak.');
E('sidebend','karin','Yan karın','Dumbbell Side Bend','Dumbbell yana eğilme','Dumbbell',['yankarin'],['bel'],'F',{...FR,t:20,a:[2,2]},{t:-10},[['dbR']],
 ['Tek elde dumbbell, dik dur.','Ağırlık tarafına doğru yana eğil.','Diğer yan karnını sıkarak doğrul.'],'Öne arkaya dönmek ve iki elde ağırlık tutmak.');
E('abwheel','karin','Genel','Ab Wheel','Karın tekerleği','Tekerlek',['karin'],['sirt','onomuz','bel'],'S',{h:[116,160],t:66,H:[176,196],k:[112,205],f:[67,206],ft:40},{h:[146,174],t:84,H:[264,196]},[['mat'],['wheel']],
 ['Dizlerinin üstünde, tekerlek omuzların altında.','Karnını sık, öne doğru yuvarlan.','Belin çökmeden geri çek.'],'Kontrol edemediğin mesafeye uzanmak.',{bw:1});

// KALÇA
E('hipthrust','kalca','Büyük kalça kası','Hip Thrust','Halterle kalça itiş','Halter',['kalca'],['ham','quad'],'S',{h:[146,184],t:-56,f:[206,207],e:[118,178],H:[148,170]},{h:[156,152],t:-90,e:[126,152],H:[154,139]},[['bench',54,112,164],['barHip']],
 ['Kürek kemiklerini sehpanın kenarına yasla.','Barı kalça kıvrımına koy, topuklardan iterek yüksel.','Üstte kalçayı 1 saniye sık.'],'Üstte beli kavislendirmek. Kaburgaların aşağıda kalsın.',{big:1});
E('glutebridge','kalca','Büyük kalça kası','Glute Bridge','Yerde kalça köprüsü','Vücut ağırlığı',['kalca'],['ham'],'S',{h:[150,200],t:-90,a:[88,88],f:[196,207]},{h:[146,178],t:-108},[['mat']],
 ['Sırt üstü yat, topuklar kalçaya yakın.','Topuklardan iterek kalçanı kaldır.','Üstte sık, yavaşça in.'],'Parmak ucundan itmek.',{bw:1});
E('cablekick','kalca','Büyük kalça kası','Cable Kickback','Kabloda geriye tekme','Kablo',['kalca'],['ham'],'S',{h:[142,117],t:16,H:[204,92],H2:[204,92],l:[8,-4],f2:[142,207]},{l:[-34,-42]},[['line',208,40,208,212],['cableA',290,204]],
 ['Bilekliği ayağına tak, direğe tutun.','Bacağını geriye doğru uzat.','Gövdeyi oynatmadan geri dön.'],'Beli bükerek bacağı daha yükseğe savurmak.');
E('abductor','kalca','Yan kalça','Hip Abduction','Dış bacak makinesi','Makine',['kalca'],[],'F',{...sitF,a:[14,-8],k:[15,172],f:[16,207]},{k:[40,170],f:[42,205]},[['seatF'],['kpadO']],
 ['Sırtını yasla, yastıklar dizin dışında.','Dizlerini yana doğru aç.','1 saniye bekle, yavaş kapat.'],'Ağırlığı bırakıp çarptırmak.');
E('adductor','kalca','İç bacak','Hip Adduction','İç bacak makinesi','Makine',['adduktor'],[],'F',{...sitF,a:[14,-8],k:[40,170],f:[42,205]},{k:[14,172],f:[15,207]},[['seatF'],['kpadI']],
 ['Yastıklar dizin iç tarafında.','Dizlerini birbirine doğru kapat.','Yavaşça aç, gerilmeyi zorlamadan dur.'],'Başlangıç açıklığını fazla geniş ayarlamak.');

// ÖN BACAK
E('squat','quad','Genel','Back Squat','Halterle çömelme','Halter',['quad','kalca'],['ham','bel','adduktor'],'S',{...stand,t:4,H:[158,64],e:[142,88]},{h:[108,162],t:40,H:[156,120],e:[130,140]},[['barSh']],
 ['Bar üst sırtta, ayaklar omuz genişliğinde.','Kalçayı geriye ve aşağı indir, dizler ayak ucu yönünde.','Topuklar yerde, yukarı it.'],'Dizleri içe çökertmek ve topuğu kaldırmak.',{big:1});
E('goblet','quad','Genel','Goblet Squat','Dumbbell ile çömelme','Dumbbell',['quad'],['kalca','karin'],'S',{...stand,t:2,H:[170,76],e:[158,92]},{h:[114,164],t:28,H:[163,124],e:[146,144]},[['dbv']],
 ['Dumbbell’ı göğsünün önünde dik tut.','Dirsekler dizlerin arasına gelene kadar çömel.','Göğsün dik, yukarı kalk.'],'Ağırlığı göğüsten uzaklaştırmak.');
E('legpress','quad','Genel','Leg Press','Bacak itiş makinesi','Makine',['quad'],['kalca','ham'],'S',{h:[112,176],t:-48,H:[108,188],f:[176,120],ft:228},{f:[148,146]},[['chair'],['sled']],
 ['Ayaklar platformun ortasında, omuz genişliğinde.','Dizler yaklaşık 90 derece olana kadar indir.','Topuklardan it, dizleri kilitleme.'],'Çok derine inip belin yastıktan kalkması.',{big:1});
E('legext','quad','Ön bacak izole','Leg Extension','Bacak açma makinesi','Makine',['quad'],[],'S',{h:[122,152],t:-10,H:[120,164],l:[90,-6]},{l:[90,82]},[['chair'],['roll',1]],
 ['Dizin makinenin dönme noktasıyla aynı hizada olsun.','Bacakları düz olana kadar kaldır.','Üstte sık, yavaş indir.'],'Hızlı savurup ağırlığı düşürmek.');
E('lunge','quad','Tek bacak','Dumbbell Lunge','Dumbbell hamle','Dumbbell',['quad','kalca'],['ham'],'S',{h:[146,124],t:3,a:[0,2],f:[186,207],f2:[106,202],ft2:35},{h:[146,160]},[['db']],
 ['Uzun bir adım at, gövden dik.','Arka diz yere yaklaşana kadar in.','Ön topuktan iterek kalk.'],'Ön dizi içe düşürmek.');
E('bulgarian','quad','Tek bacak','Bulgarian Split Squat','Arka ayak sehpada çömelme','Dumbbell',['quad','kalca'],['ham'],'S',{h:[148,122],t:8,a:[0,2],f:[170,207],f2:[86,160],ft2:75},{h:[138,158],t:16},[['bench',50,102,172],['db']],
 ['Arka ayağının üstünü sehpaya koy.','Ön dizi bükerek düz aşağı in.','Ön topuktan iterek kalk.'],'Ön ayağı sehpaya çok yakın koymak.');

// ARKA BACAK
E('rdl','ham','Genel','Romanian Deadlift','Romen deadlift','Halter',['ham','kalca'],['bel','onkol'],'S',{h:[148,116],t:0,H:[156,121],f:[150,207]},{h:[118,124],t:72,H:[166,164]},[['bar']],
 ['Bar uylukta, dizler hafif kırık.','Kalçanı geriye it, barı bacağa yakın indir.','Arka bacak gerilince kalçayı öne it.'],'Dizleri fazla büküp hareketi squat’a çevirmek.',{big:1});
E('lyingcurl','ham','Arka bacak izole','Lying Leg Curl','Yatarak bacak bükme','Makine',['ham'],['baldir'],'S',{h:[150,150],t:90,H:[232,182],l:[-90,-92]},{l:[-90,-196]},[['bench',98,232,162],['roll',-1]],
 ['Yüzüstü yat, dizler yastığın hemen dışında.','Topuklarını kalçana çek.','3 saniyede yavaş indir.'],'Kalçayı yastıktan kaldırmak.');
E('seatedcurl','ham','Arka bacak izole','Seated Leg Curl','Oturarak bacak bükme','Makine',['ham'],['baldir'],'S',{h:[122,152],t:-10,H:[120,164],l:[90,78]},{l:[90,-22]},[['chair'],['roll',-1]],
 ['Diz üstü yastığını sıkıca sabitle.','Topuklarını koltuğun altına çek.','Yavaşça başlangıca dön.'],'Gövdeyi öne arkaya oynatmak.');

// BALDIR
E('calfraise','baldir','Dış baldır','Standing Calf Raise','Ayakta topuk kaldırma','Dumbbell',['baldir'],[],'S',{h:[150,117],t:0,a:[0,2],f:[150,207]},{h:[153,107],f:[154,197],ft:42},[['db']],
 ['Ayak ucunda dur, dizler düz ama kilitli değil.','Topuklarını olabildiğince yükselt.','Üstte 1 saniye bekle, tam aşağı in.'],'Zıplar gibi hızlı yapmak.');
E('seatedcalf','baldir','Alt baldır','Seated Calf Raise','Oturarak topuk kaldırma','Makine',['baldir'],[],'S',{h:[116,162],t:4,H:[152,148],f:[164,207]},{f:[167,197],ft:42},[['stool'],['kneew']],
 ['Yastık diz üstünde, ayak ucu platformda.','Topuklarını kaldır, üstte sık.','Baldır gerilene kadar indir.'],'Yarım hareket yapmak.');

// ---- İkinci paket: C(yeni id, örnek alınan hareket, farklar) ----
const C=(id,from,o)=>{const b=EX.find(e=>e.id===from),{A,B,...r}=o;const e={...b,...r,id,A:A||b.A};e.B=B?{...e.A,...B}:A?{...e.A}:b.B;EX.push(e)};
const RAIL=['line',126,10,126,212];
// GÖĞÜS
C('smithbench','bench',{n:'Smith Machine Bench Press',tr:'Smith makinesinde göğüs itiş',eq:'Smith makinesi',q:[['bench',76,192,162],['line',128,10,128,212],['bar']],A:{...supine,H:[128,88],e:[125,119]},B:{H:[128,137],e:[133,167]},st:['Sehpayı, bar göğsünün ortasına inecek şekilde yerleştir.','Barı çevirip kilitten çıkar, kontrollü indir.','Yukarı it, set sonunda barı kilitle.'],er:'Güvenlik kilitlerini ayarlamadan ağır çalışmak.'});
C('pullover','bench',{n:'Dumbbell Pullover',tr:'Dumbbell ile baş üstü çekiş',eq:'Dumbbell',s:['sirt','triceps'],q:[['bench',76,192,162],['dbv']],A:{...supine,a:[250,262]},B:{a:[182,186]},st:['Sırt üstü yat, tek dumbbell’ı iki elle göğsünün üstünde tut.','Dirsekler hafif kırık, ağırlığı başının arkasına indir.','Göğsünü sıkarak aynı yaydan geri getir.'],er:'Beli sehpadan kaldırıp ağırlığı çok geriye indirmek.'});
C('kneepushup','pushup',{n:'Knee Push-up',tr:'Diz üstünde şınav',s:['triceps','onomuz'],A:{h:[149.5,178.3],t:54.6,H:[202,205],k:[112,205],f:[70,192],ft:70},B:{h:[157,195.7],t:78},q:[['mat']],st:['Dizlerin yerde, eller omuzdan biraz geniş.','Dizden omza düz bir çizgi koru, göğsünü indir.','Yukarı it. 15 tekrar olunca normal şınava geç.'],er:'Kalçayı geride bırakıp sadece başla inmek.'});
C('incpushup','pushup',{n:'Incline Push-up',tr:'Eller yüksekte şınav',z:'Alt ve iç göğüs',A:{h:[139,143],t:49.5,H:[192,162],f:[70,202],ft:70},B:{h:[149,157.5],t:60.6},q:[['bench',172,236,168]],st:['Ellerini sehpaya omuzdan biraz geniş koy.','Vücudun düz, göğsünü sehpaya yaklaştır.','Karnın sıkı, yukarı it.'],er:'Kaygan ya da oynayan bir yüzey kullanmak.'});
C('decline','bench',{n:'Decline Bench Press',tr:'Ters eğimli halter göğüs itiş',z:'Alt ve iç göğüs',A:{h:[178,142],t:-106,f:[222,182],ft:20,H:[128,94],e:[126,126]},B:{H:[142,138],e:[138,170]},q:[['chair'],['bar']],st:['Ayaklarını yastıklara sabitle, baş aşağı eğimli sehpaya yat.','Barı alt göğsüne kontrollü indir.','Yukarı it. Yanında bir yardımcı olsun.'],er:'Ayakları sabitlemeden ağırlığı almak.'});
C('lowcross','crossover',{n:'Low-to-High Cable Fly',tr:'Kabloda aşağıdan yukarı açış',z:'Üst göğüs',p:['ustgogus'],A:{...FR,e:[44,94],H:[66,122]},B:{e:[30,82],H:[6,62]},q:[['cablesF',150,204]],st:['Makaraları en alta al, ortada dur.','Dirsekler hafif kırık, elleri yukarıda göğüs önünde birleştir.','Üst göğsü sık, yavaşça geri dön.'],er:'Omuzları kulağa kaldırarak çekmek.'});
C('incfly','fly',{n:'Incline Dumbbell Fly',tr:'Eğimli dumbbell açış',z:'Üst göğüs',p:['ustgogus'],st:['Sehpayı 30 derece eğime ayarla, sırtını yasla.','Dirsekler hafif kırık, kolları yana doğru aç.','Üst göğsünü sıkarak geri kapat.'],er:'Kolları tamamen düz açıp dirseğe yük bindirmek.'});
C('machincline','machpress',{n:'Machine Incline Press',tr:'Makinede üst göğüs itiş',z:'Üst göğüs',p:['ustgogus'],s:['onomuz','triceps'],B:{H:[172,78],e:[148,92]},st:['Koltuğu, tutamaklar üst göğüs hizasında olacak şekilde ayarla.','Yukarı ve öne doğru it.','Ağırlığı çarptırmadan geri dön.'],er:'Sırtı yastıktan ayırmak.'});
// SIRT
C('chinup','pullup',{n:'Chin-up',tr:'Ters tutuş barfiks',p:['sirt','biceps'],s:['ortasirt'],A:{h:[0,102],t:0,H:[17,-16],f:[9,192]},B:{h:[0,58],f:[9,148]},st:['Barı omuz genişliğinde, avuç içi sana bakacak şekilde tut.','Göğsünü bara doğru çek.','Kollar açılana kadar yavaş in.'],er:'Çeneyi uzatıp yarım tekrar saymak.'});
C('closepull','pulldown',{n:'Close-Grip Pulldown',tr:'Dar tutuş önden çekiş',A:{...sitF,H:[15,32]},B:{H:[14,92]},st:['V tutamağı tak, dizlerini sabitle.','Tutamağı üst göğsüne çek, dirsekler gövdeye yakın.','Kanatların gerilene kadar yavaşça bırak.'],er:'Gövdeyi geriye savurmak.'});
C('dbbentrow','row',{n:'Two-Arm Dumbbell Row',tr:'Eğilerek çift dumbbell çekiş',eq:'Dumbbell',q:[['db']],st:['Kalçadan öne eğil, sırtın düz.','İki dumbbell’ı kalçana doğru çek.','Kürekleri sık, kontrollü indir.'],er:'Sırtı yuvarlamak.'});
C('tbar','row',{n:'T-Bar Row',tr:'T-bar çekiş',eq:'T-bar',q:[['line',60,206,170,150],['bar']],st:['Barı bacaklarının arasına al, kalçadan eğil.','Tutamağı karnına çek, kürekleri birleştir.','Gövde açını bozmadan indir.'],er:'Her tekrarda gövdeyi yukarı kaldırmak.'});
C('machrow','cablerow',{n:'Machine Row',tr:'Makinede oturarak çekiş',eq:'Makine',A:{h:[122,160],t:4,H:[186,112],f:[170,207]},B:{t:-2,H:[140,124]},q:[['stool'],['line',154,100,154,212],['lever',250,60]],st:['Göğsünü yastığa yasla, tutamakları kavra.','Dirseklerini geriye çek, kürekleri sık.','Omuzların öne uzanana kadar bırak.'],er:'Göğsü yastıktan ayırıp belden çekmek.'});
C('invrow','row',{n:'Inverted Row',tr:'Bar altında vücut çekiş',eq:'Vücut ağırlığı',bw:1,s:['biceps','arkaomuz','karin'],A:{h:[164,179.4],t:-74.6,H:[114,103],f:[250,203],ft:-60},B:{h:[168.4,162],t:-63.4},q:[['rod',114,101],['line',114,104,114,212]],st:['Bel hizasındaki barın altına uzan, kollar düz.','Vücudun tahta gibi düz, göğsünü bara çek.','Yavaşça aşağı in. Zor gelirse dizlerini bük.'],er:'Kalçayı düşürmek.'});
C('bbshrug','shrug',{n:'Barbell Shrug',tr:'Halterle omuz silkme',eq:'Halter',q:[['barF']],st:['Barı omuz genişliğinde, kollar düz tut.','Omuzlarını dümdüz yukarı kaldır.','1 saniye bekle, yavaş indir.'],er:'Dirsekleri bükerek çekmek.'});
C('rackpull','deadlift',{n:'Rack Pull',tr:'Diz hizasından halter kaldırma',p:['bel','trapez'],s:['kalca','ham','onkol'],A:{h:[124,130],t:48,H:[166,152],f:[150,207]},B:{h:[148,116],t:0,H:[154,124]},q:[['bench',146,196,180],['bar']],st:['Barı diz hizasındaki desteklere koy.','Sırtın düz, kalçanı öne iterek doğrul.','Barı bacağına yakın tutarak indir.'],er:'Üstte geriye yatmak.'});
C('goodmorning','rdl',{g:'sirt',z:'Bel ve arka zincir',n:'Good Morning',tr:'Bar sırtta öne eğilme',p:['bel','ham'],s:['kalca'],big:0,A:{...stand,t:4,H:[158,64],e:[142,88]},B:{h:[122,126],t:68,H:[180,116],e:[160,134]},q:[['barSh']],st:['Bar üst sırtta, dizler hafif kırık.','Kalçanı geriye iterek öne eğil, sırtın düz.','Arka bacak gerilince doğrul. Boş barla başla.'],er:'Ağır kiloyla başlamak ve beli yuvarlamak.'});
C('superman','backext',{n:'Superman',tr:'Yüzüstü kol ve bacak kaldırma',p:['bel'],s:['kalca','arkaomuz'],A:{h:[146,201],t:90,a:[88,88],l:[-90,-90]},B:{t:76,a:[106,108],l:[-101,-104]},q:[['mat']],st:['Yüzüstü uzan, kollar önde.','Kollarını ve bacaklarını aynı anda yerden kaldır.','2 saniye bekle, yavaş in.'],er:'Boynu geriye atmak. Bakışların yerde kalsın.'});
// OMUZ
C('arnold','dbshoulder',{n:'Arnold Press',tr:'Döndürerek omuz itiş',A:{...sitF,e:[28,116],H:[14,86]},B:{e:[36,66],H:[30,34]},st:['Dumbbell’lar göğüs önünde, avuç içi sana baksın.','Yukarı iterken bileklerini dışa çevir.','İndirirken aynı şekilde geri çevir.'],er:'Dönüşü aceleye getirmek.'});
C('pike','ohp',{n:'Pike Push-up',tr:'Kalça yukarıda şınav',eq:'Vücut ağırlığı',bw:1,v:'S',s:['triceps','ustgogus'],A:{h:[156,126],t:118,H:[222,205],f:[110,203],ft:40},B:{t:140},q:[['mat']],st:['Şınav pozisyonunda kalçanı yukarı kaldır, ters V ol.','Başını ellerinin arasına doğru indir.','Omuzlarınla yukarı it.'],er:'Kalçayı düşürüp normal şınava dönmek.'});
C('cablefront','frontraise',{n:'Cable Front Raise',tr:'Kabloda öne kaldırış',eq:'Kablo',q:[['cable',62,204]],st:['Alçak makaraya sırtını dön, kablo bacaklarının arasından geçsin.','Kolları omuz hizasına kaldır.','Kablonun gerginliğini koruyarak indir.'],er:'Geriye yaslanarak kaldırmak.'});
C('machlateral','lateral',{n:'Machine Lateral Raise',tr:'Makinede yana açış',eq:'Makine',A:{...sitF,a:[8,40]},B:{a:[84,120]},q:[['seatF'],['pads']],st:['Dirseklerini yastıklara daya, göğsün dik.','Dirseklerinle iterek omuz hizasına kaldır.','Yavaşça indir.'],er:'Elle itmek. Güç dirsekten gelmeli.'});
C('uprightrow','lateral',{n:'Upright Row',tr:'Ayakta dik çekiş',eq:'Halter',p:['yanomuz','trapez'],s:['biceps'],A:{...FR,e:[30,94],H:[14,122]},B:{e:[48,70],H:[14,82]},q:[['barF']],st:['Barı omuz genişliğinde tut.','Dirsekleri yana açarak barı göğüs ortasına çek.','Kontrollü indir.'],er:'Dirsekleri omuzdan yukarı çıkarmak. Omuz sıkışabilir.'});
C('rearfly','facepull',{n:'Bent-Over Rear Delt Fly',tr:'Eğilerek arka omuz açış',eq:'Dumbbell',A:{h:[126,126],t:70,H:[182,168],e:[180,138],f:[148,207]},B:{H:[166,96],e:[172,104]},q:[['db']],st:['Kalçadan öne eğil, dumbbell’lar aşağıda.','Dirsekler hafif kırık, kolları iki yana aç.','Omuz hizasında dur, yavaş indir.'],er:'Sırtla çekip kürekleri sıkmak.'});
// BICEPS
C('ezcurl','curl',{n:'EZ Bar Curl',tr:'Z barla biceps büküş',eq:'Z bar',st:['Z barı eğimli yerlerinden tut, bileklerin rahat olsun.','Dirsekler sabit, barı göğse kaldır.','Yavaşça indir.'],er:'Dirsekleri öne kaydırmak.'});
C('concentration','dbcurl',{n:'Concentration Curl',tr:'Oturarak tek kol büküş',z:'Uzun baş',A:{h:[112,162],t:40,a:[16,22],f:[162,207]},B:{a:[16,142]},q:[['stool'],['db1']],st:['Otur, dirseğini uyluğunun iç tarafına daya.','Dumbbell’ı omzuna doğru kaldır.','Üstte sık, kolu tamamen aç.'],er:'Gövdeyi geriye çekerek kaldırmak.'});
C('machcurl','preacher',{n:'Machine Preacher Curl',tr:'Makinede biceps büküş',eq:'Makine',q:[['stool'],['preach'],['lever',240,120]],st:['Dirsekleri makinenin dönme noktasına hizala.','Üst kol yastıkta kalsın, tutamakları çek.','Yavaşça bırak.'],er:'Ağırlığı çarptırmak.'});
C('ropehammer','cablecurl',{n:'Rope Hammer Curl',tr:'Halatla çekiç büküş',z:'Dış biceps',p:['biceps','onkol'],s:[],st:['Alçak makaraya halat tak, avuçlar birbirine baksın.','Dirsekler sabit, halatı omzuna çek.','Gerginliği koruyarak indir.'],er:'Bilekleri bükmek.'});
C('highcurl','cablecurl',{n:'High Cable Curl',tr:'Yüksek kabloda çift kol büküş',v:'F',A:{...FR,a:[92,92]},B:{a:[92,212]},q:[['cablesF',150,26]],st:['İki yüksek makaranın ortasında kollar yana açık dur.','Ellerini başına doğru bük.','Kolları yavaşça aç.'],er:'Dirsekleri aşağı düşürmek.'});
// TRICEPS
C('rope','pushdown',{n:'Rope Pushdown',tr:'Halatla aşağı itiş',st:['Halatı tut, dirsekler gövdenin yanında.','Aşağı it ve altta halatı iki yana aç.','1 saniye sık, yavaş çık.'],er:'Omuzlarla bastırmak.'});
C('cableoh','ohext',{n:'Overhead Cable Extension',tr:'Kabloda baş üstü açış',eq:'Kablo',A:{...stand,h:[142,117],t:24,a:[146,276]},B:{a:[146,150]},q:[['cable',52,66]],st:['Makaraya sırtını dön, halatı başının arkasında tut.','Üst kollar sabit, halatı öne ve yukarı uzat.','Ense arkasına doğru yavaş dön.'],er:'Beli kavislendirmek.'});
C('dbskull','skull',{n:'Dumbbell Skull Crusher',tr:'Dumbbell ile yatarak triceps açış',eq:'Dumbbell',q:[['bench',76,192,162],['dbv']],st:['Sırt üstü yat, avuçlar birbirine baksın.','Dumbbell’ları kulaklarının yanına indir.','Üst kol sabit, yukarı aç.'],er:'Dirsekleri yana açmak.'});
C('diamond','pushup',{g:'triceps',z:'Genel',n:'Diamond Push-up',tr:'Elmas şınav',p:['triceps'],s:['gogus','onomuz','karin'],st:['Ellerini göğsünün altında elmas şekli yapacak kadar yaklaştır.','Dirsekler gövdeye yakın in.','Kolları tam açarak kalk.'],er:'Dirsekleri yana açmak.'});
C('tridips','dips',{g:'triceps',z:'Genel',n:'Triceps Dips',tr:'Dik gövdeyle paralel bar',p:['triceps'],s:['gogus','onomuz'],A:{h:[158,117],t:0,H:[164,118],l:[10,-80]},B:{h:[156,146],t:6},st:['Paralel barda gövdeni dik tut.','Dirsekler geriye baksın, 90 dereceye kadar in.','Kolları açarak yüksel.'],er:'Öne eğilip yükü göğse vermek.'});
C('machdip','machpress',{g:'triceps',z:'Genel',n:'Machine Dip',tr:'Makinede aşağı itiş',p:['triceps'],s:['gogus','onomuz'],A:{...seat,H:[152,128],e:[118,130]},B:{H:[146,162],e:[132,134]},q:[['chair'],['lever',236,110]],st:['Sırtını yasla, tutamakları yanlarında tut.','Dirsekler geride, aşağı doğru it.','Yavaşça yüksel.'],er:'Omuzları kulağa kaldırmak.'});
// BİLEK
C('revwrist','wristcurl',{n:'Reverse Wrist Curl',tr:'Ters bilek büküş',z:'Ön kol dışı',st:['Ön kollar uylukta, avuç içi aşağı.','Elinin üstünü yukarı kaldır.','Yavaş indir. Hafif kilo yeter.'],er:'Ağır kiloyla bileği zorlamak.'});
C('deadhang','farmer',{n:'Dead Hang',tr:'Barda asılı kalma',eq:'Vücut ağırlığı',bw:1,v:'K',p:['onkol'],s:['sirt'],A:{h:[0,102],t:0,H:[30,-16],f:[9,192]},B:{h:[0,100.5],f:[9,190]},q:[['fixF',-16]],st:['Barı omuz genişliğinde kavra.','Kollar düz, omuzlar hafif aktif asılı kal.','Süreyi saniye olarak kaydet.'],er:'Barı bırakırken yere atlamak.'});
// KARIN
C('lyingraise','legraise',{n:'Lying Leg Raise',tr:'Yatarak bacak kaldırma',s:[],A:{h:[142,200],t:-90,a:[88,88],l:[91,91]},B:{l:[168,172]},q:[['mat']],st:['Sırt üstü yat, ellerini kalçanın yanına koy.','Bacaklarını dik olana kadar kaldır.','Belin yerden kalkmadan yavaş indir.'],er:'Belin yerden kopması. O noktadan aşağı inme.'});
C('kneeraise','legraise',{n:'Hanging Knee Raise',tr:'Asılarak diz çekme',B:{h:[146,103],t:-4,l:[96,-4]},st:['Barda kollar düz asıl.','Dizlerini göğsüne doğru çek.','Sallanmadan indir.'],er:'Hız alıp savrulmak.'});
C('bicycle','crunch',{n:'Bicycle Crunch',tr:'Bisiklet mekiği',z:'Yan karın',p:['karin','yankarin'],A:{h:[160,199],t:-62,ra:[118,252],l:[152,62],l2:[102,98]},B:{l:[102,98],l2:[152,62]},st:['Sırt üstü yat, eller başın yanında.','Bir dirseğini karşı dizine yaklaştır, diğer bacağını uzat.','Yavaş ve sırayla değiştir.'],er:'Hızlanıp boynu çekmek.'});
C('climber','plank',{n:'Mountain Climber',tr:'Dağcı',sec:1,s:['onomuz','quad'],A:{h:[153,168],t:66.5,H:[208,205],l:[-68,-68],l2:[80,-45]},B:{l:[80,-45],l2:[-68,-68]},q:[['mat']],st:['Şınav pozisyonunda başla.','Dizlerini sırayla göğsüne çek.','Kalçan sabit kalsın. Süreyi saniye olarak kaydet.'],er:'Kalçayı havaya kaldırmak.'});
C('vup','crunch',{n:'V-up',tr:'V mekik',z:'Genel',A:{h:[158,200],t:-88,a:[266,266],l:[91,91]},B:{t:-42,a:[112,112],l:[132,132]},st:['Sırt üstü yat, kollar başının üstünde.','Kol ve bacaklarını aynı anda kaldırıp ortada buluştur.','Kontrollü şekilde uzan.'],er:'Belden savrularak kalkmak.'});
C('hollow','plank',{n:'Hollow Hold',tr:'Çukur duruş',s:['quad'],A:{h:[158,199],t:-76,a:[256,256],l:[102,102]},B:{h:[158,198],t:-74},q:[['mat']],st:['Sırt üstü yat, belini yere bastır.','Omuzlarını ve bacaklarını hafif kaldır.','Belin yerde kaldığı sürece tut.'],er:'Belin yerden kalkması. Zor gelirse dizlerini bük.'});
// KALÇA
C('singlebridge','glutebridge',{n:'Single-Leg Glute Bridge',tr:'Tek bacak kalça köprüsü',A:{h:[150,200],t:-90,a:[88,88],f:[196,207],l2:[118,112]},B:{h:[146,178],t:-108,l2:[112,108]},st:['Sırt üstü yat, bir ayağını yerden kaldır.','Yerdeki topuğundan iterek kalçanı kaldır.','Kalçan yana düşmesin, yavaş in.'],er:'Kalçanın bir tarafını düşürmek.'});
C('donkey','cablekick',{n:'Donkey Kick',tr:'Emekleme pozisyonunda tekme',eq:'Vücut ağırlığı',bw:1,A:{h:[130,161],t:80,H:[190,206],l:[0,-88],l2:[0,-88]},B:{l:[-98,-186]},q:[['mat']],st:['Eller omuzların, dizler kalçanın altında.','Dizin bükük, topuğunu tavana doğru it.','Belin oynamadan indir.'],er:'Beli çukurlaştırmak.'});
C('pullthrough','rdl',{g:'kalca',z:'Büyük kalça kası',n:'Cable Pull-Through',tr:'Bacak arasından kablo çekiş',eq:'Kablo',p:['kalca','ham'],s:['bel'],big:0,A:{h:[120,124],t:70,H:[142,158],f:[150,207]},B:{h:[148,116],t:0,H:[164,122]},q:[['cable',44,204]],st:['Alçak makaraya sırtını dön, halatı bacak arasından tut.','Kalçanı geriye it.','Kalçanı öne iterek doğrul, üstte sık.'],er:'Kolla çekmek.'});
C('swing','pullthrough',{n:'Dumbbell Swing',tr:'Dumbbell savurma',eq:'Dumbbell',s:['bel','onomuz'],B:{h:[148,116],t:0,H:[214,72]},q:[['dbv']],st:['Kalçadan eğil, ağırlığı bacak arasına al.','Kalçanı hızla öne iterek ağırlığı göğüs hizasına savur.','Ağırlık inerken tekrar kalçadan eğil.'],er:'Kolla kaldırmak ya da çömelmek.'});
C('sumo','abductor',{z:'Büyük kalça kası',n:'Sumo Deadlift',tr:'Geniş duruş halter kaldırma',eq:'Halter',p:['kalca','adduktor','quad'],s:['bel','trapez','onkol'],big:1,A:{h:[0,150],t:0,k:[46,170],f:[48,207],e:[17,142],H:[13,184]},B:{h:[0,122],k:[34,164],e:[20,98],H:[13,128]},q:[['barF']],st:['Ayaklar geniş, parmak uçları dışa dönük.','Eller bacakların arasında, sırtın düz, yeri iterek kalk.','Barı aynı yoldan indir.'],er:'Dizlerin içe çökmesi.'});
// ÖN BACAK
C('bwsquat','goblet',{n:'Bodyweight Squat',tr:'Ağırlıksız çömelme',eq:'Vücut ağırlığı',bw:1,A:{...stand,t:2,a:[18,20]},B:{h:[112,163],t:34,a:[88,90]},q:[],st:['Ayaklar omuz genişliğinde, kollar önde.','Kalçanı geriye vererek çömel.','Topuklardan iterek kalk.'],er:'Topukları kaldırmak.'});
C('frontsquat','squat',{n:'Front Squat',tr:'Bar önde çömelme',p:['quad'],s:['kalca','karin'],A:{...stand,t:2,H:[169,62],e:[180,82]},B:{h:[114,164],t:20,H:[150,112],e:[166,128]},q:[['bar']],big:1,st:['Bar ön omuzların üstünde, dirsekler yukarıda.','Gövden dik kalarak çömel.','Dirseklerini düşürmeden kalk.'],er:'Dirsekleri düşürüp barı öne kaçırmak.'});
C('smithsquat','squat',{n:'Smith Machine Squat',tr:'Smith makinesinde çömelme',eq:'Smith makinesi',A:{h:[146,117],t:3,H:[152,64],e:[136,88],f:[168,207]},B:{h:[122,162],t:22,H:[152,116],e:[134,138]},q:[['line',137,4,137,212],['barSh']],st:['Bar üst sırtta, ayaklar barın biraz önünde.','Kontrollü çömel, sırtın düz.','Topuklardan iterek kalk.'],er:'Güvenlik kilitlerini ayarlamamak.'});
C('hack','squat',{n:'Hack Squat',tr:'Hack squat makinesi',eq:'Makine',p:['quad'],s:['kalca'],A:{h:[136,122],t:-24,H:[122,74],e:[132,98],f:[176,200],ft:14},B:{h:[118,158],H:[104,110],e:[114,134]},q:[['line',70,40,150,212],['backpad']],st:['Sırtını yastığa, omuzlarını desteklere yasla.','Dizler yaklaşık 90 derece olana kadar in.','Topuklardan it, dizleri kilitleme.'],er:'Kalçayı yastıktan ayırmak.'});
C('wallsit','squat',{n:'Wall Sit',tr:'Duvarda oturma',eq:'Vücut ağırlığı',bw:1,sec:1,big:0,p:['quad'],s:['kalca'],A:{h:[116,161],t:0,a:[10,60],f:[162,207]},B:{h:[116,162.5]},q:[['line',98,20,98,212]],st:['Sırtını duvara yasla, sandalyede oturur gibi in.','Dizler 90 derece, topuklar yerde.','Süreyi saniye olarak kaydet.'],er:'Elleri dizlere bastırmak.'});
C('stepup','lunge',{n:'Dumbbell Step-up',tr:'Sehpaya çıkış',A:{h:[150,121],t:12,a:[0,2],f:[182,176],f2:[136,203]},B:{h:[178,86],t:2,f2:[172,174]},q:[['bench',154,218,184],['db']],st:['Bir ayağını sağlam bir sehpaya tam bas.','Üstteki topuğundan iterek çık.','Aynı bacakla kontrollü in.'],er:'Alttaki ayakla zıplayarak çıkmak.'});
C('revlunge','lunge',{n:'Reverse Lunge',tr:'Geriye hamle',st:['Ayakta dik dur, bir adım geriye at.','Arka diz yere yaklaşana kadar in.','Ön topuktan iterek başlangıca dön.'],er:'Gövdeyi öne düşürmek.'});
// ARKA BACAK
C('dbrdl','rdl',{n:'Dumbbell Romanian Deadlift',tr:'Dumbbell ile Romen deadlift',eq:'Dumbbell',big:0,q:[['db']],st:['Dumbbell’lar uyluğun önünde, dizler hafif kırık.','Kalçanı geriye it, ağırlıkları bacağına yakın indir.','Kalçanı öne iterek doğrul.'],er:'Sırtı yuvarlamak.'});
C('singlerdl','dbrdl',{n:'Single-Leg Romanian Deadlift',tr:'Tek bacak Romen deadlift',z:'Tek bacak',A:{h:[149,116],t:0,H:[156,121],f:[150,207],l2:[-6,-12]},B:{h:[136,119],t:74,H:[184,164],l2:[-82,-88]},st:['Tek ayak üstünde dur, diz hafif kırık.','Öne eğilirken diğer bacağını geriye uzat.','Dengeni koruyarak doğrul.'],er:'Kalçayı yana çevirmek.'});
C('standcurl','lyingcurl',{n:'Standing Leg Curl',tr:'Ayakta tek bacak bükme',A:{h:[146,116.5],t:8,H:[196,96],l:[2,-6],f2:[146,207]},B:{l:[0,-104]},q:[['line',200,60,200,212],['roll',-1]],st:['Makinede ayakta dur, tutamaklara tutun.','Topuğunu kalçana doğru çek.','Yavaşça indir, sonra diğer bacağa geç.'],er:'Kalçadan öne eğilmek.'});
C('nordic','lyingcurl',{n:'Nordic Curl',tr:'Diz üstünde öne inme',eq:'Vücut ağırlığı',bw:1,s:['kalca','bel'],A:{h:[114,160],t:3,a:[20,110],k:[110,205],f:[66,206],ft:40},B:{h:[143,174],t:46,a:[40,110]},q:[['mat'],['line',56,196,78,196]],st:['Diz çök, ayak bileklerini sabitle.','Dizden başa düz kalarak yavaşça öne in.','Ellerinle destek alıp geri kalk.'],er:'Kalçadan bükülmek. Çok zorlayıcıdır, az tekrarla başla.'});
// BALDIR
C('singlecalf','calfraise',{n:'Single-Leg Calf Raise',tr:'Tek ayak topuk kaldırma',eq:'Vücut ağırlığı',bw:1,A:{h:[150,117],t:0,H:[196,92],f:[150,207],l2:[4,-70]},B:{h:[153,107],f:[154,197],ft:42},q:[['line',200,50,200,212]],st:['Bir yere tutun, tek ayak üstünde dur.','Topuğunu olabildiğince yükselt.','Yavaş in, sonra diğer ayağa geç.'],er:'Dizi bükerek yaylanmak.'});
C('smithcalf','calfraise',{n:'Smith Machine Calf Raise',tr:'Smith makinesinde topuk kaldırma',eq:'Smith makinesi',A:{h:[150,117],t:2,H:[157,65],e:[141,89],f:[150,207]},B:{h:[153,107],H:[160,55],e:[144,79],f:[154,197],ft:42},q:[['line',142,4,142,212],['barSh']],st:['Bar üst sırtta, ayak uçların basamakta.','Topuklarını yükselt, üstte bekle.','Baldır gerilene kadar indir.'],er:'Hızlı ve yarım tekrar yapmak.'});
C('presscalf','legpress',{g:'baldir',z:'Dış baldır',n:'Leg Press Calf Raise',tr:'Bacak itiş makinesinde baldır',p:['baldir'],s:[],big:0,A:{h:[112,176],t:-48,H:[108,188],f:[170,122],ft:236},B:{f:[176,116],ft:200},st:['Ayak uçlarını platformun alt kenarına koy.','Dizler hafif kırık, parmak ucuyla it.','Baldır gerilene kadar geri dön.'],er:'Dizleri kilitlemek.'});
EX.sort((a,b)=>G.findIndex(g=>g[0]===a.g)-G.findIndex(g=>g[0]===b.g));
