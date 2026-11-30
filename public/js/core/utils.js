/* Utilitas umum: angka acak (dengan tingkat soal), format angka, penyimpanan pengaturan pemain. */
const $ = s => document.querySelector(s);
/* Tingkat soal: saat membuat soal, angka acak dicondongkan ke bawah (beginner) atau ke atas (advanced).
   Semua nilai tetap mungkin muncul, jadi syarat/pengulangan di pembuat soal selalu bisa terpenuhi.
   Pilihan tipe soal (mis. t=r(1,3)) disusun dari mudah ke sulit, jadi ikut tercondongkan. */
const DIFFS = ['beginner','intermediate','advanced','expert'];
const DIFF_POW = {beginner:2.2, intermediate:1, advanced:0.45, expert:0.2};
let GEN_DIFF = null;
const rnd = () => GEN_DIFF ? Math.random()**DIFF_POW[GEN_DIFF] : Math.random();
const r = (a,b) => Math.min(b, Math.floor(rnd()*(b-a+1))+a);
const pick = a => a[r(0,a.length-1)];
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
function genQ(t, diff){ GEN_DIFF = diff; try{ return t.gen(); } finally{ GEN_DIFF = null; } }
/* Sidik jari soal (hash 64-bit, hex) untuk mengenali soal yang sudah pernah dikerjakan. */
const cyrb53 = (str) => { let h1=0xdeadbeef, h2=0x41c6ce57;
  for(let i=0,ch;i<str.length;i++){ ch=str.charCodeAt(i); h1=Math.imul(h1^ch,2654435761); h2=Math.imul(h2^ch,1597334677); }
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0'); };
const qSig = q => cyrb53(JSON.stringify([q.text, q.ask||'', q.answer, q.unit||'']));
const fmt = n => n.toLocaleString(EN()?'en-US':'id-ID');
const MIN = '−';
const gcd = (a,b) => b ? gcd(b,a%b) : a;
const lcm = (a,b) => a/gcd(a,b)*b;
const divisors = n => { const d=[]; for(let i=1;i<=n;i++) if(n%i===0) d.push(i); return d; };
const dec = t => (t/10).toString().replace('.',',');
const fmtAns = a => typeof a==='number' ? (a<0 ? MIN+fmtAns(-a) : (Number.isInteger(a)?fmt(a):String(a).replace('.',EN()?'.':','))) : a;
const neg = n => n<0 ? MIN+Math.abs(n) : String(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- penyimpanan: data pemain dari server (lihat boot.js) ---------- */
const store = {
  get(k,d){ if(k==='best') return HB.best||d; const v=HB.settings[k]; return v==null?d:v; },
  set(k,v){ if(k==='best') return; HB.settings[k]=v; HB.saveSettings(); }
};
let best = store.get('best',{});
let sizeIdx = store.get('size',0);
let soundOn = store.get('sound',true);
const SIZES = [null,'l','xl'];
function applySize(){ const s=SIZES[sizeIdx]; if(s) document.documentElement.dataset.size=s; else delete document.documentElement.dataset.size; }
