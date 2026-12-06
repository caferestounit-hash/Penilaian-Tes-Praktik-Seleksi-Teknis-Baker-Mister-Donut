# Portal Rapor CNR (Café and Resto Unit)

Satu pintu untuk menarik, menyimpan, dan membagikan rapor training. Web app statis (HTML + JS + CSS tanpa server),
bisa di-hosting di **GitHub Pages** atau **Vercel**. Data disimpan di **Firebase** (Firestore + Authentication).

## Struktur

| Berkas | Isi | Kapan dimuat |
|---|---|---|
| `index.html` | Halaman login (±30 KB, sudah berisi gerbang login) | Pertama kali |
| `assets/app.js`, `assets/app.css` | Aplikasi portal (minified) | Diunduh di latar saat halaman login tampil, dijalankan setelah login |
| `assets/art3.js` | Ilustrasi sampul rapor (±1,7 MB) | Saat ilustrasi pertama kali dipakai |
| `assets/seeds/*.txt` | Template bawaan Crew/Baker/Helper | Saat template itu pertama kali dibuka |
| `assets/img/*.png` | Logo rapor | Saat rapor dirender |
| `sw.js` | Service worker: kunjungan berikut instan & bisa offline | Otomatis |

**Mode ringan** aktif otomatis di HP dengan RAM kecil, CPU lemah, mode hemat data atau koneksi 2G/3G
(animasi & efek kaca dimatikan). Bisa diatur di menu **Akun → Perangkat ini**.

## Deploy

**GitHub Pages:** unggah seluruh isi folder ini ke repo → *Settings → Pages* → *Deploy from a branch* → `main` / root.

**Vercel:** *Add New → Project* → impor repo → *Framework Preset: Other*, tanpa build command, output directory = root.
`vercel.json` sudah berisi header keamanan & cache.

> Repo privat hanya menyembunyikan repo. Halaman yang di-hosting tetap bisa dibuka siapa pun yang tahu URL-nya —
> yang melindungi **data** adalah Firebase Authentication + Firestore Rules di bawah.

## Login & keamanan

- 3 akun **Super Admin** bawaan. ID: `kitakeren`, `adminrapor`, `admincnr`. Password awal diberikan terpisah
  (tidak tertulis di kode — kode hanya menyimpan hash PBKDF2). **Password awal `adminrapor` & `admincnr` wajib diganti saat login pertama** (`kitakeren` tidak diwajibkan, tetapi sebaiknya diganti di menu Akun).
- Kelola akun di menu **Akun** (ikon profil di kanan atas): tambah, ubah nama, reset password, nonaktifkan, hapus, log aktivitas.
- Kunci 5 menit setelah 5x salah password; keluar otomatis bila tidak aktif (bawaan 30 menit).
- **Mode lokal**: bila Firebase tidak terjangkau (offline / pratinjau), akun & data hanya di browser perangkat itu.

### Aktivasi Firebase (sekali saja)

1. Firebase Console → **Authentication → Sign-in method** → aktifkan **Email/Password**.
2. **Firestore Database → Rules** → tempel Rules dari menu **Akun → Keamanan** di portal → **Publish**.
3. Buka portal, login sebagai `kitakeren` dengan password awal. Login pertama ini membuat ketiga akun admin di Firebase.
4. **Akun → Keamanan → Uji keamanan** harus menampilkan *Aman*. Setelah itu metode **Anonymous** boleh dimatikan.

Template bawaan (Crew/Baker/Helper) otomatis memakai sesi login portal, jadi tetap bisa menyimpan ke cloud setelah Rules dipasang.

## Catatan

- Folder `secrets/` (hash & bootstrap) **tidak** termasuk di sini dan jangan diunggah ke repo publik.
- Konfigurasi Firebase di kode memang publik (by design); keamanan data ada di Rules + Auth.
