const CORE=(function(){
const IS_WORKER=typeof window==='undefined';
let lastY=0,lastP=0;
const ym=async()=>{if(IS_WORKER)return;const t=Date.now();if(t-lastY>40){await new Promise(r=>setTimeout(r,0));lastY=Date.now()}};
const mkp=onp=>async(f,m)=>{const t=Date.now();if(t-lastP>90||f>=1){lastP=t;try{onp&&onp(f,m)}catch(e){}}await ym()};
const FD={south:0,west:1,north:2,east:3},INV={0:20,1:23,2:22,3:21},LAD={north:4,south:5,east:2,west:3},CHF={north:0,east:1,south:2,west:3};
const DR=[[0,1],[1,0],[0,-1],[-1,0]],RI={20:0,23:1,22:2,21:3};
const MAXN=260e6;
let ST=null;
const isAir=n=>/(^|:)(cave_|void_)?air$/.test(n);

/* ---------- NBT ---------- */
function nbt(buf){const v=new DataView(buf),u=new Uint8Array(buf);let p=0;
const rd={1:()=>v.getInt8(p++),2:()=>{const r=v.getInt16(p);p+=2;return r},3:()=>{const r=v.getInt32(p);p+=4;return r},4:()=>{p+=8},5:()=>{p+=4},6:()=>{p+=8}};
const str=()=>{const n=v.getUint16(p);p+=2;const s=new TextDecoder().decode(u.subarray(p,p+n));p+=n;return s};
function pay(t){if(rd[t])return rd[t]();if(t==7){const n=v.getInt32(p);p+=4;const r=u.subarray(p,p+n);p+=n;return r}if(t==8)return str();
if(t==9){const it=v.getInt8(p++),n=v.getInt32(p);p+=4;const a=[];for(let i=0;i<n;i++)a.push(pay(it));return a}
if(t==10){const o={};for(;;){const tt=v.getInt8(p++);if(!tt)break;const k=str();o[k]=pay(tt)}return o}
if(t==11){const n=v.getInt32(p);p+=4;const a=[];for(let i=0;i<n;i++){a.push(v.getInt32(p));p+=4}return a}
if(t==12){const n=v.getInt32(p);p+=4;const a=new Int32Array(n*2);for(let i=0;i<n;i++){a[2*i+1]=v.getInt32(p);a[2*i]=v.getInt32(p+4);p+=8}return a}}
p++;str();return pay(10)}

function chk(W,H,L){const N=W*H*L;if(!(N>0))throw Error('Yapı boş');if(N>MAXN)throw Error('Yapı çok büyük ('+W+'×'+H+'×'+L+'). En fazla yaklaşık 260 milyon hücre okunur.');return N}

/* ---------- Biçimler: hepsi yoğun (dense) diziye çevrilir. indeks=(y*L+z)*W+x, değer=palet+1, 0=hava ---------- */
function structNbt(r){const sz=r.size,W=sz[0],H=sz[1],L=sz[2],N=chk(W,H,L),data=new Uint16Array(N),pal=r.palette||[],nm=pal.map(q=>({Name:q.Name,Properties:q.Properties||{}})),air=nm.map(q=>isAir(q.Name));
for(const b of r.blocks||[]){if(air[b.state])continue;const q=b.pos;if(q[0]<0||q[1]<0||q[2]<0||q[0]>=W||q[1]>=H||q[2]>=L)continue;data[(q[1]*L+q[2])*W+q[0]]=b.state+1}
return{size:[W,H,L],palette:nm,data}}

function schem(r){r=r.Schematic||r;const W=r.Width,H=r.Height,L=r.Length,B=r.Blocks||r,d=B.BlockData||B.Data,nm=[],N=chk(W,H,L),data=new Uint16Array(N);
Object.entries(B.Palette).forEach(([s,i])=>{const m=s.match(/^([^\[]+)(?:\[(.*)\])?$/),pr={};(m[2]||'').split(',').filter(Boolean).forEach(q=>{const[a,b]=q.split('=');pr[a]=b});nm[i]={Name:m[1],Properties:pr}});
for(let i=0;i<nm.length;i++)if(!nm[i])nm[i]={Name:'minecraft:air',Properties:{}};
const air=nm.map(q=>isAir(q.Name));
let p=0,i=0;const dl=d.length;while(p<dl&&i<N){let v=0,sh=0,b;do{b=d[p++];v|=(b&127)<<sh;sh+=7}while(b&128);if(!air[v])data[i]=v+1;i++}
return{size:[W,H,L],palette:nm,data}}

async function litematic(r,pg){const regs=Object.values(r.Regions||{});if(!regs.length)throw Error('litematic içinde bölge yok');
const RG=regs.map(g=>{const P=g.Position,Z=g.Size,ax=[Math.abs(Z.x),Math.abs(Z.y),Math.abs(Z.z)],o=[P.x+(Z.x<0?Z.x+1:0),P.y+(Z.y<0?Z.y+1:0),P.z+(Z.z<0?Z.z+1:0)];return{g,ax,o}});
const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];RG.forEach(({ax,o})=>{for(let d=0;d<3;d++){mn[d]=Math.min(mn[d],o[d]);mx[d]=Math.max(mx[d],o[d]+ax[d]-1)}});
const W=mx[0]-mn[0]+1,H=mx[1]-mn[1]+1,L=mx[2]-mn[2]+1,N=chk(W,H,L),data=new Uint16Array(N),nm=[],pm=new Map();
const pid=q=>{const pr=q.Properties||{},key=q.Name+JSON.stringify(pr);let i=pm.get(key);if(i==null){nm.push({Name:q.Name,Properties:pr});i=nm.length;pm.set(key,i)}return i};
let ri=0;
for(const{g,ax,o}of RG){const pal=g.BlockStatePalette,w=g.BlockStates,bits=Math.max(2,32-Math.clz32(pal.length-1)),mask=(1<<bits)-1,map=pal.map(q=>isAir(q.Name)?0:pid(q));
const RW=ax[0],RH=ax[1],RL=ax[2],ox=o[0]-mn[0],oy=o[1]-mn[1],oz=o[2]-mn[2];let i=0;
for(let y=0;y<RH;y++){for(let z=0;z<RL;z++){const base=((oy+y)*L+(oz+z))*W+ox;
for(let x=0;x<RW;x++,i++){const b=i*bits,wi=(b/32)|0,of=b-wi*32;let v=w[wi]>>>of;if(of+bits>32)v|=w[wi+1]<<(32-of);v&=mask;const m=v<map.length?map[v]:0;if(m)data[base+x]=m}}
if((y&7)==0)await pg((ri+y/RH)/RG.length,'Litematic okunuyor…')}ri++}
return{size:[W,H,L],palette:nm,data}}

function vox(buf){const v=new DataView(buf),rd=(o,n)=>[...Array(n)].map((_,i)=>v.getUint8(o+i)),xy=[];let p=8,sz=[1,1,1],pal=null;
while(p<buf.byteLength-12){const c=String.fromCharCode(...rd(p,4)),n=v.getInt32(p+4),ch=v.getInt32(p+8),o=p+12;if(c=='MAIN'){p=o;continue}
if(c=='SIZE')sz=[v.getInt32(o),v.getInt32(o+4),v.getInt32(o+8)];
if(c=='XYZI'){const k=v.getInt32(o);for(let i=0;i<k;i++)xy.push(rd(o+4+i*4,4))}
if(c=='RGBA')pal=rd(o,1024);p=o+n+ch}
const W=sz[0],H=sz[2],L=sz[1],N=chk(W,H,L),data=new Uint16Array(N),nm=[],mp={};
xy.forEach(([x,y,z,i])=>{if(!(i in mp)){const q=(i-1)*4;nm.push({Name:'vox:'+(pal?[0,1,2].map(j=>pal[q+j].toString(16).padStart(2,'0')).join(''):'808080'),Properties:{}});mp[i]=nm.length}
if(x<W&&z<H&&y<L)data[(z*L+y)*W+x]=mp[i]});
return{size:[W,H,L],palette:nm,data}}

function obj(txt,Nn){const V=[],T=[];let m='obj:model';
txt.split('\n').forEach(l=>{const a=l.trim().split(/\s+/);if(a[0]=='v')V.push(a.slice(1,4).map(Number));else if(a[0]=='usemtl')m='obj:'+a[1];else if(a[0]=='f'){const f=a.slice(1).map(s=>{const i=parseInt(s);return i<0?V.length+i:i-1});for(let i=1;i<f.length-1;i++)T.push([f[0],f[i],f[i+1],m])}});
if(!T.length)throw Error('yüzey bulunamadı');
const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];V.forEach(v=>v.forEach((c,i)=>{mn[i]=Math.min(mn[i],c);mx[i]=Math.max(mx[i],c)}));
const s=(Nn-1)/(Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])||1),P=V.map(v=>v.map((c,i)=>(c-mn[i])*s)),dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const W=Math.round(Math.max(...P.map(p=>p[0])))+1,H=Math.round(Math.max(...P.map(p=>p[1])))+1,L=Math.round(Math.max(...P.map(p=>p[2])))+1,N=chk(W,H,L),data=new Uint16Array(N),nm=[],mp={};
T.forEach(([a,b,c,m])=>{const A=P[a],B=P[b],C=P[c],n=Math.ceil(Math.max(dd(A,B),dd(A,C),dd(B,C))*2)+1;let id=mp[m];if(id==null){nm.push({Name:m,Properties:{}});id=nm.length;mp[m]=id}
for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,w=j/n,q=[0,1,2].map(d=>Math.round(A[d]*(1-u-w)+B[d]*u+C[d]*w));const ix=(q[1]*L+q[2])*W+q[0];if(!data[ix])data[ix]=id}});
return{size:[W,H,L],palette:nm,data}}

async function parse(buf,name,ms,onp){const pg=mkp(onp);let b=buf;const u0=new Uint8Array(b);
if(u0[0]==0x1f&&u0[1]==0x8b){await pg(0,'Sıkıştırma açılıyor…');b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
const fn=String(name||'').toLowerCase();await pg(0.02,'Dosya çözülüyor…');let R;
if(fn.endsWith('.vox'))R=vox(b);else if(fn.endsWith('.obj'))R=obj(new TextDecoder().decode(b),ms||64);
else if(fn.endsWith('.schem'))R=schem(nbt(b));else if(fn.endsWith('.litematic'))R=await litematic(nbt(b),pg);else R=structNbt(nbt(b));
const cnt=new Float64Array(R.palette.length+1),d=R.data;for(let i=0,n=d.length;i<n;i++){const v=d[i];if(v)cnt[v]++}
const CNT={};let total=0;R.palette.forEach((q,i)=>{if(cnt[i+1]){CNT[q.Name]=(CNT[q.Name]||0)+cnt[i+1];total+=cnt[i+1]}});
ST={size:R.size,palette:R.palette,data:R.data,cnt};await pg(1,'Okundu');
return{size:R.size,CNT,total}}

/* ---------- Önizleme kutuları (özel bloklar) ---------- */
function boxOf(x,y,z,n,p){const cx=x+.5,cz=z+.5;
if(n.startsWith('stair_')){const inv=p>=20,[dx,dz]=DR[inv?RI[p]:p]||[0,1];return[[cx,y+(inv?.75:.25),cz,1,.5,1],[cx+dx*.25,y+(inv?.25:.75),cz+dz*.25,dx?.5:1,.5,dz?.5:1]]}
if(n.startsWith('slab_'))return[[cx,y+(p>=20?.75:.25),cz,1,.5,1]];
if(n.includes('ladder')){const[dx,dz]={2:[1,0],3:[-1,0],4:[0,1],5:[0,-1]}[p]||[0,1];return[[cx+dx*.45,y+.5,cz+dz*.45,dx?.1:.9,1,dz?.1:.9]]}
return[[cx,y+.45,cz,.9,.9,.9]]}

/* ---------- Şekil kaydı (shp) ---------- */
function shp(s){const{k,a,h,r}=s,hol=k[0]=='h',ty=k.replace('h',''),R=r+.5,out=[],ok=d=>d<=R*R&&(!hol||d>(r-.5)*(r-.5));
if(ty=='pyr'){for(let l=0;l<h;l++){const z0=h-1-l;for(let i=-z0;i<=z0;i++)for(let j=-z0;j<=z0;j++)if(!hol||z0-Math.abs(i)<2||z0-Math.abs(j)<2)out.push(a=='y'?[i,l,j]:a=='x'?[l,i,j]:[i,j,l])}return out}
if(ty=='cube'){const o=Math.floor(r/2);for(let i=0;i<r;i++)for(let l=0;l<h;l++)for(let j=0;j<r;j++)if(!hol||i==0||j==0||l==0||i==r-1||j==r-1||l==h-1)out.push([i-o,l,j-o]);return out}
for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
if(ty=='cyl'){if(ok(i*i+j*j))for(let l=0;l<h;l++)out.push(a=='y'?[i,l,j]:a=='x'?[l,i,j]:[i,j,l])}
else for(let m=ty=='do'?0:-r;m<=r;m++)if(ok(i*i+j*j+m*m))out.push([i,m,j])}
return out}
const shC={};const shOff=(k,r)=>{const id=k+r;return shC[id]||(shC[id]=shp({k,a:'y',h:1,r}))};
const LM={cyl:70,hcyl:70,spr:10,hspr:10,do:20,hdo:20,pyr:60,hpyr:60,cube:60,hcube:60};

/* ---------- Şekil tanıma: kubbe/küre (3B) ve silindir (her katman) ---------- */
async function shapes(G,W,H,L,bn,out,pg){const N=G.length,WL=W*L,seen=new Uint8Array(N),cntB=new Float64Array(bn.length+1);
for(let i=0;i<N;i++){const v=G[i];if(v)cntB[v]++}
let q=new Int32Array(1<<16);const grow=n=>{if(n>=q.length){const nq=new Int32Array(Math.min(Math.max(q.length*2,n+1),N+1));nq.set(q);q=nq}};
/* seen bitleri: 1=kubbe için görüldü, 2=silindir için görüldü, 4=şu anki parçanın üyesi */
if(N<=80e6){const MAXC=20000;
for(let s0=0;s0<N;s0++){if((s0&0xfffff)==0)await pg(0.1+0.2*s0/N,'Kubbe/küre aranıyor…');
const n=G[s0];if(!n||seen[s0]&1||cntB[n]<30)continue;
let qh=0,qt=0;grow(0);q[qt++]=s0;seen[s0]|=5;let x0=1e9,x1=-1,y0=1e9,y1=-1,z0=1e9,z1=-1,over=false;
while(qh<qt){const c=q[qh++],x=c%W,y=(c/WL)|0,z=((c/W)|0)%L;
if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z;
if(qt>MAXC)over=true;
for(let dy=-1;dy<=1;dy++){const Y=y+dy;if(Y<0||Y>=H)continue;for(let dz=-1;dz<=1;dz++){const Z=z+dz;if(Z<0||Z>=L)continue;const rb=(Y*L+Z)*W;
for(let dx=-1;dx<=1;dx++){const X=x+dx;if(X<0||X>=W)continue;const nk=rb+X;if(G[nk]===n&&!(seen[nk]&1)){seen[nk]|=5;grow(qt);q[qt++]=nk}}}}
if(over&&qh>MAXC)break}
if(!over){const cw=x1-x0+1,cd=z1-z0+1,ch=y1-y0+1;
if(qt>=30&&cw==cd&&cw%2==1&&cw>=7){const r=(cw-1)/2,opts=ch==r+1?['do','hdo']:ch==2*r+1?['spr','hspr']:[];
for(const k of opts){if(r>LM[k])continue;const off=shOff(k,r);if(off.length!=qt)continue;const ox=x0+r,oz=z0+r,oy=k.endsWith('spr')?y0+r:y0;let good=true;
for(let t=0;t<off.length;t++){const p=off[t],X=ox+p[0],Y=oy+p[1],Z=oz+p[2];if(X<0||X>=W||Y<0||Y>=H||Z<0||Z>=L||G[(Y*L+Z)*W+X]!==n||!(seen[(Y*L+Z)*W+X]&4)){good=false;break}}
if(good){for(let t=0;t<off.length;t++){const p=off[t];G[((oy+p[1])*L+(oz+p[2]))*W+ox+p[0]]=0}out.push([ox,oy,oz,`/${k} ${r} ${bn[n-1]}`]);break}}}}
for(let t=0;t<qt;t++)seen[q[t]]&=~4}}
/* 2) silindir / boş silindir, dikey */
const found=new Map();
for(let y=0;y<H;y++){
for(let z0=0;z0<L;z0++)for(let x0=0;x0<W;x0++){const s0=(y*L+z0)*W+x0,n=G[s0];if(!n||seen[s0]&2||cntB[n]<12)continue;
let qh=0,qt=0;grow(0);q[qt++]=s0;seen[s0]|=6;let xa=x0,xb=x0,za=z0,zb=z0;
while(qh<qt){const c=q[qh++],x=c%W,z=((c/W)|0)%L;if(x<xa)xa=x;if(x>xb)xb=x;if(z<za)za=z;if(z>zb)zb=z;
for(let dz=-1;dz<=1;dz++){const Z=z+dz;if(Z<0||Z>=L)continue;for(let dx=-1;dx<=1;dx++){const X=x+dx;if(X<0||X>=W)continue;const nk=(y*L+Z)*W+X;if(G[nk]===n&&!(seen[nk]&2)){seen[nk]|=6;grow(qt);q[qt++]=nk}}}}
const cw=xb-xa+1,cd=zb-za+1;
if(cw==cd&&cw%2==1&&cw>=5&&qt>=12&&(cw-1)/2<=LM.cyl){const r=(cw-1)/2,cx=xa+r,cz=za+r;
for(const k of['cyl','hcyl']){const off=shOff(k,r);if(off.length!=qt)continue;let good=true;
for(let t=0;t<off.length;t++){const p=off[t],ix=(y*L+(cz+p[2]))*W+cx+p[0];if(G[ix]!==n||!(seen[ix]&4)){good=false;break}}
if(good){const id=k+'|'+n+'|'+cx+'|'+cz+'|'+r;let a=found.get(id);if(!a)found.set(id,a=[]);a.push(y);break}}}
for(let t=0;t<qt;t++)seen[q[t]]&=~4}
if((y&3)==0)await pg(0.3+0.2*y/H,'Silindir aranıyor…')}
for(const[id,ys]of found){const[k,n,cx,cz,r]=id.split('|'),nn=+n,rr=+r,X=+cx,Z=+cz;ys.sort((a,b)=>a-b);let s=0;
for(let i=1;i<=ys.length;i++){if(i==ys.length||ys[i]!=ys[i-1]+1){const ya=ys[s],hh=i-s,off=shOff(k,rr);
for(let yy=ya;yy<ya+hh;yy++)for(let t=0;t<off.length;t++){const p=off[t];G[(yy*L+(Z+p[2]))*W+X+p[0]]=0}
out.push([X,ya,Z,`/${k} y ${hh} ${rr} ${bn[nn-1]}`]);s=i}}}}

/* ---------- Bloklar: yoğun diziden en büyük küp ---------- */
async function cubes(G,W,H,L,bn,cubeOut,pg){const WL=W*L;
for(let y=0;y<H;y++){for(let z=0;z<L;z++){const rb=(y*L+z)*W;
for(let x=0;x<W;x++){const i=rb+x,n=G[i];if(!n)continue;
let w=1;while(x+w<W&&G[i+w]===n)w++;if(w%2==0)w--;
let d=1;for(;;){const zz=z+d;if(zz>=L)break;const b2=(y*L+zz)*W+x;let ok=true;for(let k=0;k<w;k++)if(G[b2+k]!==n){ok=false;break}if(!ok)break;d++}if(d%2==0)d--;
let h=1;for(;;){const yy=y+h;if(yy>=H)break;let ok=true;for(let j=0;j<d&&ok;j++){const b2=(yy*L+(z+j))*W+x;for(let k=0;k<w;k++)if(G[b2+k]!==n){ok=false;break}}if(!ok)break;h++}
for(let a=0;a<h;a++)for(let j=0;j<d;j++){const b2=((y+a)*L+(z+j))*W+x;for(let k=0;k<w;k++)G[b2+k]=0}
cubeOut.push(x+((w-1)>>1),y,z+((d-1)>>1),w,h,d,n)}}
if((y&3)==0)await pg(0.62+0.2*y/H,'Küpler birleştiriliyor…')}}

/* ---------- Özel bloklar (merdiven, slab, merdiven/sandık) ---------- */
function specials(spPos,spVal,spT,W,H,L,out){const m=new Map(),n=spPos.length;for(let i=0;i<n;i++)m.set(spPos[i],spVal[i]);
const keys=Int32Array.from(spPos).sort(),sv=new Set(),WL=W*L;
for(let ki=0;ki<keys.length;ki++){const k=keys[ki];if(sv.has(k))continue;const v=m.get(k),x=k%W,y=(k/WL)|0,z=((k/W)|0)%L;let best=['x',1,1,0,0];
for(const[ax,a,b,c]of[['x',1,0,0],['y',0,1,0],['z',0,0,1]]){let Ln=1;for(;;){const X=x+a*Ln,Y=y+b*Ln,Z=z+c*Ln;if(X>=W||Y>=H||Z>=L)break;const nk=(Y*L+Z)*W+X;if(m.get(nk)===v&&!sv.has(nk))Ln++;else break}if(Ln>best[1])best=[ax,Ln,a,b,c]}
const[ax,Ln,a,b,c]=best;for(let i=0;i<Ln;i++)sv.add((((y+b*i)*L)+(z+c*i))*W+x+a*i);
const sp=spT[v],ls=[`/s ${sp[0]}`];if(sp[1])ls.push(`/param2 ${sp[1]}`);if(Ln>1)ls.push(`/stk ${ax} ${Ln-1}`);out.push([x,y,z,ls.join('\n')])}}

/* ---------- Komutları 10000 karakterlik parçalara böl ---------- */
function chunker(){const ch=[];let pos=[0,0,0],cur=['/1','/2'],cl=6;
const sh=(a,b)=>{const r=[];for(let i=0;i<3;i++)if(a[i]!=b[i])r.push('/shift '+'xyz'[i]+' '+(b[i]-a[i]));return r},ln=l=>{let s=0;for(const x of l)s+=x.length+1;return s};
return{add(t,line){let g=sh(pos,t);g.push(line);if(cl+ln(g)>10000){ch.push(cur.join('\n')+'\n');cur=['/1','/2'].concat(sh([0,0,0],pos));cl=ln(cur);g=sh(pos,t);g.push(line)}
for(const x of g)cur.push(x);cl+=ln(g);pos=t},done(){ch.push(cur.join('\n')+'\n');return ch}}}

/* ---------- Ana üretim ---------- */
async function build(RS,o,onp,src){const pg=mkp(onp),t0=Date.now();src=src||ST;if(!src)throw Error('Önce yapı dosyası seç');o=o||{};
const[W0,H0,L0]=src.size,pal=src.palette,data=src.data,N0=data.length,WL0=W0*L0;
const lut=new Int32Array(pal.length+1),bn=[],bmap=new Map(),spT=[],spM=new Map();
const bid=n=>{let i=bmap.get(n);if(!i){bn.push(n);i=bn.length;bmap.set(n,i)}return i};
pal.forEach((q,i)=>{const n=q.Name,mt=RS[n];if(!mt)return;const pr=q.Properties||{};let sp=null;
if(n.includes('stairs')&&mt.startsWith('stair_')){let p=FD[pr.facing];if(pr.half=='top')p=INV[p];sp=[mt,p]}
else if(n.includes('slab')&&mt.startsWith('slab_'))sp=[mt,pr.type=='top'?20:0];
else if(n.endsWith('ladder')&&mt.includes('ladder'))sp=[mt,LAD[pr.facing]];
else if(n.endsWith('chest')&&/chest$/.test(mt))sp=[mt,CHF[pr.facing]||0];
else if(/^(gate|fence|trapdoor|door|pane|button|chain|chains|icicle|bar|barrel|lightstone_.*_off)(_|:|$)|_(inv|flat)$/.test(mt)&&!/^lightstone/.test(mt))sp=[mt,pr.facing?(FD[pr.facing]||0):0];
if(sp){const key=sp[0]+'|'+sp[1];let j=spM.get(key);if(j==null){j=spT.length;spT.push(sp);spM.set(key,j)}lut[i+1]=-(j+1)}else lut[i+1]=bid(mt)});
let skipped=0;if(src.cnt)for(let v=1;v<=pal.length;v++)if(lut[v]===0)skipped+=src.cnt[v]||0;
/* sınır kutusu */
let x0=1e9,x1=-1,y0=1e9,y1=-1,z0=1e9,z1=-1;
for(let y=0;y<H0;y++){for(let z=0;z<L0;z++){const rb=(y*L0+z)*W0;let xa=-1,xb=-1;
for(let x=0;x<W0;x++){if(lut[data[rb+x]]!==0){xa=x;break}}
if(xa<0)continue;for(let x=W0-1;x>=xa;x--){if(lut[data[rb+x]]!==0){xb=x;break}}
if(xa<x0)x0=xa;if(xb>x1)x1=xb;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}
if((y&15)==0)await pg(0.02*y/H0,'Sınırlar bulunuyor…')}
if(x1<0)return null;
const W=x1-x0+1,H=y1-y0+1,L=z1-z0+1,N=W*H*L,mir=o.mirror!==false;
const G=bn.length<256?new Uint8Array(N):new Uint16Array(N),spPos=[],spVal=[];
for(let y=y0;y<=y1;y++){for(let z=z0;z<=z1;z++){const rb=(y*L0+z)*W0,ob=((y-y0)*L+(z-z0))*W;
for(let x=x0;x<=x1;x++){const l=lut[data[rb+x]];if(l===0)continue;const xc=mir?x1-x:x-x0,ix=ob+xc;if(l>0)G[ix]=l;else{spPos.push(ix);spVal.push(-l-1)}}}
if((y&15)==0)await pg(0.02+0.04*(y-y0)/H,'Hazırlanıyor…')}
/* önizleme: sadece dışa bakan hücreler */
const colors=o.colors||{},cols=[],cmap=new Map(),cix=n=>{let i=cmap.get(n);if(i==null){i=cols.length;cols.push(colors[n]||'#999999');cmap.set(n,i)}return i};
const CAP=o.cap||600000,WLn=W*L;let ex=0;
const expo=(i,x,y,z)=>(x==0||!G[i-1])||(x==W-1||!G[i+1])||(z==0||!G[i-W])||(z==L-1||!G[i+W])||(y==0||!G[i-WLn])||(y==H-1||!G[i+WLn]);
for(let y=0;y<H;y++)for(let z=0;z<L;z++){const rb=(y*L+z)*W;for(let x=0;x<W;x++){const i=rb+x;if(G[i]&&expo(i,x,y,z))ex++}}
const stride=Math.max(1,Math.ceil(ex/CAP)),sp0=spPos.length;
const cap2=Math.ceil(ex/stride)+sp0*3+8,boxes=new Float32Array(cap2*6),cidx=new Uint16Array(cap2);let nb=0,ec=0;
for(let y=0;y<H;y++)for(let z=0;z<L;z++){const rb=(y*L+z)*W;for(let x=0;x<W;x++){const i=rb+x,v=G[i];if(v&&expo(i,x,y,z)){if(ec++%stride==0){const b=nb*6;boxes[b]=x+.5;boxes[b+1]=y+.5;boxes[b+2]=z+.5;boxes[b+3]=1;boxes[b+4]=1;boxes[b+5]=1;cidx[nb++]=cix(bn[v-1])}}}}
for(let s=0;s<sp0&&nb<cap2-3;s++){const k=spPos[s],sp=spT[spVal[s]],x=k%W,y=(k/WLn)|0,z=((k/W)|0)%L,ci2=cix(sp[0]);for(const q of boxOf(x,y,z,sp[0],sp[1])){if(nb>=cap2)break;const b=nb*6;boxes[b]=q[0];boxes[b+1]=q[1];boxes[b+2]=q[2];boxes[b+3]=q[3];boxes[b+4]=q[4];boxes[b+5]=q[5];cidx[nb++]=ci2}}
const SI=[];if(o.shapes!==false&&N<=120e6)await shapes(G,W,H,L,bn,SI,async(f,m)=>pg(f,m));
const cubeOut=[];await cubes(G,W,H,L,bn,cubeOut,pg);
const SPI=[];specials(spPos,spVal,spT,W,H,L,SPI);
await pg(0.85,'Komutlar yazılıyor…');
const C=chunker();let nCmd=0;
for(const s of SI){C.add([s[0],s[1],s[2]],s[3]);nCmd++}
for(let i=0;i<cubeOut.length;i+=7){const w=cubeOut[i+3],h=cubeOut[i+4],d=cubeOut[i+5],n=bn[cubeOut[i+6]-1];C.add([cubeOut[i],cubeOut[i+1],cubeOut[i+2]],w==1&&h==1&&d==1?'/s '+n:'/cube '+w+' '+h+' '+d+' '+n);nCmd++;if((i%70000)==0)await ym()}
for(const s of SPI){C.add([s[0],s[1],s[2]],s[3]);nCmd++}
const chunks=C.done();await pg(1,'Bitti');
return{chunks,boxes:boxes.subarray(0,nb*6).slice(),cidx:cidx.subarray(0,nb).slice(),cols,stats:{dims:[W,H,L],skipped,nShapes:SI.length,nCubes:cubeOut.length/7,nSpecial:SPI.length,nCmd,previewCut:stride>1,previewBoxes:nb,ms:Date.now()-t0}}}

/* ---------- Basit yardımcılar (Şekiller sekmesi için) ---------- */
function chunkItems(items){const C=chunker();for(const it of items)C.add(it.t,it.line);return C.done()}

return{parse,build,chunkItems,shp,boxOf,LIM:LM}
})();

