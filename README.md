# Mirai — Legal Pages

Halaman legal publik untuk aplikasi Android **Mirai**.

- Home / Pusat Legal: https://arthurlucky.github.io/
- Kebijakan Privasi: https://arthurlucky.github.io/privacy.html
- Syarat Layanan: https://arthurlucky.github.io/terms.html
- Catatan Hukum: https://arthurlucky.github.io/legal.html
- Penghapusan Data: https://arthurlucky.github.io/data-deletion.html

Repo ini **publik** dan hanya berisi halaman statis. Jangan pernah menambahkan token, service key, atau data pribadi pengguna ke repo ini.

## Hosting

Halaman dihosting dengan GitHub Pages dari branch `main`, folder root (`/`). File `.nojekyll` memastikan GitHub Pages menyajikan file statis tanpa pemrosesan Jekyll.

## Cara update

```bash
cd arthurlucky.github.io
# edit file HTML/CSS
git add -A
git commit -m "Update legal pages"
git push origin main
```

GitHub Pages biasanya memperbarui situs dalam 1–3 menit.

## Konfigurasi login email + Supabase

Aplikasi Mirai memakai **email + kata sandi** melalui Supabase Auth. Tidak ada Google OAuth,
tidak perlu Google Cloud, dan tidak perlu verifikasi domain.

### 1. Supabase → Authentication → Providers → Email

- Aktifkan **Email provider**.
- Untuk login langsung tanpa email konfirmasi, matikan **Confirm email**.
- Kalau **Confirm email** tetap aktif, pengguna harus membuka link konfirmasi sebelum masuk.
  Email bawaan Supabase punya batas pengiriman; atur SMTP sendiri untuk produksi.

### 2. Supabase → Authentication → URL Configuration

- **Site URL**: `https://arthurlucky.github.io/`
- **Redirect URLs**:
  - `io.supabase.mirai://login-callback`

Redirect URL dipakai kalau fitur konfirmasi email atau reset kata sandi diaktifkan.

### 3. Supabase → SQL Editor

Jalankan `supabase/schema.sql` dari repo aplikasi. File itu membuat tabel `profiles`,
`history`, `favorites`, bucket `avatars`, dan RLS.

### 4. Tes

Buka aplikasi, pilih tab **Daftar**, lalu isi nama, email, dan kata sandi. Kalau
**Confirm email** dimatikan, akun langsung aktif. Kalau aktif, cek inbox lalu klik
link konfirmasi sebelum masuk.

## Catatan keamanan

- Hanya **publishable key** Supabase yang boleh ada di aplikasi.
- **Service role key** tidak boleh masuk ke APK, repo, atau halaman publik.
- Jangan menaruh email pribadi, token, atau data pengguna di issue GitHub publik.
- Halaman ini tidak memakai cookie pelacakan dari pihak Mirai.
