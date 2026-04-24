# iStarBook Birthday — Tutorial Setup 🍎💕

Website ulang tahun 2-page dengan tema Y2K Bratz magazine + iStarBook mini laptop. Fully responsive untuk handphone.

---

## 📋 LANGKAH 1 — Install Software

Yang harus kamu install (semuanya GRATIS):

### a) Visual Studio Code
Text editor untuk nulis kode.
🔗 Download: https://code.visualstudio.com/

### b) Extension "Live Server" (di dalam VS Code)
Cara install:
1. Buka VS Code
2. Klik icon **Extensions** di sidebar kiri (atau tekan `Ctrl+Shift+X`)
3. Search: **"Live Server"** (yang author-nya **Ritwick Dey**)
4. Klik **Install**

Itu aja! Tidak perlu Node.js, tidak perlu install Tailwind, tidak perlu apa-apa lagi.

---

## 📁 LANGKAH 2 — Struktur Folder

Buat folder baru di komputermu, misalnya di Desktop, namanya `istarbook-birthday`.

Di dalam folder itu, struktur file-nya harus seperti ini:

```
istarbook-birthday/
│
├── index.html              ← Page 1 (login screen iStarBook)
├── page2.html              ← Page 2 (crossword Bratz style)
│
└── assets/
    ├── css/
    │   └── style.css       ← Semua styling & animasi
    │
    ├── js/
    │   ├── password.js     ← Logic password page 1
    │   └── crossword.js    ← Logic crossword + music player
    │
    ├── audio/
    │   └── season.mp3      ← FILE MP3 KAMU (taruh di sini!)
    │
    └── img/                ← (kosong dulu, untuk foto nanti kalau perlu)
```

---

## ✏️ LANGKAH 3 — Yang Harus Kamu GANTI di Kode

### 3.1 Ganti Password (di `assets/js/password.js` baris 7)

```javascript
const CORRECT_PASSWORD = "15042000";
```

Ganti jadi tanggal lahir dia. Format bebas (huruf/angka), contoh:
- `"15042000"` (15 April 2000)
- `"sayang"`
- `"love2024"`

### 3.2 Ganti Jawaban Crossword (di `assets/js/crossword.js`)

Jawaban saat ini:
- **ACROSS 1:** HAPPY
- **ACROSS 2:** CAKE
- **ACROSS 3:** APRIL
- **DOWN 1:** HAPPY
- **DOWN 2:** CANDLE (berubah jadi grid layout → cek `finalGrid`)
- **DOWN 3:** PINK

Kalau mau ganti jawaban, kamu harus ganti:
1. Array `finalGrid` (huruf per kotak)
2. Object `cellNumbers` (nomor di pojok kotak)
3. Teks clue di file `page2.html` (cari `<!-- Clues Down -->` dan `<!-- Clues Across -->`)

**⚠️ HATI-HATI:** Crossword word harus bisa overlap antara across & down. Hurufnya harus sama di kotak yang berpotongan. Kalau bingung, pake aja jawaban default dulu.

### 3.3 Ganti Ucapan di Modal (di `page2.html`)

Cari bagian `<!-- SUCCESS MODAL -->` di file `page2.html`, terus ubah teksnya:

```html
<p class="text-apple-text text-sm italic leading-relaxed font-script text-center" style="font-size: 18px;">
  Selamat bertumbuh satu tahun lagi di bumi ini,<br>
  ...
</p>
```

### 3.4 MP3 Backsound

Siapkan file MP3 lagu "Season" (atau lagu apapun), terus:
1. Rename file jadi **`season.mp3`** (pakai huruf kecil semua, tanpa spasi)
2. Taruh di folder `assets/audio/`

Kalau nama file-nya beda, ubah di `page2.html` baris yang ada:
```html
<source src="assets/audio/season.mp3" type="audio/mpeg">
```

---

## 🚀 LANGKAH 4 — Cara Menjalankan (Test di Laptop)

1. Buka VS Code
2. Klik **File → Open Folder** → pilih folder `istarbook-birthday`
3. Klik kanan file `index.html` → pilih **"Open with Live Server"**
4. Browser akan otomatis kebuka di `http://127.0.0.1:5500/`
5. Website-mu sudah jalan! ✨

---

## 📱 LANGKAH 5 — Cara Test di Handphone

Syarat: HP dan laptop harus di **WiFi yang sama**.

1. Di laptop, buka Command Prompt (Windows) atau Terminal (Mac), ketik:
   - Windows: `ipconfig`
   - Mac: `ifconfig | grep inet`

2. Cari **IPv4 Address**, misalnya: `192.168.1.15`

3. Di HP, buka browser, ketik:
   ```
   http://192.168.1.15:5500
   ```

4. Website-mu muncul di HP! 🎉

**Catatan:** Pastikan Live Server masih running di VS Code.

---

## ☁️ LANGKAH 6 — Upload ke Internet (biar bisa dishare)

Aku saranin pakai **Netlify** karena paling gampang:

1. Buka git
2. **Drag folder** `istarbook-birthday` ke halaman itu
3. Tunggu beberapa detik
4. Netlify kasih kamu URL gratis (misal: `https://super-apple-abc123.netlify.app`)
5. Share URL-nya ke orang yang ulang tahun! 💕

**Gratis selamanya**, tidak perlu kartu kredit.

---

## ⚠️ Troubleshooting

### Backsound tidak jalan?
- Browser modern blok autoplay untuk proteksi user
- User harus klik tombol **▶ Play** dulu di pojok kiri bawah
- Ini normal, bukan bug

### Password tidak bisa masuk?
- Cek lagi variabel `CORRECT_PASSWORD` di `password.js`
- Password **case-sensitive** (huruf besar/kecil beda)
- Buka Console di browser (F12) untuk lihat error

### Layout berantakan di HP?
- Pastikan `<meta name="viewport">` ada di bagian `<head>`
- Test di Chrome/Safari, bukan di browser aneh

### Tailwind tidak jalan?
- Cek koneksi internet (Tailwind load via CDN)
- Lihat console browser (F12) apakah ada error

---

## 💝 Selesai!

Tinggal kustomisasi teks, gambar, dan jawaban crossword-nya sesuai kenangan kalian berdua.

Selamat bikin kejutan ulang tahun yang memorable! 🎂✨

— Made with ♡ for onestardust
