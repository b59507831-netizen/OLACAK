(function(){
var A=['x','y','z','?'],D=['x','y','z','?','up','down','left','right','front','back'];
function f(n,t,o){o=o||{};o.n=n;o.t=t;return o}
var B=function(n,o){return f(n,'block',o)},N=function(n,o){return f(n,'num',o)},S=function(n,l,o){o=o||{};o.l=l;return f(n,'sel',o)},T=function(n,o){return f(n,'text',o)};
var C=[
['Alan doldurma / değiştirme',[
 ['set','s','Seçimi bloğa çevir (set)',[B('Blok')],'Seçili alanın tamamını bu blokla doldurur.'],
 ['param2','param2','Yön / param2 ayarla',[N('param2 (0-23)',{def:0})],'Seçili alandaki bloklara param2 verir (merdiven, kapı yönü vb.).'],
 ['replace','r','Değiştir (replace)',[B('Aranan blok'),B('Yeni blok')],'Alandaki bir bloğu başka bloğa çevirir.'],
 ['replaceinverse','ri','Tersini değiştir (replaceinverse)',[B('Korunacak blok'),B('Yeni blok')],'Belirtilen blok DIŞINDAKİ her şeyi değiştirir.'],
 ['mix','mix','Karıştır (mix)',[B('Blok 1'),N('Oran 1',{opt:1}),B('Blok 2'),N('Oran 2',{opt:1}),B('Blok 3',{opt:1}),N('Oran 3',{opt:1}),B('Blok 4',{opt:1}),N('Oran 4',{opt:1})],'Alanı bloklarla rastgele karışık doldurur. Oran boşsa eşit.'],
 ['deleteblocks','deleteblocks','Blokları sil',[],'Seçili alanı tamamen siler.'],
 ['drain','drain','Suyu boşalt (drain)',[],'Alandaki sıvıları siler.'],
 ['clearcut','clearcut','Ağaç temizle (clearcut)',[],'Alandaki ağaç ve yaprakları keser.'],
 ['fixlight','fixlight','Işığı düzelt',[],''],['fixliquid','fixliquid','Sıvıyı düzelt',[],''],
 ['clearobjects','clro','Nesneleri temizle',[],'Alandaki yere düşmüş eşyaları vb. siler.']]],
['Şekiller',[
 ['cube','cube','Küp / kutu',[N('Genişlik',{def:5}),N('Yükseklik',{def:5}),N('Uzunluk',{def:5}),B('Blok')],''],
 ['hollowcube','hcube','Boş küp / kutu',[N('Genişlik',{def:5}),N('Yükseklik',{def:5}),N('Uzunluk',{def:5}),B('Blok')],''],
 ['sphere','spr','Küre',[N('Yarıçap',{def:5}),B('Blok')],''],
 ['hollowsphere','hspr','Boş küre',[N('Yarıçap',{def:5}),B('Blok')],''],
 ['dome','do','Kubbe',[N('Yarıçap',{def:5}),B('Blok')],''],
 ['hollowdome','hdo','Boş kubbe',[N('Yarıçap',{def:5}),B('Blok')],''],
 ['cylinder','cyl','Silindir',[S('Eksen',A),N('Uzunluk',{def:5}),N('Yarıçap 1',{def:3}),N('Yarıçap 2',{opt:1}),B('Blok')],'Yarıçap 2 verirsen koni/kesik koni olur.'],
 ['hollowcylinder','hcyl','Boş silindir',[S('Eksen',A),N('Uzunluk',{def:5}),N('Yarıçap 1',{def:3}),N('Yarıçap 2',{opt:1}),B('Blok')],''],
 ['pyramid','pyr','Piramit',[S('Eksen',A),N('Yükseklik',{def:5}),B('Blok')],''],
 ['hollowpyramid','hpyr','Boş piramit',[S('Eksen',A),N('Yükseklik',{def:5}),B('Blok')],''],
 ['spiral','spl','Spiral',[N('Uzunluk',{def:10}),N('Yükseklik',{def:10}),N('Aralık',{def:2}),B('Blok')],'']]],
['Kopyala / taşı / çevir',[
 ['copy','c','Kopyala (copy)',[S('Yön',A),N('Miktar',{def:5})],'Seçimi verilen yönde miktar kadar öteye kopyalar.'],
 ['move','m','Taşı (move)',[S('Yön',A),N('Miktar',{def:5})],'Seçimi taşır.'],
 ['stack','stk','Tekrarla (stack)',[S('Yön',A),N('Adet',{def:3})],'Seçimi yön boyunca arka arkaya çoğaltır.'],
 ['stack2','stack2','Tekrarla 2 (stack2)',[N('Adet',{def:3}),N('X',{def:0}),N('Y',{def:0}),N('Z',{def:0})],'Her kopya x,y,z kadar kayık.'],
 ['flip','fl','Aynala (flip)',[S('Eksen',A)],''],
 ['rotate','rot','Döndür (rotate)',[S('Eksen',A),S('Açı',['90','180','270','-90'])],''],
 ['transpose','tps','Eksen değiştir (transpose)',[S('Eksen 1',A),S('Eksen 2',A)],''],
 ['stretch','sch','Ölçekle (stretch)',[N('X kat',{def:2}),N('Y kat',{def:2}),N('Z kat',{def:2})],'Tam sayı katları.'],
 ['orient','ort','Yönlendir (orient)',[S('Açı',['90','180','270','-90'])],'Alandaki yönlü blokları (merdiven vb.) açıya göre çevirir.']]],
['Seçim',[
 ['pos1','1','Köşe 1 (/1)',[],'Bulunduğun yeri 1. köşe yapar.'],
 ['pos2','2','Köşe 2 (/2)',[],''],
 ['fixedpos','fp','Sabit köşe (fixedpos)',[S('Köşe',['set1','set2']),N('X',{def:0}),N('Y',{def:0}),N('Z',{def:0})],'Koordinatla köşe belirler.'],
 ['shift','shift','Kaydır (shift)',[S('Yön',D),T('Miktar (+/-)',{def:'5'})],'Seçim alanını kaydırır.'],
 ['expand','expand','Genişlet (expand)',[S('Yön',D),T('Miktar (+/-)',{def:'5'}),T('Ters yön miktarı',{opt:1})],''],
 ['contract','contract','Daralt (contract)',[S('Yön',D),T('Miktar (+/-)',{def:'5'}),T('Ters yön miktarı',{opt:1})],''],
 ['outset','outset','Dışa genişlet (outset)',[S('Yön',['','h','v'],{opt:1}),N('Miktar',{def:1})],'h = yatay, v = dikey, boş = her yön.'],
 ['inset','inset','İçe daralt (inset)',[S('Yön',['','h','v'],{opt:1}),N('Miktar',{def:1})],''],
 ['volume','v','Hacim (volume)',[],'Seçilen blok sayısını söyler.'],
 ['mark','mk','Köşeleri göster (mark)',[],''],['unmark','umk','Köşeleri gizle (unmark)',[],''],
 ['reset','rst','Seçimi sıfırla (reset)',[],'']]],
['Dosya / fırça / diğer',[
 ['save','save','Kaydet (save)',[T('Dosya adı')],'Seçimi sunucuda .we dosyası olarak kaydeder.'],
 ['load','load','Yükle (load)',[T('Dosya adı')],'Kayıtlı yapıyı 1. köşeye yükler.'],
 ['mtschemcreate','mtschemcreate','Şema oluştur (mtschemcreate)',[T('Dosya adı')],''],
 ['mtschemplace','mtschemplace','Şema yerleştir (mtschemplace)',[T('Dosya adı')],''],
 ['brush','brush','Fırça (brush)',[T('Komut ve parametre (veya none)',{def:'none'})],'Elindeki alete komut bağlar. Örn: set stone'],
 ['cubeapply','cubeapply','Küp alanına uygula (cubeapply)',[T('Boyut (5 veya 5 5 5)'),T('Komut ve parametre')],''],
 ['inspect','i','Denetle (inspect)',[S('Durum',['on','off'])],'Bloklara bakıp kim koydu bilgisi.'],
 ['hide','hi','Gizle (hide)',[],''],['restore','rsr','Geri getir (restore)',[],''],
 ['suppress','sup','Bastır (suppress)',[B('Blok')],''],['highlight','hlt','Vurgula (highlight)',[B('Blok')],'']]]
];
var map={};
var $=function(i){return document.getElementById(i)};
var sel=$('wc');
if(!sel)return;
C.forEach(function(g){var og=document.createElement('optgroup');og.label=g[0];g[1].forEach(function(c){map[c[0]]=c;var o=document.createElement('option');o.value=c[0];o.textContent=c[2];og.appendChild(o)});sel.appendChild(og)});
var vals={};
function build(){
 var c=map[sel.value],box=$('wf');for(var k in vals){vals[k].oninput=vals[k].onchange=null}box.innerHTML='';vals={};
 c[3].forEach(function(fd,i){
  var w=document.createElement('label');w.style.cssText='display:flex;flex-direction:column;font-size:12px;gap:2px';
  w.appendChild(document.createTextNode(fd.n+(fd.opt?' (isteğe bağlı)':'')));
  var el;
  if(fd.t=='sel'){el=document.createElement('select');fd.l.forEach(function(v){var o=document.createElement('option');o.value=v;o.textContent=v===''?'(boş)':v;el.appendChild(o)})}
  else{el=document.createElement('input');if(fd.t=='num'){el.type='number';el.style.width='80px'}else if(fd.t=='block'){el.setAttribute('list','dl');el.placeholder='blok';el.style.width='160px'}else{el.style.width='140px'}
   if(fd.def!==undefined)el.value=fd.def}
  el.oninput=el.onchange=upd;w.appendChild(el);box.appendChild(w);vals[i]=el});
 $('wd').textContent=c[4]||'';upd()}
function line(){
 var c=map[sel.value],parts=[];
 for(var i=0;i<c[3].length;i++){if(!vals[i])return '';var v=String(vals[i].value).trim();if(v===''){if(c[3][i].opt)continue;if(c[3][i].t=='sel')continue;return ''}parts.push(v)}
 return ($('wp').value||'/')+c[1]+(parts.length?' '+parts.join(' '):'')}
function upd(){var l=line();$('wo').value=l;$('wo').style.opacity=l?1:.5}
function copy(t,btn){
 function ok(){if(btn){var o=btn.textContent;btn.textContent='Kopyalandı';setTimeout(function(){btn.textContent=o},1200)}}
 function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}document.body.removeChild(a)}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()}
sel.onchange=build;$('wp').oninput=upd;
$('wcp').onclick=function(){var l=$('wo').value;if(l)copy(l,this)};
$('wad').onclick=function(){var l=$('wo').value;if(!l)return;var t=$('wl');t.value+=(t.value&&!/\n$/.test(t.value)?'\n':'')+l+'\n'};
$('wall').onclick=function(){var t=$('wl').value.trim();if(t)copy(t,this)};
$('wclr').onclick=function(){if($('wl').value&&!confirm('Liste silinsin mi?'))return;$('wl').value=''};
build();
})();
