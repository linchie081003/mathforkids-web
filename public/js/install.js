/* Pasang sebagai aplikasi (PWA): daftar service worker + tombol "Pasang aplikasi".
   Android/Chrome/Edge: memakai prompt pemasangan bawaan browser.
   iPhone/iPad (Safari): menampilkan petunjuk "Tambahkan ke Layar Utama". */
(function(){
  if('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(()=>{}));

  const KEY='hb:installHide', DAYS=7;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  const hiddenRecently = () => { try{ const t=+localStorage.getItem(KEY); return t && Date.now()-t < DAYS*864e5; }catch(e){ return false; } };
  let deferred=null;

  function bar(){
    if(standalone() || hiddenRecently() || document.getElementById('installbar')) return;
    const b=document.createElement('div'); b.id='installbar'; b.setAttribute('role','region'); b.setAttribute('aria-label','Pasang aplikasi');
    b.innerHTML=`<img src="icons/icon-192.png" alt="" width="40" height="40"><div class="ib-t"><b>Pasang Hitung Bersama</b><span>Buka langsung dari layar utama, tanpa browser</span></div>
      <button class="ib-go" type="button">Pasang</button><button class="ib-x" type="button" aria-label="Tutup">✕</button>`;
    document.body.appendChild(b);
    b.querySelector('.ib-x').onclick=()=>{ try{ localStorage.setItem(KEY, Date.now()); }catch(e){} b.remove(); };
    b.querySelector('.ib-go').onclick=async()=>{
      if(deferred){ deferred.prompt(); const r=await deferred.userChoice.catch(()=>null); deferred=null; if(r && r.outcome==='accepted') b.remove(); }
      else iosHelp();
    };
  }
  function iosHelp(){
    if(document.getElementById('installhelp')) return;
    const m=document.createElement('div'); m.id='installhelp'; m.setAttribute('role','dialog'); m.setAttribute('aria-label','Cara memasang');
    m.innerHTML=`<div class="ih-card"><h3>Pasang di iPhone / iPad</h3><ol>
        <li>Buka halaman ini di <b>Safari</b>.</li>
        <li>Ketuk tombol <b>Bagikan</b> <span class="ih-ico">⬆︎</span> di bawah layar.</li>
        <li>Pilih <b>Tambahkan ke Layar Utama</b>, lalu <b>Tambah</b>.</li></ol>
      <p>Ikon <b>Hitung Bersama</b> muncul di layar utama dan terbuka seperti aplikasi.</p><button type="button" class="btn main">Mengerti</button></div>`;
    document.body.appendChild(m);
    m.addEventListener('click', e=>{ if(e.target===m || e.target.tagName==='BUTTON') m.remove(); });
  }
  window.addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); deferred=e; bar(); });
  window.addEventListener('appinstalled', ()=>{ const b=document.getElementById('installbar'); if(b) b.remove(); });
  if(isIOS) window.addEventListener('load', ()=>setTimeout(bar, 1500));
})();
