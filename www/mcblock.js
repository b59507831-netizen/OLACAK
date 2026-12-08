/* ---- Minecraft tarzı dokulu 3B blok önizleme (izometrik küp, piksel doku) ---- */
const TEXPACK={};let TXHAS=false;const FC=new Map();
function mrand(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const h2r=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(h||'');const n=m?parseInt(m[1],16):0x808080;return[n>>16,n>>8&255,n&255]};
const clp=v=>v<0?0:v>255?255:v|0,mulc=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
function pix(fn){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d'),d=x.createImageData(16,16);for(let y=0;y<16;y++)for(let i=0;i<16;i++){const p=fn(i,y);if(!p)continue;const o=(y*16+i)*4;d.data[o]=clp(p[0]);d.data[o+1]=clp(p[1]);d.data[o+2]=clp(p[2]);d.data[o+3]=p[3]==null?255:p[3]}x.putImageData(d,0,0);return c}
const ORE={coal:[30,30,30],iron:[216,175,147],gold:[252,238,75],diamond:[93,236,245],redstone:[255,20,20],lapis:[28,74,192],emerald:[23,221,98],copper:[231,124,86],quartz:[236,230,223]};
function procFaces(s,hex){const R=mrand(s),B=h2r(hex),nz=(a,k)=>mulc(a,1+(R()-.5)*k);let top,side,tr=false;const sp=(a,k)=>pix(()=>nz(a,k));
if(/grass_block/.test(s)){const G=[110,172,70],D=[134,96,67];top=sp(G,.3);const e=[];for(let x=0;x<16;x++)e.push(3+(R()<.45?1:0)+(R()<.2?1:0));side=pix((x,y)=>y<e[x]?nz(G,.3):nz(D,.34))}
else if(/(^|_)(dirt|podzol|mycelium|farmland)/.test(s)){top=side=sp(B,.36)}
else if(/glass/.test(s)){tr=true;top=side=pix((x,y)=>{if(x==0||y==0||x==15||y==15)return[B[0]*.9+25,B[1]*.9+25,B[2]*.9+25,255];if((x==y&&x>1&&x<6)||(x==y+1&&x>2&&x<5)||(x==13-y&&y>8&&y<12))return[255,255,255,190];return[B[0],B[1],B[2],38]})}
else if(/leaves/.test(s)){tr=true;top=side=pix(()=>{const r=R();if(r<.2)return[0,0,0,0];return mulc(B,.6+R()*.7)})}
else if(/_ore$/.test(s)){const k=Object.keys(ORE).find(o=>s.includes(o)),oc=ORE[k]||B,base=/deepslate/.test(s)?[85,85,90]:/nether/.test(s)?[115,54,54]:[125,125,125];const dots=new Set();for(let i=0;i<7;i++){const x=1+(R()*13|0),y=1+(R()*13|0);for(const[dx,dy]of[[0,0],[1,0],[0,1],[1,1]])dots.add((x+dx)+','+(y+dy))}top=side=pix((x,y)=>dots.has(x+','+y)?nz(oc,.3):nz(base,.26))}
else if(/(_log|_stem|_hyphae|stripped_wood|(^|_)wood)$|^log_|_wood:/.test(s)){const st=/stripped/.test(s),col=[];for(let x=0;x<16;x++)col.push(.72+R()*.4);const bk=mulc(B,.62),inn=mulc(B,1.15);side=pix((x,y)=>nz(st?B:bk,.14).map((v,i)=>v*(st?1:col[x])));top=pix((x,y)=>{const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));if(d>6.6)return nz(bk,.2);return nz(((d|0)%2)?inn:mulc(B,.92),.1)})}
else if(/planks|^(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|bamboo|crimson|warped|pine|apple|junglewood)(_(stairs|slab|fence)|$)/.test(s)||/stripped_wood:/.test(s)){const rf=[.94,1.02,.97,1.05];top=side=pix((x,y)=>{const row=y>>2;let k=rf[row]*(.94+R()*.12);if((y&3)==3)k*=.76;if(x==((row%2)?3:11))k*=.82;return mulc(B,k)})}
else if(/cobble|mossy_stone/.test(s)){top=side=pix((x,y)=>{const row=y>>2,xo=x+(row&1)*2,cell=(xo/5|0)+row*7;const r=mrand(s+cell)();if(xo%5==0||(y&3)==0)return mulc(B,.58);return mulc(B,.8+r*.4)})}
else if(/brick/.test(s)){const stn=/stone_brick|end_stone|deepslate|blackstone|nether_brick/.test(s),mc=stn?mulc(B,.62):[176,168,158];top=side=pix((x,y)=>{const row=y>>2;if((y&3)==3||((x+(row&1)*4)%8)==7)return mc;return nz(B,.2)})}
else if(/wool/.test(s)){top=side=sp(B,.14)}
else if(/concrete_powder/.test(s)){top=side=sp(B,.2)}
else if(/concrete/.test(s)){top=side=sp(B,.05)}
else if(/terracotta|hardened_clay|stained_clay/.test(s)){top=side=sp(B,.08);if(/glazed/.test(s))top=side=pix((x,y)=>mulc(B,(x==0||y==0)?1.15:(x==15||y==15)?.85:1))}
else if(/sand$|^sand|gravel/.test(s)){top=side=sp(B,/gravel/.test(s)?.5:.2)}
else if(/(^|_)ice$|packed_ice|frosted/.test(s)){top=side=pix((x,y)=>mulc(B,1+(((x+y*2)%7)==0?.12:0)+(R()-.5)*.06))}
else if(/snow/.test(s)){top=side=sp(B,.05)}
else if(/quartz|smooth_|purpur|sandstone/.test(s)){top=side=pix((x,y)=>mulc(B,(y==0||y==15)&&/sandstone/.test(s)?.9:1+(R()-.5)*.07))}
else if(/glowstone|sea_lantern|shroomlight|lantern/.test(s)){top=side=pix((x,y)=>mulc(B,.82+(((x>>2)+(y>>2)*3+((R()*2)|0))%3)*.14))}
else if(/obsidian/.test(s)){top=side=sp(B,.3)}
else{top=side=pix((x,y)=>{const k=1+(R()-.5)*.24;return mulc(B,R()<.1?k*.86:k)})}
return{top,side,tr}}
function tintC(c,rgb){const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='multiply';x.fillStyle=`rgb(${rgb})`;x.fillRect(0,0,o.width,o.height);x.globalCompositeOperation='destination-in';x.drawImage(c,0,0);return o}
function overC(a,b){const o=document.createElement('canvas');o.width=a.width;o.height=a.height;const x=o.getContext('2d');x.drawImage(a,0,0);x.drawImage(b,0,0,a.width,a.height);return o}
function packFaces(s0){const T=TEXPACK,s=s0.replace(/^(\w+):(\w+)$/,'$2_$1'),b=s.replace(/_(stairs|slab|wall|fence_gate|fence|button|pressure_plate)$/,'');
let top=null,side=null;for(const c of [b,b+'_planks',b+'s',b+'_block',b+'_bricks',b.replace(/^stone_brick$/,'stone_bricks')]){if(!side)side=T[c+'_side']||T[c];if(!top)top=T[c+'_top']||T[c]}
if(/_wood$/.test(b)&&!side)side=T[b.replace(/_wood$/,'_log')];
if(/(_log|_stem|_hyphae)$/.test(b)){side=T[b]||side;top=T[b+'_top']||top}
if(!side&&!top)return null;side=side||top;top=top||side;let tr=false;
if(b=='grass_block'){const G=[124,189,107],ov=T.grass_block_side_overlay;top=tintC(T.grass_block_top||top,G);side=ov?overC(T.grass_block_side||side,tintC(ov,G)):side}
else if(/leaves$/.test(b)){top=side=tintC(side,[89,174,48]);tr=true}else if(/glass/.test(b))tr=true;
return{top,side,tr}}
function faceSet(n,hex){const s=String(n).replace(/^minecraft:/,'').replace(/\[.*$/,''),k=s+'|'+(hex||'');if(FC.has(k))return FC.get(k);let r=null;if(TXHAS&&!/^(vox|obj):/.test(s))r=packFaces(s);if(!r)r=procFaces(s,hex);FC.set(k,r);return r}
function cubeEl(n,hex,sz){sz=sz||44;const S=3,c=document.createElement('canvas');c.width=c.height=32*S;c.style.cssText=`width:${sz}px;height:${sz}px;image-rendering:pixelated;filter:drop-shadow(0 1px 1px rgba(0,0,0,.35))`;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
const f=faceSet(n,hex);
const face=(img,o,u,v,sh,poly)=>{const w=img.width;x.save();x.beginPath();poly.forEach((p,i)=>i?x.lineTo(p[0]*S,p[1]*S):x.moveTo(p[0]*S,p[1]*S));x.closePath();x.clip();
x.setTransform(S*u[0]/w,S*u[1]/w,S*v[0]/w,S*v[1]/w,S*o[0],S*o[1]);x.drawImage(img,0,0);if(sh){x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(0,0,0,${sh})`;x.fillRect(0,0,w,w)}x.restore()};
const T=[[16,2],[30,9],[16,16],[2,9]],L=[[2,9],[16,16],[16,30],[2,23]],Rr=[[16,16],[30,9],[30,23],[16,30]];
if(!f.tr){x.fillStyle='rgb('+mulc(h2r(hex),.6).map(Math.round)+')';x.beginPath();[[16,1.6],[30.4,9],[30.4,23],[16,30.4],[1.6,23],[1.6,9]].forEach((p,i)=>i?x.lineTo(p[0]*S,p[1]*S):x.moveTo(p[0]*S,p[1]*S));x.fill()}
face(f.side,[2,9],[14,7],[0,14],.2,L);face(f.side,[16,16],[14,-7],[0,14],.4,Rr);face(f.top,[16,2],[14,7],[-14,7],0,T);return c}
const cube=(n,h)=>`<i class="cbh" data-n="${esc(n)}" data-h="${esc(h||'')}"></i>`;
function fillCubes(root,force){(root||document).querySelectorAll('i.cbh').forEach(e=>{if(e.firstChild&&!force)return;e.textContent='';e.appendChild(cubeEl(e.dataset.n,e.dataset.h||'#808080'))})}
/* gerçek doku paketi (.jar / .zip): assets/minecraft/textures/block/*.png */
async function readZip(buf){const dv=new DataView(buf),u8=new Uint8Array(buf);let e=u8.length-22;while(e>=0&&dv.getUint32(e,true)!=0x06054b50)e--;if(e<0)throw Error('zip/jar değil');
const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const out={};
for(let i=0;i<n;i++){if(dv.getUint32(p,true)!=0x02014b50)break;const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true),name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl));p+=46+nl+el+cl;
if(!/textures\/blocks?\/[^\/]+\.png$/.test(name))continue;const ln=dv.getUint16(lo+26,true),le=dv.getUint16(lo+28,true),ds=lo+30+ln+le,raw=u8.subarray(ds,ds+cs);
out[name.split('/').pop().slice(0,-4)]=m==0?raw.slice():new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}
return out}
async function useTextures(map){for(const k in TEXPACK)delete TEXPACK[k];let c=0;for(const[k,u]of Object.entries(map)){try{const bm=await createImageBitmap(new Blob([u],{type:'image/png'})),w=bm.width,cv=document.createElement('canvas');cv.width=cv.height=w;cv.getContext('2d').drawImage(bm,0,0,w,w,0,0,w,w);TEXPACK[k]=cv;c++}catch(e){}}
TXHAS=c>0;FC.clear();return c}
const idb=()=>new Promise((ok,no)=>{const q=indexedDB.open('wbtex',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
async function idbSet(v){const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('p','readwrite');t.objectStore('p').put(v,'pack');t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function idbGet(){const d=await idb();return new Promise((ok,no)=>{const q=d.transaction('p').objectStore('p').get('pack');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}
