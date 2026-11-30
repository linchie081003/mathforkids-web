/* Hitung bersusun (ke bawah): tambah, kurang, kali, bagi (porogapit).
   - colAdd/colSub/colMul1: penyelesaian kolom demi kolom (simpan / pinjam), dipakai soal dan animasi.
   - stackSvg: gambar soal bersusun rata kanan.
   - Topik baru "Hitung bersusun" (Menengah) + soal bersusun dicampur ke Penjumlahan, Pengurangan, Perkalian. */
const COLNAME = ['satuan','puluhan','ratusan','ribuan','puluh ribuan'];
const digitsR = n => String(n).split('').reverse().map(Number);

function colAdd(a,b){
  const A=digitsR(a), B=digitsR(b), n=Math.max(A.length,B.length), cols=[]; let c=0;
  for(let i=0;i<n;i++){ const x=A[i]||0, y=B[i]||0, s=x+y+c; cols.push({i,x,y,cin:c,s,d:s%10,cout:Math.floor(s/10)}); c=Math.floor(s/10); }
  if(c) cols.push({i:n,x:0,y:0,cin:c,s:c,d:c,cout:0,only:true});
  return cols;
}
function colSub(a,b){   // a > b
  const A=digitsR(a), B=digitsR(b), cols=[]; let bin=0;
  for(let i=0;i<A.length;i++){ const x=A[i], y=B[i]||0, top=x-bin; let bout=0, eff=top; if(top<y){ bout=1; eff=top+10; }
    cols.push({i,x,y,bin,top,eff,bout,d:eff-y}); bin=bout; }
  return cols;
}
function colMul1(a,m){
  const A=digitsR(a), cols=[]; let c=0;
  A.forEach((x,i)=>{ const p=x*m+c, last=i===A.length-1; cols.push({i,x,m,cin:c,p,last,d:last?p:p%10,cout:last?0:Math.floor(p/10)}); c=last?0:Math.floor(p/10); });
  return cols;
}
const addSteps = (a,b) => colAdd(a,b).map(c => c.only
    ? `Simpanan ${c.cin} ditulis di kolom ${COLNAME[c.i]}.`
    : `Kolom ${COLNAME[c.i]}: ${c.x} + ${c.y}${c.cin?` + ${c.cin} (simpanan)`:''} = ${c.s}${c.cout?`, tulis ${c.d} simpan ${c.cout}`:''}.`)
  .concat([`Jadi ${a} + ${b} = ${a+b}.`]);
const subSteps = (a,b) => { const cols=colSub(a,b); return cols.filter((c,k)=>!(k===cols.length-1 && k>0 && c.y===0 && c.d===0)).map(c => {
    const n=COLNAME[c.i], nx=COLNAME[c.i+1];
    if(c.top<0) return `Kolom ${n}: 0 sudah dipinjamkan, jadi kolom ini meminjam dari kolom ${nx}: 10 − 1 = 9. Lalu 9 − ${c.y} = ${c.d}.`;
    const pre = c.bin ? `${c.x} − 1 (dipinjam) = ${c.top}. ` : '';
    return c.bout ? `Kolom ${n}: ${pre}${c.top} lebih kecil dari ${c.y}, pinjam 1 dari kolom ${nx}: ${c.eff} − ${c.y} = ${c.d}.`
                  : `Kolom ${n}: ${pre}${c.top} − ${c.y} = ${c.d}.`; })
  .concat([`Jadi ${a} − ${b} = ${a-b}.`]); };
const mulSteps1 = (a,m) => colMul1(a,m).map(c =>
    `Kolom ${COLNAME[c.i]}: ${c.x} × ${c.m}${c.cin?` + ${c.cin} (simpanan)`:''} = ${c.p}${c.last?`, tulis ${c.p}`:c.p>=10?`, tulis ${c.d} simpan ${c.cout}`:''}.`)
  .concat([`Jadi ${a} × ${m} = ${a*m}.`]);
const mulSteps2 = (a,b) => { const b0=b%10, b1=Math.floor(b/10), p1=a*b0, p2=a*b1;
  return [`Kalikan dengan satuan: ${a} × ${b0} = ${p1}.`, `Kalikan dengan puluhan: ${a} × ${b1} = ${p2}, tulis bergeser satu kolom ke kiri (= ${p2*10}).`, `Jumlahkan: ${p1} + ${p2*10} = ${a*b}.`]; };

/* Pembagian bersusun (porogapit): langkah dari kiri — ambil, bagi, kali, kurang, turunkan. */
function divSteps(n,d){
  const D=String(n).split('').map(Number), st=[]; let cur=0, started=false;
  for(let j=0;j<D.length;j++){
    cur=cur*10+D[j];
    if(!started && cur<d && j<D.length-1) continue;
    const q=Math.floor(cur/d), p=q*d, rem=cur-p;
    if(!started) st.push(`${j>0?`${String(n).slice(0,j)} lebih kecil dari ${d}, jadi ambil ${cur}. `:''}${cur} ÷ ${d} = ${q}, tulis ${q} di atas. ${q} × ${d} = ${p}, ${cur} − ${p} = ${rem}.`);
    else st.push(`Turunkan ${D[j]} menjadi ${cur}. ${cur} ÷ ${d} = ${q}${q===0?' (tulis 0 di atas)':''}. ${q} × ${d} = ${p}, ${cur} − ${p} = ${rem}.`);
    cur=rem; started=true;
  }
  st.push(`Jadi ${n} ÷ ${d} = ${n/d}.`);
  return st;
}

/* Gambar soal bersusun (SVG), rata kanan. ans: angka yang sudah diketik (ditulis di baris jawaban). */
const STK_F = fs => `font-family="Fredoka, sans-serif" font-weight="600" font-size="${fs}"`;
function stackSvg(rows, op, {cell=30, fs=30, ans='', done=false}={}){
  const len=Math.max(...rows.map(n=>String(n).length), String(ans||'').length)+1, W=(len+1)*cell, rowH=fs*1.2, ly=rows.length*rowH+10, H=ly+8+rowH+6;
  const F=STK_F(fs); let s='';
  rows.forEach((n,r)=>{ const y=(r+1)*rowH;
    String(n).split('').reverse().forEach((d,i)=>{ s+=`<text x="${W-cell/2-i*cell}" y="${y}" text-anchor="middle" ${F} fill="var(--ink)">${d}</text>`; });
    if(r===rows.length-1) s+=`<text x="${cell/2}" y="${y}" text-anchor="middle" ${F} fill="var(--accent)">${op}</text>`; });
  s+=`<line x1="4" y1="${ly}" x2="${W-4}" y2="${ly}" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>`;
  const a=String(ans||'');
  if(a) a.split('').reverse().forEach((d,i)=>{ s+=`<text x="${W-cell/2-i*cell}" y="${ly+8+rowH*.8}" text-anchor="middle" ${F} fill="${done?'var(--good)':'var(--accent)'}">${d}</text>`; });
  else s+=`<rect x="${cell}" y="${ly+8}" width="${W-cell-4}" height="${rowH}" rx="8" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 5"/><text x="${(W+cell)/2}" y="${ly+8+rowH*.78}" text-anchor="middle" ${F} fill="var(--accent)">?</text>`;
  return `<svg class="stack" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Soal bersusun ${rows.join(` ${op} `)}">${s}</svg>`;
}
/* Porogapit: pembagi di kiri, garis lengkung dan garis atas, hasil bagi di atas */
function longDivSvg(n, d, {cell=30, fs=30, ans='', done=false, qlen=0}={}){
  const N=String(n), Dv=String(d), rowH=fs*1.2, x0=Dv.length*cell*.62+14, L=Math.max(N.length, String(ans||'').length), W=x0+16+L*cell+6, top=rowH+6, y1=top+rowH+8, H=y1+10;
  const F=STK_F(fs), X=j=>x0+16+cell/2+j*cell; let s='';
  s+=`<text x="${x0-8}" y="${y1}" text-anchor="end" ${F} fill="var(--accent)">${Dv}</text>`;
  s+=`<path d="M${x0} ${top+4} Q${x0+14} ${(top+y1)/2+2} ${x0} ${y1+10}" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>`;
  s+=`<line x1="${x0}" y1="${top+4}" x2="${W-4}" y2="${top+4}" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>`;
  N.split('').forEach((c,j)=>{ s+=`<text x="${X(j+L-N.length)}" y="${y1}" text-anchor="middle" ${F} fill="var(--ink)">${c}</text>`; });
  const a=String(ans||'');
  /* hasil bagi ditulis dari kiri ke kanan, mulai di atas kolom tempat hasil dimulai */
  const start = qlen && a.length<=qlen ? L-qlen : L-a.length;
  if(a) a.split('').forEach((c,i)=>{ s+=`<text x="${X(start+i)}" y="${top-6}" text-anchor="middle" ${F} fill="${done?'var(--good)':'var(--accent)'}">${c}</text>`; });
  else s+=`<rect x="${X(L-N.length)-cell/2+2}" y="${top-rowH}" width="${N.length*cell-4}" height="${rowH-4}" rx="8" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 5"/><text x="${(X(L-N.length)+X(L-1))/2}" y="${top-12}" text-anchor="middle" ${F} fill="var(--accent)">?</text>`;
  return `<svg class="stack" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pembagian bersusun ${n} dibagi ${d}">${s}</svg>`;
}
/* =====================================================================
   SOAL BERSUSUN TERPANDU: kotak diisi satu per satu dari atas ke bawah (seperti lembar kerja)
   - Pembagian (porogapit): angka hasil bagi → hasil kali → sisa, lalu angka berikutnya diturunkan.
   - Perkalian: hasil kali per nilai tempat, lalu dijumlahkan.
   ===================================================================== */
function ldivPlan(n,d){
  const D=String(n).split('').map(Number), steps=[]; let cur=0, started=false;
  for(let j=0;j<D.length;j++){ cur=cur*10+D[j];
    if(!started && cur<d && j<D.length-1) continue;
    const q=Math.floor(cur/d), p=q*d, rem=cur-p; steps.push({j,cur,q,p,rem,next:D[j+1]}); started=true; cur=rem; }
  const slots=[];
  steps.forEach((s,k)=>{
    const intro = k===0 ? (s.j>0?`${String(n).slice(0,s.j)} lebih kecil dari ${d}, jadi ambil ${s.cur}. `:'') : `Turunkan ${D[s.j]}, menjadi ${s.cur}. `;
    slots.push({k,part:'q',v:s.q,intro,label:`${s.cur} ÷ ${d} = ?`, hint:`Cari angka terbesar yang jika dikali ${d} hasilnya tidak lebih dari ${s.cur}.`});
    slots.push({k,part:'p',v:s.p,label:`${s.q} × ${d} = ?`, hint:`Kalikan angka hasil bagi dengan pembagi: ${s.q} × ${d}. Tulis di bawah ${s.cur}.`});
    slots.push({k,part:'r',v:s.rem,label:`${s.cur} − ${s.p} = ?`, hint:`Kurangkan ${s.cur} − ${s.p}. Sisanya harus lebih kecil dari ${d}.`});
  });
  return {kind:'ldiv',D,steps,slots};
}
function mulPlan(a,b){
  const parts=[];
  if(b<10) digitsR(a).forEach((dg,i)=>{ if(dg) parts.push({v:dg*10**i*b, label:`${dg*10**i} × ${b} = ?`, hint:`Hitung ${dg} × ${b} dulu${i?`, lalu tulis ${i} nol di belakangnya`:''}.`}); });
  else { const b0=b%10, b1=Math.floor(b/10);
    if(b0) parts.push({v:a*b0, label:`${a} × ${b0} = ?`, hint:`Kalikan ${a} dengan angka satuan ${b0}.`});
    parts.push({v:a*b1*10, label:`${a} × ${b1*10} = ?`, hint:`Hitung ${a} × ${b1}, lalu tulis 0 di belakangnya (bergeser satu kolom).`}); }
  const slots=parts.map(p=>({...p}));
  if(parts.length>1) slots.push({v:a*b, sum:true, label:`${parts.map(p=>p.v).join(' + ')} = ?`, hint:'Jumlahkan semua hasil di atas, kolom demi kolom dari kanan.'});
  return {kind:'mul',parts,slots};
}
/* ---------- Penjumlahan & pengurangan terpandu: diisi per kolom dari kanan ---------- */
function colPlan(a,b,op){
  const res = op==='+' ? a+b : a-b, R=String(res).length, slots=[];
  if(op==='+') colAdd(a,b).forEach(c=>{ const n=COLNAME[c.i];
    slots.push(c.only
      ? {i:c.i, v:c.d, c, intro:`Simpanan ${c.cin} dari kolom ${COLNAME[c.i-1]}.`, label:`Kolom ${n}: tulis simpanannya`, hint:`Tidak ada angka lain di kolom ${n}, jadi simpanan ${c.cin} langsung ditulis.`}
      : {i:c.i, v:c.d, c, intro:'Tulis angka satuan dari hasilnya. Jika 10 atau lebih, puluhannya disimpan di kolom kiri.',
         label:`Kolom ${n}: ${c.x} + ${c.y}${c.cin?` + ${c.cin}`:''}`,
         hint: c.s>=10 ? `${c.x} + ${c.y}${c.cin?` + ${c.cin}`:''} = ${c.s}. Tulis ${c.d} saja, angka ${c.cout} disimpan di atas kolom ${COLNAME[c.i+1]}.` : `Jumlahkan angka-angka di kolom ${n}.`}); });
  else colSub(a,b).filter(c=>c.i<R).forEach(c=>{ const n=COLNAME[c.i], nx=COLNAME[c.i+1];
    const intro = c.top<0 ? `0 sudah dipinjamkan, jadi kolom ${n} meminjam dari kolom ${nx}: menjadi 9.`
      : c.bout ? `${c.bin?`${c.x} sudah dipinjam 1, jadi ${c.top}. `:''}${c.top} lebih kecil dari ${c.y}, pinjam 1 dari kolom ${nx}: menjadi ${c.eff}.`
      : c.bin ? `${c.x} sudah dipinjam 1, jadi ${c.top}.` : '';
    slots.push({i:c.i, v:c.d, c, intro, label:`Kolom ${n}: ${c.eff} − ${c.y}`, hint:`Hitung ${c.eff} − ${c.y}. Angka atas sudah termasuk pinjaman (jika ada).`}); });
  return {kind:'col', op, res, slots};
}
/* gambar bersusun per kolom: kolom aktif disorot, simpanan / pinjaman ditulis kecil di atas */
function colGuideSvg(a, b, op, st={}){
  st={gi:0, input:'', rev:[], done:false, fresh:-1, ...st};
  const P=colPlan(a,b,op), cell=32, fs=28, rowH=38, F=STK_F(fs);
  const len=Math.max(String(a).length, String(b).length, String(P.res).length)+1, W=(len+1)*cell, X=i=>W-cell/2-i*cell;
  const Y={m:22, a:22+rowH, b:22+2*rowH, l:22+2*rowH+11, r:22+3*rowH+12}, H=Y.r+14;
  const cur = st.done ? -1 : st.gi, seen = k => st.done || k <= cur;   // kolom yang sudah/ sedang dikerjakan
  let s='';
  if(cur>=0 && cur<P.slots.length){ const x=X(P.slots[cur].i);
    s+=`<rect x="${x-cell/2+1}" y="${Y.m-16}" width="${cell-2}" height="${Y.r-Y.m+26}" rx="9" fill="color-mix(in srgb,var(--accent) 12%,transparent)"/>`; }
  /* tanda kecil di atas: simpanan (tambah) atau nilai baru setelah pinjam (kurang) */
  const marks={};
  P.slots.forEach((sl,k)=>{ const c=sl.c;
    if(op==='+'){ if(k<cur || st.done){ if(c.cout) marks[c.i+1]={t:String(c.cout), strike:false, fresh:st.fresh===k}; } }
    else if(seen(k) && c.bout){ marks[c.i]={t:String(c.eff), strike:true, fresh:k===cur};
      const xl=digitsR(a)[c.i+1]; if(xl!==undefined && !(marks[c.i+1]&&marks[c.i+1].strike&&seen(k+1))) marks[c.i+1]={t:String(xl>0?xl-1:9), strike:true, fresh:k===cur}; }
  });
  Object.entries(marks).forEach(([i,m])=>{ const x=X(+i);
    s+=`<text${m.fresh?' class="a a-pop"':''} x="${x}" y="${Y.m}" text-anchor="middle" ${STK_F(16)} fill="var(--accent)">${m.t}</text>`;
    if(m.strike) s+=`<line x1="${x-11}" y1="${Y.a-3}" x2="${x+11}" y2="${Y.a-23}" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>`; });
  [a,b].forEach((v,r)=>String(v).split('').reverse().forEach((d,i)=>{ s+=`<text x="${X(i)}" y="${r?Y.b:Y.a}" text-anchor="middle" ${F} fill="var(--ink)">${d}</text>`; }));
  s+=`<text x="${cell/2}" y="${Y.b}" text-anchor="middle" ${F} fill="var(--accent)">${op}</text>`;
  s+=`<line x1="4" y1="${Y.l}" x2="${W-4}" y2="${Y.l}" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>`;
  P.slots.forEach((sl,k)=>{ s+=slotCells(sl.v, [X(sl.i)], Y.r, {state:slotState(k,st), typed:st.input, rev:!!st.rev[k], fresh:st.fresh===k, cell, fs}); });
  return `<svg class="stack guide" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Soal bersusun ${a} ${op} ${b}">${s}</svg>`;
}

const guidePlan = g => g.kind==='ldiv' ? ldivPlan(g.n,g.d) : g.kind==='col' ? colPlan(g.a,g.b,g.op) : mulPlan(g.a,g.b);
const guideSteps = g => { if(g.kind==='col') return g.op==='+' ? addSteps(g.a,g.b) : subSteps(g.a,g.b); const P=guidePlan(g);
  return P.slots.map(s=>(s.intro||'')+s.label.replace('?', s.v)+'.').concat([g.kind==='ldiv'?`Jadi ${g.n} ÷ ${g.d} = ${g.n/g.d}.`:`Jadi ${g.a} × ${g.b} = ${g.a*g.b}.`]); };

/* satu baris kotak: angka-angka di posisi xs. state: 'filled' | 'cur' | 'empty' */
function slotCells(val, xs, y, {state='empty', typed='', rev=false, fresh=false, cell=30, fs=26}){
  const F=STK_F(fs), h=fs*1.18, top=y-fs*.86; let s='';
  xs.forEach(x=>{ s+= state==='cur'
    ? `<rect x="${x-cell/2+2}" y="${top}" width="${cell-4}" height="${h}" rx="6" fill="color-mix(in srgb,var(--accent) 14%,var(--card))" stroke="var(--accent)" stroke-width="2.5"/>`
    : state==='empty' ? `<rect x="${x-cell/2+2}" y="${top}" width="${cell-4}" height="${h}" rx="6" fill="var(--card)" stroke="var(--muted)" stroke-opacity=".55" stroke-width="1.6"/>` : ''; });
  const txt = state==='filled' ? String(val) : state==='cur' ? String(typed||'').slice(-xs.length) : '';
  const col = state==='cur' ? 'var(--accent)' : rev ? 'var(--bad)' : 'var(--ink)';
  txt.split('').forEach((c,i)=>{ const x=xs[xs.length-txt.length+i];
    s+=`<text${fresh?' class="a a-pop"':''} x="${x}" y="${y}" text-anchor="middle" ${F} fill="${col}">${c}</text>`; });
  return s;
}
const slotState = (idx, st) => st.done || idx < st.gi ? 'filled' : idx===st.gi ? 'cur' : 'empty';

/* Porogapit terpandu */
function ldivGuideSvg(n, d, st={}){
  st={gi:0, input:'', rev:[], done:false, fresh:-1, ...st};
  const P=ldivPlan(n,d), cell=30, fs=26, rowH=37, Dv=String(d), x0=Dv.length*16+16, L=P.D.length;
  const X=j=>x0+18+cell/2+j*cell, rows=2+2*P.steps.length, Y=r=>32+r*rowH, W=X(L-1)+cell/2+30, H=Y(rows-1)+14, F=STK_F(fs);
  let s=`<text x="${x0-6}" y="${Y(1)}" text-anchor="end" ${F} fill="var(--accent)">${Dv}</text>`;
  s+=`<path d="M${x0+2} ${Y(1)-rowH*.78} Q${x0+16} ${Y(1)-rowH*.3} ${x0+2} ${Y(1)+9}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`;
  s+=`<line x1="${x0+2}" y1="${Y(1)-rowH*.78}" x2="${W-8}" y2="${Y(1)-rowH*.78}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`;
  P.D.forEach((c,j)=>{ s+=`<text x="${X(j)}" y="${Y(1)}" text-anchor="middle" ${F} fill="var(--ink)">${c}</text>`; });
  P.steps.forEach((t,k)=>{
    const iq=3*k, ip=iq+1, ir=iq+2, span=(len,end)=>Array.from({length:len},(_,i)=>X(end-len+1+i));
    const opt=i=>({state:slotState(i,st), typed:st.input, rev:!!st.rev[i], fresh:st.fresh===i});
    s+=slotCells(t.q,[X(t.j)],Y(0),opt(iq));
    const pl=String(t.p).length, px=span(pl,t.j);
    s+=`<text x="${px[0]-cell*.78}" y="${Y(2+2*k)}" text-anchor="middle" ${F} fill="var(--muted)">−</text>`+slotCells(t.p,px,Y(2+2*k),opt(ip));
    s+=`<line x1="${px[0]-cell*.95}" y1="${Y(2+2*k)+9}" x2="${X(t.j)+cell/2+2}" y2="${Y(2+2*k)+9}" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>`;
    s+=slotCells(t.rem, span(String(t.rem).length,t.j), Y(3+2*k), opt(ir));
    if(t.next!==undefined && slotState(ir,st)==='filled'){ const bx=X(t.j+1), fresh=st.fresh===ir;
      s+=`<path class="a ${fresh?'a-draw':''}" style="--len:${Math.round(Y(3+2*k)-Y(1))}" d="M${bx} ${Y(1)+6} V${Y(3+2*k)-fs*.9}" stroke="var(--c2)" stroke-width="2" stroke-dasharray="4 4" fill="none"/>`;
      s+=`<text${fresh?' class="a a-drop"':''} x="${bx}" y="${Y(3+2*k)}" text-anchor="middle" ${F} fill="var(--c2)">${t.next}</text>`; }
  });
  return `<svg class="stack guide" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pembagian bersusun ${n} dibagi ${d}">${s}</svg>`;
}
/* Perkalian terpandu: hasil kali per nilai tempat, lalu dijumlahkan */
function mulGuideSvg(a, b, st={}){
  st={gi:0, input:'', rev:[], done:false, fresh:-1, ...st};
  const P=mulPlan(a,b), cell=30, fs=26, rowH=37, F=STK_F(fs);
  const len=Math.max(String(a).length, String(b).length, ...P.slots.map(s=>String(s.v).length))+1, W=(len+1)*cell, X=i=>W-cell/2-i*cell;
  const nP=P.parts.length, sum=P.slots.length>nP, rows=2+nP+(sum?1:0), Y=r=>32+r*rowH+(r>=2?8:0)+(sum&&r===rows-1?8:0), H=Y(rows-1)+14;
  const right=(v,y,o)=>slotCells(v, String(v).split('').map((_,i,arr)=>X(arr.length-1-i)), y, o);
  let s='';
  [a,b].forEach((v,r)=>String(v).split('').reverse().forEach((c,i)=>{ s+=`<text x="${X(i)}" y="${Y(r)}" text-anchor="middle" ${F} fill="var(--ink)">${c}</text>`; }));
  s+=`<text x="${cell/2}" y="${Y(1)}" text-anchor="middle" ${F} fill="var(--accent)">×</text>`;
  s+=`<line x1="4" y1="${Y(1)+10}" x2="${W-4}" y2="${Y(1)+10}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`;
  const opt=i=>({state:slotState(i,st), typed:st.input, rev:!!st.rev[i], fresh:st.fresh===i});
  P.parts.forEach((p,k)=>{ s+=right(p.v, Y(2+k), opt(k)); });
  if(sum){ s+=`<text x="${cell/2}" y="${Y(1+nP)}" text-anchor="middle" ${F} fill="var(--muted)">+</text>`;
    s+=`<line x1="4" y1="${Y(1+nP)+10}" x2="${W-4}" y2="${Y(1+nP)+10}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`;
    s+=right(a*b, Y(2+nP), opt(nP)); }
  return `<svg class="stack guide" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Perkalian bersusun ${a} kali ${b}">${s}</svg>`;
}
const guideSvg = (g, st) => g.kind==='ldiv' ? ldivGuideSvg(g.n,g.d,st) : g.kind==='col' ? colGuideSvg(g.a,g.b,g.op,st) : mulGuideSvg(g.a,g.b,st);
/* bingkai animasi: kotak terisi satu per satu (dipakai di halaman penjelasan) */
function guideFrames(g, introCap){
  const P=guidePlan(g), done=g.kind==='ldiv'?`Jadi ${g.n} ÷ ${g.d} = ${g.n/g.d}. Sisanya 0.`:g.kind==='col'?`Jadi ${g.a} ${g.op} ${g.b} = ${g.op==='+'?g.a+g.b:g.a-g.b}.`:`Jadi ${g.a} × ${g.b} = ${g.a*g.b}.`;
  const box=h=>`<div class="gstage">${h}</div>`, fr=[{h:box(guideSvg(g,{gi:-1})), c:introCap, ms:4200}];
  const caps = g.kind==='col' ? guideSteps(g) : null;
  P.slots.forEach((s,i)=>fr.push({h:box(guideSvg(g,{gi:i+1, fresh:i})), c: caps ? caps[i] : (s.intro||'')+s.label.replace('?', s.v)+'.', ms:3800}));
  fr[fr.length-1].c += ' '+done;
  return fr;
}

const pow10 = n => 10**n;
const stackQ = (a,b,op,ans,hint,steps) => ({text:`Hitung bersusun: ${a} ${op} ${b}`, guide:{kind:'col',a,b,op}, vis:colGuideSvg(a,b,op,{gi:-1}), answer:ans, hint, steps});
const H_ADD='Mulai dari kolom paling kanan (satuan). Jika hasil satu kolom 10 atau lebih, tulis satuannya dan simpan 1 ke kolom di kirinya.';
const H_SUB='Mulai dari kanan. Jika angka atas lebih kecil dari angka bawah, pinjam 1 dari kolom kiri: angka atas bertambah 10.';

/* ---------- pembuat soal bersusun (angka mengikuti tingkat soal lewat r()) ---------- */
const COLQ = {
  add(){ const n=r(2,4), a=r(pow10(n-1), pow10(n)-1), m=r(Math.max(2,n-1),n), b=r(pow10(m-1), pow10(m)-1);
    return stackQ(a,b,'+',a+b,H_ADD,addSteps(a,b)); },
  sub(){ const n=r(2,4), a=r(pow10(n-1)+1, pow10(n)-1), b=r(Math.max(10,Math.floor(a/10)), a-1);
    return stackQ(a,b,'−',a-b,H_SUB,subSteps(a,b)); },
  mul(){ /* angka dengan satuan 0 (mis. 40 × 6, 37 × 20) hanya memberi satu kotak, jadi dihindari */
    let t,a,b; do{ t=r(1,3); a=t===1?r(12,99):t===2?r(102,999):r(12,99); b=t<3?r(2,9):r(12,99); }while(mulPlan(a,b).slots.length<3);
    const g={kind:'mul',a,b};
    return {text:`Hitung bersusun: ${a} × ${b}`, guide:g, vis:mulGuideSvg(a,b,{gi:-1}), answer:a*b,
      hint:'Isi kotak dari atas ke bawah: kalikan per nilai tempat, lalu jumlahkan.', steps:guideSteps(g)}; },
  div(){ const d=r(2,9), q=r(1,2)===1?r(12,99):r(102,999), n=d*q, g={kind:'ldiv',n,d};
    return {text:`Hitung bersusun: ${n} ÷ ${d}`, guide:g, vis:ldivGuideSvg(n,d,{gi:-1}), answer:q,
      hint:'Isi kotak dari atas ke bawah: bagi, kali, kurangkan, lalu turunkan angka berikutnya.', steps:guideSteps(g)}; },
  /* versi Kecil: dua angka, hasil di bawah 100 */
  addK(){ const a=r(11,60), b=r(10,Math.min(39,99-a)); return stackQ(a,b,'+',a+b,H_ADD,addSteps(a,b)); },
  subK(){ const a=r(20,99), b=r(10,a-1); return stackQ(a,b,'−',a-b,H_SUB,subSteps(a,b)); }
};

/* Topik "Hitung bersusun" di Menengah (setelah Perkalian), dan soal bersusun di topik operasi hitung */
(() => {
  const sedang=LEVELS.find(l=>l.id==='sedang'), kecil=LEVELS.find(l=>l.id==='kecil');
  if(!sedang || sedang.topics.some(t=>t.id==='susun')) return;
  const forms=[COLQ.add, COLQ.sub, COLQ.mul, COLQ.div];
  const topic={id:'susun', sym:'+−×÷', name:'Hitung bersusun', desc:'Tambah, kurang, kali, bagi ke bawah', gen:()=>forms[Math.floor(Math.random()*forms.length)](),
    learn:'Tulis angka ke bawah rata kanan, lalu hitung kolom demi kolom mulai dari satuan. Pembagian bersusun dikerjakan dari kiri.'};
  sedang.topics.splice(sedang.topics.findIndex(t=>t.id==='x')+1, 0, topic);
  /* separuh soal Penjumlahan, Pengurangan, Perkalian, Pembagian berbentuk bersusun */
  const wrap=(t,f,p)=>{ const g0=t.gen; t.gen=()=>Math.random()<p?f():g0(); };
  const mixS={t:COLQ.add, k:COLQ.sub, x:COLQ.mul, d:COLQ.div};
  sedang.topics.forEach(t=>{ if(mixS[t.id]) wrap(t,mixS[t.id],.5); });
  /* Kecil: sebagian soal Tambah dan Kurang berbentuk bersusun dua angka */
  const mixK={tk:COLQ.addK, kk:COLQ.subK};
  if(kecil) kecil.topics.forEach(t=>{ if(mixK[t.id]) wrap(t,mixK[t.id],.3); });
})();
