/* Bootstrap: pilih pemain, muat data pemain dari server, lalu jalankan app.js */
(function(){
  const KEY = 'hb:player';            // hanya ID pemain terakhir di perangkat ini
  // Urutan penting: file berikutnya memakai nama yang dibuat file sebelumnya.
  const APP_SCRIPTS = [
    'js/core/utils.js',                    // angka acak + tingkat soal, format, penyimpanan
    'js/core/effects.js',                  // suara, konfeti
    'js/questions/drawings.js',            // gambar SVG soal
    'js/questions/age-generators.js',      // soal & topik mode usia
    'js/questions/age-extra.js',           // variasi soal tambahan mode usia
    'js/questions/columns.js',             // hitung bersusun (tambah, kurang, kali)
    'js/questions/algebra4.js',            // aljabar kelas 4 (kotak, timbangan, simbol, pola)
    'js/learn/lessons.js',                 // teks materi mode usia
    'js/learn/scenes-age.js',              // animasi materi mode usia
    'js/learn/anim-player.js',             // pemutar animasi
    'js/learn/scene-columns.js',           // materi & animasi hitung bersusun
    'js/learn/scene-algebra4.js',          // materi & animasi aljabar kelas 4
    'js/learn/scenes-cambridge.js',        // animasi materi Cambridge
    'js/ui/mascot.js',                     // maskot
    'js/ui/i18n.js',                       // teks EN/ID
    'js/questions/cambridge-generators.js',// soal Cambridge
    'js/questions/cambridge-topics.js',    // topik Cambridge
    'js/questions/cambridge-exam.js',      // soal bergaya ujian
    'js/ui/state.js',                      // status aplikasi
    'js/ui/views.js',                      // tampilan layar
    'js/tools/calc-bersusun.js',         // kalkulator bersusun (kertas kotak, langkah demi langkah)
    'js/main.js'                           // alur, event, mulai
  ];
  const COLORS = ['#2f6bff','#d9376e','#e8590c','#0f8a5f','#6a4cf5','#0b7f7a','#c2571a','#16264a'];
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const lsGet = () => { try{ return localStorage.getItem(KEY); }catch(e){ return null; } };
  const lsSet = v => { try{ v==null ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, v); }catch(e){} };

  async function api(path, opt={}){
    const base = String(window.HB_API_BASE||'').replace(/\/+$/,'');   // dari config.js; kosong = alamat yang sama
    const res = await fetch(base+'/api'+path, { method: opt.method||'GET',
      headers: opt.body ? {'Content-Type':'application/json'} : undefined,
      body: opt.body ? JSON.stringify(opt.body) : undefined });
    if(res.status===204) return null;
    const data = await res.json().catch(()=>({}));
    if(!res.ok) throw Object.assign(new Error(data.error || ('HTTP '+res.status)), {status:res.status});
    return data;
  }

  let toastT;
  function toast(msg){ const t=$('#toast'); t.textContent=msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>t.hidden=true, 4000); }

  let saveT, pending={};
  function saveSettings(){
    Object.assign(pending, HB.settings);
    clearTimeout(saveT);
    saveT = setTimeout(()=>{ const body=pending; pending={};
      api(`/players/${HB.player.id}/settings`, {method:'PUT', body}).catch(()=>toast('Pengaturan gagal disimpan.')); }, 400);
  }

  window.HB = { api, toast, saveSettings, player:null, settings:{}, best:{},
    switchPlayer(){ lsSet(null); location.reload(); } };

  async function enter(id){
    const st = await api(`/players/${id}/state`);
    lsSet(String(id));
    Object.assign(HB, { player: st.player, settings: st.settings || {}, best: st.best || {},
      levels: st.levels || {}, levelStart: st.levelStart || 2, seen: {}, started: true });
    // Script aplikasi berbagi satu lingkup global; async=false menjaga urutan eksekusi.
    APP_SCRIPTS.forEach(src => { const s = document.createElement('script'); s.src = src; s.async = false; document.body.appendChild(s); });
  }

  let players = [], selColor = COLORS[0], manage = false, adding = false;
  function picker(err){
    document.documentElement.dataset.level = 'kecil';
    const showForm = adding || !players.length;
    $('#app').innerHTML = `
      <section class="hero picker-hero">
        <div class="hero-txt"><h1>Siapa yang mau berhitung?</h1><p>Pilih namamu. Bintang, level, dan riwayat latihan tersimpan untuk setiap anggota keluarga.</p></div>
        <div class="ops" aria-hidden="true"><span>+</span><span>−</span><span>×</span><span>÷</span></div>
      </section>
      ${err?`<div class="fb bad">${esc(err)}</div>`:''}
      <div class="profiles">
        ${players.map(p=>`<div class="pwrap">
          <button class="profile" data-pick="${p.id}" style="--pc:${p.color}">
            <span class="pav">${esc((p.name[0]||'?').toUpperCase())}</span>
            <span class="pn">${esc(p.name)}</span>
            <span class="ps"><b>★ ${p.stars}</b> · ${p.sessions} sesi</span>
          </button>
          ${manage?`<button class="pdel" data-del="${p.id}" aria-label="Hapus ${esc(p.name)}">✕</button>`:''}</div>`).join('')}
        ${players.length?`<button class="profile add" id="addBtn" aria-expanded="${showForm}"><span class="pav">+</span><span class="pn">Tambah</span><span class="ps">pemain baru</span></button>`:''}
      </div>
      ${showForm?`<form class="newp" id="newp">
        <h2 class="strand">Pemain baru</h2>
        <input id="pname" maxlength="40" placeholder="Tulis nama" autocomplete="off" required>
        <div class="swatches" role="group" aria-label="Pilih warna">${COLORS.map(c=>`<button type="button" class="sw" data-color="${c}" aria-pressed="${c===selColor}" style="background:${c}" aria-label="Warna ${c}"></button>`).join('')}</div>
        <button class="btn main" type="submit">Mulai</button>
      </form>`:''}
      ${players.length?`<div class="row"><button class="btn ghost" id="manage">${manage?'Selesai':'Kelola pemain'}</button></div>`:''}`;
    if(showForm && adding){ const n=$('#pname'); if(n) n.focus(); }
  }

  async function loadPlayers(err){
    try{ players = await api('/players'); picker(err); }
    catch(e){ $('#app').innerHTML = `<div class="fb bad"><b class="t">Server atau database tidak bisa dihubungi.</b>${esc(e.message)}<br>Jalankan <code>npm start</code> dan pastikan PostgreSQL aktif.</div>`; }
  }

  document.addEventListener('click', async e=>{
    if(HB.started) return;         // app.js sudah berjalan
    const pk=e.target.closest('[data-pick]'), dl=e.target.closest('[data-del]'), sw=e.target.closest('[data-color]');
    if(pk){ try{ await enter(pk.dataset.pick); }catch(err){ loadPlayers(err.message); } }
    else if(dl){ const p=players.find(x=>String(x.id)===dl.dataset.del);
      if(p && confirm(`Hapus ${p.name} beserta semua bintang dan riwayatnya? Ini tidak bisa dibatalkan.`)){
        try{ await api(`/players/${p.id}`, {method:'DELETE'}); loadPlayers(); }catch(err){ loadPlayers(err.message); } } }
    else if(sw){ selColor=sw.dataset.color; document.querySelectorAll('.sw').forEach(b=>b.setAttribute('aria-pressed', String(b===sw))); }
    else if(e.target.id==='manage'){ manage=!manage; picker(); }
    else if(e.target.closest('#addBtn')){ adding=!adding; picker(); }
  });
  document.addEventListener('submit', async e=>{
    if(e.target.id!=='newp') return; e.preventDefault();
    const name=$('#pname').value.trim(); if(!name) return;
    try{ const p = await api('/players', {method:'POST', body:{name, color:selColor}}); await enter(p.id); }
    catch(err){ loadPlayers(err.message); }
  });

  const last = lsGet();
  if(last) enter(last).catch(()=>{ lsSet(null); loadPlayers(); });
  else loadPlayers();
})();
