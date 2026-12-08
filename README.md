# Mirai — Website & Halaman Legal

Website publik untuk download APK **Mirai** dan halaman legal aplikasi Android.

- Home / Download: https://arthurlucky.github.io/
- Detail download: https://arthurlucky.github.io/download.html
- Rilis APK resmi: https://github.com/arthurlucky/mirai-releases/releases/latest
- Metadata versi: https://github.com/arthurlucky/mirai-releases/releases/latest/download/version.json
- Kebijakan Privasi: https://arthurlucky.github.io/privacy.html
- Syarat Layanan: https://arthurlucky.github.io/terms.html
- Catatan Hukum: https://arthurlucky.github.io/legal.html
- Penghapusan Data: https://arthurlucky.github.io/data-deletion.html

Repo ini **publik** dan hanya berisi halaman statis. Jangan pernah menambahkan token, service key, atau data pribadi pengguna ke repo ini.

## Hosting

Halaman statis dihosting dengan GitHub Pages dari branch `main`, folder root (`/`). File `.nojekyll` memastikan GitHub Pages menyajikan file statis tanpa pemrosesan Jekyll.

**APK tidak disimpan di repo website ini.** APK dan metadata rilis berada di repo publik terpisah:

- Repo rilis (hanya APK): https://github.com/arthurlucky/mirai-releases
- Repo source aplikasi tetap **privat**.

`download.js` mengambil rilis terbaru lewat GitHub API (mendukung CORS), lalu mengarahkan tombol download ke aset APK di release tersebut. Kalau API tidak bisa diakses, halaman memakai cadangan `downloads/version.json` yang juga menunjuk ke rilis publik.

## Cara update APK

Tidak ada langkah manual di repo website. Alur rilis:

1. Push ke repo privat `arthurlucky/mirai` (branch `main`).
2. GitHub Actions membangun APK, membuat release di repo privat, lalu mem-publish release yang sama ke `arthurlucky/mirai-releases` (butuh secret `RELEASES_TOKEN`).
3. Website otomatis menampilkan build terbaru karena membaca release publik.
4. Aplikasi yang sudah terpasang mengecek `version.json` dan menawarkan update.

File `downloads/version.json` hanyalah cadangan darurat. Isinya boleh diperbarui sesekali, tetapi bukan bagian wajib dari alur rilis.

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
