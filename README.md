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

## Konfigurasi OAuth Google + Supabase

### 1. Google Cloud Console

Buat OAuth client dengan tipe **Web application**:

- **Authorized JavaScript origins** (opsional): `https://arthurlucky.github.io`
- **Authorized redirect URIs**:
  - `https://cngweytlpcfxkxlnilun.supabase.co/auth/v1/callback`

Salin **Client ID** dan **Client Secret** dari client Web tersebut.

> Client ID Android tidak memiliki client secret. Supabase membutuhkan client Web + secret.

### 2. Supabase → Authentication → Providers → Google

- Aktifkan Google.
- Isi **Client ID** dan **Client Secret** dari client Web.
- Callback URL yang ditampilkan Supabase adalah:
  `https://cngweytlpcfxkxlnilun.supabase.co/auth/v1/callback`
  URL ini harus sama dengan Authorized redirect URI di Google Cloud.

### 3. Supabase → Authentication → URL Configuration

- **Site URL**: `https://arthurlucky.github.io/`
- **Redirect URLs**:
  - `io.supabase.mirai://login-callback`

Jangan masukkan `https://cngweytlpcfxkxlnilun.supabase.co/auth/v1/callback` ke Redirect URLs Supabase. URL itu adalah redirect Google → Supabase, bukan redirect akhir ke aplikasi.

Alur login:

```
Aplikasi → Google OAuth → Supabase callback → io.supabase.mirai://login-callback
```

### 4. Google OAuth consent screen

Isi minimal:

- App name: `Mirai`
- User support email: email Google kamu
- App homepage: `https://arthurlucky.github.io/`
- Privacy policy: `https://arthurlucky.github.io/privacy.html`
- Terms of service: `https://arthurlucky.github.io/terms.html`
- Authorized domain: `arthurlucky.github.io`
- Developer contact email: email Google kamu
- Scopes: `openid`, `email`, `profile`

Untuk penggunaan pribadi, cara tercepat adalah tetap di mode **Testing** dan tambahkan Gmail kamu sebagai **Test user**. Untuk publik, lakukan publish + brand verification.

### 5. Verifikasi domain di Google Search Console

1. Buka https://search.google.com/search-console
2. Tambahkan properti **URL prefix**: `https://arthurlucky.github.io/`
3. Pilih verifikasi dengan **HTML file** atau **HTML tag**.
4. Jika memakai HTML file, letakkan file `googleXXXXXXXX.html` di root repo ini, commit, dan push.
5. Jika memakai HTML tag, tambahkan meta tag dari Google ke `<head>` di `index.html`.
6. Setelah terverifikasi, kembali ke OAuth consent screen dan tambahkan `arthurlucky.github.io` sebagai authorized domain.

## Catatan keamanan

- Hanya **publishable key** Supabase yang boleh ada di aplikasi.
- **Service role key** tidak boleh masuk ke APK, repo, atau halaman publik.
- Jangan menaruh email pribadi, token, atau data pengguna di issue GitHub publik.
- Halaman ini tidak memakai cookie pelacakan dari pihak Mirai.
