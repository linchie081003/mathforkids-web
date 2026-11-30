/* Variasi soal tambahan untuk mode "Menurut usia" (EXA).
   Setiap topik punya beberapa bentuk soal baru (soal cerita, angka hilang, membandingkan, dll.)
   yang diacak bersama soal aslinya. Angka tetap mengikuti tingkat soal lewat r()/pick(). */
const EXA = {};
const NAMES = ['Ani','Budi','Citra','Dodi','Eka','Fajar','Gita','Hana','Intan','Joko','Lina','Raka'];
const THINGS = [['apel','🍎'],['kue','🍪'],['bola','⚽'],['bunga','🌸'],['ikan','🐟'],['permen','🍬'],['buku','📘'],['balon','🎈']];
const upto = (a,b) => Array.from({length:b-a+1},(_,i)=>a+i);
const emo = (n,e) => `<span class="emo" aria-hidden="true">${Array.from({length:n},()=>`<i>${e}</i>`).join('')}</span>`;
const SUP = n => String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]||c).join('');
const LOGSUB = {2:'₂',3:'₃',5:'₅',10:'₁₀'};
const shapeSvg = (n,c,s=44) => `<svg width="${s}" height="${s}" viewBox="0 0 120 120" aria-hidden="true">${SHAPES[n].svg(c)}</svg>`;
const bigDot = c => dotSvg(c).replace('width="26" height="26"','width="40" height="40"');
const hhmm = x => String(Math.floor(x/60)%24).padStart(2,'0')+'.'+String(x%60).padStart(2,'0');
const coef = (c,v='x') => c===1 ? v : c===-1 ? MIN+v : `${c<0?MIN:''}${Math.abs(c)}${v}`;
const term = (c,v='') => c===0 ? '' : ` ${c<0?MIN:'+'} ${Math.abs(c)===1&&v?'':Math.abs(c)}${v}`;
/* Bagi durasi menjadi: sampai jam penuh, jam-jam penuh, lalu sisa menit (cara membaca jam). */
function durParts(s,e){ const out=[]; let x=s, a=(60-s%60)%60;
  if(a && s+a<=e){ out.push([x,x+a]); x+=a; }
  while(e-x>=60){ out.push([x,x+60]); x+=60; }
  if(e>x) out.push([x,e]);
  return out; }
function durSteps(s,e){ const p=durParts(s,e), st=p.map(([a,b])=>`${hhmm(a)} → ${hhmm(b)} = ${b-a} menit${b-a===60?" (1 jam)":""}.`);
  if(p.length>1) st.push(`Jumlahkan: ${p.map(([a,b])=>b-a).join(" + ")} = ${e-s} menit.`); return st; }
/* jam analog dengan jarum menit */
function clockM(h,m,size=150){
  let s=`<circle cx="75" cy="75" r="70" fill="var(--card)" stroke="var(--ink)" stroke-width="4"/>`;
  for(let i=1;i<=12;i++){ const a=i*Math.PI/6; s+=`<text x="${(75+54*Math.sin(a)).toFixed(1)}" y="${(75-54*Math.cos(a)+5).toFixed(1)}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="600" fill="var(--ink)">${i}</text>`; }
  const ha=((h%12)+m/60)*Math.PI/6, ma=m*Math.PI/30;
  s+=`<line x1="75" y1="75" x2="${(75+34*Math.sin(ha)).toFixed(1)}" y2="${(75-34*Math.cos(ha)).toFixed(1)}" stroke="var(--accent)" stroke-width="7" stroke-linecap="round"/>`;
  s+=`<line x1="75" y1="75" x2="${(75+53*Math.sin(ma)).toFixed(1)}" y2="${(75-53*Math.cos(ma)).toFixed(1)}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="75" cy="75" r="5" fill="var(--ink)"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 150 150" role="img" aria-label="Jam analog">${s}</svg>`;
}

/* ===================== Kecil ===================== */
EXA.hitung = [
  ()=>{ const a=r(2,7), b=r(1,6), cs=pick([[['merah','#e5383b'],['biru','#2f6bff']],[['kuning','#f2b100'],['hijau','#19a974']]]), k=Math.random()<.5?0:1, n=k?b:a, nm=cs[k][0];
    return {text:`Ada berapa bola ${nm}?`, vis:row(dots(a,{color:cs[0][1]}),dots(b,{color:cs[1][1]})), answer:n,
      hint:`Hitung hanya bola ${nm}. Bola warna lain dilewati saja.`, steps:[`Cari bola ${nm} saja.`,`Hitung satu per satu: ${upto(1,n).join(', ')}.`,`Ada ${n} bola ${nm}.`]}; },
  ()=>{ const n=r(1,19);
    return {text:`Angka berapa yang datang sesudah ${n}?`, big:true, answer:n+1, hint:'Sesudah artinya maju satu langkah.',
      steps:[`Hitung maju dari ${n}: ${n}, ${n+1}.`,`Jadi sesudah ${n} adalah ${n+1}.`]}; },
  ()=>{ const n=r(2,20);
    return {text:`Angka berapa yang datang sebelum ${n}?`, big:true, answer:n-1, hint:'Sebelum artinya mundur satu langkah.',
      steps:[`Hitung mundur dari ${n}: ${n}, ${n-1}.`,`Jadi sebelum ${n} adalah ${n-1}.`]}; },
  ()=>{ const [nm,e]=pick(THINGS), n=r(1,12);
    return {text:`Ada berapa ${nm}?`, vis:emo(n,e), answer:n, hint:'Tunjuk satu per satu sambil menghitung.',
      steps:[`Hitung: ${upto(1,n).join(', ')}.`,`Jadi ada ${n} ${nm}.`]}; }
];
EXA.tk = [
  ()=>{ const nm=pick(NAMES), [th,e]=pick(THINGS), a=r(1,6), b=r(1,10-a);
    return {text:`${nm} punya ${a} ${th}. Ibu memberi ${b} ${th} lagi. Berapa ${th} ${nm} sekarang?`, vis:row(emo(a,e),op('+'),emo(b,e)), answer:a+b,
      hint:'Diberi lagi artinya bertambah. Gabungkan semuanya lalu hitung.', steps:[`Awalnya ${a} ${th}.`,`Ditambah ${b} ${th}.`,`${a} + ${b} = ${a+b}.`]}; },
  ()=>{ const s=r(3,10), a=r(1,s-1);
    return {text:`${a} + __ = ${s}`, big:true, vis:row(dots(a,{color:'var(--c1)'}),op('+'),op('?')), answer:s-a,
      hint:`Mulai dari ${a}, lalu hitung maju sampai ${s}. Berapa langkah?`, steps:[`Mulai dari ${a}.`,`Hitung maju: ${upto(a+1,s).join(', ')}.`,`Ada ${s-a} langkah, jadi ${a} + ${s-a} = ${s}.`]}; },
  ()=>{ const a=r(1,5);
    return {text:`${a} + ${a} = ?`, big:true, vis:row(dots(a,{color:'var(--c1)'}),op('+'),dots(a,{color:'var(--c2)'})), answer:2*a,
      hint:'Angka kembar! Dua kelompok yang sama banyak.', steps:[`Ada dua kelompok, masing-masing ${a}.`,`${a} + ${a} = ${2*a}.`]}; },
  ()=>{ const a=r(1,3), b=r(1,3), c=r(1,3);
    return {text:`${a} + ${b} + ${c} = ?`, big:true, vis:row(dots(a,{color:'var(--c1)'}),op('+'),dots(b,{color:'var(--c2)'}),op('+'),dots(c,{color:'var(--c3)'})), answer:a+b+c,
      hint:'Jumlahkan dua angka dulu, lalu tambah angka ketiga.', steps:[`${a} + ${b} = ${a+b}.`,`${a+b} + ${c} = ${a+b+c}.`]}; }
];
EXA.kk = [
  ()=>{ const st=pick([{w:'burung',e:'🐦',act:'terbang pergi',left:'masih di pohon'},{w:'balon',e:'🎈',act:'meletus',left:'masih ada'},{w:'kue',e:'🍪',act:'dimakan',left:'tersisa'}]), a=r(3,10), b=r(1,a-1);
    return {text:`Ada ${a} ${st.w}. ${b} ${st.w} ${st.act}. Berapa ${st.w} yang ${st.left}?`, vis:dots(a,{cross:b}), answer:a-b,
      hint:'Yang pergi diambil dari jumlah awal. Hitung yang tidak dicoret.', steps:[`Awalnya ${a} ${st.w}.`,`${b} ${st.w} ${st.act}.`,`${a} ${MIN} ${b} = ${a-b}.`]}; },
  ()=>{ const a=r(3,10), c=r(0,a-1);
    return {text:`${a} ${MIN} __ = ${c}`, big:true, vis:dots(a), answer:a-c,
      hint:`Berapa titik yang harus dicoret supaya tersisa ${c}?`, steps:[`Mulai dari ${a} titik.`,`Supaya tersisa ${c}, coret ${a-c} titik.`,`Jadi ${a} ${MIN} ${a-c} = ${c}.`]}; },
  ()=>{ let a=r(2,10), b=r(1,9); while(a===b) b=r(1,9); const hi=Math.max(a,b), lo=Math.min(a,b);
    return {text:`Berapa selisih ${hi} dan ${lo}?`, vis:`<div style="display:grid;gap:6px">${dots(hi,{color:'var(--c1)',cols:10})}${dots(lo,{color:'var(--c2)',cols:10})}</div>`, answer:hi-lo,
      hint:'Pasangkan titik atas dan bawah. Hitung titik yang tidak punya pasangan.', steps:[`Selisih = yang besar ${MIN} yang kecil.`,`${hi} ${MIN} ${lo} = ${hi-lo}.`]}; }
];
EXA.banding = [
  ()=>{ let a=r(1,20), b=r(1,20); while(a===b) b=r(1,20); const lo=Math.min(a,b);
    return {text:'Mana angka yang lebih kecil?', choices:shuffle([a,b]), answer:lo, vis:row(dots(a,{color:'var(--c1)'}),op('atau'),dots(b,{color:'var(--c2)'})),
      hint:'Angka yang lebih kecil punya lebih sedikit titik.', steps:[`Bandingkan ${a} dan ${b}.`,`${lo} lebih sedikit dari ${Math.max(a,b)}.`]}; },
  ()=>{ const a=r(1,20), b=Math.random()<.25?a:r(1,20), s=a>b?'>':a<b?'<':'=';
    const word={'>':'lebih besar dari','<':'lebih kecil dari','=':'sama dengan'}[s];
    return {text:`Pilih tanda yang tepat: ${a} __ ${b}`, big:true, choices:[{v:'>',html:'&gt;'},{v:'<',html:'&lt;'},{v:'=',html:'='}], answer:s,
      hint:'Mulut buaya selalu terbuka ke angka yang lebih besar. Kalau sama, pakai =.', steps:[`${a} ${word} ${b}.`,`Jadi tandanya ${s==='<'?'&lt;':s==='>'?'&gt;':'='}.`]}; },
  ()=>{ const s=new Set(); while(s.size<4) s.add(r(1,30)); const ns=[...s], mx=Math.max(...ns);
    return {text:'Mana angka yang paling besar?', choices:shuffle(ns), answer:mx, hint:'Bandingkan puluhannya dulu, lalu satuannya.',
      steps:[`Urutkan: ${ns.slice().sort((x,y)=>x-y).join(', ')}.`,`Yang paling besar adalah ${mx}.`]}; }
];
EXA.urutan = [
  ()=>{ const s0=r(6,20), miss=r(1,3), seq=upto(0,4).map(i=>s0-i);
    return {text:seq.map((v,i)=>i===miss?'__':v).join(',  '), big:true, answer:seq[miss], hint:'Angkanya turun satu demi satu (hitung mundur).',
      steps:['Angkanya turun 1 setiap langkah.',`Angka sebelum yang kosong adalah ${seq[miss-1]}.`,`${seq[miss-1]} ${MIN} 1 = ${seq[miss]}.`]}; },
  ()=>{ const st=pick([5,10]), s0=st*r(0,4), miss=r(1,4), seq=upto(0,4).map(i=>s0+i*st);
    return {text:seq.map((v,i)=>i===miss?'__':v).join(',  '), big:true, answer:seq[miss], hint:`Angkanya melompat ${st}-${st}.`,
      steps:[`Angkanya naik ${st} setiap langkah.`,`${seq[miss-1]} + ${st} = ${seq[miss]}.`]}; },
  ()=>{ const a=r(1,18);
    return {text:`Angka berapa yang ada di antara ${a} dan ${a+2}?`, big:true, answer:a+1, hint:'Hitung dari angka pertama. Angka berikutnya ada di tengah.',
      steps:[`Hitung: ${a}, ${a+1}, ${a+2}.`,`Di tengahnya ada ${a+1}.`]}; }
];
EXA.bentuk = [
  ()=>{ const n=pick(['Segitiga','Persegi','Persegi panjang']), k={'Segitiga':3,'Persegi':4,'Persegi panjang':4}[n];
    return {text:'Berapa banyak sisi bentuk ini?', vis:shapeSvg(n,pick(COLORS).c,130), answer:k,
      hint:'Sisi adalah garis lurus di pinggir bentuk. Hitung satu per satu.', steps:[`Ini ${n.toLowerCase()}.`,`Sisinya ada ${k}.`]}; },
  ()=>{ const n=pick(['Lingkaran','Segitiga','Persegi','Persegi panjang']), k={'Lingkaran':0,'Segitiga':3,'Persegi':4,'Persegi panjang':4}[n];
    return {text:'Berapa banyak sudut (pojok) bentuk ini?', vis:shapeSvg(n,pick(COLORS).c,130), answer:k,
      hint:'Sudut adalah tempat dua sisi bertemu. Bentuk bulat tidak punya sudut.', steps:[`Ini ${n.toLowerCase()}.`, k?`Pojoknya ada ${k}.`:'Lingkaran tidak punya pojok, jadi 0.']}; },
  ()=>{ const tg=pick(['Lingkaran','Segitiga','Persegi']), k=r(1,4), others=['Lingkaran','Segitiga','Persegi','Bintang'].filter(x=>x!==tg);
    const list=shuffle([...Array(k).fill(tg), ...Array.from({length:r(3,4)},()=>pick(others))]);
    return {text:`Ada berapa ${tg.toLowerCase()}?`, vis:list.map(n=>shapeSvg(n,pick(COLORS).c)).join(''), answer:k,
      hint:`Cari ${tg.toLowerCase()} saja, bentuk lain dilewati.`, steps:[`Tunjuk setiap ${tg.toLowerCase()}.`,`Ada ${k} ${tg.toLowerCase()}.`]}; }
];
EXA.pola = [
  ()=>{ const L=pick([2,3]), cols=shuffle(COLORS).slice(0,L), items=upto(0,5).map(i=>cols[i%L]), miss=r(1,4), ans=items[miss];
    const opts=shuffle([...cols,...COLORS.filter(c=>!cols.includes(c))]).slice(0,4); if(!opts.includes(ans)) opts[0]=ans;
    return {text:'Warna apa yang hilang?', vis:items.map((c,i)=>i===miss?'<span class="op" aria-hidden="true">?</span>':bigDot(c.c)).join(''),
      choices:shuffle(opts).map(o=>({v:o.n,html:dotSvg(o.c)+o.n})), answer:ans.n,
      hint:`Polanya berulang: ${cols.map(c=>c.n).join(', ')}.`, steps:[`Kelompok yang berulang: ${cols.map(c=>c.n).join(', ')}.`,`Di tempat kosong seharusnya ${ans.n}.`]}; },
  ()=>{ const L=pick([2,3]), sh=shuffle(['Lingkaran','Segitiga','Persegi','Bintang']).slice(0,L), c=pick(COLORS).c, items=upto(0,4).map(i=>sh[i%L]), nx=sh[5%L];
    const opts=[nx,...shuffle(['Lingkaran','Segitiga','Persegi','Bintang'].filter(x=>x!==nx)).slice(0,2)];
    return {text:'Bentuk apa yang datang berikutnya?', vis:items.map(n=>shapeSvg(n,c)).join('')+'<span class="op" aria-hidden="true">?</span>',
      choices:shuffle(opts), answer:nx, hint:`Cari bentuk yang berulang: ${sh.join(', ')}.`, steps:[`Polanya: ${sh.join(', ')}, lalu ulang lagi.`,`Berikutnya ${nx}.`]}; },
  ()=>{ const pat=pick(['AAB','ABB']), [A,Bc]=shuffle(COLORS).slice(0,2), m={A,B:Bc}, items=upto(0,5).map(i=>m[pat[i%3]]), nx=m[pat[6%3]];
    const opts=shuffle([A,Bc,...COLORS.filter(c=>c!==A&&c!==Bc)]).slice(0,4); if(!opts.includes(nx)) opts[0]=nx;
    const grp=pat.split('').map(k=>m[k].n).join(', ');
    return {text:'Warna apa yang datang berikutnya?', vis:items.map(c=>bigDot(c.c)).join('')+'<span class="op" aria-hidden="true">?</span>',
      choices:shuffle(opts).map(o=>({v:o.n,html:dotSvg(o.c)+o.n})), answer:nx.n, hint:`Kelompoknya tiga warna: ${grp}.`, steps:[`Polanya berulang: ${grp}.`,`Kelompok baru dimulai dengan ${nx.n}.`]}; }
];
EXA.jam = [
  ()=>{ const h=r(1,12), nx=h%12+1, pv=h===1?12:h-1, ans=`${h}.30`;
    return {text:'Pukul berapa jam ini?', vis:clockM(h,30), choices:shuffle([ans,`${h}.00`,`${nx}.30`,`${pv}.30`]), answer:ans,
      hint:'Jarum panjang di angka 6 artinya lewat 30 menit. Jarum pendek ada di antara dua angka: pakai angka yang baru dilewati.',
      steps:['Jarum panjang menunjuk 6, artinya 30 menit.',`Jarum pendek sudah lewat angka ${h}.`,`Jadi pukul ${h}.30.`]}; },
  ()=>{ const h=r(1,12), nx=h%12+1;
    return {text:`Sekarang pukul ${h}. Satu jam lagi pukul berapa?`, vis:clock(h), answer:nx, hint:'Satu jam lagi, jarum pendek maju ke angka berikutnya.',
      steps:[`Jarum pendek di angka ${h}.`,`Maju satu angka: ${nx}.`,`Jadi pukul ${nx}.`]}; },
  ()=>{ const a=r(1,8), d=r(1,4);
    return {text:`Kakak bermain dari pukul ${a} sampai pukul ${a+d}. Berapa jam lamanya?`, vis:row(clock(a),op('→'),clock(a+d)), answer:d, unit:'jam',
      hint:'Hitung berapa kali jarum pendek melompat ke angka berikutnya.', steps:[`Dari ${a} ke ${a+d}: ${upto(a,a+d).join(', ')}.`,`Ada ${d} lompatan, jadi ${d} jam.`]}; }
];
EXA.uang = [
  ()=>{ const pay=pick([1000,2000]), price=r(1,pay/100-1)*100;
    return {text:`Kamu membayar Rp${fmt(pay)} untuk permen seharga Rp${fmt(price)}. Berapa rupiah kembaliannya?`, vis:coins(pay===1000?[1000]:[1000,1000]), answer:pay-price, unit:'rupiah',
      hint:'Kembalian = uang yang dibayar − harga.', steps:[`Kembalian = ${fmt(pay)} ${MIN} ${fmt(price)}.`,`= ${fmt(pay-price)} rupiah.`]}; },
  ()=>{ const n=r(1,6);
    return {text:`Berapa koin Rp500 yang dibutuhkan untuk membayar Rp${fmt(500*n)}?`, vis:coins([500]), answer:n,
      hint:'2 koin Rp500 = Rp1.000. Hitung lompat 500-500.', steps:[`Hitung lompat 500: ${upto(1,n).map(i=>fmt(500*i)).join(', ')}.`,`Butuh ${n} koin.`]}; },
  ()=>{ const a=r(1,9)*100, b=r(1,9)*100, [x,y]=shuffle(['pensil','penghapus','permen','stiker']).slice(0,2);
    return {text:`Harga ${x} Rp${fmt(a)} dan ${y} Rp${fmt(b)}. Berapa rupiah yang harus dibayar?`, answer:a+b, unit:'rupiah',
      hint:'Jumlahkan kedua harga.', steps:[`${fmt(a)} + ${fmt(b)} = ${fmt(a+b)}.`]}; }
];

/* ===================== Menengah ===================== */
EXA.t = [
  ()=>{ const a=r(120,480), b=r(105,450);
    return {text:`Perpustakaan punya ${a} buku cerita dan ${b} buku pelajaran. Berapa jumlah semua buku?`, answer:a+b, unit:'buku',
      hint:'Semua buku artinya dijumlahkan.', steps:[`${a} + ${b}.`,`Ratusan: ${a-a%100} + ${b-b%100} = ${a-a%100+b-b%100}; sisanya: ${a%100} + ${b%100} = ${a%100+b%100}.`,`Total ${a+b}.`]}; },
  ()=>{ const s=r(200,900), a=r(50,s-50);
    return {text:`${a} + __ = ${s}`, big:true, answer:s-a, hint:'Bilangan yang hilang = hasil − bilangan yang diketahui.',
      steps:[`__ = ${s} ${MIN} ${a}.`,`= ${s-a}.`,`Cek: ${a} + ${s-a} = ${s}.`]}; },
  ()=>{ const a=r(11,99), b=r(11,99), c=r(11,99);
    return {text:`${a} + ${b} + ${c} = ?`, big:true, answer:a+b+c, hint:'Jumlahkan dua bilangan dulu, lalu tambah yang ketiga.',
      steps:[`${a} + ${b} = ${a+b}.`,`${a+b} + ${c} = ${a+b+c}.`]}; }
];
EXA.k = [
  ()=>{ const x=r(12,95)*1000;
    return {text:`Ibu membawa Rp100.000 lalu berbelanja Rp${fmt(x)}. Berapa rupiah sisa uang Ibu?`, answer:100000-x, unit:'rupiah',
      hint:'Sisa = uang awal − belanja.', steps:[`100.000 ${MIN} ${fmt(x)}.`,`= ${fmt(100000-x)} rupiah.`]}; },
  ()=>{ const a=r(200,900), c=r(10,a-10);
    return {text:`${a} ${MIN} __ = ${c}`, big:true, answer:a-c, hint:'Bilangan yang hilang = bilangan awal − hasil.',
      steps:[`__ = ${a} ${MIN} ${c}.`,`= ${a-c}.`,`Cek: ${a} ${MIN} ${a-c} = ${c}.`]}; },
  ()=>{ const b=r(100,500), a=b+r(15,300);
    return {text:`Kelas A mengumpulkan ${a} botol bekas, kelas B ${b} botol. Berapa botol lebih banyak kelas A?`, answer:a-b, unit:'botol',
      hint:'"Lebih banyak berapa" dicari dengan mengurangkan.', steps:[`${a} ${MIN} ${b} = ${a-b}.`]}; }
];
EXA.x = [
  ()=>{ const a=r(2,9), b=r(3,12);
    return {text:`Ada ${a} kotak. Setiap kotak berisi ${b} kue. Berapa jumlah semua kue?`, vis:grid(a,b), answer:a*b, unit:'kue',
      hint:'Kelompok yang sama banyak dihitung dengan perkalian.', steps:[`${a} kotak × ${b} kue.`,`${a} × ${b} = ${a*b}.`]}; },
  ()=>{ const a=r(2,10), b=r(2,10);
    return {text:`${a} × __ = ${a*b}`, big:true, answer:b, hint:`Cari angka yang jika dikali ${a} hasilnya ${a*b}. Bisa juga ${a*b} ÷ ${a}.`,
      steps:[`__ = ${a*b} ÷ ${a}.`,`= ${b}.`]}; },
  ()=>{ const a=r(2,99), m=pick([10,100]);
    return {text:`${a} × ${m} = ?`, big:true, answer:a*m, hint:'Kali 10: tambah satu nol di belakang. Kali 100: tambah dua nol.',
      steps:[`${m===10?'Satu':'Dua'} nol ditambahkan di belakang ${a}.`,`${a} × ${m} = ${fmt(a*m)}.`]}; },
  ()=>{ const a=r(12,49), b=r(2,9), t=a-a%10, o=a%10;
    return {text:`${a} × ${b} = ?`, big:true, answer:a*b, hint:'Pecah menjadi puluhan dan satuan, kalikan masing-masing.',
      steps:[`${a} = ${t} + ${o}.`,`${t} × ${b} = ${t*b} dan ${o} × ${b} = ${o*b}.`,`${t*b} + ${o*b} = ${a*b}.`]}; }
];
EXA.d = [
  ()=>{ const b=r(2,9), q=r(2,10);
    return {text:`${b*q} permen dibagi sama rata ke ${b} anak. Setiap anak mendapat berapa permen?`, answer:q, unit:'permen',
      hint:'Dibagi sama rata artinya pembagian.', steps:[`${b*q} ÷ ${b}.`,`Karena ${b} × ${q} = ${b*q}, setiap anak dapat ${q}.`]}; },
  ()=>{ const b=r(2,9), q=r(2,9), s=r(1,b-1), n=b*q+s;
    return {text:`${n} ÷ ${b} = ${q} sisa ?`, big:true, answer:s, hint:`Hitung ${b} × ${q} dulu, lalu cari selisihnya dengan ${n}.`,
      steps:[`${b} × ${q} = ${b*q}.`,`${n} ${MIN} ${b*q} = ${s}.`,`Jadi sisanya ${s}.`]}; },
  ()=>{ const b=r(3,8), k=r(3,9);
    return {text:`Ada ${b*k} siswa. Setiap kelompok berisi ${b} siswa. Ada berapa kelompok?`, answer:k, unit:'kelompok',
      hint:'Berapa kali kelompok berisi ' + b + ' cukup untuk semua siswa?', steps:[`${b*k} ÷ ${b} = ${k}.`]}; }
];
EXA.pec = [
  ()=>{ const d=r(2,5), n=r(1,d-1), k=r(2,4);
    return {text:`${n}/${d} = ?/${d*k}`, big:true, vis:row(pie(n,d),op('='),pie(n*k,d*k)), answer:n*k, hint:'Pecahan senilai: kalikan pembilang dan penyebut dengan angka yang sama.',
      steps:[`Penyebut ${d} menjadi ${d*k}, berarti dikali ${k}.`,`Pembilang juga dikali ${k}: ${n} × ${k} = ${n*k}.`]}; },
  ()=>{ const d=pick([2,3,4,5]), n=r(1,d-1), m=r(2,6)*d;
    return {text:`Berapa ${n}/${d} dari ${m}?`, big:true, answer:m/d*n, hint:`Bagi ${m} menjadi ${d} bagian sama besar, lalu ambil ${n} bagian.`,
      steps:[`${m} ÷ ${d} = ${m/d}.`,`${m/d} × ${n} = ${m/d*n}.`]}; },
  ()=>{ const d=r(5,12); let a=r(1,d-1), b=r(1,d-1); while(a===b) b=r(1,d-1); const big=Math.max(a,b);
    return {text:'Pecahan mana yang lebih besar?', vis:row(pie(a,d),pie(b,d)), choices:shuffle([`${a}/${d}`,`${b}/${d}`]), answer:`${big}/${d}`,
      hint:'Penyebutnya sama, jadi bandingkan pembilangnya.', steps:[`Penyebut sama-sama ${d}.`,`${big} lebih besar, jadi ${big}/${d} lebih besar.`]}; },
  ()=>{ const [n0,d0]=pick([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5]]), k=r(2,5);
    return {text:`Sederhanakan: ${n0*k}/${d0*k} = ?/${d0}`, big:true, answer:n0, hint:'Bagi pembilang dan penyebut dengan angka yang sama.',
      steps:[`${d0*k} ÷ ${k} = ${d0}, jadi bagi dengan ${k}.`,`${n0*k} ÷ ${k} = ${n0}.`]}; }
];
EXA.des = [
  ()=>{ const t=r(11,99);
    return {text:`${dec(t)} × 10 = ?`, big:true, answer:t, hint:'Kali 10: koma bergeser satu tempat ke kanan.', steps:[`Geser koma ${dec(t)} satu tempat ke kanan.`,`Hasilnya ${t}.`]}; },
  ()=>{ const n=r(1,9);
    return {text:`${n}/10 = ?`, big:true, dec:true, answer:n/10, hint:'Per sepuluh ditulis dengan satu angka di belakang koma.', steps:[`${n}/10 dibaca ${n} per sepuluh.`,`Ditulis 0,${n}.`]}; },
  ()=>{ let a=r(11,99), b=r(11,99); while(a===b) b=r(11,99); const mx=Math.max(a,b);
    return {text:'Mana yang lebih besar?', big:true, choices:shuffle([dec(a),dec(b)]), answer:dec(mx), hint:'Bandingkan angka di depan koma dulu, lalu angka di belakang koma.',
      steps:[`Bandingkan ${dec(a)} dan ${dec(b)}.`,`${dec(mx)} lebih besar.`]}; },
  ()=>{ const p=r(15,95)*100, q=r(15,95)*100, s=p+q, L=x=>String(x/1000).replace('.',',');
    return {text:`Botol A berisi ${L(p)} liter dan botol B ${L(q)} liter. Berapa liter jumlahnya?`,
      dec:true, answer:s/1000, unit:'liter', hint:'Sejajarkan koma, lalu jumlahkan.', steps:[`${L(p)} + ${L(q)}.`,`= ${L(s)} liter.`]}; }
];
EXA.kpk = [
  ()=>{ let a=pick([2,3,4,5,6,8,10]), b=pick([2,3,4,5,6,8,10]); while(a===b) b=pick([3,4,6,9,12]); const l=lcm(a,b);
    return {text:`Lampu merah menyala setiap ${a} detik dan lampu hijau setiap ${b} detik. Keduanya menyala bersama pada detik 0. Setelah berapa detik keduanya menyala bersama lagi?`, answer:l, unit:'detik',
      hint:'"Bersama lagi" dicari dengan KPK.', steps:[`Kelipatan ${a}: ${upto(1,l/a).map(i=>i*a).join(', ')}.`,`Kelipatan ${b}: ${upto(1,l/b).map(i=>i*b).join(', ')}.`,`KPK = ${l}.`]}; },
  ()=>{ const g=r(2,6), [m1,m2]=pick([[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7]]), a=g*m1, b=g*m2;
    return {text:`Ada ${a} apel dan ${b} jeruk. Semua dimasukkan ke kantong dengan isi sama tanpa sisa. Paling banyak ada berapa kantong?`, answer:gcd(a,b), unit:'kantong',
      hint:'"Paling banyak, dibagi sama tanpa sisa" dicari dengan FPB.', steps:[`Faktor ${a}: ${divisors(a).join(', ')}.`,`Faktor ${b}: ${divisors(b).join(', ')}.`,`FPB = ${gcd(a,b)}.`]}; }
];
EXA.luas = [
  ()=>{ const s=r(2,12);
    return {text:`Persegi ini sisinya ${s} cm. Berapa luasnya?`, vis:rect(s,s), answer:s*s, unit:'cm²', hint:'Luas persegi = sisi × sisi.', steps:['Luas = sisi × sisi.',`${s} × ${s} = ${s*s}.`]}; },
  ()=>{ const w=r(2,12), h=r(2,12);
    return {text:`Luas persegi panjang ${w*h} cm² dan panjangnya ${w} cm. Berapa lebarnya?`, answer:h, unit:'cm', hint:'Lebar = luas ÷ panjang.', steps:['Lebar = luas ÷ panjang.',`${w*h} ÷ ${w} = ${h}.`]}; },
  ()=>{ const s=r(2,25);
    return {text:`Sebuah persegi sisinya ${s} cm. Berapa kelilingnya?`, answer:4*s, unit:'cm', hint:'Persegi punya 4 sisi sama panjang.', steps:['Keliling = 4 × sisi.',`4 × ${s} = ${4*s}.`]}; },
  ()=>{ const a=r(2,10)*2, t=r(2,10);
    return {text:`Segitiga alasnya ${a} cm dan tingginya ${t} cm. Berapa luasnya?`, answer:a*t/2, unit:'cm²', hint:'Luas segitiga = alas × tinggi ÷ 2.', steps:[`${a} × ${t} = ${a*t}.`,`${a*t} ÷ 2 = ${a*t/2}.`]}; }
];
EXA.waktu = [
  ()=>{ const j=r(1,4), m=pick([10,15,20,30,45]);
    return {text:`${j} jam ${m} menit = ? menit`, big:true, answer:60*j+m, unit:'menit', hint:'1 jam = 60 menit.', steps:[`${j} jam = ${j} × 60 = ${60*j} menit.`,`${60*j} + ${m} = ${60*j+m} menit.`]}; },
  ()=>{ const j=r(2,5);
    return {text:`${60*j} menit = ? jam`, big:true, answer:j, unit:'jam', hint:'Bagi dengan 60.', steps:[`${60*j} ÷ 60 = ${j}.`]}; },
  ()=>{ const s=r(7,15)*60+pick([0,15,30]), d=pick([30,45,75,90,105]), e=s+d, ans=hhmm(e);
    const opts=new Set([ans,hhmm(e+15),hhmm(e-15),hhmm(e+60)]);
    return {text:`Les dimulai pukul ${hhmm(s)} dan berlangsung ${d} menit. Pukul berapa les selesai?`, vis:clockM(Math.floor(s/60),s%60,130), choices:shuffle([...opts]), answer:ans,
      hint:'Tambahkan menitnya. Setiap 60 menit menjadi 1 jam.', steps:[`${d} menit = ${Math.floor(d/60)} jam ${d%60} menit.`,`${hhmm(s)} + ${d} menit = ${ans}.`]}; },
  ()=>{ const w=r(1,5), h=r(1,6);
    return {text:`${w} minggu ${h} hari = ? hari`, big:true, answer:7*w+h, unit:'hari', hint:'1 minggu = 7 hari.', steps:[`${w} × 7 = ${7*w}.`,`${7*w} + ${h} = ${7*w+h}.`]}; }
];
EXA.bulat = [
  ()=>{ const n=r(1001,99999), ans=Math.round(n/1000)*1000, dg=Math.floor((n%1000)/100);
    return {text:`Bulatkan ${fmt(n)} ke ribuan terdekat.`, answer:ans, hint:'Lihat angka ratusan. 5 atau lebih naik, kurang dari 5 turun.',
      steps:[`Angka ratusannya ${dg}.`, dg>=5?'5 atau lebih, jadi dibulatkan ke atas.':'Kurang dari 5, jadi dibulatkan ke bawah.',`Hasilnya ${fmt(ans)}.`]}; },
  ()=>{ let a=r(11,98), b=r(11,98); if(a%10===0) a++; if(b%10===0) b++; const ra=Math.round(a/10)*10, rb=Math.round(b/10)*10;
    return {text:`Perkirakan ${a} + ${b} dengan membulatkan tiap bilangan ke puluhan terdekat.`, answer:ra+rb, hint:'Bulatkan dulu masing-masing, baru dijumlahkan.',
      steps:[`${a} ≈ ${ra} dan ${b} ≈ ${rb}.`,`${ra} + ${rb} = ${ra+rb}.`]}; }
];
EXA.rata = [
  ()=>{ let m,v,x; do{ m=r(5,20); v=[r(2,30),r(2,30),r(2,30)]; x=4*m-v.reduce((a,b)=>a+b,0); }while(x<1||x>40);
    return {text:`Rata-rata 4 bilangan adalah ${m}. Tiga bilangan itu ${v.join(', ')}. Berapa bilangan keempat?`, answer:x,
      hint:'Jumlah semua = rata-rata × banyak data.', steps:[`Jumlah semua = ${m} × 4 = ${4*m}.`,`Jumlah tiga bilangan = ${v.join(' + ')} = ${4*m-x}.`,`Bilangan keempat = ${4*m} ${MIN} ${4*m-x} = ${x}.`]}; },
  ()=>{ const n=r(3,6), m=r(60,90);
    return {text:`Rata-rata nilai ${n} anak adalah ${m}. Berapa jumlah semua nilai mereka?`, answer:n*m, hint:'Jumlah = rata-rata × banyak anak.', steps:[`${m} × ${n} = ${n*m}.`]}; },
  ()=>{ let v; do{ v=[r(2,9),r(2,9),r(2,9)].map(x=>x*1000); }while(v.reduce((a,b)=>a+b,0)%3000);
    const s=v.reduce((a,b)=>a+b,0);
    return {text:`Uang jajan Dodi 3 hari: Rp${v.map(fmt).join(', Rp')}. Berapa rupiah rata-ratanya per hari?`, answer:s/3, unit:'rupiah', hint:'Jumlahkan, lalu bagi 3.',
      steps:[`${v.map(fmt).join(' + ')} = ${fmt(s)}.`,`${fmt(s)} ÷ 3 = ${fmt(s/3)}.`]}; }
];
EXA.campur = [
  ()=>{ const c=r(2,6), q=r(2,9), a=r(1,c*q-1), b=c*q-a;
    return {text:`(${a} + ${b}) ÷ ${c} = ?`, big:true, answer:q, hint:'Kurung dulu, baru dibagi.', steps:[`Kurung: ${a} + ${b} = ${c*q}.`,`${c*q} ÷ ${c} = ${q}.`]}; },
  ()=>{ const a=r(2,9), b=r(5,15), c=r(1,b-1);
    return {text:`${a} × (${b} ${MIN} ${c}) = ?`, big:true, answer:a*(b-c), hint:'Kerjakan yang di dalam kurung lebih dulu.', steps:[`Kurung: ${b} ${MIN} ${c} = ${b-c}.`,`${a} × ${b-c} = ${a*(b-c)}.`]}; },
  ()=>{ const a=r(2,20), b=r(2,9), c=r(2,9), d=r(1,a+b*c-1);
    return {text:`${a} + ${b} × ${c} ${MIN} ${d} = ?`, big:true, answer:a+b*c-d, hint:'Kali dulu, lalu tambah dan kurang dari kiri ke kanan.',
      steps:[`Kali: ${b} × ${c} = ${b*c}.`,`${a} + ${b*c} = ${a+b*c}.`,`${a+b*c} ${MIN} ${d} = ${a+b*c-d}.`]}; }
];
EXA.neg = [
  ()=>{ const t0=r(-9,-1), up=r(2,12), t1=t0+up;
    return {text:`Suhu pagi ${neg(t0)}°C. Siang hari suhu naik ${up} derajat. Berapa suhu siang?`, neg:true, vis:numline(t0), answer:t1, unit:'°C',
      hint:'Naik artinya bergeser ke kanan pada garis bilangan.', steps:[`Mulai dari ${neg(t0)}.`,`Geser ${up} langkah ke kanan.`,`Sampai di ${neg(t1)}.`]}; },
  ()=>{ const t0=r(-3,8), dn=r(4,12), t1=t0-dn;
    return {text:`Suhu di puncak gunung ${neg(t0)}°C. Malam hari turun ${dn} derajat. Berapa suhu malam?`, neg:true, vis:numline(t0), answer:t1, unit:'°C',
      hint:'Turun artinya bergeser ke kiri.', steps:[`Mulai dari ${neg(t0)}.`,`Geser ${dn} langkah ke kiri.`,`Sampai di ${neg(t1)}.`]}; },
  ()=>{ let a=r(-15,5), b=r(-15,5); while(a===b) b=r(-15,5); const lo=Math.min(a,b);
    return {text:'Mana yang lebih kecil?', big:true, choices:shuffle([a,b]).map(v=>({v:String(v),html:neg(v)})), answer:String(lo),
      hint:'Pada garis bilangan, yang lebih kiri lebih kecil.', steps:[`${neg(lo)} ada di sebelah kiri ${neg(Math.max(a,b))}.`,`Jadi ${neg(lo)} lebih kecil.`]}; },
  ()=>{ const a=r(-5,9), b=r(1,9);
    return {text:`${neg(a)} ${MIN} (${MIN}${b}) = ?`, big:true, neg:true, vis:numline(a), answer:a+b, hint:'Mengurangi bilangan negatif sama dengan menambah.',
      steps:[`${neg(a)} ${MIN} (${MIN}${b}) = ${neg(a)} + ${b}.`,`= ${neg(a+b)}.`]}; }
];

/* ===================== Lanjut ===================== */
EXA.pers = [
  ()=>{ const pr=pick([20000,40000,50000,80000,100000,150000,200000]), p=pick([10,20,25,30,50]), cut=pr*p/100;
    return {text:`Sepatu seharga Rp${fmt(pr)} didiskon ${p}%. Berapa rupiah harga setelah diskon?`, vis:bar100(100-p), answer:pr-cut, unit:'rupiah',
      hint:'Hitung potongannya dulu, lalu kurangkan dari harga awal.', steps:[`Potongan = ${p}% × ${fmt(pr)} = ${fmt(cut)}.`,`${fmt(pr)} ${MIN} ${fmt(cut)} = ${fmt(pr-cut)}.`]}; },
  ()=>{ let tot,p,part; do{ tot=pick([20,25,40,50,80,200]); p=pick([10,20,25,40,50,60,75,80]); part=tot*p/100; }while(!Number.isInteger(part));
    return {text:`${part} dari ${tot} siswa suka matematika. Berapa persen?`, answer:p, unit:'%', hint:'Persen = bagian ÷ total × 100.',
      steps:[`${part}/${tot} × 100.`,`= ${p}%.`]}; },
  ()=>{ const b=pick([100,200,400,500,800]), p=pick([5,10,20,25,50]);
    return {text:`Tabungan Rp${fmt(b*1000)} bertambah ${p}%. Berapa rupiah sekarang?`, answer:b*1000*(100+p)/100, unit:'rupiah',
      hint:'Bertambah p% artinya menjadi (100 + p)%.', steps:[`Tambahan = ${p}% × ${fmt(b*1000)} = ${fmt(b*10*p)}.`,`${fmt(b*1000)} + ${fmt(b*10*p)} = ${fmt(b*1000*(100+p)/100)}.`]}; }
];
EXA.alj = [
  ()=>{ const a=r(2,30), b=r(2,40);
    return {text:`x ${MIN} ${a} = ${b}`, big:true, ask:'x = ?', answer:a+b, hint:`Tambahkan ${a} di kedua sisi.`, steps:[`x = ${b} + ${a}`,`x = ${a+b}`]}; },
  ()=>{ const a=r(2,9), b=r(2,12);
    return {text:`x ÷ ${a} = ${b}`, big:true, ask:'x = ?', answer:a*b, hint:`Kalikan kedua sisi dengan ${a}.`, steps:[`x = ${b} × ${a}`,`x = ${a*b}`]}; },
  ()=>{ const a=r(2,6), x=r(1,10), b=r(1,8);
    return {text:`${a}(x + ${b}) = ${a*(x+b)}`, big:true, ask:'x = ?', answer:x, hint:`Bagi kedua sisi dengan ${a} dulu.`, steps:[`x + ${b} = ${a*(x+b)} ÷ ${a} = ${x+b}`,`x = ${x+b} ${MIN} ${b} = ${x}`]}; },
  ()=>{ const x=r(2,9), a=r(2,7), b=r(1,15);
    return {text:`Jika x = ${x}, berapa nilai ${a}x + ${b}?`, big:true, answer:a*x+b, hint:'Ganti x dengan angkanya, lalu hitung.', steps:[`${a} × ${x} + ${b}`,`= ${a*x} + ${b} = ${a*x+b}`]}; },
  ()=>{ const x=r(1,10), a=r(3,8), c=r(1,a-1), b=r(1,20), d=(a-c)*x+b;
    return {text:`${coef(a)} + ${b} = ${coef(c)} + ${d}`, big:true, ask:'x = ?', answer:x, hint:'Kumpulkan x di kiri dan angka di kanan.',
      steps:[`${coef(a)} ${MIN} ${coef(c)} = ${d} ${MIN} ${b}`,`${coef(a-c)} = ${d-b}`,`x = ${x}`]}; }
];
EXA.pang = [
  ()=>{ const n=r(3,10); return {text:`2${SUP(n)} = ?`, big:true, answer:2**n, hint:`Kalikan 2 sebanyak ${n} kali, atau gandakan terus.`, steps:[`${upto(1,n).map(i=>2**i).join(', ')}.`,`2${SUP(n)} = ${2**n}.`]}; },
  ()=>{ const b=pick([2,3,5,10]), m=r(2,6), n=r(2,6);
    return {text:`${b}${SUP(m)} × ${b}${SUP(n)} = ${b}ⁿ`, big:true, ask:'n = ?', answer:m+n, hint:'Bilangan pokok sama dikali: pangkatnya dijumlahkan.', steps:[`${m} + ${n} = ${m+n}.`,`Jadi ${b}${SUP(m+n)}.`]}; },
  ()=>{ const b=pick([2,3,5,10]), n=r(2,5), m=n+r(1,5);
    return {text:`${b}${SUP(m)} ÷ ${b}${SUP(n)} = ${b}ⁿ`, big:true, ask:'n = ?', answer:m-n, hint:'Bilangan pokok sama dibagi: pangkatnya dikurangkan.', steps:[`${m} ${MIN} ${n} = ${m-n}.`,`Jadi ${b}${SUP(m-n)}.`]}; },
  ()=>{ const n=r(2,6); return {text:`10${SUP(n)} = ?`, big:true, answer:10**n, hint:`Angka 1 diikuti ${n} nol.`, steps:[`10${SUP(n)} = 1 diikuti ${n} nol = ${fmt(10**n)}.`]}; },
  ()=>{ const n=r(2,6); return {text:`∛${n**3} = ?`, big:true, answer:n, hint:`Cari angka yang dikali dirinya 3 kali hasilnya ${n**3}.`, steps:[`${n} × ${n} × ${n} = ${n**3}.`,`Jadi ∛${n**3} = ${n}.`]}; }
];
EXA.ras = [
  ()=>{ const s=pick([100000,200000,500000]), cm=r(2,9), km=cm*s/100000;
    return {text:`Skala peta 1 : ${fmt(s)}. Jarak dua kota di peta ${cm} cm. Berapa km jarak sebenarnya?`, answer:km, unit:'km',
      hint:'Jarak sebenarnya = jarak peta × skala. 1 km = 100.000 cm.', steps:[`${cm} × ${fmt(s)} = ${fmt(cm*s)} cm.`,`${fmt(cm*s)} cm = ${km} km.`]}; },
  ()=>{ const v=pick([40,50,60,80]), t=r(2,5);
    return {text:`Jarak ${v*t} km ditempuh dengan kecepatan ${v} km/jam. Berapa jam waktunya?`, answer:t, unit:'jam', hint:'Waktu = jarak ÷ kecepatan.', steps:[`${v*t} ÷ ${v} = ${t}.`]}; },
  ()=>{ const v=pick([4,5,15,40,60]), t=r(2,6);
    return {text:`Sepeda motor melaju ${v} km/jam selama ${t} jam. Berapa km jarak yang ditempuh?`, answer:v*t, unit:'km', hint:'Jarak = kecepatan × waktu.', steps:[`${v} × ${t} = ${v*t}.`]}; },
  ()=>{ const a=r(2,4), k=pick([25,50,75,100]), b=r(5,10);
    return {text:`Untuk ${a} porsi kue dibutuhkan ${a*k} gram gula. Berapa gram gula untuk ${b} porsi?`, answer:b*k, unit:'gram', hint:'Cari kebutuhan 1 porsi dulu.', steps:[`1 porsi: ${a*k} ÷ ${a} = ${k} gram.`,`${b} porsi: ${k} × ${b} = ${b*k} gram.`]}; }
];
const TRIPLES = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[12,16,20]];
EXA.pyt = [
  ()=>{ const [a,b,c]=pick(TRIPLES);
    return {text:`Tangga sepanjang ${c} m bersandar di dinding. Kaki tangga berjarak ${a} m dari dinding. Berapa m tinggi ujung tangga?`, answer:b, unit:'m',
      hint:'Tangga adalah sisi miring. Tinggi² = tangga² − jarak².', steps:[`${c}² ${MIN} ${a}² = ${c*c} ${MIN} ${a*a} = ${b*b}.`,`√${b*b} = ${b}.`]}; },
  ()=>{ const [a,b,c0]=pick(TRIPLES), yes=Math.random()<.5, c=yes?c0:c0+1, lhs=a*a+b*b;
    return {text:`Apakah segitiga dengan sisi ${a}, ${b}, dan ${c} adalah segitiga siku-siku?`, choices:['Ya','Tidak'], answer:yes?'Ya':'Tidak',
      hint:'Cek apakah a² + b² = c² (c sisi terpanjang).', steps:[`${a}² + ${b}² = ${lhs}.`,`${c}² = ${c*c}.`, yes?'Sama, jadi siku-siku.':'Tidak sama, jadi bukan siku-siku.']}; },
  ()=>{ const [a,b,c]=pick(TRIPLES);
    return {text:`Layar televisi berukuran ${b} × ${a} inci. Berapa inci panjang diagonalnya?`, vis:rect(b,a,'in'), answer:c, unit:'inci',
      hint:'Diagonal persegi panjang adalah sisi miring segitiga siku-siku.', steps:[`d² = ${b}² + ${a}² = ${c*c}.`,`d = ${c}.`]}; }
];
EXA.ling = [
  ()=>{ const rad=r(2,30); return {text:`Jari-jari lingkaran ${rad} cm. Berapa diameternya?`, vis:circle(rad), answer:2*rad, unit:'cm', hint:'Diameter = 2 × jari-jari.', steps:[`2 × ${rad} = ${2*rad}.`]}; },
  ()=>{ const d=r(1,9)*10, k=Math.round(314*d)/100;
    return {text:`Diameter lingkaran ${d} cm. Gunakan π = 3,14. Berapa kelilingnya?`, dec:true, answer:k, unit:'cm', hint:'Keliling = π × diameter.', steps:[`3,14 × ${d}.`,`= ${String(k).replace('.',',')}.`]}; },
  ()=>{ const k=r(1,4); return {text:`Keliling lingkaran ${44*k} cm. Gunakan π = 22/7. Berapa jari-jarinya?`, answer:7*k, unit:'cm', hint:'Keliling = 2 × π × r, jadi r = keliling ÷ (2 × 22/7).', steps:[`2 × 22/7 = 44/7.`,`r = ${44*k} × 7/44 = ${7*k}.`]}; },
  ()=>{ const k=r(1,3), rad=7*k; return {text:`Berapa luas setengah lingkaran berjari-jari ${rad} cm? (π = 22/7)`, answer:77*k*k, unit:'cm²', hint:'Hitung luas lingkaran penuh, lalu bagi 2.', steps:[`Luas penuh = 22/7 × ${rad} × ${rad} = ${154*k*k}.`,`Setengahnya = ${77*k*k}.`]}; }
];
EXA.bar = [
  ()=>{ const b=r(2,9), a=r(4*b+1,4*b+40);
    return {text:`${a}, ${a-b}, ${a-2*b}, ${a-3*b}, ... Berapa suku berikutnya?`, big:true, answer:a-4*b, hint:'Cari selisih tiap suku.', steps:[`Setiap suku berkurang ${b}.`,`${a-3*b} ${MIN} ${b} = ${a-4*b}.`]}; },
  ()=>{ const n=r(5,30); return {text:`1 + 2 + 3 + ... + ${n} = ?`, big:true, answer:n*(n+1)/2, hint:'Cara Gauss: n × (n + 1) ÷ 2.', steps:[`${n} × ${n+1} = ${n*(n+1)}.`,`${n*(n+1)} ÷ 2 = ${n*(n+1)/2}.`]}; },
  ()=>{ const a=r(1,10), b=r(2,6), n=r(6,20), v=a+(n-1)*b;
    return {text:`Pada barisan ${a}, ${a+b}, ${a+2*b}, ..., suku ke berapa yang bernilai ${v}?`, answer:n, hint:'Un = a + (n − 1) × b. Cari n.', steps:[`${v} = ${a} + (n ${MIN} 1) × ${b}.`,`n ${MIN} 1 = ${(v-a)/b}, jadi n = ${n}.`]}; },
  ()=>{ const a=r(1,10), b=r(1,5), n=r(5,12), s=n*(2*a+(n-1)*b)/2;
    return {text:`Berapa jumlah ${n} suku pertama barisan ${a}, ${a+b}, ${a+2*b}, ...?`, answer:s, hint:'Sn = n/2 × (2a + (n − 1)b).', steps:[`Sn = ${n}/2 × (2 × ${a} + ${n-1} × ${b}).`,`= ${n}/2 × ${2*a+(n-1)*b} = ${s}.`]}; }
];
EXA.pel = [
  ()=>{ const k=r(1,5), ev=pick([['angka genap',3,'2, 4, 6'],['angka ganjil',3,'1, 3, 5'],['angka prima',3,'2, 3, 5'],['faktor dari 6',4,'1, 2, 3, 6'],[`angka lebih dari ${k}`,6-k,upto(k+1,6).join(', ')]]);
    return {text:`Sebuah dadu dilempar. Peluang muncul ${ev[0]} adalah ?/6. Berapa pembilangnya?`, answer:ev[1], hint:'Hitung hasil yang cocok dari 1 sampai 6.', steps:[`Hasil yang cocok: ${ev[2]}.`,`Ada ${ev[1]}, jadi peluangnya ${ev[1]}/6.`]}; },
  ()=>{ const ev=pick([['dua-duanya gambar',1,'GG'],['satu gambar dan satu angka',2,'GA, AG'],['paling sedikit satu gambar',3,'GG, GA, AG']]);
    return {text:`Dua koin dilempar bersamaan. Peluang ${ev[0]} = ?/4. Berapa pembilangnya?`, answer:ev[1], hint:'Semua kemungkinan: GG, GA, AG, AA.', steps:['Ruang sampel: GG, GA, AG, AA (4).',`Yang cocok: ${ev[2]} (${ev[1]}).`]}; },
  ()=>{ const n=6*r(5,30), k=r(1,6);
    return {text:`Dadu dilempar ${n} kali. Berapa frekuensi harapan muncul angka ${k}?`, answer:n/6, unit:'kali', hint:'Frekuensi harapan = peluang × banyak percobaan.', steps:[`Peluang angka ${k} = 1/6.`,`1/6 × ${n} = ${n/6}.`]}; },
  ()=>{ const b=pick([5,8,10,12]), a=r(1,b-1);
    return {text:`Peluang hujan besok ${a}/${b}. Peluang tidak hujan = ?/${b}. Berapa pembilangnya?`, answer:b-a, hint:'Peluang tidak terjadi = 1 − peluang terjadi.', steps:[`1 ${MIN} ${a}/${b} = ${b-a}/${b}.`]}; }
];
EXA.stat = [
  ()=>{ const d=Array.from({length:6},()=>r(2,40)), mx=Math.max(...d), mn=Math.min(...d);
    return {text:`Jangkauan dari data ${d.join(', ')} adalah ...`, big:true, answer:mx-mn, hint:'Jangkauan = nilai terbesar − nilai terkecil.', steps:[`Terbesar ${mx}, terkecil ${mn}.`,`${mx} ${MIN} ${mn} = ${mx-mn}.`]}; },
  ()=>{ let s; do{ const set=new Set(); while(set.size<6) set.add(r(2,40)); s=[...set].sort((x,y)=>x-y); }while((s[2]+s[3])%2);
    const med=(s[2]+s[3])/2;
    return {text:`Median dari data ${shuffle(s).join(', ')} adalah ...`, big:true, answer:med, hint:'Data genap: median = rata-rata dua nilai tengah.', steps:[`Urutkan: ${s.join(', ')}.`,`Dua nilai tengah: ${s[2]} dan ${s[3]}.`,`(${s[2]} + ${s[3]}) ÷ 2 = ${med}.`]}; },
  ()=>{ let d; do{ d=Array.from({length:4},()=>r(50,100)); }while(d.reduce((a,b)=>a+b,0)%4); const s=d.reduce((a,b)=>a+b,0);
    return {text:`Nilai ulangan Gita: ${d.join(', ')}. Berapa rata-ratanya?`, answer:s/4, hint:'Jumlahkan, lalu bagi banyak data.', steps:[`${d.join(' + ')} = ${s}.`,`${s} ÷ 4 = ${s/4}.`]}; }
];
EXA.kuad = [
  ()=>{ const p=r(1,9), q=r(1,9), b=p-q; if(b===0) return EXA.kuad[0]();
    return {text:`x²${term(b,'x')} ${MIN} ${p*q} = 0`, big:true, ask:'akar positif = ?', answer:q, hint:`Cari dua bilangan: hasil kali ${MIN}${p*q}, jumlah ${neg(b)}.`,
      steps:[`Dua bilangan itu ${p} dan ${MIN}${q}.`,`(x + ${p})(x ${MIN} ${q}) = 0, jadi x = ${MIN}${p} atau x = ${q}.`,`Akar positifnya ${q}.`]}; },
  ()=>{ const p=r(1,9), q=r(p+1,12);
    return {text:`x² ${MIN} ${p+q}x + ${p*q} = 0`, big:true, ask:'x₁ + x₂ = ?', answer:p+q, hint:'Untuk x² + bx + c = 0, jumlah akar = −b.', steps:[`b = ${MIN}${p+q}.`,`x₁ + x₂ = ${p+q}.`]}; },
  ()=>{ const a=r(1,3), b=r(-5,5), c=r(-9,9), x=r(-3,4), v=a*x*x+b*x+c;
    return {text:`f(x) = ${coef(a,'x²')}${term(b,'x')}${term(c)}. Berapa f(${neg(x)})?`, big:true, neg:true, answer:v, hint:'Ganti x dengan angkanya. Hati-hati dengan tanda negatif.',
      steps:[`f(${neg(x)}) = ${a} × (${neg(x)})² + ${b<0?`(${neg(b)})`:b} × (${neg(x)}) + ${c<0?`(${neg(c)})`:c}`,`= ${a*x*x} + ${b<0||x<0?`(${neg(b*x)})`:b*x} + ${c<0?`(${neg(c)})`:c} = ${neg(v)}`]}; },
  ()=>{ const n=r(2,15); return {text:`x² = ${n*n}`, big:true, ask:'x positif = ?', answer:n, hint:'Cari akar kuadratnya.', steps:[`${n} × ${n} = ${n*n}.`,`x = ${n}.`]}; }
];
EXA.log = [
  ()=>{ const b=pick([2,3]), m=r(1,4), n=r(1,3);
    return {text:`log${LOGSUB[b]} ${b**m} + log${LOGSUB[b]} ${b**n} = ?`, big:true, answer:m+n, hint:'Hitung masing-masing logaritma, lalu jumlahkan.', steps:[`log${LOGSUB[b]} ${b**m} = ${m}.`,`log${LOGSUB[b]} ${b**n} = ${n}.`,`${m} + ${n} = ${m+n}.`]}; },
  ()=>{ const b=pick([2,3,5]), n=b===2?r(2,7):r(2,4);
    return {text:`${b}ˣ = ${b**n}`, big:true, ask:'x = ?', answer:n, hint:`Kalikan ${b} terus sampai mendapat ${b**n}.`, steps:[`${upto(1,n).map(i=>b**i).join(', ')}.`,`x = ${n}.`]}; },
  ()=>{ const b=pick([2,3,5,10]), one=Math.random()<.5;
    return {text:`log${LOGSUB[b]} ${one?1:b} = ?`, big:true, answer:one?0:1, hint: one?'Bilangan apa pun pangkat 0 hasilnya 1.':'Bilangan pangkat 1 adalah dirinya sendiri.', steps:[one?`${b}⁰ = 1, jadi hasilnya 0.`:`${b}¹ = ${b}, jadi hasilnya 1.`]}; },
  ()=>{ const b=pick([2,3,10]), n=r(1,3), m=n+r(1,3);
    return {text:`log${LOGSUB[b]} ${b**m} ${MIN} log${LOGSUB[b]} ${b**n} = ?`, big:true, answer:m-n, hint:'Hitung masing-masing, lalu kurangkan.', steps:[`${m} ${MIN} ${n} = ${m-n}.`]}; }
];
EXA.trig = [
  ()=>{ const [a,b,c]=pick(TRIPLES);
    return {text:`Segitiga siku-siku: sisi depan sudut A = ${a}, sisi samping = ${b}, sisi miring = ${c}. sin A = ?/${c}`, answer:a, hint:'sin = depan / miring.', steps:[`sin A = depan/miring = ${a}/${c}.`]}; },
  ()=>{ const [a,b,c]=pick(TRIPLES);
    return {text:`Jika sin A = ${a}/${c} dan A sudut lancip, cos A = ?/${c}`, answer:b, hint:'Gambar segitiga: depan dan miring diketahui, cari samping dengan Pythagoras.', steps:[`Samping = √(${c}² ${MIN} ${a}²) = √${b*b} = ${b}.`,`cos A = samping/miring = ${b}/${c}.`]}; },
  ()=>{ const [a,b]=pick(TRIPLES);
    return {text:`Segitiga siku-siku: sisi depan sudut A = ${a}, sisi samping = ${b}. tan A = ${a}/?`, answer:b, hint:'tan = depan / samping.', steps:[`tan A = ${a}/${b}.`]}; },
  ()=>{ const I=[['sin 150°','1/2','30','II','sin positif'],['cos 120°','−1/2','60','II','cos negatif'],['sin 120°','½√3','60','II','sin positif'],['cos 150°','−½√3','30','II','cos negatif'],['tan 135°','−1','45','II','tan negatif'],['sin 210°','−1/2','30','III','sin negatif']];
    const [q,a,ref,quad,sg]=pick(I), pool=['1/2','−1/2','½√3','−½√3','1','−1'], ch=shuffle([a,...shuffle(pool.filter(x=>x!==a)).slice(0,3)]);
    return {text:`${q} = ?`, big:true, choices:ch, answer:a, hint:'Pakai sudut acuan, lalu tentukan tandanya dari kuadran.',
      steps:[`Sudut acuan ${ref}°.`,`Di kuadran ${quad}, ${sg}.`,`Jadi ${q} = ${a}.`]}; }
];

/* Nama/keterangan topik yang kini mencakup bentuk soal lebih banyak */
const DESC_UPDATE = {banding:'Besar, kecil, tanda > dan <', bentuk:'Nama, sisi, sudut, menghitung', pola:'Warna dan bentuk berulang', jam:'Jam tepat, setengah, lama waktu', uang:'Jumlah, kembalian, koin'};

/* Campur: soal asli dan variasi punya peluang sama untuk muncul */
LEVELS.forEach(l=>l.topics.forEach(t=>{
  if(DESC_UPDATE[t.id]) t.desc=DESC_UPDATE[t.id];
  const ex=EXA[t.id]; if(!ex||!ex.length) return;
  const forms=[t.gen,...ex]; t.gen=()=>forms[Math.floor(Math.random()*forms.length)]();
}));
