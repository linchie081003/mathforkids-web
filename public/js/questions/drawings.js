/* Gambar SVG pembantu soal: titik, bintang, pecahan, jam, koin, bangun datar, garis bilangan. */
/* ---------- gambar bantu ---------- */
function dots(n,{cross=0,color='var(--c1)',cols=5}={}){
  const c=26, w=Math.min(n,cols)*c, h=Math.ceil(n/cols)*c; let s='';
  for(let i=0;i<n;i++){
    const x=(i%cols)*c+c/2, y=Math.floor(i/cols)*c+c/2, crossed=i>=n-cross;
    s+=`<circle cx="${x}" cy="${y}" r="10" fill="${crossed?'var(--line)':color}"/>`;
    if(crossed) s+=`<path d="M${x-7} ${y-7}L${x+7} ${y+7}M${x+7} ${y-7}L${x-7} ${y+7}" stroke="var(--bad)" stroke-width="3" stroke-linecap="round"/>`;
  }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
}
function starPts(cx,cy,R){ let p=''; for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5, rad=i%2?R*.45:R; p+=`${(cx+rad*Math.cos(a)).toFixed(1)},${(cy+rad*Math.sin(a)).toFixed(1)} `;} return p; }
function stars(n){
  const c=34, cols=5, w=Math.min(n,cols)*c, h=Math.ceil(n/cols)*c; let s='';
  for(let i=0;i<n;i++) s+=`<polygon points="${starPts((i%cols)*c+c/2, Math.floor(i/cols)*c+c/2, 15)}" fill="var(--sun)" stroke="#b78900" stroke-width="1.2"/>`;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
}
function grid(rows,cols){
  const c=22, w=cols*c, h=rows*c; let s='';
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++) s+=`<circle cx="${j*c+c/2}" cy="${i*c+c/2}" r="8" fill="${i%2?'var(--c2)':'var(--c1)'}"/>`;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
}
function pie(n,d,n2=0){
  const R=64, C=70; let s='';
  for(let i=0;i<d;i++){
    const a1=-Math.PI/2+i*2*Math.PI/d, a2=-Math.PI/2+(i+1)*2*Math.PI/d;
    const fill = i<n ? 'var(--c1)' : (i<n+n2 ? 'var(--c2)' : 'var(--card)');
    s+=`<path d="M${C} ${C}L${C+R*Math.cos(a1)} ${C+R*Math.sin(a1)}A${R} ${R} 0 0 1 ${C+R*Math.cos(a2)} ${C+R*Math.sin(a2)}Z" fill="${fill}" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`;
  }
  return `<svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">${s}</svg>`;
}
function bar100(p){
  return `<svg width="280" height="46" viewBox="0 0 280 46" aria-hidden="true"><rect x="2" y="8" width="276" height="30" rx="8" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="2" y="8" width="${2.76*p}" height="30" rx="8" fill="var(--c1)"/>${[0,25,50,75,100].map(t=>`<line x1="${2+2.76*t}" x2="${2+2.76*t}" y1="8" y2="38" stroke="var(--ink)" stroke-width="1.5"/>`).join('')}</svg>`;
}
const SHAPES = {
  'Lingkaran':{svg:c=>`<circle cx="60" cy="60" r="46" fill="${c}"/>`, why:'Bentuknya bulat dan tidak punya sudut.'},
  'Persegi':{svg:c=>`<rect x="18" y="18" width="84" height="84" rx="4" fill="${c}"/>`, why:'Punya 4 sisi yang sama panjang dan 4 sudut siku-siku.'},
  'Persegi panjang':{svg:c=>`<rect x="8" y="30" width="104" height="60" rx="4" fill="${c}"/>`, why:'Punya 4 sisi: dua sisi panjang dan dua sisi pendek.'},
  'Segitiga':{svg:c=>`<polygon points="60,12 108,100 12,100" fill="${c}"/>`, why:'Punya 3 sisi dan 3 sudut.'},
  'Bintang':{svg:c=>`<polygon points="${starPts(60,62,52)}" fill="${c}"/>`, why:'Punya 5 ujung yang runcing.'}
};
const COLORS = [{n:'Merah',c:'#e5383b'},{n:'Biru',c:'#2f6bff'},{n:'Kuning',c:'#f2b100'},{n:'Hijau',c:'#19a974'}];
const dotSvg = c => `<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11" fill="${c}"/></svg>`;
function clock(h){
  let s=`<circle cx="75" cy="75" r="70" fill="var(--card)" stroke="var(--ink)" stroke-width="4"/>`;
  for(let i=1;i<=12;i++){ const a=i*Math.PI/6; s+=`<text x="${(75+54*Math.sin(a)).toFixed(1)}" y="${(75-54*Math.cos(a)+5).toFixed(1)}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="600" fill="var(--ink)">${i}</text>`; }
  const ha=h*Math.PI/6;
  s+=`<line x1="75" y1="75" x2="${(75+34*Math.sin(ha)).toFixed(1)}" y2="${(75-34*Math.cos(ha)).toFixed(1)}" stroke="var(--accent)" stroke-width="7" stroke-linecap="round"/>`;
  s+=`<line x1="75" y1="75" x2="75" y2="22" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="75" cy="75" r="5" fill="var(--ink)"/>`;
  return `<svg width="150" height="150" viewBox="0 0 150 150" role="img" aria-label="Jam analog">${s}</svg>`;
}
function coins(list){
  const fill={100:'#cfd6e4',200:'#cfd6e4',500:'#f2b632',1000:'#e8a317'};
  return list.map(v=>`<svg width="58" height="58" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="26" fill="${fill[v]}" stroke="#8a6a12" stroke-width="2.5"/><circle cx="29" cy="29" r="20" fill="none" stroke="#8a6a12" stroke-width="1.2" stroke-dasharray="3 3"/><text x="29" y="35" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${v>=1000?15:17}" fill="#2a2208">${v}</text></svg>`).join('');
}
function rect(w,h,unit='cm'){
  const k = 150/Math.max(w,h), sw=w*k, sh=h*k, W=sw+56, H=sh+44;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect x="6" y="6" width="${sw}" height="${sh}" rx="3" fill="color-mix(in srgb,var(--c1) 35%,var(--card))" stroke="var(--ink)" stroke-width="3"/><text x="${6+sw/2}" y="${sh+30}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="16" fill="var(--ink)">${w} ${unit}</text><text x="${sw+14}" y="${6+sh/2+5}" font-family="Fredoka, sans-serif" font-weight="600" font-size="16" fill="var(--ink)">${h}</text></svg>`;
}
function numline(start){
  const min=-20,max=20,u=11,W=(max-min)*u+30,y=36; let s=`<line x1="15" x2="${W-15}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="3"/>`;
  for(let v=min;v<=max;v++){ const x=15+(v-min)*u, big=v%5===0;
    s+=`<line x1="${x}" x2="${x}" y1="${y-(big?9:5)}" y2="${y+(big?9:5)}" stroke="var(--ink)" stroke-width="${big?2.5:1.5}"/>`;
    if(big) s+=`<text x="${x}" y="${y+27}" text-anchor="middle" font-size="12" fill="var(--muted)" font-family="Atkinson Hyperlegible, sans-serif">${v<0?MIN+(-v):v}</text>`; }
  const xs=15+(start-min)*u;
  s+=`<circle cx="${xs}" cy="${y}" r="8" fill="var(--accent)" stroke="var(--card)" stroke-width="2"/><text x="${xs}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)" font-family="Atkinson Hyperlegible, sans-serif">${EN()?'start':'mulai'}</text>`;
  return `<svg width="${W}" height="64" viewBox="0 0 ${W} 64" aria-hidden="true">${s}</svg>`;
}
function triangle(a,b,c){
  return `<svg width="190" height="140" viewBox="0 0 190 140" aria-hidden="true"><polygon points="30,115 30,20 165,115" fill="color-mix(in srgb,var(--c1) 30%,var(--card))" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><rect x="30" y="101" width="14" height="14" fill="none" stroke="var(--ink)" stroke-width="2"/><g font-family="Fredoka, sans-serif" font-weight="700" font-size="17" fill="var(--ink)"><text x="8" y="72" >${a}</text><text x="92" y="135" text-anchor="middle">${b}</text><text x="112" y="58">${c}</text></g></svg>`;
}
function circle(rad){
  return `<svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="62" fill="color-mix(in srgb,var(--c2) 30%,var(--card))" stroke="var(--ink)" stroke-width="3"/><line x1="75" y1="75" x2="137" y2="75" stroke="var(--ink)" stroke-width="3"/><circle cx="75" cy="75" r="4" fill="var(--ink)"/><text x="106" y="66" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="var(--ink)">${rad}</text></svg>`;
}
const row = (...p) => p.join('');
const op = t => `<span class="op" aria-hidden="true">${t}</span>`;
