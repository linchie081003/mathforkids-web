/* Pembuat soal mode "Menurut usia" (G) dan daftar topik per usia (LEVELS). */
/* ---------- pembuat soal ---------- */
const G = {
  /* --- Kecil --- */
  hitung(){ const n=r(1,10);
    return {text:'Ada berapa bintang?', vis:stars(n), answer:n, hint:'Sentuh satu bintang dengan jari, lalu hitung satu per satu.',
      steps:[`Hitung bintangnya satu per satu: ${Array.from({length:n},(_,i)=>i+1).join(', ')}.`,`Jadi ada ${n} bintang.`]}; },
  tambahKecil(){ const a=r(1,8), b=r(1,10-a);
    return {text:`${a} + ${b} = ?`, big:true, vis:row(dots(a,{color:'var(--c1)'}),op('+'),dots(b,{color:'var(--c2)'})), answer:a+b,
      hint:'Hitung semua titik, biru dan oranye sekaligus.',
      steps:[`Ada ${a} titik biru.`,`Tambah ${b} titik oranye.`,`Hitung semuanya: ${a} + ${b} = ${a+b}.`]}; },
  kurangKecil(){ const a=r(3,10), b=r(1,a-1);
    return {text:`${a} ${MIN} ${b} = ?`, big:true, vis:dots(a,{cross:b}), answer:a-b,
      hint:'Titik yang dicoret diambil pergi. Hitung titik yang tersisa.',
      steps:[`Mulai dengan ${a} titik.`,`Coret ${b} titik karena diambil.`,`Yang tersisa ${a-b} titik, jadi ${a} ${MIN} ${b} = ${a-b}.`]}; },
  banding(){ let a=r(1,20), b=r(1,20); while(a===b) b=r(1,20);
    const big=Math.max(a,b);
    return {text:'Mana angka yang lebih besar?', choices:shuffle([a,b]), answer:big, vis:row(dots(a,{color:'var(--c1)'}),op('atau'),dots(b,{color:'var(--c2)'})),
      hint:'Angka yang lebih besar punya lebih banyak titik.',
      steps:[`Bandingkan ${a} dan ${b}.`,`${big} lebih banyak dari ${Math.min(a,b)}.`]}; },
  urutan(){ const st=pick([1,1,2]), s0=r(1,12), len=5, miss=r(1,3);
    const seq=Array.from({length:len},(_,i)=>s0+i*st);
    return {text:seq.map((v,i)=>i===miss?'__':v).join(',  '), big:true, answer:seq[miss],
      hint: st===1 ? 'Angkanya naik satu demi satu. Lihat angka sebelum dan sesudah yang kosong.' : 'Angkanya naik dua demi dua. Lihat angka sebelum yang kosong.',
      steps:[`Angkanya naik ${st} setiap langkah.`,`Angka sebelum yang kosong adalah ${seq[miss-1]}.`,`${seq[miss-1]} + ${st} = ${seq[miss]}.`]}; },
  bentuk(){ const names=Object.keys(SHAPES), n=pick(names), c=pick(COLORS).c;
    const ch=shuffle([n,...shuffle(names.filter(x=>x!==n)).slice(0,3)]);
    return {text:'Bentuk apakah ini?', vis:`<svg width="130" height="130" viewBox="0 0 120 120" role="img" aria-label="Sebuah bentuk">${SHAPES[n].svg(c)}</svg>`, choices:ch, answer:n,
      hint:'Perhatikan sisi dan sudutnya. Ada bagian yang membulat atau runcing?', steps:[SHAPES[n].why,`Jadi bentuk ini adalah ${n}.`]}; },
  pola(){ const L=pick([2,3]), cols=shuffle(COLORS).slice(0,L), seqLen=L===2?5:5, items=Array.from({length:seqLen},(_,i)=>cols[i%L]), nxt=cols[seqLen%L];
    const others=COLORS.filter(c=>!cols.includes(c)), opts=shuffle([...cols,...others]).slice(0,4);
    if(!opts.includes(nxt)) opts[0]=nxt;
    const vis=items.map(c=>dotSvg(c.c).replace('width="26" height="26"','width="40" height="40"')).join('')+`<span class="op" aria-hidden="true">?</span>`;
    return {text:'Warna apa yang datang berikutnya?', vis, choices:shuffle(opts).map(o=>({v:o.n,html:dotSvg(o.c)+o.n})), answer:nxt.n,
      hint:`Cari kelompok warna yang berulang: ${cols.map(c=>c.n).join(', ')}.`,
      steps:[`Polanya berulang: ${cols.map(c=>c.n).join(', ')}.`,`Setelah ${items[items.length-1].n} datang ${nxt.n}.`]}; },
  jam(){ const h=r(1,12);
    return {text:'Pukul berapa jam ini? Jarum panjang menunjuk angka 12.', vis:clock(h), answer:h, hint:'Lihat angka yang ditunjuk jarum pendek yang tebal.',
      steps:['Jarum panjang di angka 12 artinya jamnya tepat.',`Jarum pendek menunjuk angka ${h}.`,`Jadi sekarang pukul ${h}.`]}; },
  uang(){ let list, tot; do{ list=Array.from({length:r(2,5)},()=>pick([100,200,500,1000])).sort((a,b)=>b-a); tot=list.reduce((x,y)=>x+y,0);}while(tot>3000);
    let run=0; const parts=list.map(v=>{run+=v;return `${fmt(run)}`;});
    return {text:'Berapa rupiah jumlah semua uang ini?', vis:coins(list), answer:tot, unit:'rupiah', hint:'Jumlahkan satu per satu, mulai dari uang yang paling besar.',
      steps:[`Urutkan dari yang terbesar: ${list.join(', ')}.`,`Jumlahkan bertahap: ${parts.join(', ')}.`,`Totalnya Rp${fmt(tot)}.`]}; },

  /* --- Menengah --- */
  tambah(){ const a=r(12,480), b=r(12,499), s=a+b, au=a%10, bu=b%10, at=a-au, bt=b-bu;
    return {text:`${a} + ${b} = ?`, big:true, answer:s,
      hint:'Tambahkan satuan dulu, lalu puluhan dan ratusan.',
      steps:[`Pisahkan ${a} menjadi ${at} + ${au}, dan ${b} menjadi ${bt} + ${bu}.`,`Satuan: ${au} + ${bu} = ${au+bu}.`,`Puluhan dan ratusan: ${at} + ${bt} = ${at+bt}.`,`Gabungkan: ${at+bt} + ${au+bu} = ${s}.`]}; },
  kurang(){ const a=r(120,900), b=r(11,a-10), d=a-b;
    return {text:`${a} ${MIN} ${b} = ?`, big:true, answer:d,
      hint:'Kurangkan puluhan dulu, lalu satuannya. Cek dengan menambah: jawaban + pengurang = angka awal.',
      steps:[`Kurangi dulu bagian puluhannya: ${a} ${MIN} ${b-b%10} = ${a-(b-b%10)}.`,`Lalu kurangi satuannya: ${a-(b-b%10)} ${MIN} ${b%10} = ${d}.`,`Cek: ${d} + ${b} = ${a}.`]}; },
  kali(){ const a=r(2,10), b=r(2,10);
    return {text:`${a} × ${b} = ?`, big:true, vis:grid(a,b), answer:a*b,
      hint:`Gambar punya ${a} baris, tiap baris ${b} titik. Jumlahkan ${b} sebanyak ${a} kali.`,
      steps:[`${a} × ${b} artinya ${a} kelompok berisi ${b}.`,`${Array(a).fill(b).join(' + ')} = ${a*b}.`]}; },
  bagi(){ const b=r(2,9), q=r(2,10), a=b*q;
    return {text:`${a} ÷ ${b} = ?`, big:true, answer:q,
      hint:`Cari angka yang jika dikali ${b} hasilnya ${a}.`,
      steps:[`${a} ÷ ${b} bertanya: ${b} kali berapa sama dengan ${a}?`,`Karena ${b} × ${q} = ${a}, maka hasilnya ${q}.`]}; },
  pecahan(){
    if(Math.random()<.5){ const d=r(2,12), n=r(1,d-1);
      return {text:`Bagian biru ditulis ?/${d}. Berapa pembilangnya?`, vis:pie(n,d), answer:n,
        hint:'Pembilang adalah jumlah bagian yang berwarna. Hitung potongan biru.',
        steps:[`Lingkaran dibagi ${d} bagian sama besar, jadi penyebutnya ${d}.`,`Bagian biru ada ${n}, itulah pembilangnya.`]}; }
    const d=r(4,12), n1=r(1,d-3), n2=r(1,d-n1-1);
    return {text:`${n1}/${d} + ${n2}/${d} = ?/${d}`, big:true, vis:pie(n1,d,n2), answer:n1+n2,
      hint:'Penyebutnya sama, jadi cukup jumlahkan pembilangnya.',
      steps:[`Biru ${n1} bagian dan oranye ${n2} bagian, semuanya dari ${d} bagian.`,`Jumlahkan pembilang: ${n1} + ${n2} = ${n1+n2}.`,`Penyebut tetap ${d}.`]}; },
  desimal(){ const add=Math.random()<.5; let a=r(11,99), b=r(11,99); if(!add && b>a) [a,b]=[b,a];
    const res=add?a+b:a-b;
    return {text:`${dec(a)} ${add?'+':MIN} ${dec(b)} = ?`, big:true, dec:true, answer:res/10,
      hint:'Sejajarkan koma, lalu hitung seperti bilangan biasa.',
      steps:[`Anggap tanpa koma: ${a} ${add?'+':MIN} ${b} = ${res}.`,`Setiap angka punya satu angka di belakang koma, jadi hasilnya ${dec(res)}.`]}; },
  kpkfpb(){ let a,b; do{ a=pick([4,6,8,9,10,12,14,15,16,18,20,24]); b=pick([4,6,8,9,10,12,14,15,16,18,20,24]); }while(a===b);
    const kpk=Math.random()<.5, g=gcd(a,b), l=lcm(a,b);
    if(kpk){ const m=n=>Array.from({length:Math.min(6,l/n)},(_,i)=>n*(i+1)).join(', ');
      return {text:`KPK dari ${a} dan ${b} adalah ...`, big:true, answer:l, hint:'KPK adalah kelipatan persekutuan terkecil. Tulis kelipatan kedua angka.',
        steps:[`Kelipatan ${a}: ${m(a)}.`,`Kelipatan ${b}: ${m(b)}.`,`Angka sama yang pertama muncul adalah ${l}.`]}; }
    return {text:`FPB dari ${a} dan ${b} adalah ...`, big:true, answer:g, hint:'FPB adalah faktor persekutuan terbesar. Tulis faktor kedua angka.',
      steps:[`Faktor ${a}: ${divisors(a).join(', ')}.`,`Faktor ${b}: ${divisors(b).join(', ')}.`,`Faktor yang sama dan terbesar adalah ${g}.`]}; },
  luas(){ const w=r(2,12); let h=r(2,12); if(Math.random()<.8) while(h===w) h=r(2,12);
    const luas=Math.random()<.5;
    return luas ? {text:`Persegi panjang ini panjangnya ${w} cm dan lebarnya ${h} cm. Berapa luasnya?`, vis:rect(w,h), answer:w*h, unit:'cm²', hint:'Luas = panjang × lebar.', steps:['Luas = panjang × lebar.',`${w} × ${h} = ${w*h}.`]}
      : {text:`Persegi panjang ini panjangnya ${w} cm dan lebarnya ${h} cm. Berapa kelilingnya?`, vis:rect(w,h), answer:2*(w+h), unit:'cm', hint:'Keliling = jumlah semua sisi, atau 2 × (panjang + lebar).', steps:['Keliling = 2 × (panjang + lebar).',`${w} + ${h} = ${w+h}.`,`2 × ${w+h} = ${2*(w+h)}.`]}; },
  durasi(){ const h1=r(6,15), m1=pick([0,15,30,45]), d=pick([35,40,45,50,55,70,75,80,85,95,105,110,125]);
    const s=h1*60+m1, e=s+d, t=x=>String(Math.floor(x/60)).padStart(2,'0')+'.'+String(x%60).padStart(2,'0');
    return {text:`Acara mulai pukul ${t(s)} dan selesai pukul ${t(e)}. Berapa menit lamanya?`, answer:d, unit:'menit', vis:row(clockM(Math.floor(s/60),s%60,104),op('→'),clockM(Math.floor(e/60),e%60,104)),
      hint:'Hitung dulu sampai jam penuh berikutnya, lalu tambahkan sisanya.',
      steps:durSteps(s,e)}; },
  bulat(){ const to=pick([10,100]), n=r(101,9999), ans=Math.round(n/to)*to, nm=to===10?'puluhan':'ratusan', dg=Math.floor((n%to)/(to/10));
    return {text:`Bulatkan ${fmt(n)} ke ${nm} terdekat.`, answer:ans, hint:`Lihat angka tepat di sebelah kanan tempat ${nm}. Jika 5 atau lebih, naik. Jika kurang dari 5, turun.`,
      steps:[`Angka di sebelah kanan tempat ${nm} adalah ${dg}.`,dg>=5?`${dg} adalah 5 atau lebih, jadi dibulatkan ke atas.`:`${dg} kurang dari 5, jadi dibulatkan ke bawah.`,`Hasilnya ${fmt(ans)}.`]}; },
  rata(){ let d; do{ d=Array.from({length:5},()=>r(3,20)); }while(d.reduce((a,b)=>a+b,0)%5);
    const s=d.reduce((a,b)=>a+b,0);
    return {text:`Rata-rata dari ${d.join(', ')} adalah ...`, big:true, answer:s/5, hint:'Jumlahkan semua data, lalu bagi dengan banyak data.',
      steps:[`Jumlah data: ${d.join(' + ')} = ${s}.`,`Banyak data ada 5.`,`Rata-rata = ${s} ÷ 5 = ${s/5}.`]}; },
  campur(){ const t=r(1,4);
    if(t===1){ const a=r(2,12), b=r(2,9), c=r(2,9); return {text:`${a} + ${b} × ${c} = ?`, big:true, answer:a+b*c, hint:'Kerjakan kali atau bagi lebih dulu, baru tambah atau kurang.', steps:[`Kali dulu: ${b} × ${c} = ${b*c}.`,`Lalu tambah: ${a} + ${b*c} = ${a+b*c}.`]}; }
    if(t===2){ const a=r(2,9), b=r(2,9), c=r(2,9); return {text:`(${a} + ${b}) × ${c} = ?`, big:true, answer:(a+b)*c, hint:'Kerjakan yang di dalam kurung lebih dulu.', steps:[`Kurung dulu: ${a} + ${b} = ${a+b}.`,`Lalu kali: ${a+b} × ${c} = ${(a+b)*c}.`]}; }
    if(t===3){ const c=r(2,6), k=r(2,8), a=r(k+1,k+20); return {text:`${a} ${MIN} ${c*k} ÷ ${c} = ?`, big:true, answer:a-k, hint:'Bagi lebih dulu sebelum mengurangi.', steps:[`Bagi dulu: ${c*k} ÷ ${c} = ${k}.`,`Lalu kurang: ${a} ${MIN} ${k} = ${a-k}.`]}; }
    const a=r(3,9), b=r(3,9), c=r(1,a*b-1); return {text:`${a} × ${b} ${MIN} ${c} = ?`, big:true, answer:a*b-c, hint:'Kali dulu, baru kurang.', steps:[`Kali dulu: ${a} × ${b} = ${a*b}.`,`Lalu kurang: ${a*b} ${MIN} ${c} = ${a*b-c}.`]}; },
  negatif(){ const t=r(1,4); let a,b,res,text,st;
    if(t===1){ a=r(0,9); b=r(a+1,a+8); res=a-b; text=`${a} ${MIN} ${b} = ?`; st=[`Mulai dari ${a} di garis bilangan.`,`Geser ${b} langkah ke kiri.`,`Sampai di ${neg(res)}.`]; }
    else if(t===2){ a=r(1,9); b=r(1,9); res=-a+b; text=`${MIN}${a} + ${b} = ?`; a=-a; st=[`Mulai dari ${neg(a)}.`,`Geser ${b} langkah ke kanan.`,`Sampai di ${neg(res)}.`]; }
    else if(t===3){ a=r(1,9); b=r(1,9); res=-a-b; text=`${MIN}${a} ${MIN} ${b} = ?`; a=-a; st=[`Mulai dari ${neg(a)}.`,`Geser ${b} langkah ke kiri.`,`Sampai di ${neg(res)}.`]; }
    else { a=r(1,9); b=r(1,9); res=a-b; text=`${a} + (${MIN}${b}) = ?`; st=[`Menambah bilangan negatif sama dengan mengurangi.`,`${a} ${MIN} ${b} = ${neg(res)}.`]; }
    return {text, big:true, neg:true, vis:numline(a), answer:res, hint:'Bayangkan garis bilangan. Kurang atau tambah negatif bergeser ke kiri, tambah bergeser ke kanan.', steps:st}; },

  /* --- Lanjut --- */
  persen(){ const p=pick([5,10,15,20,25,30,40,50,60,75]), base=pick([40,60,80,120,160,200,240,300,400,500,800]);
    const ans=p*base/100; if(!Number.isInteger(ans)) return G.persen();
    return {text:`Berapa ${p}% dari ${fmt(base)}?`, vis:bar100(p), answer:ans,
      hint:`${p}% sama dengan ${p}/100. Kalikan dengan ${fmt(base)}, atau cari 10% dulu.`,
      steps:[`${p}% = ${p}/100.`,`${p}/100 × ${fmt(base)} = ${fmt(p*base)}/100.`,`Hasilnya ${fmt(ans)}.`]}; },
  aljabar(){ const t=r(1,3);
    if(t===1){ const x=r(2,30), a=r(2,40);
      return {text:`x + ${a} = ${x+a}`, big:true, ask:'x = ?', answer:x, hint:`Pindahkan ${a} ke sisi kanan. Tanda plus berubah menjadi minus.`, steps:[`x + ${a} = ${x+a}`,`x = ${x+a} ${MIN} ${a}`,`x = ${x}`]}; }
    if(t===2){ const x=r(2,15), a=r(2,12);
      return {text:`${a}x = ${a*x}`, big:true, ask:'x = ?', answer:x, hint:`${a}x artinya ${a} dikali x. Bagi kedua sisi dengan ${a}.`, steps:[`${a}x = ${a*x}`,`x = ${a*x} ÷ ${a}`,`x = ${x}`]}; }
    const x=r(2,12), a=r(2,9), c=r(1,20);
    return {text:`${a}x + ${c} = ${a*x+c}`, big:true, ask:'x = ?', answer:x, hint:`Hilangkan ${c} dulu, lalu bagi dengan ${a}.`, steps:[`${a}x + ${c} = ${a*x+c}`,`Kurangi ${c} di kedua sisi: ${a}x = ${a*x}`,`Bagi ${a}: x = ${x}`]}; },
  pangkat(){ const t=r(1,3);
    if(t===1){ const n=r(3,15); return {text:`${n}² = ?`, big:true, answer:n*n, hint:`${n}² artinya ${n} × ${n}.`, steps:[`${n}² = ${n} × ${n}`,`${n} × ${n} = ${n*n}`]}; }
    if(t===2){ const n=r(2,12); return {text:`√${n*n} = ?`, big:true, answer:n, hint:`Cari angka yang jika dikali dirinya sendiri hasilnya ${n*n}.`, steps:[`√${n*n} bertanya: angka apa yang dikuadratkan menghasilkan ${n*n}?`,`${n} × ${n} = ${n*n}, jadi √${n*n} = ${n}.`]}; }
    const n=r(2,6); return {text:`${n}³ = ?`, big:true, answer:n**3, hint:`${n}³ artinya ${n} × ${n} × ${n}.`, steps:[`${n}³ = ${n} × ${n} × ${n}`,`${n} × ${n} = ${n*n}, lalu ${n*n} × ${n} = ${n**3}`]}; },
  rasio(){ const t=r(1,3);
    if(t===1){ const v=pick([40,45,50,60,72,80]), h=r(2,5);
      return {text:`Mobil menempuh ${v*h} km dalam ${h} jam dengan kecepatan tetap. Berapa km per jam?`, answer:v, unit:'km/jam', hint:'Kecepatan = jarak ÷ waktu.', steps:['Kecepatan = jarak ÷ waktu',`${v*h} ÷ ${h} = ${v}`]}; }
    if(t===2){ const p=pick([2500,3000,4000,5000,6000,7500]), a=r(2,4), b=r(5,9);
      return {text:`${a} buku harganya Rp${fmt(p*a)}. Berapa rupiah harga ${b} buku yang sama?`, answer:p*b, unit:'rupiah', hint:'Cari harga satu buku dulu, lalu kalikan jumlah buku.', steps:[`Harga 1 buku: ${fmt(p*a)} ÷ ${a} = ${fmt(p)}.`,`Harga ${b} buku: ${fmt(p)} × ${b} = ${fmt(p*b)}.`]}; }
    const k=r(2,5), a=r(2,6), b=r(2,6);
    return {text:`Perbandingan kelereng Ani dan Budi adalah ${a} : ${b}. Jika Ani punya ${a*k}, Budi punya berapa?`, answer:b*k, unit:'kelereng', hint:`Cari berapa kali ${a} menjadi ${a*k}, lalu kalikan ${b} dengan angka yang sama.`, steps:[`${a*k} ÷ ${a} = ${k}, jadi setiap bagian bernilai ${k}.`,`Budi punya ${b} bagian: ${b} × ${k} = ${b*k}.`]}; },
  pythagoras(){ const T=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[20,21,29]], [a,b,c]=pick(T), hyp=Math.random()<.6;
    if(hyp) return {text:'Segitiga siku-siku ini punya sisi tegak dan alas yang diketahui. Berapa panjang sisi miringnya?', vis:triangle(a,b,'?'), answer:c, hint:'Sisi miring: c² = a² + b².',
      steps:[`c² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}.`,`c = √${c*c} = ${c}.`]};
    return {text:'Segitiga siku-siku ini punya sisi miring dan sisi tegak yang diketahui. Berapa panjang alasnya?', vis:triangle(a,'?',c), answer:b, hint:'Sisi lain: b² = c² − a².',
      steps:[`b² = ${c}² ${MIN} ${a}² = ${c*c} ${MIN} ${a*a} = ${b*b}.`,`b = √${b*b} = ${b}.`]}; },
  lingkaran(){ const k=r(1,3), rad=7*k, luas=Math.random()<.5;
    return luas ? {text:`Lingkaran berjari-jari ${rad} cm. Gunakan π = 22/7. Berapa luasnya?`, vis:circle(rad), answer:154*k*k, unit:'cm²', hint:'Luas = π × r × r.', steps:[`Luas = 22/7 × ${rad} × ${rad}.`,`22 × ${k} × ${rad} = ${154*k*k}.`]}
      : {text:`Lingkaran berjari-jari ${rad} cm. Gunakan π = 22/7. Berapa kelilingnya?`, vis:circle(rad), answer:44*k, unit:'cm', hint:'Keliling = 2 × π × r.', steps:[`Keliling = 2 × 22/7 × ${rad}.`,`2 × 22 × ${k} = ${44*k}.`]}; },
  barisan(){ if(Math.random()<.6){ const a=r(1,20), b=r(2,9), n=r(8,15);
      return {text:`Barisan ${a}, ${a+b}, ${a+2*b}, ... Berapa suku ke-${n}?`, big:true, answer:a+(n-1)*b, hint:'Barisan aritmetika: Un = a + (n − 1) × b, dengan b selisih tiap suku.',
        steps:[`Suku pertama a = ${a}, beda b = ${b}.`,`U${n} = ${a} + ${n-1} × ${b}`,`U${n} = ${a+(n-1)*b}`]}; }
    const a=r(1,4), q=pick([2,3]), n=r(4,6);
    return {text:`Barisan ${a}, ${a*q}, ${a*q*q}, ... Berapa suku ke-${n}?`, big:true, answer:a*q**(n-1), hint:'Barisan geometri: Un = a × r^(n − 1), dengan r pengali tiap suku.',
      steps:[`Suku pertama a = ${a}, pengali r = ${q}.`,`U${n} = ${a} × ${q}^${n-1} = ${a} × ${q**(n-1)}`,`U${n} = ${a*q**(n-1)}`]}; },
  peluang(){ const m=r(1,6), b=r(1,6), g=r(1,5), tot=m+b+g, nm=pick(['merah','biru','hijau']), cnt={merah:m,biru:b,hijau:g}[nm];
    return {text:`Dalam kantong ada ${m} kelereng merah, ${b} biru, dan ${g} hijau. Peluang terambil kelereng ${nm} adalah ?/${tot}. Berapa pembilangnya?`,
      vis:row(dots(m,{color:'#e5383b',cols:3}),dots(b,{color:'#2f6bff',cols:3}),dots(g,{color:'#19a974',cols:3})), answer:cnt,
      hint:'Peluang = banyak kejadian yang diinginkan ÷ banyak semua kejadian.',
      steps:[`Banyak semua kelereng: ${m} + ${b} + ${g} = ${tot}.`,`Kelereng ${nm} ada ${cnt}.`,`Peluang = ${cnt}/${tot}, jadi pembilangnya ${cnt}.`]}; },
  statistik(){ if(Math.random()<.5){ const n=pick([5,7]); const set=new Set(); while(set.size<n) set.add(r(2,30));
      const d=shuffle([...set]), s=[...set].sort((x,y)=>x-y), med=s[(n-1)/2];
      return {text:`Median dari data ${d.join(', ')} adalah ...`, big:true, answer:med, hint:'Urutkan dari terkecil, lalu ambil nilai yang tepat di tengah.', steps:[`Urutkan: ${s.join(', ')}.`,`Ada ${n} data, nilai tengahnya urutan ke-${(n+1)/2}.`,`Mediannya ${med}.`]}; }
    const m=r(2,30), others=new Set(); while(others.size<4){ const v=r(2,30); if(v!==m) others.add(v); }
    const d=shuffle([m,m,m,...others]);
    return {text:`Modus dari data ${d.join(', ')} adalah ...`, big:true, answer:m, hint:'Modus adalah nilai yang paling sering muncul.', steps:[`Hitung kemunculan tiap nilai.`,`${m} muncul 3 kali, nilai lain hanya sekali.`,`Modusnya ${m}.`]}; },
  kuadrat(){ const p=r(1,9), q=r(p+1,12), sm=p+q, pr=p*q;
    return {text:`x² ${MIN} ${sm}x + ${pr} = 0`, big:true, ask:'terbesar = ?', answer:q, hint:`Cari dua bilangan yang jika dikali ${pr} dan jika dijumlah ${sm}.`,
      steps:[`Cari dua bilangan: hasil kali ${pr}, jumlah ${sm}. Itu ${p} dan ${q}.`,`(x ${MIN} ${p})(x ${MIN} ${q}) = 0, sehingga x = ${p} atau x = ${q}.`,`Akar terbesar adalah ${q}.`]}; },
  logaritma(){ const sub={2:'₂',3:'₃',5:'₅',10:'₁₀'}, b=pick([2,3,5,10]), n=b===2?r(2,6):b===3?r(2,4):b===5?r(2,3):r(2,4);
    return {text:`log${sub[b]} ${b**n} = ?`, big:true, answer:n, hint:`log${sub[b]} ${b**n} bertanya: ${b} dipangkatkan berapa agar hasilnya ${b**n}?`,
      steps:[`Cari n sehingga ${b}^n = ${b**n}.`,`${Array(n).fill(b).join(' × ')} = ${b**n}, jadi n = ${n}.`]}; },
  trigono(){ const I=[['sin 30°','1/2','30'],['cos 60°','1/2','30'],['sin 45°','½√2','45'],['cos 45°','½√2','45'],['sin 60°','½√3','30'],['cos 30°','½√3','30'],['tan 45°','1','45'],['sin 90°','1','0'],['cos 90°','0','0'],['sin 0°','0','0']];
    const [q,a,k]=pick(I), all=['1/2','½√2','½√3','1','0'], ch=shuffle([a,...shuffle(all.filter(x=>x!==a)).slice(0,3)]);
    const why={30:'Segitiga 30°–60°–90° punya sisi 1 : √3 : 2.',45:'Segitiga siku-siku sama kaki (45°) punya sisi 1 : 1 : √2.',0:'Gunakan lingkaran satuan: di 0° titiknya (1, 0) dan di 90° titiknya (0, 1).'}[k];
    return {text:`${q} = ?`, big:true, choices:ch, answer:a, hint:why, steps:[why,`Dari situ ${q} = ${a}.`]}; }
};

const LEVELS = [
  {id:'kecil', name:'Kecil', age:'4 sampai 7 tahun', hi:'Halo, teman kecil!', sub:'Ayo berhitung sambil bermain bersama Bobo.', topics:[
    {id:'hitung', sym:'123', name:'Berhitung', desc:'Hitung bintang satu per satu', gen:G.hitung, learn:'Berhitung artinya menyebut angka sambil menyentuh satu benda. Setiap benda hanya dihitung sekali. Angka terakhir yang kamu sebut adalah jumlah semuanya.'},
    {id:'tk', sym:'+', name:'Tambah', desc:'Gabungkan dua kelompok', gen:G.tambahKecil, learn:'Tambah artinya menggabungkan dua kelompok menjadi satu. Hitung semua benda dari kedua kelompok. Tanda + dibaca "ditambah".'},
    {id:'kk', sym:'−', name:'Kurang', desc:'Ambil sebagian, hitung sisanya', gen:G.kurangKecil, learn:'Kurang artinya mengambil sebagian benda. Hitung benda yang masih tersisa. Tanda − dibaca "dikurangi".'},
    {id:'banding', sym:'>', name:'Lebih besar', desc:'Pilih angka yang lebih banyak', gen:G.banding, learn:'Angka yang lebih besar menunjukkan benda yang lebih banyak. Bandingkan jumlah titik pada kedua sisi, lalu pilih yang paling banyak.'},
    {id:'urutan', sym:'1,2', name:'Urutan angka', desc:'Cari angka yang hilang', gen:G.urutan, learn:'Angka berurutan naik dengan jarak yang sama. Lihat angka sebelum dan sesudah tempat yang kosong, lalu tebak angka yang cocok.'},
    {id:'bentuk', sym:'△', name:'Bentuk', desc:'Lingkaran, persegi, segitiga', gen:G.bentuk, learn:'Setiap bentuk punya ciri sendiri. Lingkaran bulat. Segitiga punya 3 sisi. Persegi punya 4 sisi sama panjang. Persegi panjang punya 4 sisi dengan dua panjang dan dua pendek.'},
    {id:'pola', sym:'●○', name:'Pola warna', desc:'Warna apa selanjutnya?', gen:G.pola, learn:'Pola adalah susunan yang berulang. Cari kelompok warna yang muncul lagi dan lagi, lalu lanjutkan susunannya.'},
    {id:'jam', sym:'12', name:'Membaca jam', desc:'Jam tepat, jarum pendek', gen:G.jam, learn:'Jam punya dua jarum. Jarum pendek yang tebal menunjukkan jam. Kalau jarum panjang menunjuk angka 12, waktunya tepat pada jam itu.'},
    {id:'uang', sym:'Rp', name:'Uang koin', desc:'Jumlahkan koin rupiah', gen:G.uang, learn:'Setiap koin punya nilai yang tertulis di tengahnya. Jumlahkan nilai koin satu per satu untuk mengetahui total uangnya.'}]},
  {id:'sedang', name:'Menengah', age:'8 sampai 12 tahun', hi:'Siap jadi jagoan matematika?', sub:'Jawab soal, kumpulkan bintang, dan bangun rentetan jawaban benar.', topics:[
    {id:'t', sym:'+', name:'Penjumlahan', desc:'Angka sampai ratusan', gen:G.tambah, learn:'Pisahkan angka menurut nilai tempatnya: ratusan, puluhan, satuan. Jumlahkan tiap bagian, lalu gabungkan hasilnya.'},
    {id:'k', sym:'−', name:'Pengurangan', desc:'Dengan cara bertahap', gen:G.kurang, learn:'Kurangi puluhan dulu, lalu satuan. Untuk memeriksa, tambahkan hasilnya dengan angka pengurang. Kamu harus kembali ke angka awal.'},
    {id:'x', sym:'×', name:'Perkalian', desc:'Baris dan kelompok', gen:G.kali, learn:'Perkalian adalah penjumlahan berulang. 3 × 4 artinya 3 kelompok berisi 4, yaitu 4 + 4 + 4. Gambar baris dan kolom membantu kamu melihatnya.'},
    {id:'d', sym:'÷', name:'Pembagian', desc:'Kebalikan perkalian', gen:G.bagi, learn:'Pembagian adalah kebalikan perkalian. 12 ÷ 3 bertanya: 3 kali berapa sama dengan 12? Jawabannya 4.'},
    {id:'pec', sym:'½', name:'Pecahan', desc:'Baca dan jumlahkan potongan', gen:G.pecahan, learn:'Pecahan ditulis pembilang/penyebut. Penyebut adalah jumlah seluruh bagian yang sama besar. Pembilang adalah jumlah bagian yang diambil. Jika penyebutnya sama, cukup jumlahkan pembilangnya.'},
    {id:'des', sym:'0,5', name:'Desimal', desc:'Tambah dan kurang dengan koma', gen:G.desimal, learn:'Angka di belakang koma menunjukkan bagian yang lebih kecil dari satu. Sejajarkan koma, hitung seperti biasa, lalu letakkan koma di tempat yang sama. Gunakan tombol koma pada papan angka.'},
    {id:'kpk', sym:'KPK', name:'KPK dan FPB', desc:'Kelipatan dan faktor', gen:G.kpkfpb, learn:'KPK adalah kelipatan persekutuan terkecil, yaitu angka terkecil yang ada di daftar kelipatan kedua bilangan. FPB adalah faktor persekutuan terbesar, yaitu pembagi terbesar yang dimiliki keduanya.'},
    {id:'luas', sym:'▭', name:'Luas dan keliling', desc:'Persegi panjang', gen:G.luas, learn:'Luas persegi panjang = panjang × lebar. Keliling adalah panjang semua sisi, yaitu 2 × (panjang + lebar).'},
    {id:'waktu', sym:'⏱', name:'Durasi waktu', desc:'Berapa menit lamanya?', gen:G.durasi, learn:'Untuk mencari lamanya kegiatan, ubah jam mulai dan jam selesai ke menit. Lalu kurangkan. 1 jam sama dengan 60 menit.'},
    {id:'bulat', sym:'≈', name:'Pembulatan', desc:'Puluhan dan ratusan terdekat', gen:G.bulat, learn:'Lihat angka di sebelah kanan tempat yang dibulatkan. Jika angkanya 5 atau lebih, bulatkan ke atas. Jika kurang dari 5, bulatkan ke bawah.'},
    {id:'rata', sym:'x̅', name:'Rata-rata', desc:'Jumlah dibagi banyak data', gen:G.rata, learn:'Rata-rata = jumlah semua data dibagi banyak data. Jumlahkan dulu semuanya, lalu bagi dengan banyaknya data.'},
    {id:'campur', sym:'()', name:'Operasi campuran', desc:'Urutan mengerjakan', gen:G.campur, learn:'Urutan mengerjakan: kurung dulu, lalu kali dan bagi, terakhir tambah dan kurang. Urutan ini membuat semua orang mendapat jawaban yang sama.'},
    {id:'neg', sym:'−3', name:'Bilangan negatif', desc:'Garis bilangan', gen:G.negatif, learn:'Bilangan negatif ada di sebelah kiri nol pada garis bilangan. Menambah berarti bergeser ke kanan. Mengurangi berarti bergeser ke kiri. Gunakan tombol − pada papan angka untuk jawaban negatif.'}]},
  {id:'lanjut', name:'Lanjut', age:'13 tahun ke atas', hi:'Asah logika dan ketelitianmu.', sub:'Pilih topik, kerjakan 20 soal, dan baca langkah penyelesaiannya.', topics:[
    {id:'pers', sym:'%', name:'Persen', desc:'Diskon, bunga, bagian dari total', gen:G.persen, learn:'Persen berarti per seratus. 25% sama dengan 25/100. Untuk mencari persen dari suatu angka, kalikan angka itu dengan persen/100.'},
    {id:'alj', sym:'x', name:'Aljabar dasar', desc:'Cari nilai x', gen:G.aljabar, learn:'Tujuan aljabar adalah memisahkan x. Apa pun yang kamu lakukan pada satu sisi persamaan, lakukan juga pada sisi lainnya. Tambah lawan dengan kurang, kali lawan dengan bagi.'},
    {id:'pang', sym:'x²', name:'Pangkat dan akar', desc:'Kuadrat, kubik, akar', gen:G.pangkat, learn:'Pangkat adalah perkalian berulang: 5² = 5 × 5. Akar kuadrat adalah kebalikannya: √25 = 5 karena 5 × 5 = 25.'},
    {id:'ras', sym:':', name:'Rasio dan kecepatan', desc:'Soal cerita', gen:G.rasio, learn:'Rasio membandingkan dua besaran. Cari nilai satu satuan lebih dulu, lalu kalikan. Kecepatan = jarak ÷ waktu.'},
    {id:'pyt', sym:'∠', name:'Pythagoras', desc:'Segitiga siku-siku', gen:G.pythagoras, learn:'Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat dua sisi lainnya: c² = a² + b².'},
    {id:'ling', sym:'π', name:'Lingkaran', desc:'Luas dan keliling', gen:G.lingkaran, learn:'Keliling lingkaran = 2πr dan luas = πr². Soal di sini memakai π = 22/7 dengan jari-jari kelipatan 7 agar hasilnya bulat.'},
    {id:'bar', sym:'Un', name:'Barisan', desc:'Aritmetika dan geometri', gen:G.barisan, learn:'Barisan aritmetika naik dengan beda tetap: Un = a + (n − 1)b. Barisan geometri naik dengan pengali tetap: Un = a × r^(n − 1).'},
    {id:'pel', sym:'P', name:'Peluang', desc:'Kejadian yang diinginkan', gen:G.peluang, learn:'Peluang = banyak kejadian yang diinginkan dibagi banyak semua kejadian yang mungkin. Nilainya selalu antara 0 dan 1.'},
    {id:'stat', sym:'Me', name:'Median dan modus', desc:'Data tunggal', gen:G.statistik, learn:'Median adalah nilai tengah setelah data diurutkan. Modus adalah nilai yang paling sering muncul.'},
    {id:'kuad', sym:'ax²', name:'Persamaan kuadrat', desc:'Faktorisasi', gen:G.kuadrat, learn:'Untuk x² − (p+q)x + pq = 0, faktorkan menjadi (x − p)(x − q) = 0. Akarnya adalah x = p dan x = q.'},
    {id:'log', sym:'log', name:'Logaritma', desc:'Kebalikan pangkat', gen:G.logaritma, learn:'Logaritma adalah kebalikan pangkat. log₂ 8 = 3 karena 2³ = 8. Tanyakan: basis dipangkatkan berapa agar menjadi angka itu?'},
    {id:'trig', sym:'sin', name:'Trigonometri', desc:'Sudut istimewa', gen:G.trigono, learn:'Sudut istimewa seperti 30°, 45°, dan 60° punya nilai sin, cos, dan tan yang tetap. Ingat segitiga siku-siku istimewa untuk menurunkannya.'}]}
];
