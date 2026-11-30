/* Efek suara dan konfeti. */
/* ---------- suara dan konfeti ---------- */
let actx;
function tone(freqs,dur=.11){
  if(!soundOn) return;
  try{
    actx = actx || new (window.AudioContext||window.webkitAudioContext)();
    freqs.forEach((f,i)=>{
      const o=actx.createOscillator(), g=actx.createGain(), t=actx.currentTime+i*dur;
      o.type='sine'; o.frequency.value=f; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(.08,t); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
      o.start(t); o.stop(t+dur+.02);
    });
  }catch(e){}
}
function burst(n){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols=['#ffc61a','#d9376e','#2f6bff','#12a36b','#ff7a1a','#6a4cf5'];
  for(let i=0;i<n;i++){
    const d=document.createElement('div'); d.className='conf';
    d.style.left=(30+Math.random()*40)+'%'; d.style.background=pick(cols);
    d.style.setProperty('--dx',(Math.random()*360-180)+'px'); d.style.setProperty('--rot',(Math.random()*720-360)+'deg');
    d.style.animationDelay=(Math.random()*.15)+'s';
    d.addEventListener('animationend',()=>d.remove()); $('#fx').appendChild(d);
  }
}
