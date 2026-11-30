# Math for Kids – Web (Hitung Bersama)

Antarmuka web aplikasi latihan matematika keluarga **Hitung Bersama** (HTML/CSS/JavaScript tanpa build step).
Membutuhkan API dari repositori **mathforkids-api**.

## Fitur
- Pemain per anggota keluarga; mode **Menurut usia** (Kecil, Menengah, Lanjut) dan **Cambridge** (EN/ID).
- 20 soal per latihan, tingkat soal naik bertahap, **level adaptif** per topik, soal yang sudah dikerjakan tidak diulang.
- Penjelasan materi dengan **animasi** (jam, KPK/FPB, timbangan aljabar, porogapit, dll.).
- **Hitung bersusun** yang diisi kotak demi kotak (tambah, kurang, kali, bagi/porogapit).
- **Kalkulator bersusun**: tulis soal sendiri (+ − × ÷, desimal), hitungannya disusun di kertas kotak
  dan dijelaskan langkah demi langkah.
- Topik **Aljabar kelas 4** (kotak kosong, keseimbangan, simbol, pola).
- Tampilan responsif (HP, tablet, desktop), tema terang/gelap, bisa dipasang ke layar utama HP.

## Menjalankan
Jalankan dulu API (lihat mathforkids-api), lalu:

```bash
npm start                                   # http://localhost:5173
```
Server kecil `server.js` (tanpa dependensi) menyajikan `public/` dan meneruskan `/api/*` ke backend.
Alamat backend diatur lewat `API_URL` (bawaan `http://localhost:3000`) dan port lewat `PORT`:

```bash
API_URL=http://localhost:3000 PORT=5173 npm start
```

Cara lain: arahkan `FRONTEND_DIR` di backend ke folder `public` repo ini, maka backend menyajikan
aplikasinya langsung di satu port.

## Struktur
```
public/index.html
public/css/styles.css
public/js/boot.js        pilih pemain, ambil data dari API, lalu memuat script aplikasi (urutan di APP_SCRIPTS)
public/js/core/          angka acak + tingkat soal, format, penyimpanan, suara, konfeti
public/js/questions/     pembuat soal (usia, Cambridge, bersusun, aljabar kelas 4), gambar SVG soal
public/js/learn/         teks materi dan animasi penjelasan
public/js/ui/            maskot, teks EN/ID, status, semua layar
public/js/tools/         kalkulator bersusun
public/js/main.js        alur latihan, tombol & keyboard
server.js                dev server + proxy /api
```

## Deploy (Render Static Site)
Didefinisikan di `render.yaml` milik repo **mathforkids-api**. Saat build, `public/config.js` ditulis ulang
dari variabel `API_URL` (alamat API), sehingga web memanggil API di alamat tersebut.
Secara lokal `config.js` kosong, artinya API berada di alamat yang sama.
