/* Maskot per usia dan kalimat sapaannya. */
/* ---------- maskot ---------- */
function mascot(level, mood, size){
  const eyeX = mood==='think' ? 3 : 0, eyeY = mood==='think' ? -2 : 0;
  let body;
  if(level==='kecil'){
    const mouth = {happy:'<path d="M44 76 Q60 100 76 76 Z" fill="#16264a"/>',hi:'<path d="M46 78 Q60 92 74 78" stroke="#16264a" stroke-width="4" fill="none" stroke-linecap="round"/>',think:'<circle cx="62" cy="84" r="5" fill="none" stroke="#16264a" stroke-width="3.5"/>',oops:'<path d="M47 88 Q60 78 73 88" stroke="#16264a" stroke-width="4" fill="none" stroke-linecap="round"/>'}[mood]||'';
    body=`<ellipse cx="60" cy="110" rx="30" ry="6" fill="rgba(0,0,0,.14)"/><line x1="60" y1="20" x2="60" y2="34" stroke="#16264a" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="15" r="7" fill="#ffc61a" stroke="#16264a" stroke-width="2.5"/><circle cx="60" cy="68" r="44" fill="#e8590c"/><circle cx="44" cy="58" r="11" fill="#fff"/><circle cx="76" cy="58" r="11" fill="#fff"/><circle cx="${44+eyeX}" cy="${58+eyeY}" r="5" fill="#16264a"/><circle cx="${76+eyeX}" cy="${58+eyeY}" r="5" fill="#16264a"/><circle cx="33" cy="76" r="6" fill="#ff9db8"/><circle cx="87" cy="76" r="6" fill="#ff9db8"/>${mouth}`;
  } else if(level==='sedang'){
    const mouth = {happy:'<path d="M42 78 Q60 98 78 78 Z" fill="#16264a"/>',hi:'<path d="M44 80 Q60 92 76 80" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',think:'<line x1="48" y1="84" x2="72" y2="84" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',oops:'<path d="M46 88 Q60 78 74 88" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'}[mood]||'';
    body=`<ellipse cx="60" cy="110" rx="30" ry="6" fill="rgba(0,0,0,.14)"/><line x1="60" y1="14" x2="60" y2="30" stroke="#16264a" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="12" r="6" fill="#e8590c" stroke="#16264a" stroke-width="2.5"/><rect x="18" y="30" width="84" height="72" rx="22" fill="#6a4cf5"/><rect x="8" y="56" width="10" height="22" rx="5" fill="#6a4cf5"/><rect x="102" y="56" width="10" height="22" rx="5" fill="#6a4cf5"/><circle cx="43" cy="58" r="10" fill="#fff"/><circle cx="77" cy="58" r="10" fill="#fff"/><circle cx="${43+eyeX}" cy="${58+eyeY}" r="5" fill="#16264a"/><circle cx="${77+eyeX}" cy="${58+eyeY}" r="5" fill="#16264a"/>${mouth}`;
  } else {
    const glyph = mood==='oops' ? '?' : mood==='happy' ? '✓' : 'π';
    body=`<circle cx="60" cy="60" r="46" fill="#3b4fd8"/><circle cx="60" cy="60" r="38" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2"/><text x="60" y="76" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700" font-size="46" fill="#fff">${glyph}</text>`;
  }
  return `<svg class="mascot ${mood==='happy'?'hop':''}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Maskot">${body}</svg>`;
}
const SAY = {
  kecil:{hi:['Halo! Aku Bobo. Ayo berhitung bersama!'],ask:['Ayo hitung pelan-pelan ya!','Kamu pasti bisa!'],right:['Hore! Pintar sekali!','Yeay, benar!','Kamu hebat!'],retry:['Hampir! Ayo coba lagi.','Tidak apa-apa, coba sekali lagi ya!'],reveal:['Tidak apa-apa. Yuk lihat caranya bersama.'],hint:['Ini petunjuk dari Bobo!'],learn:['Baca dulu ya, lalu kita main!']},
  sedang:{hi:['Hai, aku Kiko! Siap kumpulkan bintang?'],ask:['Ayo, kamu pasti bisa!'],right:['Keren! Lanjut!','Mantap, poin masuk!','Tepat sekali!'],retry:['Hampir! Coba lagi dengan petunjuknya.'],reveal:['Santai. Pelajari langkahnya, lalu lanjut.'],hint:['Nih, petunjuk dari Kiko.'],learn:['Pelajari dulu, lalu uji kemampuanmu.']},
  lanjut:{hi:['Selamat datang. Pilih topik untuk dilatih.'],ask:['Kerjakan dengan teliti.'],right:['Tepat.','Benar. Pertahankan ritmenya.'],retry:['Belum tepat. Periksa langkahmu.'],reveal:['Perhatikan langkah penyelesaiannya.'],hint:['Petunjuk tersedia di bawah.'],learn:['Tinjau konsep dan contoh sebelum mulai.']}
};
const MOOD = {hi:'hi',ask:'hi',right:'happy',retry:'oops',reveal:'oops',hint:'think',learn:'hi'};
