/* Materi dan animasi topik "Aljabar" (kelas 4): timbangan untuk □ + b = c, lalu simbol dan pola. */
LEARN.alj4 = {
  idea:'Aljabar adalah matematika dengan bilangan yang belum diketahui. Bilangan itu ditulis sebagai kotak □ atau simbol seperti 🍎. Tanda = berarti kedua sisi sama besar, seperti timbangan yang seimbang.',
  how:['Baca kalimat matematikanya, misalnya □ + 5 = 12.',
       'Pakai operasi lawan: lawan tambah adalah kurang, lawan kali adalah bagi.',
       '□ + 5 = 12, jadi □ = 12 − 5 = 7.',
       'Untuk pola, cari aturannya dulu (misalnya tambah 4), lalu lanjutkan.',
       'Selalu cek: masukkan jawabanmu ke kalimat semula.'],
  tip:'Tanda = seperti timbangan: apa pun yang kamu ambil dari satu sisi, ambil juga dari sisi lainnya.',
  oops:'Jangan langsung menjumlahkan semua angka! Lihat dulu di mana kotaknya.'
};

SC.alj4 = () => {
  const x=r(3,8), b=r(2,5), c=x+b, L=95, R=265, panY=150;
  /* timbangan: tiang, batang, dua piring */
  const scale = `<polygon points="180,118 166,196 194,196" fill="var(--c1)"/><rect x="140" y="194" width="80" height="8" rx="4" fill="var(--c1)"/>
    <line x1="60" y1="118" x2="300" y2="118" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><circle cx="180" cy="118" r="6" fill="var(--ink)"/>
    ${[L,R].map(cx=>`<line x1="${cx}" y1="118" x2="${cx-52}" y2="${panY}" stroke="var(--muted)" stroke-width="2"/><line x1="${cx}" y1="118" x2="${cx+52}" y2="${panY}" stroke="var(--muted)" stroke-width="2"/>
      <path d="M${cx-60} ${panY} H${cx+60} Q${cx+52} ${panY+16} ${cx} ${panY+16} Q${cx-52} ${panY+16} ${cx-60} ${panY}Z" fill="color-mix(in srgb,var(--c2) 25%,var(--card))" stroke="var(--ink)" stroke-width="2"/>`).join('')}`;
  /* isi piring: kotak "?" dan titik; cross = banyak titik yang dicoret (diambil) */
  const items = (cx, {box=false, n=0, cross=0, d=0, boxLabel='?'}={}) => {
    let s='', slots=[]; const per=6, sp=17;
    if(box) slots.push('box'); for(let i=0;i<n;i++) slots.push(i>=n-cross?'x':'dot');
    const rows=Math.ceil(slots.length/per);
    slots.forEach((k,i)=>{ const row=Math.floor(i/per), col=i%per, inRow=Math.min(per, slots.length-row*per), x=cx-(inRow-1)*sp/2+col*sp, y=panY-12-(rows-1-row)*18;
      if(k==='box') s+=`<g class="a a-pop" style="animation-delay:${d}s"><rect x="${x-11}" y="${y-13}" width="22" height="22" rx="5" fill="color-mix(in srgb,var(--accent) 18%,var(--card))" stroke="var(--accent)" stroke-width="2.5"/><text x="${x}" y="${y+4}" text-anchor="middle" ${FF} font-weight="700" font-size="14" fill="var(--accent)">${boxLabel}</text></g>`;
      else if(k==='dot') s+=`<circle class="a a-pop" style="animation-delay:${d+i*.04}s" cx="${x}" cy="${y-2}" r="7" fill="var(--c3)"/>`;
      else s+=`<g class="a a-out" style="animation-delay:${d+.4}s"><circle cx="${x}" cy="${y-2}" r="7" fill="var(--line)"/><path d="M${x-5} ${y-7}L${x+5} ${y+3}M${x+5} ${y-7}L${x-5} ${y+3}" stroke="var(--bad)" stroke-width="2.5" stroke-linecap="round"/></g>`; });
    return s; };
  const lbl=(t,y=34)=>TX(180,y,t,{s:24,f:'var(--accent)',c:'a-pop'});
  const v=r(2,6), k=3, S=pick(['🍎','🍌','🍓']), a=r(2,9), dd=r(3,6), seq=[0,1,2,3].map(i=>a+i*dd);
  return [
    {h:V(scale+items(L,{box:true,n:b})+items(R,{n:c})+lbl(`□ + ${b} = ${c}`)), c:`□ + ${b} = ${c}. Tanda sama dengan berarti kedua sisi SEIMBANG, seperti timbangan ini.`, ms:4600},
    {h:V(scale+items(L,{box:true,n:b,cross:b})+items(R,{n:c,cross:b})+lbl(`ambil ${b} dari kedua sisi`)), c:`Ambil ${b} dari kedua sisi. Timbangannya tetap seimbang.`, ms:4600},
    {h:V(scale+items(L,{box:true})+items(R,{n:x})+lbl(`□ = ${c} − ${b} = ${x}`)), c:`Sekarang kotak sendirian, seimbang dengan ${x} titik. Jadi □ = ${x}. Cek: ${x} + ${b} = ${c}.`, ms:4600},
    {h:V(TX(180,70,`${Array(k).fill(S).join(' + ')} = ${k*v}`,{s:30,c:'a-pop'})+TX(180,120,`${S} = ${k*v} ÷ ${k}`,{s:24,f:'var(--muted)',c:'a-fade',d:.6})+EQ(`${S} = ${v}`,1.2,175)),
      c:`Simbol juga bisa mewakili angka. Ada ${k} ${S} yang sama, jadi ${S} = ${k*v} ÷ ${k} = ${v}.`, ms:4600},
    {h:V(seq.map((n,i)=>TX(55+i*70,100,n,{s:30,c:'a-pop',d:i*.3})).join('')+seq.slice(1).map((_,i)=>`<path class="a a-draw" style="--len:80;animation-delay:${1.2+i*.3}s" d="M${62+i*70} 72 Q${90+i*70} 44 ${118+i*70} 72" fill="none" stroke="var(--c2)" stroke-width="3"/>`+TX(90+i*70,46,`+${dd}`,{s:16,f:'var(--c2)',c:'a-fade',d:1.3+i*.3})).join('')
      +TX(335,100,`${a+4*dd}`,{s:30,f:'var(--accent)',c:'a-pop',d:2.4})+EQ(`aturannya: tambah ${dd}`,2.6,175)),
      c:`Pola bilangan: ${seq.join(', ')}. Setiap langkah tambah ${dd}, jadi berikutnya ${a+4*dd}.`, ms:5200}
  ];
};
SCENE_KEY.alj4 = 'alj4';
