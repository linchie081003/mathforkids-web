/* Aljabar kelas 4 (Kurikulum Merdeka Fase B) — topik baru di Menengah.
   Bentuk soal: kotak kosong di posisi mana saja, keseimbangan (=), simbol pengganti angka,
   pola bilangan/gambar, fakta terkait (kali ↔ bagi, tambah ↔ kurang), dan soal cerita. */
const BX = '<span class="bx" role="img" aria-label="kotak"></span>';
const FRUIT = [['🍎','apel'],['🍌','pisang'],['🍓','stroberi'],['⭐','bintang'],['🍊','jeruk']];

/* gambar timbangan seimbang dengan tulisan di kedua piring */
function balSvg(left, right){
  const T=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="20" fill="var(--ink)">${t}</text>`;
  const box=(s)=>s.replace(/□/g,'<tspan fill="var(--accent)">□</tspan>');
  return `<svg width="280" height="132" viewBox="0 0 280 132" role="img" aria-label="Timbangan seimbang">
    <polygon points="140,74 124,118 156,118" fill="var(--c1)"/><rect x="104" y="116" width="72" height="8" rx="4" fill="var(--c1)"/>
    <line x1="30" y1="74" x2="250" y2="74" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><circle cx="140" cy="74" r="6" fill="var(--ink)"/>
    <line x1="40" y1="74" x2="22" y2="44" stroke="var(--muted)" stroke-width="2"/><line x1="40" y1="74" x2="98" y2="44" stroke="var(--muted)" stroke-width="2"/>
    <line x1="240" y1="74" x2="182" y2="44" stroke="var(--muted)" stroke-width="2"/><line x1="240" y1="74" x2="258" y2="44" stroke="var(--muted)" stroke-width="2"/>
    <path d="M14 44 H106 Q100 58 60 58 Q20 58 14 44Z" fill="color-mix(in srgb,var(--c2) 25%,var(--card))" stroke="var(--ink)" stroke-width="2"/>
    <path d="M174 44 H266 Q260 58 220 58 Q180 58 174 44Z" fill="color-mix(in srgb,var(--c2) 25%,var(--card))" stroke="var(--ink)" stroke-width="2"/>
    ${T(60,36,box(left))}${T(220,36,box(right))}</svg>`;
}

const A4 = {
  /* 1. kotak kosong di posisi mana saja (urutan tipe dari mudah ke sulit) */
  kotak(){ const t=r(1,8); let x,a,b,c,text,inv,steps;
    if(t===1){ x=r(5,60); b=r(3,40); c=x+b; text=`${BX} + ${b} = ${c}`; steps=[`${BX} = ${c} − ${b}`,`${BX} = ${x}`]; inv='Lawan dari tambah adalah kurang.'; }
    else if(t===2){ a=r(5,60); x=r(3,40); c=a+x; text=`${a} + ${BX} = ${c}`; steps=[`${BX} = ${c} − ${a}`,`${BX} = ${x}`]; inv='Lawan dari tambah adalah kurang.'; }
    else if(t===3){ a=r(20,95); x=r(3,a-5); c=a-x; text=`${a} − ${BX} = ${c}`; steps=[`Berapa yang diambil dari ${a} supaya tersisa ${c}?`,`${BX} = ${a} − ${c} = ${x}`]; inv='Yang diambil = bilangan awal − sisa.'; }
    else if(t===4){ b=r(3,40); c=r(5,60); x=b+c; text=`${BX} − ${b} = ${c}`; steps=[`${BX} = ${c} + ${b}`,`${BX} = ${x}`]; inv='Lawan dari kurang adalah tambah.'; }
    else if(t===5){ a=r(2,9); x=r(2,12); c=a*x; text=`${a} × ${BX} = ${c}`; steps=[`${BX} = ${c} ÷ ${a}`,`${BX} = ${x}`]; inv='Lawan dari kali adalah bagi.'; }
    else if(t===6){ b=r(2,9); x=r(2,12); c=b*x; text=`${BX} × ${b} = ${c}`; steps=[`${BX} = ${c} ÷ ${b}`,`${BX} = ${x}`]; inv='Lawan dari kali adalah bagi.'; }
    else if(t===7){ x=r(2,9); c=r(2,10); a=x*c; text=`${a} ÷ ${BX} = ${c}`; steps=[`${a} dibagi berapa hasilnya ${c}?`,`${BX} = ${a} ÷ ${c} = ${x}`]; inv='Pembagi = bilangan yang dibagi ÷ hasil.'; }
    else { b=r(2,9); c=r(2,12); x=b*c; text=`${BX} ÷ ${b} = ${c}`; steps=[`${BX} = ${c} × ${b}`,`${BX} = ${x}`]; inv='Lawan dari bagi adalah kali.'; }
    return {text, big:true, answer:x, hint:`${inv} Pindahkan angkanya ke sisi lain dengan operasi lawannya.`,
      steps:[...steps, `Cek: masukkan ${x} ke kotak. Hasilnya cocok!`]}; },
  /* 2. tanda = sebagai keseimbangan */
  seimbang(){ const t=r(1,3);
    if(t<3){ const a=r(5,40), b=r(5,40), s=a+b, c=r(2,s-1), x=s-c, right=t===1?`□ + ${c}`:`${c} + □`;
      return {text:`${a} + ${b} = ${t===1?`${BX} + ${c}`:`${c} + ${BX}`}`, big:true, vis:balSvg(`${a} + ${b}`, right), answer:x,
        hint:'Tanda = berarti kedua sisi sama besar. Hitung sisi kiri dulu.',
        steps:[`Sisi kiri: ${a} + ${b} = ${s}.`,`Sisi kanan juga harus ${s}.`,`${BX} = ${s} − ${c} = ${x}.`]}; }
    const a=r(2,9), b=r(2,9), p=a*b, ds=divisors(p).filter(d=>d>1&&d<p&&d!==a&&d!==b), c=ds.length?pick(ds):(a===2?3:2);
    if(p%c) return A4.seimbang();
    return {text:`${a} × ${b} = ${BX} × ${c}`, big:true, vis:balSvg(`${a} × ${b}`, `□ × ${c}`), answer:p/c,
      hint:'Hitung sisi kiri dulu, lalu cari berapa kali '+c+' yang sama besar.',
      steps:[`Sisi kiri: ${a} × ${b} = ${p}.`,`${BX} × ${c} = ${p}.`,`${BX} = ${p} ÷ ${c} = ${p/c}.`]}; },
  /* 3. simbol pengganti angka */
  simbol(){ const t=r(1,3), [[S1,n1],[S2,n2]]=shuffle(FRUIT).slice(0,2);
    if(t===1){ const k=r(2,4), v=r(2,12), lhs=Array(k).fill(S1).join(' + ');
      return {text:`${lhs} = ${k*v}<br>Berapa nilai ${S1}?`, answer:v, hint:`Ada ${k} ${n1} yang nilainya sama. Bagi totalnya dengan ${k}.`,
        steps:[`Ada ${k} ${S1} yang sama besar.`,`${S1} = ${k*v} ÷ ${k} = ${v}.`]}; }
    if(t===2){ const v1=r(2,15), v2=r(2,15);
      return {text:`${S1} + ${S2} = ${v1+v2}<br>${S1} = ${v1}<br>Berapa nilai ${S2}?`, answer:v2, hint:`Ganti ${S1} dengan ${v1}, lalu cari yang kurang.`,
        steps:[`${v1} + ${S2} = ${v1+v2}.`,`${S2} = ${v1+v2} − ${v1} = ${v2}.`]}; }
    const v1=r(2,10), v2=r(2,15), tot=2*v1+v2;
    return {text:`${S1} + ${S1} + ${S2} = ${tot}<br>${S1} = ${v1}<br>Berapa nilai ${S2}?`, answer:v2, hint:`Hitung dulu nilai ${S1} + ${S1}.`,
      steps:[`${S1} + ${S1} = ${v1} + ${v1} = ${2*v1}.`,`${2*v1} + ${S2} = ${tot}.`,`${S2} = ${tot} − ${2*v1} = ${v2}.`]}; },
  /* 4. pola bilangan dan pola gambar */
  pola(){ const t=r(1,5);
    if(t===1){ const a=r(1,20), d=r(2,9), s=[0,1,2,3].map(i=>a+i*d);
      return {text:`${s.join(', ')}, …<br>Bilangan berikutnya?`, answer:a+4*d, hint:'Cari selisih dua bilangan yang berdekatan.', steps:[`Polanya: tambah ${d}.`,`${s[3]} + ${d} = ${a+4*d}.`]}; }
    if(t===2){ const d=r(2,9), a=r(4*d+5,4*d+60), s=[0,1,2,3].map(i=>a-i*d);
      return {text:`${s.join(', ')}, …<br>Bilangan berikutnya?`, answer:a-4*d, hint:'Bilangannya makin kecil. Berapa selisihnya?', steps:[`Polanya: kurang ${d}.`,`${s[3]} − ${d} = ${a-4*d}.`]}; }
    if(t===3){ const a=r(1,30), d=r(2,12), s=[0,1,2,3].map(i=>a+i*d);
      return {text:`Pola ${s.join(', ')}, … memakai aturan "tambah ${BX}".`, answer:d, hint:'Kurangkan dua bilangan yang berdekatan.', steps:[`${s[1]} − ${s[0]} = ${d}.`,`${s[2]} − ${s[1]} = ${d}. Jadi aturannya tambah ${d}.`]}; }
    if(t===4){ const a=r(1,5), q=pick([2,3]), s=[0,1,2,3].map(i=>a*q**i);
      return {text:`${s.join(', ')}, …<br>Bilangan berikutnya?`, answer:a*q**4, hint:'Selisihnya tidak sama. Coba lihat: dikali berapa?', steps:[`Polanya: kali ${q}.`,`${s[3]} × ${q} = ${a*q**4}.`]}; }
    const a=r(1,4), d=r(1,4), cnt=n=>a+(n-1)*d;
    const fig=n=>`<span class="pfig">${dots(cnt(n),{color:'var(--c1)',cols:Math.max(2,Math.ceil(cnt(n)/3))})}<small>Gambar ${n}</small></span>`;
    return {text:'Berapa titik pada Gambar 4?', vis:fig(1)+fig(2)+fig(3), answer:cnt(4), hint:'Hitung titik tiap gambar, lalu lihat bertambah berapa.',
      steps:[`Banyak titik: ${cnt(1)}, ${cnt(2)}, ${cnt(3)}.`,`Setiap gambar bertambah ${d} titik.`,`Gambar 4: ${cnt(3)} + ${d} = ${cnt(4)}.`]}; },
  /* 5. fakta terkait */
  fakta(){ if(Math.random()<.5){ const a=r(2,12), b=r(2,12), p=a*b;
      return {text:`Jika ${a} × ${b} = ${p},<br>maka ${p} ÷ ${b} = ${BX}`, answer:a, hint:'Perkalian dan pembagian saling berkebalikan.', steps:[`${a} × ${b} = ${p} berarti ${p} dibagi ${b} kembali ke ${a}.`,`${BX} = ${a}.`]}; }
    const a=r(12,90), b=r(12,90), s=a+b;
    return {text:`Jika ${a} + ${b} = ${s},<br>maka ${s} − ${b} = ${BX}`, answer:a, hint:'Penjumlahan dan pengurangan saling berkebalikan.', steps:[`${a} + ${b} = ${s} berarti ${s} dikurangi ${b} kembali ke ${a}.`,`${BX} = ${a}.`]}; },
  /* 6. soal cerita → kalimat matematika dengan kotak */
  cerita(){ const nm=pick(NAMES), t=r(1,4);
    if(t===1){ const x=r(5,40), b=r(5,30), c=x+b;
      return {text:`${nm} punya beberapa kelereng. Setelah diberi ${b} kelereng, kelerengnya menjadi ${c}. Berapa kelereng ${nm} mula-mula?`, answer:x, unit:'kelereng',
        hint:'Tulis kalimat matematikanya dulu: □ + yang diberi = jumlah akhir.', steps:[`Kalimat matematika: ${BX} + ${b} = ${c}.`,`${BX} = ${c} − ${b} = ${x}.`]}; }
    if(t===2){ const b=r(5,25), c=r(5,40), x=b+c;
      return {text:`Ibu membeli telur. Sebanyak ${b} butir dipakai untuk memasak, sisanya ${c} butir. Berapa telur yang dibeli Ibu?`, answer:x, unit:'butir',
        hint:'Kalimat matematikanya: □ − dipakai = sisa.', steps:[`Kalimat matematika: ${BX} − ${b} = ${c}.`,`${BX} = ${c} + ${b} = ${x}.`]}; }
    if(t===3){ const a=r(2,9), x=r(3,12), c=a*x;
      return {text:`Ada ${a} kotak pensil yang isinya sama. Semuanya berisi ${c} pensil. Berapa pensil dalam satu kotak?`, answer:x, unit:'pensil',
        hint:'Kalimat matematikanya: banyak kotak × □ = semua pensil.', steps:[`Kalimat matematika: ${a} × ${BX} = ${c}.`,`${BX} = ${c} ÷ ${a} = ${x}.`]}; }
    const b=r(2,8), c=r(3,10), x=b*c;
    return {text:`${nm} membagi kue sama banyak kepada ${b} teman. Setiap teman mendapat ${c} kue. Berapa kue ${nm} semula?`, answer:x, unit:'kue',
      hint:'Kalimat matematikanya: □ ÷ banyak teman = kue tiap teman.', steps:[`Kalimat matematika: ${BX} ÷ ${b} = ${c}.`,`${BX} = ${c} × ${b} = ${x}.`]}; }
};

/* Topik "Aljabar" di Menengah, setelah Operasi campuran */
(() => {
  const sedang=LEVELS.find(l=>l.id==='sedang'); if(!sedang || sedang.topics.some(t=>t.id==='alj4')) return;
  const forms=[A4.kotak, A4.kotak, A4.seimbang, A4.simbol, A4.pola, A4.fakta, A4.cerita];
  const topic={id:'alj4', sym:'□+5', name:'Aljabar', desc:'Kotak kosong, timbangan, simbol, pola', gen:()=>forms[Math.floor(Math.random()*forms.length)](),
    learn:'Aljabar memakai kotak atau simbol untuk bilangan yang belum diketahui. Tanda = berarti kedua sisi seimbang.'};
  const at=sedang.topics.findIndex(t=>t.id==='campur'); sedang.topics.splice(at<0?sedang.topics.length:at+1, 0, topic);
})();
