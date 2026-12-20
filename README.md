# Next Plain

Website jasa pembuatan website **Next Plain**. Situs ini full stack dan satu halaman: beranda, visi misi, layanan, dan kontak. Pesan dari formulir kontak disimpan di database SQLite dan dibaca di halaman admin.

## Bagian

- Beranda `#beranda`
- Visi Misi `#visi-misi`
- Layanan `#layanan`
- Kontak `#kontak`
- Admin `/admin`

## Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Form kontak

Pesan dari bagian Kontak dikirim ke `POST /api/contact` lalu disimpan di `data/next-plain.db`.

Jika masih ada `data/inquiries.json`, isinya disalin ke database saat database pertama kali dibuat.

## Admin

1. Salin `.env.example` menjadi `.env.local`.
2. Isi `ADMIN_PASSWORD` dengan kata sandi admin.
3. Jalankan ulang `npm run dev` jika server sudah aktif.
4. Buka [http://localhost:3000/admin](http://localhost:3000/admin) dan masuk dengan kata sandi itu.

Tanpa login, halaman admin mengarahkan ke `/admin/login`. Setelah masuk, sidebar admin dipakai untuk melihat pesan dan mengubah teks Beranda, Layanan, Visi Misi, serta Kontak.

## Catatan

Email, nomor WhatsApp, dan jam kerja masih berupa data contoh. Ubah dari menu Kontak di admin.
