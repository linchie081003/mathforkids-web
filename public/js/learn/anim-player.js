/* Pemutar animasi penjelasan (putar/jeda/langkah, suara baca) dan pemetaan topik ke animasi. */
function genericScene(ex){
  const ans = fmtAns(ex.answer) + (ex.unit?' '+ex.unit:''), n=ex.steps.length;
  const head=`<div class="qtext ${ex.big?'qbig':''}">${ex.text}${ex.ask?' '+ex.ask.replace('?','').trim()+' ...':''}</div>${ex.vis?`<div class="vis">${ex.vis}</div>`:''}`;
  const fr=[{h:`<div class="gstage">${head}</div>`, c:u('q1'), ms:3200}];
  ex.steps.forEach((s,i)=>fr.push({h:`<div class="gstage">${head}<ol class="gsteps">${ex.steps.slice(0,i+1).map((st,j)=>`<li class="${j===i?'a a-left':''}">${st}</li>`).join('')}</ol></div>`, c:`${u('step')} ${i+1} ${u('of')} ${n}`, ms:3800}));
  fr.push({h:`<div class="gstage">${head}<ol class="gsteps">${ex.steps.map(st=>`<li>${st}</li>`).join('')}</ol><div class="gans a a-pop">${u('answer')}: ${ans}</div></div>`, c:`${u('answerIs')} ${ans}!`, ms:3000});
  return fr;
}
const REDUCED = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
let animTimer=null, voiceOn=store.get('voice',false), speakTok=0;
const CAN_SPEAK = () => !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
function stopAnim(){ clearTimeout(animTimer); animTimer=null; speakTok++; try{ if(CAN_SPEAK()) speechSynthesis.cancel(); }catch(e){} }
function spoken(t){ const en=EN(); const M=en?{'×':' times ','÷':' divided by ','+':' plus ','=':' equals ','²':' squared ','³':' cubed ','^':' to the power of ','/':' over '}:{'×':' kali ','÷':' dibagi ','+':' tambah ','=':' sama dengan ','²':' kuadrat ','³':' pangkat tiga ','^':' pangkat ','/':' per '};
  let o=String(t).replace(/<[^>]*>/g,'').replace(new RegExp(MIN,'g'),en?' minus ':' kurang '); for(const k in M) o=o.split(k).join(M[k]); return o.replace(/\s+/g,' ').trim(); }
function speakFrame(text,done){ const tok=++speakTok; try{ speechSynthesis.cancel(); const ut=new SpeechSynthesisUtterance(spoken(text)); ut.lang=EN()?'en-US':'id-ID'; ut.rate=.9; let fin=false; const end=()=>{ if(fin||tok!==speakTok) return; fin=true; if(done) done(); }; ut.onend=end; ut.onerror=end; speechSynthesis.speak(ut); setTimeout(end, 22000); }catch(e){ if(done) done(); } }
function showFrame(i, restart=true){
  const A=S.anim, st=$('#stage'); if(!A||!st) return;
  A.i=Math.max(0,Math.min(A.frames.length-1,i)); const f=A.frames[A.i], last=A.i===A.frames.length-1;
  st.innerHTML=f.h; $('#cap').innerHTML=`<span class="stepb">${A.i+1}/${A.frames.length}</span><span>${f.c}</span>`;
  $('#adots').innerHTML=A.frames.map((_,k)=>`<span class="${k===A.i?'on':k<A.i?'seen':''}"></span>`).join('');
  stopAnim();
  const useVoice = voiceOn && CAN_SPEAK();
  const adv=()=>{ if(A.playing && S.anim===A && A.i===i2) showFrame(A.i+1); }; const i2=A.i;
  if(A.playing){ if(!last){ if(useVoice) speakFrame(f.c,()=>{ animTimer=setTimeout(adv,1200); }); else animTimer=setTimeout(adv, Math.max(5200,Math.round((f.ms||3200)*1.6))); } else { A.playing=false; if(useVoice) speakFrame(f.c); } }
  else if(useVoice) speakFrame(f.c);
  $('#aplay').textContent = A.playing ? u('pause') : (last ? u('replay') : u('play'));
  $('#aprev').disabled = A.i===0; $('#anext').disabled = last;
  const vb=$('#avoice'); if(vb){ vb.hidden=!CAN_SPEAK(); vb.setAttribute('aria-pressed',String(voiceOn)); vb.textContent=(voiceOn?'🔊 ':'🔈 ')+u('listen'); }
}
function initAnim(){ const A=S.anim; if(!A) return; A.playing=!REDUCED(); showFrame(0); }
function animControl(a){
  const A=S.anim; if(!A) return;
  if(a==='aplay'){ if(A.playing){ A.playing=false; stopAnim(); $('#aplay').textContent=u('play'); } else { A.playing=true; showFrame(A.i===A.frames.length-1?0:A.i); } }
  else if(a==='avoice'){ voiceOn=!voiceOn; store.set('voice',voiceOn); if(voiceOn){ A.playing=true; showFrame(A.i===A.frames.length-1?0:A.i); } else { stopAnim(); showFrame(A.i); } }
  else if(a==='aprev'){ A.playing=false; showFrame(A.i-1); }
  else if(a==='anext'){ A.playing=false; showFrame(A.i+1); }
}
const SCENE_KEY = {t:'t',waktu:'waktu',rata:'rata',bulat:'bulat',kpk:'kpk',hitung:'hitung',tk:'tk',kk:'kk',banding:'banding',urutan:'urutan',bentuk:'bentuk',pola:'pola',jam:'jam',uang:'uang',x:'x',d:'d',pec:'pec',neg:'neg',luas:'luas',pers:'pers',pang:'pang',alj:'alj'};
