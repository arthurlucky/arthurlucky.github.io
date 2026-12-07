# Mirai — Website & Halaman Legal

Website publik untuk download APK **Mirai** dan halaman legal aplikasi Android.

- Home / Download: https://arthurlucky.github.io/
- Detail download: https://arthurlucky.github.io/download.html
- APK langsung: https://arthurlucky.github.io/downloads/mirai.apk
- Metadata versi: https://arthurlucky.github.io/downloads/version.json
- Kebijakan Privasi: https://arthurlucky.github.io/privacy.html
- Syarat Layanan: https://arthurlucky.github.io/terms.html
- Catatan Hukum: https://arthurlucky.github.io/legal.html
- Penghapusan Data: https://arthurlucky.github.io/data-deletion.html

Repo ini **publik** dan hanya berisi halaman statis. Jangan pernah menambahkan token, service key, atau data pribadi pengguna ke repo ini.

## Hosting

Halaman dan APK dihosting langsung dengan GitHub Pages dari branch `main`, folder root (`/`). File `.nojekyll` memastikan GitHub Pages menyajikan file statis tanpa pemrosesan Jekyll.

APK disimpan di `downloads/mirai.apk`, jadi tombol download mengarah ke file yang sama dengan halaman. Tidak ada API, token, atau release asset yang perlu diurus.

## Cara update APK

1. Build APK dari repo privat aplikasi.
2. Timpa `downloads/mirai.apk` dengan APK baru.
3. Perbarui `downloads/version.json`:
   - `versionName`
   - `versionCode` (versionCode APK arm64, saat ini memakai offset split-per-abi)
   - `build` (nomor build yang ditampilkan di halaman)
   - `size` (byte)
   - `sha256`
   - `publishedAt`
   - `notes` (array teks)
4. Commit dan push:

```bash
cd arthurlucky.github.io
git add downloads/mirai.apk downloads/version.json
git commit -m "Update APK Mirai 0.1.20"
git push origin main
```

`download.js` akan mengecek `downloads/version.json` setiap halaman dibuka. Link download memakai `?v=versionCode` supaya browser tidak memakai APK lama dari cache. GitHub Pages biasanya memperbarui situs dalam 1–3 menit.

Batas GitHub Pages: file maksimal 100 MB dan total situs maksimal 1 GB. APK Mirai sekitar 50–70 MB, jadi masih aman. Jangan menyimpan banyak versi APK sekaligus di repo; cukup satu file `downloads/mirai.apk`.

APK utama adalah varian **arm64-v8a** (mayoritas HP Android modern). Build juga menghasilkan varian `armeabi-v7a` untuk perangkat 32-bit; varian itu tersedia sebagai aset rilis di repo privat.

## Konfigurasi login email + Supabase

Aplikasi Mirai memakai **email + kata sandi** melalui Supabase Auth. Pendaftaran wajib
diverifikasi dengan **kode OTP 6 digit** yang dikirim ke email. Tidak ada Google OAuth,
tidak perlu Google Cloud, dan tidak perlu verifikasi domain.

### 1. Supabase → Authentication → Providers → Email

- Aktifkan **Email provider**.
- Aktifkan **Confirm email** agar OTP wajib sebelum akun bisa masuk.
- Atur **custom SMTP** (contoh Gmail: `smtp.gmail.com:465`) untuk produksi.
- Gunakan template konfirmasi yang memuat `{{ .Token }}` supaya email berisi kode 6 digit,
  bukan tautan.
- Atur masa berlaku OTP sekitar 900 detik (15 menit).

### 2. Supabase → Authentication → URL Configuration

- **Site URL**: `https://arthurlucky.github.io/`
- **Redirect URLs**:
  - `io.supabase.mirai://login-callback`

Redirect URL dipakai kalau fitur konfirmasi email atau reset kata sandi diaktifkan.

### 3. Supabase → SQL Editor

Jalankan `supabase/schema.sql` dari repo aplikasi. File itu membuat tabel `profiles`,
`history`, `favorites`, bucket `avatars`, dan RLS.

### 4. Tes

Buka aplikasi, pilih tab **Daftar**, lalu isi nama, email, dan kata sandi. Aplikasi akan
menampilkan layar OTP. Buka email, masukkan kode 6 digit, lalu akun aktif dan bisa login.

## Catatan keamanan

- Hanya **publishable key** Supabase yang boleh ada di aplikasi.
- **Service role key** tidak boleh masuk ke APK, repo, atau halaman publik.
- Jangan menaruh email pribadi, token, atau data pengguna di issue GitHub publik.
- Halaman ini tidak memakai cookie pelacakan dari pihak Mirai.
