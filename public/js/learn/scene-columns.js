/* Materi dan animasi topik "Hitung bersusun": angka disusun ke bawah rata kanan,
   dihitung kolom demi kolom dari kanan; simpanan/pinjaman ditulis kecil di atas kolom. */
LEARN.susun = {
  /* pembagian bersusun (porogapit) dijelaskan di langkah 'Bagi' */
  idea:'Hitung bersusun menulis angka ke bawah, rata kanan, supaya satuan, puluhan, dan ratusan ada di kolom yang sama. Kita menghitung kolom demi kolom mulai dari kanan.',
  how:['Tulis angka rata kanan: satuan di bawah satuan, puluhan di bawah puluhan.',
       'Mulai dari kolom paling kanan (satuan), lalu bergerak ke kiri.',
       'Tambah: jika hasil satu kolom 10 atau lebih, tulis satuannya dan simpan 1 di atas kolom kiri.',
       'Kurang: jika angka atas lebih kecil, pinjam 1 dari kolom kiri. Angka atas bertambah 10.',
       'Kali: kalikan angka bawah dengan setiap angka atas, lalu tambahkan simpanannya.',
       'Bagi (porogapit): mulai dari KIRI. Ambil angka secukupnya, bagi, kalikan, kurangkan, lalu turunkan angka berikutnya.'],
  tip:'Tulis simpanan atau pinjaman kecil di atas kolom supaya tidak lupa.',
  oops:'Jangan mulai dari kiri, dan jangan lupa menambahkan simpanan!'
};

/* animasi terpandu: porogapit dan perkalian per nilai tempat */
const ldivDemo = () => { const d=pick([3,4,6,7,8]), q=pick([r(12,29),r(31,99)]); return {kind:'ldiv',n:d*q,d}; };
const mulDemo  = () => pick([{kind:'mul',a:r(23,89),b:r(3,9)},{kind:'mul',a:r(21,49),b:r(12,35)}]);
const LDIV_INTRO = 'Pembagian bersusun dikerjakan dari KIRI: bagi, kali, kurangkan, lalu turunkan angka berikutnya. Ulangi sampai habis.';
const MUL_INTRO  = 'Perkalian bersusun: kalikan per nilai tempat dan tulis ke bawah, lalu jumlahkan semua hasilnya.';
SC.susun = () => {
  const op = pick(['+','−','×','÷']);
  if(op==='÷') return guideFrames(ldivDemo(), LDIV_INTRO);
  if(op==='×') return guideFrames(mulDemo(), MUL_INTRO);
  let top, bot, res, steps=[], caps;
  if(op==='+'){
    do{ top=r(125,689); bot=r(117,298); }while(!colAdd(top,bot).some(c=>!c.only && c.cout));
    res=top+bot; caps=addSteps(top,bot);
    steps=colAdd(top,bot).map((c,k)=>({col:c.i, res:[[c.i,c.d]], marks:c.cout?[[c.i+1,String(c.cout),false]]:[], cap:caps[k]}));
  } else if(op==='−'){
    const d=()=>r(1,9);
    do{ top=d()*100+d()*10+d(); bot=r(102,top-1); }while(!colSub(top,bot).some(c=>c.bout) || top-bot<100);
    res=top-bot; caps=subSteps(top,bot); const T=digitsR(top);
    steps=colSub(top,bot).map((c,k)=>({col:c.i, res:[[c.i,c.d]], cap:caps[k],
      marks:c.bout?[[c.i,String(c.eff),true],[c.i+1,String(T[c.i+1]-1),true]]:[]}));
  } else {
    do{ top=pick([r(23,98),r(123,389)]); bot=r(3,9); }while(!colMul1(top,bot).some(c=>c.cout));
    res=top*bot; caps=mulSteps1(top,bot);
    steps=colMul1(top,bot).map((c,k)=>({col:c.i, cap:caps[k],
      res: c.last ? digitsR(c.p).map((dg,j)=>[c.i+j,dg]) : [[c.i,c.d]],
      marks: c.cout?[[c.i+1,String(c.cout),false]]:[]}));
  }
  const n=Math.max(String(top).length,String(bot).length,String(res).length);
  const cell=42, RX=262, X=i=>RX-i*cell, Y={c:40,t:86,b:132,l:146,r:190};
  const digs=(num,y)=>digitsR(num).map((dg,i)=>TX(X(i),y,dg,{s:34,c:''})).join('');
  const base = digs(top,Y.t)+digs(bot,Y.b)+TX(X(n-1)-cell,Y.b,op,{s:34,f:'var(--accent)',c:''})
    +`<line x1="${X(n-1)-cell-18}" y1="${Y.l}" x2="${X(0)+22}" y2="${Y.l}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`;
  const colBox=i=>`<rect class="a a-fade" x="${X(i)-cell/2+2}" y="${Y.c-24}" width="${cell-4}" height="${Y.r-Y.c+34}" rx="10" fill="color-mix(in srgb,var(--accent) 14%,transparent)" stroke="var(--accent)" stroke-opacity=".5" stroke-width="2"/>`;
  /* gambar keadaan setelah langkah ke-k (0 = belum mulai); langkah terakhir dianimasikan */
  const frameAt=k=>{
    let resS='', markS='', marks={};
    steps.slice(0,k).forEach((st,j)=>{ const now=j===k-1;
      st.res.forEach(([i,dg])=>{ if(op==='−' && i>=String(res).length) return; resS+=TX(X(i),Y.r,dg,{s:34,f:'var(--c3)',c:now?'a-pop':''}); });
      st.marks.forEach(([i,txt,strike])=>{ marks[i]={txt,strike,now}; }); });
    Object.entries(marks).forEach(([i,m])=>{ const x=X(+i);
      markS+=TX(x,Y.c,m.txt,{s:17,f:'var(--accent)',c:m.now?'a-pop':''});
      if(m.strike) markS+=`<line class="a ${m.now?'a-draw':''}" style="--len:40" x1="${x-13}" y1="${Y.t-4}" x2="${x+13}" y2="${Y.t-26}" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>`; });
    return {resS, markS};
  };
  const fr=[{h:V(base), c:'Susun angka rata kanan: satuan di bawah satuan, puluhan di bawah puluhan. Kita mulai dari kolom paling kanan.', ms:4200}];
  steps.forEach((st,k)=>{ const f=frameAt(k+1); fr.push({h:V(colBox(st.col)+base+f.markS+f.resS), c:st.cap, ms:4600}); });
  const f=frameAt(steps.length);
  fr.push({h:V(base+f.markS+f.resS+`<rect class="a a-pop" x="${X(n-1)-cell/2-4}" y="${Y.r-34}" width="${n*cell+8}" height="46" rx="12" fill="none" stroke="var(--sun)" stroke-width="4"/>`),
    c:caps[caps.length-1], ms:3800});
  return fr;
};
SCENE_KEY.susun = 'susun';

{ const baseD=SC.d, baseX=SC.x;
  SC.d = () => [...baseD(), ...guideFrames(ldivDemo(), 'Sekarang cara bersusun (porogapit). '+LDIV_INTRO)];
  SC.x = () => [...baseX(), ...guideFrames(mulDemo(), 'Sekarang cara bersusun. '+MUL_INTRO)]; }
