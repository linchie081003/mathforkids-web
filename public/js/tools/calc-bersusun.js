/* =====================================================================
   KALKULATOR BERSUSUN
   Soal bebas (+ − × ÷, boleh desimal) disusun ke bawah di kertas kotak, lalu dijelaskan
   langkah demi langkah: setiap langkah menambah tulisan, menyorot angka yang dipakai,
   dan memberi keterangan. Bisa dibuka dari beranda atau dari soal latihan.
   ===================================================================== */
const PLACE_INT  = ['satuan','puluhan','ratusan','ribuan','puluh ribuan','ratus ribuan','jutaan','puluh jutaan','ratus jutaan','miliaran'];
const PLACE_FRAC = ['persepuluhan','perseratusan','perseribuan','per sepuluh ribuan','per seratus ribuan'];
const placeOf = p => p>=0 ? (PLACE_INT[p]||'') : (PLACE_FRAC[-p-1]||'');
const kom = s => String(s).replace('.',',');
const trimDec = s => s.includes(',') ? s.replace(/0+$/,'').replace(/,$/,'') : s;
/* bilangan "12,5" -> {int:'12', frac:'5', d:1, digits:'125', show:'12,5'} */
function parseNum(s){
  s=String(s).replace(',','.'); const [i='0',f='']=s.split('.'); const int=i.replace(/^0+(?=\d)/,'')||'0';
  return {int, frac:f, d:f.length, digits:(int+f).replace(/^0+(?=\d)/,'')||'0', show:int+(f?','+f:'')};
}
/* angka bulat (string) dengan d angka di belakang koma -> "0,25" */
const numStr = (digits, d) => { digits=String(digits); if(d<=0) return digits; digits=digits.padStart(d+1,'0'); return digits.slice(0,-d)+','+digits.slice(-d); };
const digR = (s,i) => i < s.length ? +s[s.length-1-i] : undefined;   // angka ke-i dari kanan

/* ---------- penyusun kertas kotak ---------- */
function mkGrid(){
  const g={items:[], steps:[], k:-1};
  g.step  = (cap, hi=[]) => { g.steps.push({cap, hi}); g.k=g.steps.length-1; };
  g.put   = (r,c,ch,cls='') => { const it={t:'c',r,c,ch:String(ch),cls,s:g.k}; g.items.push(it); return it; };
  g.small = (r,c,ch,cls='') => g.put(r,c,ch,'small '+cls);
  g.dot   = (r,c,cls='') => { g.items.push({t:'dot',r,c,cls,s:g.k}); };          // koma di kanan bawah sel c
  g.line  = (r,c1,c2) => { g.items.push({t:'h',r,c1,c2,s:g.k}); };               // garis di bawah baris r
  g.strike= (r,c) => { const it={t:'x',r,c,s:g.k}; g.items.push(it); return it; };
  g.bracket=(r,c1,c2) => { g.items.push({t:'br',r,c1,c2,s:g.k}); };              // porogapit
  g.txt   = (r,c,ch,cls='') => { g.items.push({t:'txt',r,c,ch,cls,s:g.k}); };
  g.row   = (r,s,endCol,cls='') => String(s).split('').forEach((ch,i,a)=>g.put(r,endCol-(a.length-1-i),ch,cls));
  return g;
}

/* ---------- PENJUMLAHAN ---------- */
function calcAdd(A,B){
  const g=mkGrid(), F=Math.max(A.d,B.d), padA=F-A.d, padB=F-B.d;
  const a=A.int+A.frac+'0'.repeat(padA), b=B.int+B.frac+'0'.repeat(padB), n=Math.max(a.length,b.length), W=n+1;
  const sum=String(BigInt(a)+BigInt(b));
  g.step(F ? `Tulis bersusun dengan koma lurus ke bawah.${padA||padB?' Tambahkan 0 di belakang supaya banyak angka di belakang koma sama.':''}`
           : 'Tulis bersusun rata kanan: satuan di bawah satuan, puluhan di bawah puluhan. Mulai dari kanan.');
  a.split('').forEach((ch,i)=>g.put(1,W-(a.length-1-i),ch, i>=a.length-padA?'pad':''));
  b.split('').forEach((ch,i)=>g.put(2,W-(b.length-1-i),ch, i>=b.length-padB?'pad':''));
  if(F){ g.dot(1,W-F); g.dot(2,W-F); }
  g.put(2,0,'+','op'); g.line(2,0,W);
  let carry=0;
  for(let i=0;i<n;i++){
    const c=W-i, x=digR(a,i), y=digR(b,i), terms=[x,y].filter(v=>v!==undefined), s=terms.reduce((p,q)=>p+q,0)+carry, pl=placeOf(i-F);
    const hi=[]; if(x!==undefined) hi.push([1,c]); if(y!==undefined) hi.push([2,c]); if(carry) hi.push([0,c]);
    g.step(terms.length===1&&!carry ? `Kolom ${pl}: hanya ada ${terms[0]}, tulis ${terms[0]}.`
      : `Kolom ${pl}: ${[...terms, ...(carry?[`${carry} (simpanan)`]:[])].join(' + ')} = ${s}${s>=10?`. Tulis ${s%10}, simpan 1 di atas kolom ${placeOf(i-F+1)}`:''}.`, hi);
    g.put(3,c,s%10,'res'); if(s>=10) g.small(0,c-1,'1'); carry=s>=10?1:0;
  }
  if(carry){ g.step(`Simpanan 1 di kolom ${placeOf(n-F)} langsung ditulis.`,[[0,W-n]]); g.put(3,W-n,'1','res'); }
  if(F){ g.step('Beri koma pada hasil, lurus dengan koma di atasnya.'); g.dot(3,W-F,'res'); }
  const res=trimDec(numStr(sum,F));
  g.step(`Jadi ${A.show} + ${B.show} = ${res}.`); g.result=res;
  return g;
}

/* ---------- PENGURANGAN ---------- */
function calcSub(A0,B0){
  let A=A0, B=B0, neg=false;
  const F=Math.max(A.d,B.d), sc=(X)=>BigInt(X.int+X.frac+'0'.repeat(F-X.d));
  if(sc(A)<sc(B)){ [A,B]=[B,A]; neg=true; }
  const g=mkGrid(), padA=F-A.d, padB=F-B.d, a=A.int+A.frac+'0'.repeat(padA), b=B.int+B.frac+'0'.repeat(padB), n=a.length, W=n+1;
  const diff=String(sc(A)-sc(B)), resLen=diff.length;
  g.step((neg?`${A0.show} lebih kecil dari ${B0.show}, jadi hasilnya negatif. Kita hitung ${A.show} − ${B.show}, lalu beri tanda minus. `:'')
    + (F ? `Tulis bersusun dengan koma lurus ke bawah.${padA||padB?' Tambahkan 0 supaya banyak angka di belakang koma sama.':''}` : 'Tulis bersusun rata kanan. Mulai dari kolom paling kanan.'));
  a.split('').forEach((ch,i)=>g.put(1,W-(a.length-1-i),ch, i>=a.length-padA?'pad':''));
  b.split('').forEach((ch,i)=>g.put(2,W-(b.length-1-i),ch, i>=b.length-padB?'pad':''));
  if(F){ g.dot(1,W-F); g.dot(2,W-F); }
  g.put(2,0,'−','op'); g.line(2,0,W);
  const top=a.split('').reverse().map(Number), marks={}, struck={};
  const setMark=(m,v)=>{ if(marks[m]) marks[m].until=g.k-1; marks[m]=g.small(0,W-m,String(v),'mark'); if(!struck[m]){ g.strike(1,W-m); struck[m]=true; } };
  for(let i=0;i<n;i++){
    const c=W-i, y=digR(b,i), yv=y||0, pl=placeOf(i-F); let t=top[i], cap='', changed=[];
    if(t<yv){ let k=i+1; while(top[k]===0) k++;
      top[k]-=1; for(let m=i+1;m<k;m++) top[m]=9; top[i]+=10; changed=Array.from({length:k-i+1},(_,z)=>i+z);
      cap=`${t} lebih kecil dari ${yv}, jadi pinjam 1 dari kolom ${placeOf(k-F)}${k>i+1?' (angka 0 yang dilewati menjadi 9)':''}: ${t} menjadi ${t+10}. `; t=top[i]; }
    const d=t-yv, leading = i>=resLen && i-F>=1;
    cap += y!==undefined ? `Kolom ${pl}: ${t} − ${yv} = ${d}.` : `Kolom ${pl}: tidak ada yang dikurangi, tulis ${t}.`;
    if(leading) cap+=' Angka 0 paling depan tidak perlu ditulis.';
    const hi=[[1,c]]; if(y!==undefined) hi.push([2,c]); if(marks[i]||changed.length) hi.push([0,c]);
    g.step(cap,hi); changed.forEach(m=>setMark(m,top[m])); if(!leading) g.put(3,c,d,'res');
  }
  if(F){ g.step('Beri koma pada hasil, lurus dengan koma di atasnya.'); g.dot(3,W-F,'res'); }
  const res=trimDec(numStr(diff,F));
  if(neg){ g.step('Beri tanda minus di depan hasil.'); g.put(3,W-Math.max(F,resLen-1)-1,'−','res'); }
  g.step(`Jadi ${A0.show} − ${B0.show} = ${neg?'−':''}${res}.`); g.result=(neg?'−':'')+res;
  return g;
}

/* ---------- PERKALIAN ---------- */
function calcMul(A,B){
  const g=mkGrid(), a=A.digits, b=B.digits, na=a.length, nb=b.length, dT=A.d+B.d;
  const prod=String(BigInt(a)*BigInt(b)), fa=A.int+A.frac, fb=B.int+B.frac;
  const W=Math.max(prod.length, fa.length, fb.length, na+nb, dT+1)+1;
  g.step('Tulis bersusun rata kanan. Kalikan angka bawah dengan setiap angka atas, mulai dari satuan.'+(dT?' Koma diabaikan dulu, nanti dihitung di akhir.':''));
  g.row(1,fa,W); g.row(2,fb,W); if(A.d) g.dot(1,W-A.d); if(B.d) g.dot(2,W-B.d);
  g.put(2,W-Math.max(fa.length,fb.length),'×','op'); g.line(2,W-Math.max(fa.length,fb.length),W);
  const rowsDig=[];
  for(let j=0;j<nb;j++){
    const y=+b[nb-1-j], r=3+j, place=nb>1?` (angka ${placeOf(j)} di bawah)`:''; rowsDig[j]={}; let carry=0; const carryIt=[];
    if(y===0){ g.step(`Sekarang kalikan dengan 0${place}. Semua yang dikali 0 hasilnya 0, cukup tulis 0.`,[[2,W-j]]); g.put(r,W-j,'0','res'); rowsDig[j][W-j]=0; continue; }
    for(let i=0;i<na;i++){
      const x=+a[na-1-i], p=x*y+carry, c=W-j-i, last=i===na-1;
      const cap=(i===0&&j>0?`Sekarang kalikan dengan ${y}${place}. Mulai satu kolom lebih ke kiri. `:'')
        + `${y} × ${x}${carry?` + ${carry} (simpanan)`:''} = ${p}` + (last ? `, tulis ${p}.` : p>=10 ? `. Tulis ${p%10}, simpan ${Math.floor(p/10)}.` : '.');
      const hi=[[1,W-i],[2,W-j]]; if(carry) hi.push([0,c]);
      g.step(cap,hi);
      if(last) String(p).split('').reverse().forEach((ch,z)=>{ g.put(r,c-z,ch,'res'); rowsDig[j][c-z]=+ch; });
      else { g.put(r,c,p%10,'res'); rowsDig[j][c]=p%10; if(p>=10) carryIt.push(g.small(0,c-1,Math.floor(p/10))); }
      carry=last?0:Math.floor(p/10);
    }
    carryIt.forEach(it=>it.until=g.k);   // simpanan baris ini dihapus setelah baris selesai
  }
  let rr=3;
  if(nb>1){
    rr=3+nb; const left=Math.min(...rowsDig.flatMap(o=>Object.keys(o).map(Number)));
    g.step('Jumlahkan semua baris hasil kali, kolom demi kolom dari kanan.'); g.put(rr-1,left-1,'+','op'); g.line(rr-1,left-1,W);
    let carry=0; const sumIt=[];
    for(let i=0;i<prod.length;i++){
      const c=W-i, vals=rowsDig.map(o=>o[c]).filter(v=>v!==undefined), s=vals.reduce((p,q)=>p+q,0)+carry;
      const hi=rowsDig.map((o,j)=>o[c]!==undefined?[3+j,c]:null).filter(Boolean); if(carry) hi.push([0,c]);
      if(i===prod.length-1 && s>=10){ g.step(`Kolom paling kiri: ${[...vals,...(carry?[`${carry} (simpanan)`]:[])].join(' + ')} = ${s}, tulis ${s}.`,hi); g.row(rr,s,c,'res'); break; }
      g.step(vals.length===1&&!carry ? `Kolom ${placeOf(i)}: hanya ada ${vals[0]}, tulis ${vals[0]}.`
        : `Kolom ${placeOf(i)}: ${[...vals,...(carry?[`${carry} (simpanan)`]:[])].join(' + ')} = ${s}${s>=10?`. Tulis ${s%10}, simpan ${Math.floor(s/10)}`:''}.`, hi);
      g.put(rr,c,s%10,'res'); if(s>=10) sumIt.push(g.small(0,c-1,Math.floor(s/10))); carry=Math.floor(s/10);
    }
  }
  if(dT){
    g.step(`Hitung angka di belakang koma: ${A.d} + ${B.d} = ${dT}. Dari kanan hitung ${dT} angka, lalu beri koma${prod.length<=dT?' (tambahkan 0 di depan bila perlu)':''}.`);
    for(let i=prod.length;i<=dT;i++) g.put(rr,W-i,'0','res pad');
    g.dot(rr,W-dT,'res');
  }
  const res=trimDec(numStr(prod,dT));
  g.step(`Jadi ${A.show} × ${B.show} = ${res}.`); g.result=res;
  return g;
}

/* ---------- PEMBAGIAN (porogapit) ---------- */
function calcDiv(A,B,mode='dec',maxDec=4){
  if(BigInt(B.digits)===0n) return {error:'Tidak bisa membagi dengan 0.'};
  const g=mkGrid(), k=B.d, b=Number(B.digits), bs=String(b);
  let Ds=A.int+A.frac, dd=A.d-k; if(dd<0){ Ds+='0'.repeat(-dd); dd=0; }
  Ds=Ds.replace(/^0+(?=\d)/,''); let intLen=Ds.length-dd; if(intLen<=0){ Ds='0'.repeat(1-intLen)+Ds; intLen=1; }
  if(dd>0) mode='dec';
  const lb=bs.length, x0=lb, shown=numStr(Ds,dd);
  g.step((k?`Pembaginya ${B.show} memakai koma. Geser koma ${k} tempat ke kanan pada kedua bilangan: ${A.show} ÷ ${B.show} sama dengan ${shown} ÷ ${bs}. `:'')
    + 'Tulis pembagi di kiri dan bilangan yang dibagi di dalam porogapit. Kerjakan dari angka paling KIRI: bagi, kali, kurangkan, turunkan.');
  g.row(1,bs,x0-1,'op'); g.bracket(1,x0,x0+Ds.length-1); Ds.split('').forEach((ch,i)=>g.put(1,x0+i,ch)); if(dd) g.dot(1,x0+intLen-1);
  let j=0, cur=+Ds[0], curRow=1, qDot=false, appended=0, last=null; const qd=[];
  while(cur<b && j<intLen-1){ j++; cur=cur*10+ +Ds[j]; }
  let intro = j>0 ? `${Ds.slice(0,j)} lebih kecil dari ${b}, jadi ambil ${cur}. ` : '';
  const digitAt = jj => jj<Ds.length ? +Ds[jj] : 0;
  for(;;){
    const q=Math.floor(cur/b), p=q*b, rem=cur-p, decNext=(j+1)-intLen+1, cs=String(cur);
    const more = j+1<Ds.length || (mode==='dec' && rem!==0 && decNext<=maxDec);
    const needAppend = more && j+1>=Ds.length, nd=digitAt(j+1);
    const bring = !more ? '' : needAppend
      ? `${appended===0&&dd===0?'Angka sudah habis tetapi masih sisa '+rem+'. Tambahkan koma dan 0 di belakang':'Tambahkan 0 lagi'}, lalu turunkan 0 menjadi ${rem*10}.`
      : `Turunkan ${nd} menjadi ${rem*10+nd}.`;
    const hiCur = cs.split('').map((_,z)=>[curRow,x0+j-(cs.length-1-z)]);
    const isDec = j>=intLen;
    if(q>0){
      g.step(`${intro}${cur} ÷ ${b} = ${q}, tulis ${q} di atas.`, hiCur); g.put(0,x0+j,q,'q'); qd.push(q);
      if(isDec && !qDot){ g.dot(0,x0+intLen-1,'q'); qDot=true; }
      const ps=String(p), pr=curRow+1;
      g.step(`${q} × ${b} = ${p}. Tulis di bawah ${cur}.`, [[0,x0+j]]); g.row(pr,ps,x0+j,'res'); g.put(pr,x0+j-ps.length,'−','op'); g.line(pr,x0+j-Math.max(ps.length,cs.length)+1-1,x0+j);
      const rr=curRow+2;
      g.step(`${cur} − ${p} = ${rem}.${bring?' '+bring:''}`, ps.split('').map((_,z)=>[pr,x0+j-(ps.length-1-z)]));
      if(rem!==0 || !more) g.row(rr,rem,x0+j,'res');
      if(more){ g.put(rr,x0+j+1,nd,'down'); if(needAppend){ g.put(1,x0+j+1,'0','pad'); if(appended===0&&dd===0) g.dot(1,x0+intLen-1); appended++; } }
      curRow=rr;
    } else {
      g.step(`${intro}${cur} lebih kecil dari ${b}, jadi tulis 0 di atas.${bring?' '+bring:''}`, hiCur); g.put(0,x0+j,'0','q'); qd.push(0);
      if(isDec && !qDot){ g.dot(0,x0+intLen-1,'q'); qDot=true; }
      if(more){ g.put(curRow,x0+j+1,nd,'down'); if(needAppend){ g.put(1,x0+j+1,'0','pad'); if(appended===0&&dd===0) g.dot(1,x0+intLen-1); appended++; } }
    }
    intro=''; last={rem};
    if(!more) break;
    j++; cur=rem*10+nd;
  }
  /* hasil: angka hasil bagi menurut kolomnya */
  const startCol = x0+(j-(qd.length-1));
  const qInt = qd.slice(0, Math.max(0, x0+intLen-startCol)).join('') || '0', qDec = qd.slice(Math.max(0, x0+intLen-startCol)).join('');
  const qStr = qInt + (qDec?','+qDec:'');
  if(mode==='rem'){ g.step(`Tidak ada angka lagi untuk diturunkan. Sisanya ${last.rem}.`); g.txt(0,x0+Ds.length+1,`sisa ${last.rem}`,'q');
    g.step(`Jadi ${A.show} ÷ ${B.show} = ${qInt} sisa ${last.rem}.`); g.result=`${qInt} sisa ${last.rem}`; }
  else if(last.rem===0){ g.step(`Sisanya 0, pembagian selesai. Jadi ${A.show} ÷ ${B.show} = ${trimDec(qStr)}.`); g.result=trimDec(qStr); }
  else { g.step(`Pembagiannya tidak pernah habis. Sampai ${maxDec} angka di belakang koma: ${A.show} ÷ ${B.show} ≈ ${qStr}.`); g.result='≈ '+qStr; }
  g.canRem = dd===0; g.mode=mode;
  return g;
}

/* ---------- rumus teks -> kertas kotak ---------- */
const CALC_OPS = {'+':calcAdd,'−':calcSub,'×':calcMul,'÷':calcDiv};
function calcBuild(expr, mode){
  const m=String(expr).replace(/\s/g,'').replace(/-/g,'−').replace(/[x*]/g,'×').replace(/[:/]/g,'÷').match(/^(\d+(?:,\d+)?)([+−×÷])(\d+(?:,\d+)?)$/);
  if(!m) return {error:'Tulis soal dengan satu operasi, misalnya 785 × 25 atau 17 ÷ 5.'};
  const A=parseNum(m[1]), B=parseNum(m[3]), op=m[2];
  if(A.d>3||B.d>3) return {error:'Paling banyak 3 angka di belakang koma.'};
  const lim={'+':8,'−':8,'×':5,'÷':6}[op];
  if(A.digits.length>lim||B.digits.length>(op==='÷'?3:lim)) return {error: op==='÷'?'Bilangan yang dibagi paling banyak 6 angka, pembaginya paling banyak 3 angka.':`Paling banyak ${lim} angka untuk setiap bilangan.`};
  const g = op==='÷' ? calcDiv(A,B,mode) : CALC_OPS[op](A,B);
  if(g.error) return g; g.op=op; g.expr=`${A.show} ${op} ${B.show}`; return g;
}

/* ---------- gambar kertas kotak pada langkah ke-k ---------- */
function calcSvg(g, k){
  const cell=34, its=g.items; let minC=1e9, maxC=-1e9, maxR=0;
  its.forEach(it=>{ const a=(it.t==='h'||it.t==='br')?Math.min(it.c1,it.c2):it.c, z=(it.t==='h'||it.t==='br')?Math.max(it.c1,it.c2):it.c+(it.t==='txt'?Math.ceil(it.ch.length*.55):0);
    minC=Math.min(minC,a); maxC=Math.max(maxC,z); maxR=Math.max(maxR,it.r); });
  minC-=1; maxC+=1; const cols=maxC-minC+1, rows=maxR+2, W=cols*cell, H=rows*cell, X=c=>(c-minC)*cell, Y=r=>r*cell;
  let s='';
  for(let i=0;i<=cols;i++) s+=`<line x1="${X(minC+i)}" y1="0" x2="${X(minC+i)}" y2="${H}" class="gl"/>`;
  for(let j=0;j<=rows;j++) s+=`<line x1="0" y1="${Y(j)}" x2="${W}" y2="${Y(j)}" class="gl"/>`;
  const st=g.steps[k]||{hi:[]};
  st.hi.forEach(([r,c])=>{ s+=`<rect x="${X(c)+2}" y="${Y(r)+2}" width="${cell-4}" height="${cell-4}" rx="6" class="ghi"/>`; });
  const vis = it => it.s<=k && (it.until==null || k<=it.until);
  its.filter(vis).forEach(it=>{
    const now = it.s===k, cls=`${it.cls||''}${now?' now a a-pop':''}`;
    if(it.t==='c'){ const small=/small/.test(it.cls);
      s+=`<text x="${X(it.c)+cell/2}" y="${Y(it.r)+(small?cell*.62:cell*.74)}" text-anchor="middle" class="gc ${cls}">${it.ch}</text>`; }
    else if(it.t==='txt') s+=`<text x="${X(it.c)+4}" y="${Y(it.r)+cell*.7}" class="gc gt ${cls}">${it.ch}</text>`;
    else if(it.t==='dot') s+=`<circle cx="${X(it.c+1)}" cy="${Y(it.r)+cell*.74}" r="3.4" class="gd ${now?'now':''} ${it.cls||''}"/>`;
    else if(it.t==='h') s+=`<line x1="${X(it.c1)+3}" y1="${Y(it.r+1)-2}" x2="${X(it.c2+1)-3}" y2="${Y(it.r+1)-2}" class="gh ${now?'a a-draw':''}" style="--len:${(it.c2-it.c1+1)*cell}"/>`;
    else if(it.t==='x') s+=`<line x1="${X(it.c)+8}" y1="${Y(it.r)+cell-8}" x2="${X(it.c)+cell-8}" y2="${Y(it.r)+8}" class="gx ${now?'a a-draw':''}" style="--len:30"/>`;
    else if(it.t==='br') s+=`<path d="M${X(it.c1)+1} ${Y(it.r)+3} Q${X(it.c1)+11} ${Y(it.r)+cell/2} ${X(it.c1)+1} ${Y(it.r+1)-1}" class="gh"/><line x1="${X(it.c1)+1}" y1="${Y(it.r)+3}" x2="${X(it.c2+1)-2}" y2="${Y(it.r)+3}" class="gh"/>`;
  });
  return `<svg class="calcgrid" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Hitung bersusun ${g.expr||''}">${s}</svg>`;
}

/* ---------- layar kalkulator ---------- */
let calcTimer=null;
const CS = () => (S.calc = S.calc || {expr:'', g:null, k:0, play:false, mode:'dec', ret:'home', err:''});
function calcStop(){ clearTimeout(calcTimer); calcTimer=null; if(S.calc) S.calc.play=false; }
function calcRun(){ const C=CS(); C.err=''; const g=calcBuild(C.expr, C.mode); if(g.error){ C.g=null; C.err=g.error; } else { C.g=g; C.k=0; C.play=!REDUCED(); } calcStop(); C.play=!!C.g && !REDUCED(); render(); calcTick(); }
function calcTick(){ const C=CS(); clearTimeout(calcTimer); if(!C.play||!C.g) return;
  calcTimer=setTimeout(()=>{ if(S.screen!=='calc'||!C.play) return; if(C.k<C.g.steps.length-1){ C.k++; render(); calcTick(); } else { C.play=false; render(); } }, 3400); }
function calcOpen(expr, ret){ const C=CS(); C.expr=expr||''; C.ret=ret||'home'; C.g=null; C.err=''; C.mode='dec'; S.screen='calc'; if(expr) calcRun(); else render(); }
const calcExprOf = q => { if(!q) return null; const g=q.guide;
  if(g) return g.kind==='ldiv'?`${g.n}÷${g.d}`:g.kind==='mul'?`${g.a}×${g.b}`:`${g.a}${g.op}${g.b}`;
  if(q.stack) return `${q.stack.rows[0]}${q.stack.op}${q.stack.rows[1]}`;
  const m=String(q.text||'').replace(/<[^>]+>/g,'').match(/^(\d+(?:,\d+)?) ([+−×÷]) (\d+(?:,\d+)?) = \?$/); return m?`${m[1]}${m[2]}${m[3]}`:null; };
const calcBtn = q => { const e=calcExprOf(q); return e?`<button class="btn calcgo" data-act="calcfrom" data-e="${e}">🧮 Lihat langkah demi langkah</button>`:''; };
function calcBanner(){ return `<button class="calcbanner" data-act="calc"><span class="cbi" aria-hidden="true">🧮</span><span class="cbt"><b>Kalkulator bersusun</b><span>Tulis soal sendiri, lalu lihat caranya langkah demi langkah</span></span><span class="cba" aria-hidden="true">›</span></button>`; }
function calcView(){
  const C=CS(), g=C.g, n=g?g.steps.length:0, k=C.k;
  const keys=[['7','8','9','÷','⌫'],['4','5','6','×','C'],['1','2','3','−','='],['0',',','00','+']];
  return `<div class="bar"><button class="back" data-act="calcback">${u('back')}</button><h2 class="ctitle">🧮 Kalkulator bersusun</h2></div>
  <section class="calc">
    <div class="cpaper">${g?calcSvg(g,k):`<p class="cempty">${C.err?`<b class="cerr">${C.err}</b>`:'Tulis soal dengan papan di bawah, misalnya <b>785 × 25</b>, <b>17 ÷ 5</b>, atau <b>12,5 + 3,75</b>, lalu tekan <b>=</b>.'}</p>`}</div>
    ${g?`<div class="ccap" aria-live="polite"><span class="stepb">${k+1}/${n}</span><span>${g.steps[k].cap}</span></div>
      <div class="cctl">
        <button class="btn" data-act="cprev" ${k===0?'disabled':''}>◀</button>
        <button class="btn main" data-act="cplay">${C.play?'⏸ Jeda':k>=n-1?'↺ Ulangi':'▶ Putar'}</button>
        <button class="btn" data-act="cnext" ${k>=n-1?'disabled':''}>▶</button>
        <button class="btn" data-act="call" ${k>=n-1?'disabled':''}>Lihat semua</button>
      </div>
      ${g.op==='÷'&&g.canRem?`<div class="row"><button class="chip cmode" data-act="cmode">${C.mode==='rem'?'Tampilkan desimal':'Tampilkan sisa'}</button></div>`:''}`:''}
    <div class="cexpr" aria-live="polite"><span class="cprompt">›</span>${C.expr||'<span class="cph">0</span>'}</div>
    <div class="ckeys" role="group" aria-label="Papan kalkulator">${keys.flat().map(kk=>`<button class="ckey${/[÷×−+]/.test(kk)?' op':''}${kk==='='?' eq':''}${kk==='C'||kk==='⌫'?' fn':''}" data-act="ck" data-v="${kk}">${kk}</button>`).join('')}</div>
  </section>`;
}
function calcKey(v){
  const C=CS();
  if(C.g && /^[\d,]|00$/.test(v)){ C.expr=''; C.g=null; }        // angka baru setelah hasil: mulai soal baru
  if(C.g && /[÷×−+]/.test(v)){ C.expr=''; C.g=null; }
  C.err=''; calcStop();
  const ops=/[÷×−+]/, hasOp=ops.test(C.expr), parts=C.expr.split(ops), curPart=parts[parts.length-1]||'';
  if(v==='C'){ C.expr=''; C.g=null; }
  else if(v==='⌫'){ C.expr=C.expr.slice(0,-1); C.g=null; }
  else if(v==='='){ if(C.expr) calcRun(); return; }
  else if(ops.test(v)){ if(!C.expr) return; if(ops.test(C.expr.slice(-1))) C.expr=C.expr.slice(0,-1)+v; else if(!hasOp) C.expr+=v; else { HB.toast('Satu soal satu operasi saja. Tekan = dulu.'); return; } }
  else if(v===','){ if(curPart.includes(',')) return; C.expr += curPart===''?'0,':','; }
  else { if(curPart.replace(',','').length>=8) return; C.expr += v; }
  render();
}
document.addEventListener('click', e=>{
  const b=e.target.closest('[data-act]'); if(!b || typeof S==='undefined') return; const a=b.dataset.act, C=S.calc;
  if(a==='calc'){ calcOpen('', 'home'); }
  else if(a==='calcfrom'){ calcOpen(b.dataset.e, 'play'); }
  else if(a==='calcback'){ calcStop(); S.screen = C&&C.ret==='play'&&S.q ? 'play' : 'home'; render(); }
  else if(a==='ck'){ calcKey(b.dataset.v); }
  else if(a==='cprev'&&C&&C.g){ calcStop(); C.k=Math.max(0,C.k-1); render(); }
  else if(a==='cnext'&&C&&C.g){ calcStop(); C.k=Math.min(C.g.steps.length-1,C.k+1); render(); }
  else if(a==='call'&&C&&C.g){ calcStop(); C.k=C.g.steps.length-1; render(); }
  else if(a==='cplay'&&C&&C.g){ if(C.play){ calcStop(); render(); } else { if(C.k>=C.g.steps.length-1) C.k=0; C.play=true; render(); calcTick(); } }
  else if(a==='cmode'&&C){ C.mode=C.mode==='rem'?'dec':'rem'; calcRun(); }
});
document.addEventListener('keydown', e=>{
  if(typeof S==='undefined' || S.screen!=='calc' || e.ctrlKey||e.metaKey||e.altKey) return;
  const map={'*':'×','x':'×','X':'×','/':'÷',':':'÷','-':'−','+':'+','.':',',',':',','Enter':'=','=':'=','Backspace':'⌫','Escape':'C','Delete':'C'};
  const v = /^[0-9]$/.test(e.key) ? e.key : map[e.key];
  if(v){ e.preventDefault(); calcKey(v); }
  else if(e.key==='ArrowRight'&&S.calc&&S.calc.g){ calcStop(); S.calc.k=Math.min(S.calc.g.steps.length-1,S.calc.k+1); render(); }
  else if(e.key==='ArrowLeft'&&S.calc&&S.calc.g){ calcStop(); S.calc.k=Math.max(0,S.calc.k-1); render(); }
});
