/* Status aplikasi (S), bintang, dan header. */
/* ---------- status ---------- */
let S = {screen:'home', level: store.get('level','kecil'), topicObj:null, i:0, score:0, q:null, input:'', attempts:0, phase:'ask', total:20, results:[], streak:0, say:'hi', sayText:'', hintOn:false, ex:null, exStep:0, mode:'age', camGroup:'primary', qRaw:null, exRaw:null, qDiff:'beginner', plan:[], sessionSigs:[], repeats:0, levelRes:null};
const getLevel = () => S.mode==='cam' ? (g=>({id:g.id,name:tx(g.name),age:tx(g.sub),hi:tx(g.hi),sub:tx(g.blurb),topics:g.topics}))(CAM.find(x=>x.id===S.camGroup)) : LEVELS.find(l=>l.id===S.level);
/* Bintang dari persen benar: >=90% 3, >=70% 2, >=50% 1 */
const starsFor = p => p>=90?3 : p>=70?2 : p>=50?1 : 0;
const pctOf = (score,total) => Math.round(100*score/total);
const starStr = n => `<span class="stars" aria-label="${n} dari 3 bintang">${[1,2,3].map(i=>`<span class="${i<=n?'':'off'}">★</span>`).join('')}</span>`;
function setSay(k){ S.say=k; S.sayText=pick((EN()?SAYEN:SAY)[S.level][k]); }
function updateTotal(){
  const per = {}; Object.entries(best).forEach(([k,v])=>{ const id=k.split('_s@')[0]; per[id]=Math.max(per[id]||0,v); });
  const sum = Object.values(per).reduce((a,b)=>a+starsFor(b),0);
  $('#total').textContent = sum ? `★ ${sum}` : '';
  const sb=$('#soundBtn'); sb.setAttribute('aria-pressed', String(soundOn)); sb.setAttribute('aria-label', soundOn ? u('soundOn') : u('soundOff'));
  sb.innerHTML = `<span aria-hidden="true">${soundOn?'🔊':'🔇'}</span><span class="lbl">${soundOn ? u('soundOn') : u('soundOff')}</span>`;
  const cur=LANG==='en'?'EN':'ID', oth=LANG==='en'?'ID':'EN';
  const lb=$('#langBtn'); lb.hidden = S.mode!=='cam'; lb.innerHTML = `${cur}<span class="lbl"> ⇄ ${oth}</span>`; lb.setAttribute('aria-label', `${u('langLabel')}: ${cur}`);
  const pb=$('#playerBtn'); pb.hidden=false; pb.innerHTML = `<span class="pdot" style="background:${HB.player.color}"></span><span class="pname">${esc(HB.player.name)}</span>`; pb.title = `${HB.player.name} · ${u('history')}`;
}
const coach = size => `<div class="coach">${mascot(S.level, MOOD[S.say]||'hi', size)}<div class="say" role="status">${S.sayText}</div></div>`;
