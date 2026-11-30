/* Animasi penjelasan untuk topik mode usia (SC.*) dan helper SVG animasi. */
/* ---------- animasi penjelasan ---------- */
const V = inner => `<svg class="stage-svg" viewBox="0 0 360 210" aria-hidden="true">${inner}</svg>`;
const FF = `font-family="Fredoka, 'Atkinson Hyperlegible', sans-serif"`;
const TX = (x,y,t,{s=18,f='var(--ink)',d=0,c='a-fade',w=700,a='middle'}={}) => (s=s<16?16:s<22?Math.round(s*1.12):s, `<text class="a ${c}" style="animation-delay:${d}s" x="${x}" y="${y}" text-anchor="${a}" ${FF} font-weight="${w}" font-size="${s}" fill="${f}">${t}</text>`);
const DOT = (x,y,col,{d=0,c='a-pop',l=null,rad=15}={}) => `<g class="a ${c}" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="${rad}" fill="${col}" stroke="var(--card)" stroke-width="2.5"/>${l!=null?`<text x="${x}" y="${y+(rad>12?6:5)}" text-anchor="middle" ${FF} font-weight="700" font-size="${rad>12?17:13}" fill="#fff">${l}</text>`:''}</g>`;
const LN = (x1,y1,x2,y2,col,{d=0,w=4}={}) => `<line class="a a-draw" style="--len:${Math.round(Math.hypot(x2-x1,y2-y1))+2};animation-delay:${d}s" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const EQ = (t,d=0,y=200) => TX(180,y,t,{s:26,f:'var(--accent)',c:'a-pop',d});
const seqN = n => Array.from({length:n},(_,i)=>i+1).join(', ');
const BLUE='var(--c1)', ORG='var(--c2)';
const SL = (cx,cy,R,i,d,fill,delay,cls='a-fade') => { const a1=-Math.PI/2+i*2*Math.PI/d, a2=-Math.PI/2+(i+1)*2*Math.PI/d; return `<path class="a ${cls}" style="animation-delay:${delay}s" d="M${cx} ${cy}L${(cx+R*Math.cos(a1)).toFixed(1)} ${(cy+R*Math.sin(a1)).toFixed(1)}A${R} ${R} 0 0 1 ${(cx+R*Math.cos(a2)).toFixed(1)} ${(cy+R*Math.sin(a2)).toFixed(1)}Z" fill="${fill}" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`; };
function clockFace(cx,cy,R){
  let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--card)" stroke="var(--ink)" stroke-width="4"/>`;
  for(let i=1;i<=12;i++){ const a=i*Math.PI/6; s+=`<text x="${(cx+(R-20)*Math.sin(a)).toFixed(1)}" y="${(cy-(R-20)*Math.cos(a)+6).toFixed(1)}" text-anchor="middle" ${FF} font-weight="600" font-size="17" fill="var(--ink)">${i}</text>`; }
  return s;
}
/* --- objek dan warna acak --- */
const PALS=[['var(--c1)','var(--c2)'],['#e5383b','#2f6bff'],['#19a974','#f2b100'],['#8e44ad','#ff7a1a'],['#0aa6c7','#e8590c']];
let PL=PALS[0], OB=null;
const OBJS=[
 {n:'bintang',d:(x,y,c)=>`<polygon points="${starPts(x,y,18)}" fill="${c}" stroke="rgba(0,0,0,.3)" stroke-width="1.5"/>`},
 {n:'apel',d:(x,y,c)=>`<circle cx="${x}" cy="${y+2}" r="14" fill="${c}"/><ellipse cx="${x+6}" cy="${y-13}" rx="6" ry="3" fill="#19a974" transform="rotate(-25 ${x+6} ${y-13})"/><line x1="${x}" y1="${y-11}" x2="${x}" y2="${y-5}" stroke="#6b4423" stroke-width="2.5" stroke-linecap="round"/>`},
 {n:'balon',d:(x,y,c)=>`<ellipse cx="${x}" cy="${y-3}" rx="12" ry="15" fill="${c}"/><polygon points="${x-3},${y+13} ${x+3},${y+13} ${x},${y+9}" fill="${c}"/><path d="M${x} ${y+13} q-4 5 0 11" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`},
 {n:'ikan',d:(x,y,c)=>`<ellipse cx="${x-3}" cy="${y}" rx="14" ry="10" fill="${c}"/><polygon points="${x+9},${y} ${x+20},${y-9} ${x+20},${y+9}" fill="${c}"/><circle cx="${x-9}" cy="${y-2}" r="3" fill="#fff"/><circle cx="${x-9}" cy="${y-2}" r="1.5" fill="#16264a"/>`},
 {n:'bunga',d:(x,y,c)=>[0,1,2,3,4].map(i=>{const a=i*72*Math.PI/180;return `<circle cx="${(x+9*Math.sin(a)).toFixed(1)}" cy="${(y-9*Math.cos(a)).toFixed(1)}" r="7.5" fill="${c}"/>`;}).join('')+`<circle cx="${x}" cy="${y}" r="6" fill="#ffc61a" stroke="rgba(0,0,0,.25)"/>`},
 {n:'hati',d:(x,y,c)=>`<path d="M${x} ${y+15} C${x-24} ${y-2} ${x-12} ${y-20} ${x} ${y-7} C${x+12} ${y-20} ${x+24} ${y-2} ${x} ${y+15}Z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>`}
];
const IT=(x,y,col,{d=0,c='a-pop',l=null,rad=16,sc=1}={})=>{ const o=OB.d(x,y,col); return `<g class="a ${c}" style="animation-delay:${d}s">${sc===1?o:`<g transform="translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})">${o}</g>`}${l!=null?`<circle cx="${x}" cy="${y+rad+10}" r="11" fill="var(--accent)"/><text x="${x}" y="${y+rad+15}" text-anchor="middle" ${FF} font-weight="700" font-size="14" fill="#fff">${l}</text>`:''}</g>`; };
const SHP=(kind,x,y,col,{d=0,c='a-pop',rad=18}={})=>`<g class="a ${c}" style="animation-delay:${d}s">${kind==='lingkaran'?`<circle cx="${x}" cy="${y}" r="${rad}" fill="${col}" stroke="var(--card)" stroke-width="2.5"/>`:kind==='persegi'?`<rect x="${x-rad}" y="${y-rad}" width="${rad*2}" height="${rad*2}" rx="4" fill="${col}" stroke="var(--card)" stroke-width="2.5"/>`:`<polygon points="${x},${y-rad-2} ${x+rad+3},${y+rad} ${x-rad-3},${y+rad}" fill="${col}" stroke="var(--card)" stroke-width="2.5"/>`}</g>`;
const lab=v=>v<0?MIN+(-v):String(v);
const nm = (a,b)=>[a,b];

/* garis bilangan dengan loncatan (dipakai tambah, kurang, bilangan negatif) */
function hopScene({min,max,start,n,dir,eq,cA,cB,cC}){
  const N=max-min, u=Math.min(30,330/N), x0=(360-N*u)/2, X=v=>x0+(v-min)*u, y=112, every=N>14?5:1, end=start+dir*n;
  let ax=`<line x1="${X(min)-12}" y1="${y}" x2="${X(max)+12}" y2="${y}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`;
  for(let v=min;v<=max;v++){ ax+=`<line x1="${X(v)}" y1="${y-7}" x2="${X(v)}" y2="${y+7}" stroke="var(--ink)" stroke-width="2.5"/>`; if(v%every===0) ax+=`<text x="${X(v)}" y="${y+29}" text-anchor="middle" ${FF} font-weight="600" font-size="${N>14?13:15}" fill="${v<0?'var(--bad)':'var(--ink)'}">${lab(v)}</text>`; }
  const token=(v,d,c='a-pop')=>`<g class="a ${c}" style="animation-delay:${d}s"><circle cx="${X(v)}" cy="${y}" r="12" fill="var(--accent)" stroke="var(--card)" stroke-width="3"/></g>`;
  const hops=anim=>Array.from({length:n},(_,i)=>{const f=start+dir*i,t=f+dir,x1=X(f),x2=X(t); return `<path class="a ${anim?'a-draw':''}" style="--len:${Math.round(Math.abs(x2-x1)*1.4)+14};animation-delay:${i*.6}s" d="M${x1} ${y-14} Q${(x1+x2)/2} ${y-64} ${x2} ${y-14}" fill="none" stroke="var(--c2)" stroke-width="4" stroke-linecap="round"/>`+TX((x1+x2)/2,y-50,i+1,{s:15,f:'var(--c2)',d:anim?i*.6+.4:0,c:anim?'a-fade':''});}).join('');
  return [
    {h:V(ax+token(start,.2)), c:cA, ms:3000},
    {h:V(ax+token(start,0,'')+hops(true)), c:cB, ms:n*600+2600},
    {h:V(ax+token(end,.1)+hops(false)+EQ(eq,.4,190)), c:cC, ms:3800}];
}
/* membagi rata ke kotak (dipakai pembagian dan aljabar kx = T) */
function share({tot,g,per,topLab,eq1,eq3,caps}){
  const cols=Math.min(tot,9), S=i=>[(360-(cols-1)*30)/2+(i%cols)*30, 22+Math.floor(i/cols)*30];
  const cx=j=>g===2?110+j*140:60+j*120, T=i=>{const j=i%g,k=Math.floor(i/g); return [cx(j)-26+(k%3)*26,128+Math.floor(k/3)*30];};
  const colr=i=>[PL[0],PL[1],'var(--c3)'][i%g];
  const boxes=Array.from({length:g},(_,j)=>`<rect x="${cx(j)-48}" y="100" width="96" height="82" rx="14" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="7 5"/>`).join('');
  const cl=mode=>Array.from({length:tot},(_,i)=>{const [sx,sy]=S(i),[tx,ty]=T(i); const o=OB.d(sx,sy,colr(i)); const sc=.75, wrap=(x,y,inner)=>`<g transform="translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})">${inner}</g>`;
    if(mode==='pop') return `<g class="a a-pop" style="animation-delay:${i*.08}s">${wrap(sx,sy,o)}</g>`;
    if(mode==='fly') return `<g class="a a-fly" style="--tx:${tx-sx}px;--ty:${ty-sy}px;animation-delay:${i*.45}s">${wrap(sx,sy,o)}</g>`;
    return wrap(tx,ty,OB.d(tx,ty,colr(i))); }).join('');
  const tops=fin=>Array.from({length:g},(_,j)=>topLab(j,cx(j),fin)).join('');
  return [
    {h:V(cl('pop')+TX(180,205,eq1,{s:24,f:'var(--accent)',d:.6,c:'a-pop'})), c:caps[0], ms:tot*80+2800},
    {h:V(boxes+tops(false)+cl('fly')+TX(180,205,eq1,{s:24,f:'var(--accent)',c:''})), c:caps[1], ms:tot*450+2400},
    {h:V(boxes+tops(true)+cl('end')+TX(180,205,eq3,{s:26,f:'var(--accent)',c:'a-pop',d:.8})), c:caps[2], ms:4000}];
}
const SC = {};

/* --- Kecil --- */
SC.hitung = () => { OB=pick(OBJS); PL=pick(PALS); const n=r(4,9), pr=n<=5?n:Math.ceil(n/2), gx=52, rows=n<=5?1:2, mode=pick(['badge','pointer']);
  const P=i=>[(360-(pr-1)*gx)/2+(i%pr)*gx, (rows===1?78:50)+Math.floor(i/pr)*82];
  const draw=(anim,num)=>Array.from({length:n},(_,i)=>{ const [x,y]=P(i);
    let s=IT(x,y,PL[0],{c:anim?'a-pop':'',d:i*.15});
    if(num) s+=DOT(x,y+34,'var(--accent)',{d:num===1?i*.7:0,c:num===1?'a-pop':'',l:i+1,rad:12});
    if(num===1&&mode==='pointer') s+=`<path class="a a-blink" style="animation-delay:${i*.7}s" d="M${x} ${y-20} l-9 -13 h18 z" fill="var(--accent)"/>`;
    return s; }).join('');
  return [
    {h:V(draw(true,0)), c:`Lihat, ada banyak ${OB.n}! Ayo kita hitung.`, ms:n*150+1800},
    {h:V(draw(false,1)), c:mode==='pointer'?`Tunjuk satu ${OB.n}, sebut satu angka: ${seqN(n)}.`:`Sentuh satu ${OB.n}, sebut satu angka: ${seqN(n)}.`, ms:n*700+1800},
    {h:V(draw(false,2)+EQ(`${n} ${OB.n}`,.2,203)), c:`Angka terakhir adalah ${n}. Jadi ada ${n} ${OB.n}!`, ms:3200}]; };
SC.tk = () => { OB=pick(OBJS); PL=pick(PALS); const a=r(2,6), b=r(1,Math.min(4,10-a)), c=a+b;
  if(Math.random()<.45) return hopScene({min:0,max:10,start:a,n:b,dir:1,eq:`${a} + ${b} = ${c}`,cA:`Mulai dari ${a} di garis bilangan.`,cB:`Tambah ${b}: loncat ${b} langkah ke kanan.`,cC:`Kita sampai di ${c}. ${a} ditambah ${b} sama dengan ${c}!`});
  const gap=c>6?40:46, M=i=>[(360-(c-1)*gap)/2+i*gap,86], A=i=>[40+i*gap,86], B=i=>[360-40-(b-1)*gap+i*gap,86];
  const left=cls=>Array.from({length:a},(_,i)=>IT(...A(i),PL[0],{d:i*.25,c:cls})).join('');
  const merged=num=>Array.from({length:c},(_,i)=>IT(...M(i),i<a?PL[0]:PL[1],{c:num?'a-pop':'',l:num?i+1:null,d:i*.6})).join('');
  return [
    {h:V(left('a-pop')+TX(40+(a-1)*gap/2,155,`${a} ${OB.n}`,{s:19,f:'var(--ink)',d:a*.25})), c:`Ada ${a} ${OB.n} di kelompok pertama.`, ms:a*250+2200},
    {h:V(left('')+Array.from({length:b},(_,i)=>IT(...B(i),PL[1],{c:'a-right',d:i*.3})).join('')+TX(B(0)[0]+(b-1)*gap/2,155,`${b} ${OB.n}`,{s:19,d:.9})), c:`Datang ${b} ${OB.n} lagi. Kita gabungkan!`, ms:b*300+2600},
    {h:V(merged(true)), c:`Hitung semuanya dari awal: ${seqN(c)}.`, ms:c*600+1800},
    {h:V(merged(false)+EQ(`${a} + ${b} = ${c}`,.1,185)), c:`${a} ditambah ${b} sama dengan ${c}!`, ms:3200}]; };
SC.kk = () => { OB=pick(OBJS); PL=pick(PALS); const a=r(4,9), b=r(1,Math.min(4,a-1)), c=a-b;
  if(Math.random()<.45) return hopScene({min:0,max:10,start:a,n:b,dir:-1,eq:`${a} ${MIN} ${b} = ${c}`,cA:`Mulai dari ${a} di garis bilangan.`,cB:`Kurang ${b}: loncat ${b} langkah ke kiri.`,cC:`Kita sampai di ${c}. ${a} dikurangi ${b} sama dengan ${c}!`});
  const gap=a>7?38:44, M=i=>[(360-(a-1)*gap)/2+i*gap,86], all=fn=>Array.from({length:a},(_,i)=>fn(i)).join('');
  return [
    {h:V(all(i=>IT(...M(i),PL[0],{d:i*.2}))), c:`Ada ${a} ${OB.n}.`, ms:a*200+2200},
    {h:V(all(i=>i<c?IT(...M(i),PL[0],{c:''}):IT(...M(i),'var(--line)',{c:'a-out'})+TX(M(i)[0],96,'×',{s:30,f:'var(--bad)',d:.5}))), c:`Ambil ${b} ${OB.n}. Mereka pergi.`, ms:3000},
    {h:V(all(i=>i<c?IT(...M(i),PL[0],{c:'a-pop',l:i+1,d:i*.6}):IT(...M(i),'var(--line)',{c:''}))), c:`Hitung yang tersisa: ${seqN(c)}.`, ms:c*600+1800},
    {h:V(all(i=>i<c?IT(...M(i),PL[0],{c:''}):IT(...M(i),'var(--line)',{c:''}))+EQ(`${a} ${MIN} ${b} = ${c}`,.1,185)), c:`${a} dikurangi ${b} sisanya ${c}!`, ms:3200}]; };
SC.banding = () => { OB=pick(OBJS); PL=pick(PALS); const a=r(5,9), b=r(2,a-2);
  if(Math.random()<.5){ const X=i=>30+i*(300/(a-1));
    const rows=anim=>Array.from({length:a},(_,i)=>IT(X(i),52,PL[0],{c:anim?'a-pop':'',d:i*.12})).join('')+Array.from({length:b},(_,i)=>IT(X(i),150,PL[1],{c:anim?'a-pop':'',d:i*.12+.4})).join('');
    const pairs=Array.from({length:b},(_,i)=>LN(X(i),74,X(i),128,'var(--ink)',{d:i*.35,w:3})).join('');
    return [
      {h:V(rows(true)), c:`Kelompok atas ada ${a} ${OB.n}. Kelompok bawah ada ${b}. Mana yang lebih banyak?`, ms:3400},
      {h:V(rows(false)+pairs), c:'Pasangkan satu dengan satu.', ms:b*350+2200},
      {h:V(rows(false)+pairs+Array.from({length:a-b},(_,i)=>`<g class="a a-pulse" style="animation-delay:${i*.2}s"><circle cx="${X(b+i)}" cy="52" r="23" fill="none" stroke="var(--sun)" stroke-width="4"/></g>`).join('')+EQ(`${a} > ${b}`,.2,203)), c:`Kelompok atas masih bersisa, jadi ${a} lebih besar dari ${b}!`, ms:3800}]; }
  const base=176, bh=15, col=(x,n,color,anim)=>Array.from({length:n},(_,i)=>`<rect class="a ${anim?'a-pop':''}" style="animation-delay:${i*.18+(x>180?.3:0)}s" x="${x-26}" y="${base-(i+1)*bh}" width="52" height="${bh-2}" rx="3" fill="${color}"/>`).join('');
  const line=`<line class="a a-draw" style="--len:180;animation-delay:.1s" x1="90" y1="${base-b*bh-1}" x2="270" y2="${base-b*bh-1}" stroke="var(--ink)" stroke-width="3" stroke-dasharray="9 6"/>`;
  return [
    {h:V(col(120,a,PL[0],true)+col(240,b,PL[1],true)+TX(120,198,a,{s:22,d:1.6})+TX(240,198,b,{s:22,d:1.6})), c:`Dua menara: satu setinggi ${a} kotak, satu setinggi ${b} kotak.`, ms:a*180+3200},
    {h:V(col(120,a,PL[0],false)+col(240,b,PL[1],false)+line+TX(120,198,a,{s:22,c:''})+TX(240,198,b,{s:22,c:''})), c:'Tarik garis setinggi menara yang lebih pendek.', ms:3200},
    {h:V(col(120,a,PL[0],false)+col(240,b,PL[1],false)+line+Array.from({length:a-b},(_,i)=>`<rect class="a a-pulse" x="${120-26}" y="${base-(b+i+1)*bh}" width="52" height="${bh-2}" rx="3" fill="var(--sun)"/>`).join('')+TX(180,30,`${a} > ${b}`,{s:30,f:'var(--accent)',c:'a-pop',d:.3})), c:`Menara kiri lebih tinggi, jadi ${a} lebih besar dari ${b}!`, ms:3800}]; };
SC.urutan = () => { const step=pick([1,1,2,5,10]), dir=step>2?1:pick([1,1,-1]), s0=dir>0?r(1,3)*(step>=5?step:1)+r(0,6):r(14,30), seq=Array.from({length:5},(_,i)=>s0+dir*step*i), miss=r(1,3), X=i=>36+i*72, sgn=(dir>0?'+':MIN)+step;
  const boxes=(show,anim)=>seq.map((v,i)=>`<g class="a ${anim?'a-pop':''}" style="animation-delay:${i*.2}s"><rect x="${X(i)-28}" y="62" width="56" height="52" rx="12" fill="${i===miss&&!show?'var(--card)':'color-mix(in srgb,var(--c1) 20%,var(--card))'}" stroke="${i===miss?'var(--accent)':'var(--ink)'}" stroke-width="${i===miss?4:3}" ${i===miss&&!show?'stroke-dasharray="6 5"':''}/><text x="${X(i)}" y="97" text-anchor="middle" ${FF} font-weight="700" font-size="${String(v).length>2?22:26}" fill="var(--ink)">${i===miss&&!show?'?':v}</text></g>`).join('');
  const arcs=[0,1,2,3].map(i=>`<path class="a a-draw" style="--len:90;animation-delay:${i*.5}s" d="M${X(i)+10} 58 Q${X(i)+36} 18 ${X(i+1)-10} 58" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>`+TX(X(i)+36,30,sgn,{s:17,f:'var(--accent)',d:i*.5+.5})).join('');
  return [
    {h:V(boxes(false,true)), c:'Ada satu angka yang hilang. Ayo cari!', ms:2800},
    {h:V(boxes(false,false)+arcs), c:`Dari satu angka ke angka berikutnya, selalu ${dir>0?'naik':'turun'} ${step}.`, ms:3800},
    {h:V(boxes(true,false)+`<g class="a a-pulse"><rect x="${X(miss)-33}" y="56" width="66" height="64" rx="15" fill="none" stroke="var(--sun)" stroke-width="5"/></g>`+EQ(`${seq[miss-1]} ${dir>0?'+':MIN} ${step} = ${seq[miss]}`,.1,172)), c:`Setelah ${seq[miss-1]} datang ${seq[miss]}. Ketemu!`, ms:3600}]; };
SC.bentuk = () => { const names=shuffle(Object.keys(SHAPES)).slice(0,4), C=shuffle(['var(--c1)','var(--c2)','var(--c3)','var(--accent)']);
  const sh=(n,x,y,k,col,d)=>`<g class="a a-pop" style="animation-delay:${d}s"><g transform="translate(${x-60*k},${y-60*k}) scale(${k})">${SHAPES[n].svg(col)}</g></g>`;
  const edge=(pts,col)=>pts.map((p,i)=>{const q=pts[(i+1)%pts.length], hz=q[1]===p[1]; return LN(p[0],p[1],q[0],q[1],col,{d:i*.9,w:6})+TX((p[0]+q[0])/2+(hz?0:(q[0]<p[0]?-16:16)),(p[1]+q[1])/2+(hz?(p[1]>100?26:-12):5),i+1,{s:22,d:i*.9+.5,c:'a-pop'});}).join('');
  const poly=(pts,col)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="color-mix(in srgb,${col} 25%,var(--card))"/>`+edge(pts,col);
  const D={Segitiga:()=>({h:V(poly([[180,26],[262,160],[98,160]],'var(--c3)')),c:'Segitiga punya 3 sisi. Ayo hitung: 1, 2, 3.',ms:4200}),
    Persegi:()=>({h:V(poly([[110,30],[250,30],[250,170],[110,170]],'var(--c2)')),c:'Persegi punya 4 sisi yang sama panjang: 1, 2, 3, 4.',ms:5000}),
    'Persegi panjang':()=>({h:V(poly([[70,50],[290,50],[290,150],[70,150]],'var(--c1)')),c:'Persegi panjang punya 4 sisi. Dua sisi panjang dan dua sisi pendek.',ms:5000}),
    Lingkaran:()=>({h:V(`<circle cx="180" cy="100" r="70" fill="color-mix(in srgb,var(--c1) 25%,var(--card))"/><circle class="a a-draw" style="--len:440" cx="180" cy="100" r="70" fill="none" stroke="var(--c1)" stroke-width="7" transform="rotate(-90 180 100)"/>`),c:'Lingkaran itu bulat. Tidak punya sudut dan tidak punya sisi lurus.',ms:3800}),
    Bintang:()=>({h:V(`<polygon points="${starPts(180,108,86)}" fill="color-mix(in srgb,var(--sun) 40%,var(--card))" stroke="#b78900" stroke-width="3"/>`+[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*2*Math.PI/5; return DOT((180+98*Math.cos(a)).toFixed(0),(108+98*Math.sin(a)).toFixed(0),'var(--accent)',{d:i*.7,l:i+1,rad:13});}).join('')),c:'Bintang punya 5 ujung yang runcing. Ayo hitung ujungnya.',ms:5000})};
  const det=shuffle(names).slice(0,3).map(n=>D[n]());
  return [{h:V(names.map((n,i)=>sh(n,45+i*90,80,.6,C[i],i*.5)+TX(45+i*90,150,n==='Persegi panjang'?'Persegi p.':n,{s:14,d:i*.5+.3})).join('')), c:`Ini empat bentuk: ${names.map(n=>n.toLowerCase()).join(', ')}.`, ms:4200}, ...det]; };
SC.pola = () => { const pat=pick(['AB','ABC','AAB','ABB']), L=pat.length, kind=pick(['lingkaran','persegi','segitiga']), cs=shuffle(COLORS), map={A:cs[0],B:cs[1],C:cs[2]}, cnt=L*2+1, N=cnt+1, gap=N>6?44:56, X=i=>(360-(N-1)*gap)/2+i*gap, col=i=>map[pat[i%L]];
  const dots=(anim)=>Array.from({length:cnt},(_,i)=>SHP(kind,X(i),90,col(i).c,{c:anim?'a-pop':'',d:i*.25})).join('');
  const q=`<g class="a a-pop" style="animation-delay:${cnt*.25+.2}s"><rect x="${X(cnt)-20}" y="70" width="40" height="40" rx="10" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-dasharray="6 5"/><text x="${X(cnt)}" y="99" text-anchor="middle" ${FF} font-weight="700" font-size="26" fill="var(--ink)">?</text></g>`, qs=`<rect x="${X(cnt)-20}" y="70" width="40" height="40" rx="10" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-dasharray="6 5"/>`;
  const brs=[0,1].map(g=>`<rect class="a a-fade" style="animation-delay:${g*.8}s" x="${X(g*L)-26}" y="56" width="${(L-1)*gap+52}" height="68" rx="20" fill="none" stroke="var(--accent)" stroke-width="3.5"/>`).join('');
  const nxt=col(cnt), grpNames=pat.slice(0,L).split('').map(ch=>map[ch].n).join(', ');
  return [
    {h:V(dots(true)+q), c:'Lihat deretan ini. Apa yang datang berikutnya?', ms:cnt*250+3200},
    {h:V(dots(false)+qs+brs), c:`Ada kelompok yang berulang: ${grpNames}.`, ms:3800},
    {h:V(dots(false)+SHP(kind,X(cnt),90,nxt.c,{c:'a-pop'})+TX(X(cnt),152,nxt.n,{s:20,d:.4})), c:`Lanjutkan polanya. Berikutnya warna ${nxt.n}!`, ms:3600}]; };
SC.jam = () => { const h=r(1,12), cx=180, cy=92, R=80, ang=h*Math.PI/6, ring=pick(['var(--ink)','var(--c1)','var(--c2)']);
  const face=clockFace(cx,cy,R).replace('stroke="var(--ink)" stroke-width="4"',`stroke="${ring}" stroke-width="6"`);
  const fin=`<line x1="${cx}" y1="${cy}" x2="${(cx+42*Math.sin(ang)).toFixed(1)}" y2="${(cy-42*Math.cos(ang)).toFixed(1)}" stroke="var(--accent)" stroke-width="9" stroke-linecap="round"/>`;
  const minute=`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-62}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="var(--ink)"/>`;
  return [
    {h:V(face+`<g class="a a-fade">${minute}</g>`), c:'Jarum panjang menunjuk angka 12. Artinya jamnya tepat.', ms:3600},
    {h:V(face+minute+`<line class="a vb a-hand" style="--ang:${h*30}deg;transform-origin:${cx}px ${cy}px" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-42}" stroke="var(--accent)" stroke-width="9" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="var(--ink)"/>`), c:'Sekarang lihat jarum pendek. Dia berputar pelan-pelan.', ms:3600},
    {h:V(face+fin+minute+EQ(`Pukul ${h}`,.2,203)), c:`Jarum pendek menunjuk angka ${h}. Jadi sekarang pukul ${h} tepat!`, ms:3800}]; };
SC.uang = () => { const k=r(2,4), cs=Array.from({length:k},()=>pick([100,200,500,1000])).sort((a,b)=>b-a), fill={100:'#cfd6e4',200:'#cfd6e4',500:'#f2b632',1000:'#e8a317'}, gap=k===2?130:k===3?110:88, X=i=>(360-(k-1)*gap)/2+i*gap; let run=0; const rs=cs.map(v=>run+=v);
  const coin=(i,anim)=>`<g class="a ${anim?'a-drop':''}" style="animation-delay:${i*.7}s"><circle cx="${X(i)}" cy="68" r="34" fill="${fill[cs[i]]}" stroke="#8a6a12" stroke-width="3"/><circle cx="${X(i)}" cy="68" r="26" fill="none" stroke="#8a6a12" stroke-width="1.5" stroke-dasharray="4 4"/><text x="${X(i)}" y="76" text-anchor="middle" ${FF} font-weight="700" font-size="${cs[i]>=1000?19:22}" fill="#2a2208">${cs[i]}</text></g>`;
  const coins=a=>cs.map((_,i)=>coin(i,a)).join('');
  const totals=cs.map((v,i)=>TX(X(i),145,i===0?`${v}`:`+${v}`,{s:19,f:'var(--accent)',d:i*.9,c:'a-pop'})+TX(X(i),170,i===0?'':`= ${rs[i]}`,{s:19,f:'var(--ink)',d:i*.9+.3,c:'a-pop'})).join('');
  return [
    {h:V(coins(true)), c:`Ada ${k} koin. Setiap koin punya nilai sendiri.`, ms:k*700+2600},
    {h:V(coins(false)+totals), c:'Jumlahkan satu per satu, mulai dari koin yang paling besar.', ms:k*900+2800},
    {h:V(coins(false)+TX(180,172,`Rp${fmt(run)}`,{s:40,f:'var(--accent)',c:'a-pop'})), c:`${cs.join(' + ')} = ${fmt(run)}. Uangnya Rp${fmt(run)}!`, ms:3600}]; };

/* --- Menengah dan Lanjut --- */
SC.x = () => { OB=pick(OBJS); PL=pick(PALS); const a=r(2,4), b=r(3,5);
  if(Math.random()<.5){ const bw=Math.min(100,320/a-8), cxj=j=>(360-(a-1)*(bw+10))/2+j*(bw+10), per=3, sc=.62;
    const bask=Array.from({length:a},(_,j)=>`<g class="a a-pop" style="animation-delay:${j*.3}s"><rect x="${cxj(j)-bw/2}" y="64" width="${bw}" height="82" rx="14" fill="color-mix(in srgb,var(--c3) 14%,var(--card))" stroke="var(--ink)" stroke-width="3"/><path d="M${cxj(j)-bw/4} 64 q${bw/4} -26 ${bw/2} 0" fill="none" stroke="var(--ink)" stroke-width="3"/></g>`).join('');
    const pos=(j,k)=>[cxj(j)-bw/2+bw/6+ (k%3)*(bw/3)+0, 92+Math.floor(k/3)*30];
    const its=anim=>Array.from({length:a},(_,j)=>Array.from({length:b},(_,k)=>IT(...pos(j,k),PL[j%2],{c:anim?'a-pop':'',d:a*.3+j*.9+k*.15,sc})).join('')).join('');
    const sums=Array.from({length:a},(_,j)=>TX(cxj(j),170,b,{s:24,f:'var(--accent)',d:j*.5,c:'a-pop'})).join('');
    return [
      {h:V(bask+TX(180,40,`${a} keranjang`,{s:19,d:a*.3})), c:`Ada ${a} keranjang. Tiap keranjang akan berisi ${b} ${OB.n}.`, ms:a*300+2800},
      {h:V(bask+its(true)), c:`Isi tiap keranjang dengan ${b} ${OB.n}.`, ms:a*900+b*150+2600},
      {h:V(bask+its(false)+sums+EQ(`${Array(a).fill(b).join(' + ')} = ${a*b}`,.1,205).replace('s":26','s":22')), c:`${a} keranjang berisi ${b} sama dengan ${a*b}. ${a} × ${b} = ${a*b}. Itulah perkalian!`, ms:4400}]; }
  const gx=40, x0=(300-(b-1)*gx)/2+20, y0=34, Y=i=>y0+i*gx;
  const grid=anim=>Array.from({length:a},(_,i)=>Array.from({length:b},(_,j)=>IT(x0+j*gx,Y(i),PL[i%2],{c:anim?'a-pop':'',d:i*.8+j*.1,sc:.78})).join('')).join('');
  const sums=Array.from({length:a},(_,i)=>TX(x0+(b-1)*gx+46,Y(i)+7,(i+1)*b,{s:22,f:'var(--accent)',d:i*.8,c:'a-pop'})).join('');
  return [
    {h:V(grid(true)), c:`${a} baris, tiap baris ada ${b} ${OB.n}.`, ms:a*800+1800},
    {h:V(grid(false)+sums), c:`Jumlahkan tiap baris: ${Array.from({length:a},(_,i)=>(i+1)*b).join(', ')}.`, ms:a*800+1800},
    {h:V(grid(false)+sums+EQ(`${a} × ${b} = ${a*b}`,.1,198)), c:`${a} kelompok berisi ${b} sama dengan ${a*b}. Itulah perkalian!`, ms:3400}]; };
SC.d = () => { OB=pick(OBJS); PL=pick(PALS); const g=r(2,3), per=r(2,5), tot=g*per;
  if(Math.random()<.5) return share({tot,g,per,topLab:(j,cx,fin)=>fin?TX(cx,93,per,{s:22,f:'var(--accent)',c:'a-pop',d:j*.3}):'',eq1:`${tot} ÷ ${g} = ?`,eq3:`${tot} ÷ ${g} = ${per}`,caps:[`Ada ${tot} ${OB.n}. Kita bagi sama banyak ke ${g} kotak.`,'Bagikan satu per satu ke setiap kotak, bergiliran.',`Tiap kotak mendapat ${per}. Jadi ${tot} dibagi ${g} sama dengan ${per}!`]});
  const cols=Math.min(tot,8), P=i=>[(360-(cols-1)*38)/2+(i%cols)*38, 50+Math.floor(i/cols)*44];
  const items=anim=>Array.from({length:tot},(_,i)=>IT(...P(i),PL[Math.floor(i/per)%2],{c:anim?'a-pop':'',d:i*.1,sc:.8})).join('');
  const q=tot/per, ring=n=>Array.from({length:n},(_,gi)=>{ const idx=Array.from({length:per},(_,k)=>gi*per+k), xs=idx.map(i=>P(i)[0]), ys=idx.map(i=>P(i)[1]); const x1=Math.min(...xs)-20,x2=Math.max(...xs)+20,y1=Math.min(...ys)-22,y2=Math.max(...ys)+22; return gi*per%cols+per<=cols||true?`<rect class="a a-fade" style="animation-delay:${gi*1.1}s" x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}" rx="14" fill="none" stroke="var(--accent)" stroke-width="3.5"/>`+TX((x1+x2)/2,y2+18,gi+1,{s:16,f:'var(--accent)',d:gi*1.1+.3,c:'a-pop'}):''; }).join('');
  return [
    {h:V(items(true)), c:`Ada ${tot} ${OB.n}. Kita ambil kelompok berisi ${per}, lagi dan lagi.`, ms:tot*100+2800},
    {h:V(items(false)+ring(q)), c:`Setiap kali ambil ${per}. Hitung ada berapa kelompok: ${seqN(q)}.`, ms:q*1100+2600},
    {h:V(items(false)+ring(q).replace(/class="a a-fade" style="animation-delay:[^"]*"/g,'class="a"')+EQ(`${tot} ÷ ${per} = ${q}`,.2,200)), c:`Ada ${q} kelompok. Jadi ${tot} dibagi ${per} sama dengan ${q}!`, ms:3800}]; };
SC.pec = () => { const d=pick([3,4,5,6,8]), n=r(1,d-1), pc=pick(PALS)[0];
  if(Math.random()<.5){ const cx=120, cy=105, R=82;
    const whole=(fillN,anim)=>Array.from({length:d},(_,i)=>SL(cx,cy,R,i,d,i<fillN?pc:'var(--card)',anim?i*.2:0,anim?'a-fade':'')).join('');
    const frac=(a,b,dl)=>TX(285,95,a,{s:48,f:pc,c:'a-pop',d:dl})+`<line class="a a-draw" style="--len:70;animation-delay:${dl}s" x1="250" y1="108" x2="320" y2="108" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>`+TX(285,155,b,{s:48,f:'var(--ink)',c:'a-pop',d:dl+.3});
    return [
      {h:V(whole(0,true)), c:`Satu lingkaran dibagi sama besar menjadi ${d} bagian.`, ms:d*200+2400},
      {h:V(whole(0,false)+Array.from({length:n},(_,i)=>SL(cx,cy,R,i,d,pc,i*.6)).join('')), c:`Kita ambil ${n} bagian dan kita warnai.`, ms:n*600+2200},
      {h:V(whole(n,false)+frac(n,d,.1)+TX(285,40,'pembilang',{s:15,f:pc,d:.5})+TX(285,190,'penyebut',{s:15,d:.7})), c:`${n} dari ${d} bagian ditulis ${n}/${d}. Angka bawah ${d} adalah penyebut, angka atas ${n} adalah pembilang.`, ms:5200}]; }
  const bw=300/d, X=i=>30+i*bw, cell=(i,fill,delay,cls)=>`<rect class="a ${cls}" style="animation-delay:${delay}s" x="${X(i)}" y="70" width="${bw}" height="56" fill="${fill}" stroke="var(--ink)" stroke-width="3"/>`;
  const base=cls=>Array.from({length:d},(_,i)=>cell(i,'var(--card)',i*.2,cls)).join('');
  return [
    {h:V(base('a-fade')+TX(180,50,'1 batang utuh',{s:20,d:d*.2})), c:`Satu batang dibagi sama panjang menjadi ${d} bagian.`, ms:d*200+2600},
    {h:V(base('')+Array.from({length:n},(_,i)=>cell(i,pc,i*.6,'a-fade')).join('')), c:`Kita warnai ${n} bagian.`, ms:n*600+2400},
    {h:V(base('')+Array.from({length:n},(_,i)=>cell(i,pc,0,'')).join('')+TX(180,178,`${n}/${d}`,{s:46,f:pc,c:'a-pop',d:.1})+TX(180,206,'pembilang / penyebut',{s:14,d:.5})), c:`${n} dari ${d} bagian ditulis ${n}/${d}. Angka atas ${n} adalah pembilang, angka bawah ${d} adalah penyebut.`, ms:5200}]; };
SC.neg = () => { const t=pick([1,2,3]); let start,n,dir;
  if(t===1){ start=r(1,4); n=start+r(2,4); dir=-1; } else if(t===2){ start=-r(1,4); n=r(1,4); dir=-1; } else { start=-r(2,5); n=start*-1+r(1,3); dir=1; }
  const end=start+dir*n, op=dir>0?'+':MIN, sv=start<0?MIN+(-start):start;
  return hopScene({min:-6,max:6,start,n,dir,eq:`${sv} ${op} ${n} = ${lab(end)}`,cA:`Mulai dari ${lab(start)} di garis bilangan.`,cB:dir>0?`Tambah ${n}: loncat ${n} langkah ke kanan, satu per satu.`:`Kurangi ${n}: loncat ${n} langkah ke kiri, satu per satu.`,cC:end<0&&start>=0?`Kita melewati nol dan berhenti di ${lab(end)}.`:end>=0&&start<0?`Kita melewati nol dan berhenti di ${lab(end)}.`:`Kita berhenti di ${lab(end)}.`}); };
SC.luas = () => { const w=r(3,6), h=r(2,4), c=Math.floor(Math.min(46,290/w,126/h)), x0=(360-w*c)/2-14, y0=30, W=w*c, H=h*c, per=2*(W+H), pc=pick(PALS)[0];
  const rect=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="none" stroke="var(--ink)" stroke-width="4" rx="3"/>`;
  const labels=TX(x0+W/2,y0+H+28,`${w} cm`,{s:18,d:.3})+TX(x0+W+30,y0+H/2+6,`${h} cm`,{s:18,d:.5});
  const sq=anim=>Array.from({length:w*h},(_,k)=>{const i=Math.floor(k/w), j=k%w; return `<g class="a ${anim?'a-pop':''}" style="animation-delay:${k*.14}s"><rect x="${x0+j*c+3}" y="${y0+i*c+3}" width="${c-6}" height="${c-6}" rx="6" fill="${(i+j)%2?`color-mix(in srgb,${pc} 60%,var(--card))`:pc}"/><text x="${x0+j*c+c/2}" y="${y0+i*c+c/2+6}" text-anchor="middle" ${FF} font-weight="700" font-size="${c>32?16:13}" fill="#fff">${k+1}</text></g>`;}).join('');
  return [
    {h:V(rect+labels), c:`Persegi panjang ini panjangnya ${w} cm dan lebarnya ${h} cm.`, ms:3400},
    {h:V(rect+labels+sq(true)), c:`Isi dengan kotak 1 cm. Ada ${w*h} kotak. Itulah luasnya: ${w} × ${h} = ${w*h} cm².`, ms:w*h*140+3400},
    {h:V(rect+labels+sq(false)+`<rect class="a a-draw" style="--len:${per};animation-duration:3s" x="${x0}" y="${y0}" width="${W}" height="${H}" fill="none" stroke="var(--c2)" stroke-width="7" stroke-linejoin="round"/>`), c:`Sekarang jalan di pinggirnya: ${w} + ${h} + ${w} + ${h} = ${2*(w+h)} cm. Itulah keliling.`, ms:5200}]; };
SC.pers = () => { const p=pick([10,20,25,50]), parts=100/p, base=pick([40,60,80,120,200,300,400].filter(b=>b%parts===0)), part=base/parts, x0=30, W=300, y=70, H=44, pc=pick(PALS)[0];
  const bar=g=>`<rect class="a ${g?'a-grow':''}" x="${x0}" y="${y}" width="${W}" height="${H}" rx="8" fill="color-mix(in srgb,${pc} 22%,var(--card))" stroke="var(--ink)" stroke-width="3"/>`;
  const divs=Array.from({length:parts-1},(_,i)=>LN(x0+(i+1)*W/parts,y,x0+(i+1)*W/parts,y+H,'var(--ink)',{d:(i+1)*.25,w:3})).join('');
  const labs=hl=>Array.from({length:parts},(_,i)=>TX(x0+W/(2*parts)+i*W/parts,y+H+30,part,{s:parts>5?15:20,f:hl&&i===0?'var(--accent)':'var(--ink)',d:i*.25,c:'a-pop'})).join('');
  const frac=p===10?'sepersepuluh':p===20?'seperlima':p===25?'seperempat':'setengah';
  return [
    {h:V(bar(true)+TX(180,50,`${base} = 100%`,{s:24,d:.6})), c:`Seluruhnya ${base}. Ini 100%.`, ms:3200},
    {h:V(bar(false)+divs+labs(false)+TX(180,50,`${base} dibagi ${parts} = ${part}`,{s:22})), c:`${p}% itu ${frac}. Bagi ${base} menjadi ${parts} bagian sama besar. Tiap bagian ${part}.`, ms:parts*250+4000},
    {h:V(bar(false)+divs+labs(true)+`<rect class="a a-fade" x="${x0}" y="${y}" width="${W/parts}" height="${H}" rx="8" fill="${pc}" opacity=".85"/>`+TX(x0+W/(2*parts),y+H/2+7,`${p}%`,{s:parts>5?13:20,f:'#fff',d:.2,c:'a-pop'})+EQ(`${p}% dari ${base} = ${part}`,.4,175)), c:`Satu bagian itu ${p}%. Jadi ${p}% dari ${base} adalah ${part}.`, ms:4200}]; };
SC.pang = () => { const n=r(3,5), c=32, x0=(360-n*c)/2, y0=18, pc=pick(PALS)[0];
  const cell=(k,fill)=>`<rect x="${x0+(k%n)*c+2}" y="${y0+Math.floor(k/n)*c+2}" width="${c-4}" height="${c-4}" rx="5" fill="${fill}"/>`;
  if(Math.random()<.5){ const sq=mode=>Array.from({length:n*n},(_,k)=>{const i=Math.floor(k/n), j=k%n; return `<g class="a ${mode?'a-pop':''}" style="animation-delay:${i*.7+j*.1}s">${cell(k,(i+j)%2?`color-mix(in srgb,${pc} 55%,var(--card))`:pc)}</g>`;}).join('');
    const nums=Array.from({length:n*n},(_,k)=>`<text class="a a-pop" style="animation-delay:${k*.12}s" x="${x0+(k%n)*c+c/2}" y="${y0+Math.floor(k/n)*c+c/2+5}" text-anchor="middle" ${FF} font-weight="700" font-size="13" fill="#fff">${k+1}</text>`).join('');
    return [
      {h:V(sq(true)), c:`Susun kotak ${n} baris dan ${n} kolom. Bentuknya persegi.`, ms:n*700+2200},
      {h:V(sq(false)+nums), c:`Hitung semua kotaknya: ada ${n*n}.`, ms:n*n*120+2400},
      {h:V(sq(false)+EQ(`${n}² = ${n} × ${n} = ${n*n}`,.1,205)), c:`${n} pangkat dua artinya ${n} × ${n}, hasilnya ${n*n}.`, ms:3800}]; }
  const tot=n*n, cols=Math.min(tot,9), S=k=>[(360-(cols-1)*34)/2+(k%cols)*34, 22+Math.floor(k/cols)*34];
  const rowItems=Array.from({length:tot},(_,k)=>`<rect class="a a-pop" style="animation-delay:${k*.08}s" x="${S(k)[0]-14}" y="${S(k)[1]-14}" width="28" height="28" rx="5" fill="${pc}"/>`).join('');
  const gx=(360-n*c)/2, gy=90, mv=Array.from({length:tot},(_,k)=>{const [sx,sy]=S(k), tx=gx+(k%n)*c+c/2, ty=gy+Math.floor(k/n)*c+c/2; return `<rect class="a a-fly" style="--tx:${tx-sx}px;--ty:${ty-sy}px;animation-delay:${k*.12}s" x="${sx-14}" y="${sy-14}" width="28" height="28" rx="5" fill="${pc}"/>`;}).join('');
  const fin=Array.from({length:tot},(_,k)=>`<rect x="${gx+(k%n)*c+2}" y="${gy+Math.floor(k/n)*c+2}" width="${c-4}" height="${c-4}" rx="5" fill="${pc}"/>`).join('');
  return [
    {h:V(rowItems+TX(180,200,`${tot} kotak`,{s:24,f:'var(--accent)',d:1,c:'a-pop'})), c:`Ada ${tot} kotak. Bisakah kita susun menjadi persegi?`, ms:tot*80+2800},
    {h:V(mv), c:'Susun kotak itu menjadi persegi yang rapi.', ms:tot*120+2800},
    {h:V(fin+TX(180-n*c/2-14,gy+n*c/2+6,n,{s:26,f:'var(--accent)',d:.2,c:'a-pop',a:'end'})+TX(180,gy+n*c+26,n,{s:26,f:'var(--accent)',d:.4,c:'a-pop'})+TX(180,22,`√${tot} = ${n}`,{s:28,f:'var(--accent)',d:.6,c:'a-pop'})), c:`Persegi ini punya sisi ${n}. Jadi akar kuadrat ${tot} adalah ${n}.`, ms:4200}]; };
SC.alj = () => { OB=pick(OBJS); PL=pick(PALS);
  if(Math.random()<.5){ const g=r(2,3), per=r(2,5), tot=g*per;
    return share({tot,g,per,topLab:(j,cx,fin)=>fin?TX(cx,93,`x = ${per}`,{s:20,f:'var(--accent)',c:'a-pop',d:j*.3}):`<g class="a a-pop" style="animation-delay:${j*.2}s"><circle cx="${cx}" cy="84" r="13" fill="var(--accent)"/><text x="${cx}" y="91" text-anchor="middle" ${FF} font-weight="700" font-size="20" fill="#fff">x</text></g>`,eq1:`${g}x = ${tot}`,eq3:`x = ${tot} ÷ ${g} = ${per}`,caps:[`${g}x berarti ${g} kotak yang sama, tiap kotak berisi x. Isi semuanya ada ${tot}.`,`Bagi ${tot} ${OB.n} sama banyak ke ${g} kotak.`,`Tiap kotak berisi ${per}. Jadi x = ${per}!`]}); }
  const x=r(2,5), k=r(2,4), t=x+k, LP=j=>[118+j*26,100], RP=j=>[215+(j%6)*26,88+Math.floor(j/6)*28];
  const xbox=`<g class="a a-pop"><rect x="56" y="76" width="44" height="44" rx="10" fill="${PL[0]}"/><text x="78" y="108" text-anchor="middle" ${FF} font-weight="700" font-size="28" fill="#fff">x</text></g>`, xs=`<rect x="56" y="76" width="44" height="44" rx="10" fill="${PL[0]}"/><text x="78" y="108" text-anchor="middle" ${FF} font-weight="700" font-size="28" fill="#fff">x</text>`;
  const left=out=>Array.from({length:k},(_,j)=>DOT(...LP(j),PL[1],{c:out?'a-out':'a-pop',d:out?.2:j*.2,rad:10})).join('');
  const right=(out,keep)=>Array.from({length:t},(_,j)=>{const isK=j>=x; if(keep&&isK) return ''; return DOT(...RP(j),isK?PL[1]:PL[0],{c:out&&isK?'a-out':keep?'':'a-pop',d:out&&isK?.2:j*.1,rad:10});}).join('');
  const eq=TX(180,106,'=',{s:36,d:0,c:''});
  return [
    {h:V(xbox+left(false)+eq+right(false,false)+TX(180,30,`x + ${k} = ${t}`,{s:26,f:'var(--accent)',c:'a-pop',d:.8})), c:`Persamaan ini seperti timbangan. Kiri dan kanan harus sama berat. Kiri: x dan ${k}. Kanan: ${t}.`, ms:4800},
    {h:V(xs+left(true)+eq+right(true,false)+TX(180,30,`x + ${k} = ${t}`,{s:26,f:'var(--accent)',c:''})), c:`Ambil ${k} dari kiri, lalu ambil ${k} juga dari kanan. Timbangan tetap seimbang.`, ms:4200},
    {h:V(xs+eq+right(false,true)+TX(180,30,`x = ${x}`,{s:30,f:'var(--accent)',c:'a-pop'})), c:`Sisa x di kiri dan ${x} di kanan. Jadi x = ${x}!`, ms:3800}]; };

/* --- topik yang baru mendapat animasi gambar --- */
SC.t = () => { const a=r(11,59), b=r(11,59), ta=Math.floor(a/10), oa=a%10, tb=Math.floor(b/10), ob=b%10, T=ta+tb, O=oa+ob, tot=a+b, pc=pick(PALS);
  const tens=(n,x0,y,anim,d0=0)=>Array.from({length:n},(_,i)=>`<g class="a ${anim?'a-pop':''}" style="animation-delay:${d0+i*.15}s"><rect x="${x0+i*18}" y="${y}" width="14" height="60" rx="3" fill="${pc[0]}"/></g>`).join('');
  const ones=(n,x0,y,anim,d0=0)=>Array.from({length:n},(_,i)=>`<g class="a ${anim?'a-pop':''}" style="animation-delay:${d0+i*.1}s"><rect x="${x0+(i%5)*18}" y="${y+Math.floor(i/5)*18}" width="14" height="14" rx="3" fill="${pc[1]}"/></g>`).join('');
  const g1=anim=>tens(ta,20,50,anim)+ones(oa,20+ta*18+8,50+0,anim,ta*.15)+TX(70,36,a,{s:26,d:.1}), g2=anim=>tens(tb,215,50,anim,.6)+ones(ob,215+tb*18+8,50,anim,.6+tb*.15)+TX(265,36,b,{s:26,d:.6});
  const comb=anim=>tens(T,30,36,anim)+ones(Math.min(O,10),30+T*18+16,36,anim)+(O>10?ones(O-10,30+T*18+16,36+36,anim):'');
  return [
    {h:V(g1(true)+TX(180,95,'+',{s:36,d:.5})+g2(true)+TX(180,185,`${a} + ${b}`,{s:26,f:'var(--accent)',d:1.2,c:'a-pop'})), c:`Balok tinggi bernilai 10 (puluhan). Kotak kecil bernilai 1 (satuan). Ini ${a} dan ${b}.`, ms:4200},
    {h:V(comb(true)+TX(30+T*9,130,`${T} puluhan`,{s:19,f:pc[0],d:1,c:'a-pop',a:'start'})+TX(30+T*18+16,150,`${O} satuan`,{s:19,f:pc[1],d:1.2,c:'a-pop',a:'start'})), c:`Kumpulkan puluhan dengan puluhan: ${T}. Kumpulkan satuan dengan satuan: ${O}.`, ms:4600},
    {h:V(comb(false)+EQ(`${T*10} + ${O} = ${tot}`,.2,190)), c:O>=10?`${O} satuan bisa ditukar dengan 1 puluhan. Hasil akhirnya ${tot}.`:`${T*10} ditambah ${O} sama dengan ${tot}.`, ms:4000}]; };
SC.rata = () => { let d; do{ d=Array.from({length:4},()=>r(2,9)); }while(d.reduce((a,b)=>a+b,0)%4); const s=d.reduce((a,b)=>a+b,0), m=s/4, pc=pick(PALS), bw=46, X=i=>60+i*70, uh=18, base=170;
  const bars=anim=>d.map((v,i)=>`<g class="a ${anim?'a-pop':''}" style="animation-delay:${i*.3}s"><rect x="${X(i)-bw/2}" y="${base-v*uh}" width="${bw}" height="${v*uh}" rx="6" fill="${pc[i%2]}"/><text x="${X(i)}" y="${base-v*uh-6}" text-anchor="middle" ${FF} font-weight="700" font-size="18" fill="var(--ink)">${v}</text></g>`).join('');
  const line=`<line class="a a-draw" style="--len:300;animation-delay:.2s" x1="22" y1="${base-m*uh}" x2="338" y2="${base-m*uh}" stroke="var(--accent)" stroke-width="4" stroke-dasharray="10 6"/>`+TX(340,base-m*uh-8,`rata-rata = ${m}`,{s:16,f:'var(--accent)',d:.9,a:'end'});
  return [
    {h:V(bars(true)), c:`Ada 4 data: ${d.join(', ')}.`, ms:4000},
    {h:V(bars(false)+line), c:'Bayangkan semua batang dibuat sama tinggi. Tingginya adalah rata-rata.', ms:3600},
    {h:V(bars(false)+line+EQ(`${d.join('+')} = ${s}, ${s} ÷ 4 = ${m}`,.3,205).replace('s":26','s":20')), c:`Jumlahkan semua: ${s}. Bagi dengan 4 data: ${s} ÷ 4 = ${m}.`, ms:4400}]; };
SC.bulat = () => { const to=pick([10,10,100]), n=to===10?r(11,98)*1+ (r(0,1)?0:0):r(2,9)*100+r(11,89), lo=Math.floor(n/to)*to, hi=lo+to, mid=lo+to/2, ans=Math.round(n/to)*to, nmT=to===10?'puluhan':'ratusan', w=260, X=v=>50+(v-lo)/to*w, y=105;
  const ax=`<line x1="30" y1="${y}" x2="330" y2="${y}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`+[lo,hi].map(v=>`<line x1="${X(v)}" y1="${y-12}" x2="${X(v)}" y2="${y+12}" stroke="var(--ink)" stroke-width="3"/>`+TX(X(v),y+36,fmt(v),{s:20,c:''})).join('');
  const marker=(v,d,c='a-pop')=>`<g class="a ${c}" style="animation-delay:${d}s"><circle cx="${X(v)}" cy="${y}" r="12" fill="var(--accent)" stroke="var(--card)" stroke-width="3"/></g>`+TX(X(v),y-24,fmt(n),{s:20,f:'var(--accent)',d:d+.2,c:c});
  const midl=`<line class="a a-draw" style="--len:30;animation-delay:.1s" x1="${X(mid)}" y1="${y-34}" x2="${X(mid)}" y2="${y+10}" stroke="var(--c2)" stroke-width="3" stroke-dasharray="5 4"/>`+TX(X(mid),y+62,`tengah ${fmt(mid)}`,{s:15,f:'var(--c2)',d:.4});
  const side=n>=mid?'kanan':'kiri';
  return [
    {h:V(ax+marker(n,.3)), c:`${fmt(n)} ada di antara ${fmt(lo)} dan ${fmt(hi)}.`, ms:3400},
    {h:V(ax+marker(n,0,'')+midl), c:`Titik tengahnya ${fmt(mid)}. ${fmt(n)} ${n>=mid?'sudah melewati':'belum sampai'} titik tengah.`, ms:3800},
    {h:V(ax+`<g class="a a-fade"><circle cx="${X(ans)}" cy="${y}" r="13" fill="var(--c3)" stroke="var(--card)" stroke-width="3"/></g>`+LN(X(n),y-4,X(ans),y-4,'var(--c3)',{d:.3,w:5})+EQ(`${fmt(n)} ≈ ${fmt(ans)}`,.6,190)), c:`${fmt(n)} lebih dekat ke ${fmt(ans)}, jadi dibulatkan ke ${fmt(ans)}.`, ms:4200}]; };
/* --- KPK dan FPB ---
   KPK: dua lampu berkedip (loncatan di garis bilangan) lalu daftar kelipatan.
   FPB: buah dimasukkan ke kantong sama isi tanpa sisa (daftar faktor, lalu kantong terisi). */
SC.kpk = () => {
  /* ---------- bagian KPK ---------- */
  const [a,b]=pick([[3,4],[2,3],[4,6],[3,5],[2,5],[4,5],[2,7],[6,8],[4,10]]), l=lcm(a,b), N=l, u=Math.min(34,280/N), x0=(360-N*u)/2, X=v=>x0+v*u, y=96;
  let ax=`<line x1="${X(0)-10}" y1="${y}" x2="${X(N)+10}" y2="${y}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`;
  for(let v=0;v<=N;v++){ ax+=`<line x1="${X(v)}" y1="${y-6}" x2="${X(v)}" y2="${y+6}" stroke="var(--ink)" stroke-width="2"/>`; if(N<=15||v%5===0||v===N) ax+=TX(X(v),y+22,v,{s:12,f:"var(--muted)",c:""}); }
  const arcs=(m,up,col,anim,from)=>{ let s="",i=0; for(let v=m;v<=N;v+=m,i++){ const x1=X(v-m), x2=X(v), dy=up?-1:1; s+=`<path class="a ${anim?"a-draw":""}" style="--len:${Math.round((x2-x1)*1.4)+14};animation-delay:${i*.5+from}s" d="M${x1} ${y+dy*8} Q${(x1+x2)/2} ${y+dy*46} ${x2} ${y+dy*8}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`+DOT(x2,y+dy*50,col,{d:anim?i*.5+from+.4:0,c:anim?"a-pop":"",rad:10}); } return s; };
  const mk=(m,up)=>{ let s=""; for(let v=m;v<=N;v+=m) s+=TX(X(v),y+(up?-50:50)+4,v,{s:11,f:"#fff",c:""}); return s; };
  const lamp=(x,yy,col,lab)=>`<g><circle cx="${x}" cy="${yy}" r="11" fill="${col}"/><circle cx="${x}" cy="${yy}" r="17" fill="none" stroke="${col}" stroke-opacity=".35" stroke-width="5"/>${TX(x+26,yy+5,lab,{s:13,f:"var(--ink)",c:"",a:"start"})}</g>`;
  const hi=`<g class="a a-pulse"><circle cx="${X(l)}" cy="${y}" r="20" fill="none" stroke="var(--sun)" stroke-width="5"/></g>`;
  const A=(anim,from)=>arcs(a,true,"var(--c1)",anim,from), B=(anim,from)=>arcs(b,false,"var(--c2)",anim,from);
  const ma=Array.from({length:l/a},(_,i)=>(i+1)*a), mb=Array.from({length:l/b},(_,i)=>(i+1)*b);
  const listRow=(lab,arr,yy,col)=>TX(14,yy,lab,{s:15,f:col,c:"",a:"start"})+arr.map((v,i)=>{ const xx=128+i*Math.min(40,220/Math.max(1,arr.length-1||1)); return (v===l?`<circle class="a a-pop" style="animation-delay:${.4+i*.25}s" cx="${xx}" cy="${yy-6}" r="17" fill="none" stroke="var(--sun)" stroke-width="4"/>`:"")+TX(xx,yy,v,{s:17,f:v===l?"var(--accent)":"var(--ink)",c:"a-pop",d:.2+i*.25}); }).join("");
  const fr=[
    {h:V(ax+A(true,0)+mk(a,true)+lamp(20,24,"var(--c1)",`tiap ${a} detik`)), c:`Lampu biru berkedip setiap ${a} detik. Loncat ${a}-${a}: detik ke-${ma.join(", ")}.`, ms:(l/a)*500+3000},
    {h:V(ax+A(false,0)+mk(a,true)+B(true,0)+mk(b,false)+lamp(20,24,"var(--c1)",`tiap ${a} detik`)+lamp(20,186,"var(--c2)",`tiap ${b} detik`)), c:`Lampu oranye berkedip setiap ${b} detik. Loncat ${b}-${b}: detik ke-${mb.join(", ")}.`, ms:(l/b)*500+3000},
    {h:V(ax+A(false,0)+mk(a,true)+B(false,0)+mk(b,false)+hi+EQ(`KPK ${a} dan ${b} = ${l}`,.2,198).replace('s":26','s":24')), c:`Detik ke-${l} adalah saat pertama keduanya berkedip bersama. Itulah KPK dari ${a} dan ${b}.`, ms:4400},
    {h:V(TX(180,30,"Cara lain: tulis kelipatannya",{s:16,f:"var(--muted)",c:""})+listRow(`Kelipatan ${a}`,ma,82,"var(--c1)")+listRow(`Kelipatan ${b}`,mb,132,"var(--c2)")+EQ(`KPK = ${l}`,.6+Math.max(ma.length,mb.length)*.25,192)), c:`Tulis kelipatan ${a} dan ${b}. Angka sama yang pertama muncul adalah ${l}.`, ms:4800}];

  /* ---------- bagian FPB ---------- */
  const [g,m1,m2]=pick([[2,2,3],[3,2,3],[4,2,3],[2,3,4],[3,1,2],[4,1,3],[6,1,2],[2,3,5],[3,3,4],[4,1,2],[5,1,2],[6,2,3]]), fa=g*m1, fb=g*m2;
  const da=divisors(fa), db=divisors(fb), com=da.filter(v=>db.includes(v));
  const APL="#e5383b", JRK="#f08c00";
  const pile=(n,col,yy,d0)=>{ const cols=Math.min(12,n), sp=24, xs=(360-(cols-1)*sp)/2; let s=""; for(let i=0;i<n;i++) s+=DOT(xs+(i%cols)*sp,yy+Math.floor(i/cols)*24,col,{d:d0+i*.05,rad:9}); return s; };
  const facRow=(lab,arr,yy,col)=>{ const sp=Math.min(36,(350-120)/Math.max(1,arr.length-1)); return TX(10,yy,lab,{s:15,f:col,c:"",a:"start"})+arr.map((v,i)=>{ const xx=120+i*sp, isC=com.includes(v), big=v===g;
      return (isC?`<circle class="a a-pop" style="animation-delay:${1.2+i*.15}s" cx="${xx}" cy="${yy-6}" r="15" fill="${big?"var(--sun)":"none"}" fill-opacity="${big?.35:0}" stroke="${big?"var(--sun)":"var(--c3)"}" stroke-width="${big?4:2.5}"/>`:"")+TX(xx,yy,v,{s:17,f:big?"var(--accent)":"var(--ink)",c:"a-pop",d:.15*i}); }).join(""); };
  const bagW=Math.min(80,(340-(g-1)*8)/g), bx=i=>(360-(g*bagW+(g-1)*8))/2+i*(bagW+8);
  const bag=(i,d0)=>{ const x=bx(i), y0=58, h=104, per=Math.max(1,Math.floor((bagW-10)/16)); let s=`<g class="a a-drop" style="animation-delay:${d0}s"><rect x="${x}" y="${y0}" width="${bagW}" height="${h}" rx="14" fill="color-mix(in srgb,var(--c1) 10%,var(--card))" stroke="var(--ink)" stroke-width="2.5"/><path d="M${x+bagW*.3} ${y0} Q${x+bagW/2} ${y0-14} ${x+bagW*.7} ${y0}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
    const items=[...Array(m1).fill(APL),...Array(m2).fill(JRK)]; items.forEach((c,k)=>{ s+=`<circle cx="${x+12+(k%per)*16}" cy="${y0+18+Math.floor(k/per)*18}" r="7" fill="${c}"/>`; }); return s+"</g>"; };
  let bags=""; for(let i=0;i<g;i++) bags+=bag(i,.3+i*.35);
  fr.push(
    {h:V(TX(180,26,`${fa} apel`,{s:17,f:APL,c:""})+pile(fa,APL,52,0)+TX(180,124,`${fb} jeruk`,{s:17,f:JRK,c:""})+pile(fb,JRK,150,.3)), c:`Sekarang FPB. Ada ${fa} apel dan ${fb} jeruk. Semua dimasukkan ke kantong dengan isi sama, tanpa sisa. Paling banyak berapa kantong?`, ms:5200},
    {h:V(facRow(`Faktor ${fa}`,da,70,APL)+facRow(`Faktor ${fb}`,db,130,JRK)+TX(180,184,`Faktor yang sama: ${com.join(", ")}`,{s:16,f:"var(--c3)",c:"a-fade",d:1.4+com.length*.15})), c:`Banyak kantong harus membagi habis ${fa} dan ${fb}. Faktor yang sama: ${com.join(", ")}. Yang terbesar adalah ${g}.`, ms:5600},
    {h:V(bags+TX(180,190,`${g} kantong: tiap kantong ${m1} apel + ${m2} jeruk`,{s:16,c:"a-fade",d:.4+g*.35})), c:`Jadi ada ${g} kantong. Setiap kantong berisi ${m1} apel dan ${m2} jeruk, tanpa sisa!`, ms:4200+g*350},
    {h:V(TX(180,70,`${fa} ÷ ${g} = ${m1} apel`,{s:20,f:APL,c:"a-pop"})+TX(180,108,`${fb} ÷ ${g} = ${m2} jeruk`,{s:20,f:JRK,c:"a-pop",d:.3})+EQ(`FPB ${fa} dan ${fb} = ${g}`,.6,170)), c:`FPB dari ${fa} dan ${fb} adalah ${g}: bilangan terbesar yang membagi habis keduanya.`, ms:4200});
  return fr;
};

/* --- Durasi waktu: jam analog, jarum panjang berputar dan menyapu daerah berwarna --- */
const hm = x => String(Math.floor(x/60)%24).padStart(2,'0')+'.'+String(x%60).padStart(2,'0');
/* jam dengan garis menit; jarum pada menit-ke-x (x = menit sejak tengah malam) */
function dClock(cx,cy,R,x,{num=true,small=false}={}){
  let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--card)" stroke="var(--ink)" stroke-width="${small?3:4}"/>`;
  for(let i=0;i<60;i++){ const a=i*Math.PI/30, L=i%5?5:10; s+=`<line x1="${(cx+(R-3)*Math.sin(a)).toFixed(1)}" y1="${(cy-(R-3)*Math.cos(a)).toFixed(1)}" x2="${(cx+(R-3-L)*Math.sin(a)).toFixed(1)}" y2="${(cy-(R-3-L)*Math.cos(a)).toFixed(1)}" stroke="var(--muted)" stroke-width="${i%5?1:2}"/>`; }
  if(num) for(let i=1;i<=12;i++){ if(small && i%3) continue; const a=i*Math.PI/6; s+=`<text x="${(cx+(R-24)*Math.sin(a)).toFixed(1)}" y="${(cy-(R-24)*Math.cos(a)+6).toFixed(1)}" text-anchor="middle" ${FF} font-weight="600" font-size="${small?12:16}" fill="var(--ink)">${i}</text>`; }
  return s;
}
const minDeg = x => (x%60)*6, hourDeg = x => ((Math.floor(x/60)%12)+(x%60)/60)*30;
function dHands(cx,cy,R,x,{sweep=0,dur=2.6,small=false}={}){   // sweep: menit yang dilalui (animasi), 0 = diam
  const hl=R*.5, ml=R*.78, anim=(deg)=>sweep?` class="a vb a-hand" style="--ang:${deg}deg;transform-origin:${cx}px ${cy}px;animation-duration:${dur}s;animation-timing-function:linear"`:'';
  return `<g transform="rotate(${hourDeg(x).toFixed(2)} ${cx} ${cy})"><line${anim(sweep/2)} x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-hl}" stroke="var(--accent)" stroke-width="${small?5:8}" stroke-linecap="round"/></g>`+
    `<g transform="rotate(${minDeg(x)} ${cx} ${cy})"><line${anim(sweep*6)} x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-ml}" stroke="var(--ink)" stroke-width="${small?3:4.5}" stroke-linecap="round"/></g>`+
    `<circle cx="${cx}" cy="${cy}" r="${small?4:6}" fill="var(--ink)"/>`;
}
/* daerah yang disapu jarum menit dari menit x sebanyak m menit (m ≤ 60), digambar dengan garis tebal yang "tergambar" */
function dWedge(cx,cy,R,x,m,col,{dur=2.6,anim=true}={}){
  const rw=(R-6)/2, a0=minDeg(x)*Math.PI/180, a1=a0+m*6*Math.PI/180, P=a=>`${(cx+rw*Math.sin(a)).toFixed(2)} ${(cy-rw*Math.cos(a)).toFixed(2)}`;
  const len=(rw*(a1-a0)).toFixed(1), big=m>30?1:0;
  const d = m>=60 ? `M${P(a0)} A${rw} ${rw} 0 1 1 ${P(a0+Math.PI)} A${rw} ${rw} 0 1 1 ${P(a0+2*Math.PI-0.0001)}` : `M${P(a0)} A${rw} ${rw} 0 ${big} 1 ${P(a1)}`;
  return `<path${anim?` class="a a-draw" style="--len:${len};animation-duration:${dur}s;animation-timing-function:linear"`:''} d="${d}" fill="none" stroke="${col}" stroke-opacity=".38" stroke-width="${(R-6).toFixed(1)}"/>`;
}
SC.waktu = () => {
  const m1=pick([15,30,45]), s=r(7,10)*60+m1, a=60-m1, hrs=pick([0,0,1]), rest=pick([10,15,20,25,30,35,40]), d=a+hrs*60+rest, e=s+d;
  const nh=s+a, nh2=nh+hrs*60, cx=105, cy=105, R=92, act=pick(['Les','Latihan bola','Kelas menggambar','Main di taman']);
  const face=dClock(cx,cy,R), side=(lines)=>lines.map(([t,o],i)=>TX(268,48+i*36,t,{s:o.s||18,f:o.f||'var(--ink)',c:o.c||'a-fade',d:o.d||0})).join('');
  const nA=a/5, nR=rest/5, dur=x=>Math.max(1.6,Math.min(3.4,x/20));
  const fr=[];
  fr.push({h:V(face+dHands(cx,cy,R,s)+side([[act+' mulai',{s:16,f:'var(--muted)'}],[hm(s),{s:30,f:'var(--c1)',c:'a-pop'}],[`selesai ${hm(e)}`,{s:16,f:'var(--muted)',d:.6}]])),
    c:`${act} mulai pukul ${hm(s)} dan selesai pukul ${hm(e)}. Berapa menit lamanya? Kita putar jarum jamnya!`, ms:4200});
  fr.push({h:V(face+dWedge(cx,cy,R,s,a,'var(--c1)',{dur:dur(a)})+dHands(cx,cy,R,s,{sweep:a,dur:dur(a)})+side([[`${hm(s)} → ${hm(nh)}`,{s:17}],[`+${a} menit`,{s:28,f:'var(--c1)',c:'a-pop',d:dur(a)}]])),
    c:`Jarum panjang berputar sampai angka 12. Setiap pindah satu angka = 5 menit: ${nA} angka × 5 = ${a} menit. Sekarang pukul ${hm(nh)}.`, ms:5200});
  if(hrs) fr.push({h:V(face+dWedge(cx,cy,R,nh,60,'var(--c3)',{dur:3.2})+dHands(cx,cy,R,nh,{sweep:60,dur:3.2})+side([[`${hm(nh)} → ${hm(nh2)}`,{s:17}],[`+60 menit`,{s:28,f:'var(--c3)',c:'a-pop',d:3.2}],['(1 jam penuh)',{s:15,f:'var(--muted)',d:3.4}]])),
    c:`Jarum panjang berputar satu putaran penuh = 1 jam = 60 menit. Sekarang pukul ${hm(nh2)}.`, ms:5200});
  fr.push({h:V(face+dWedge(cx,cy,R,nh2,rest,'var(--c2)',{dur:dur(rest)})+dHands(cx,cy,R,nh2,{sweep:rest,dur:dur(rest)})+side([[`${hm(nh2)} → ${hm(e)}`,{s:17}],[`+${rest} menit`,{s:28,f:'var(--c2)',c:'a-pop',d:dur(rest)}]])),
    c:`Lalu dari angka 12 sampai angka ${rest/5}: ${nR} angka × 5 = ${rest} menit. Sampai di pukul ${hm(e)}.`, ms:5000});
  const parts=[a,...(hrs?[60]:[]),rest], cols=['var(--c1)',...(hrs?['var(--c3)']:[]),'var(--c2)'], sR=50, L=[70,96], Rt=[290,96];
  const sum=parts.join(' + ')+` = ${d} menit`, jm=d>=60?`= ${Math.floor(d/60)} jam${d%60?` ${d%60} menit`:''}`:'';
  fr.push({h:V(dClock(L[0],L[1],sR,s,{small:true})+dHands(L[0],L[1],sR,s,{small:true})+TX(L[0],170,hm(s),{s:18,f:'var(--c1)',c:''})+
      `<path class="a a-draw" style="--len:120" d="M128 96 H232" stroke="var(--muted)" stroke-width="4" stroke-linecap="round" fill="none"/><path class="a a-fade" style="animation-delay:.7s" d="M222 86 L234 96 L222 106" stroke="var(--muted)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`+
      dClock(Rt[0],Rt[1],sR,e,{small:true})+dHands(Rt[0],Rt[1],sR,e,{small:true})+TX(Rt[0],170,hm(e),{s:18,f:'var(--c2)',c:''})+
      TX(180,58,`${d} menit`,{s:20,f:'var(--accent)',c:'a-pop',d:.8})+
      `<text class="a a-pop" style="animation-delay:1.1s" x="180" y="202" text-anchor="middle" ${FF} font-weight="700" font-size="26" fill="var(--ink)">${parts.map((p,i)=>`<tspan fill="${cols[i]}">${p}</tspan>`).join(' + ')} = <tspan fill="var(--accent)">${d} menit</tspan></text>`),
    c:`Jumlahkan semua bagian: ${sum}${jm?` ${jm}`:''}.`, ms:4600});
  return fr;
};
