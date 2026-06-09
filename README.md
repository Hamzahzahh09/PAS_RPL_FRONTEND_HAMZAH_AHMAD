# Protected Task Manager Frontend

Aplikasi frontend Next.js 14 (App Router) menggunakan TypeScript dan Tailwind CSS untuk mengelola tugas, terhubung ke backend NestJS.

## Fitur
- Login & Register dengan JWT yang disimpan di LocalStorage
- Tampilan responsif menggunakan Tailwind CSS
- Mengelola Tugas (Create, Read, Delete)
- Axios interceptor untuk menyisipkan header `Authorization` dan penanganan sesi kedaluwarsa

## Prasyarat
- Node.js versi 18+ terinstall
- Backend NestJS harus berjalan di `http://localhost:3000`

## Instalasi
1. Buka terminal di folder `nextjs-frontend`.
2. Jalankan perintah `npm install` untuk menginstall semua dependensi.

## Konfigurasi
File `.env.local` sudah disediakan, memastikan frontend mengarah ke endpoint API yang benar:
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Menjalankan Development Server
1. Jalankan perintah:
   ```bash
   npm run dev
   ```
2. Frontend akan menyala di `http://localhost:3001` (karena port 3000 digunakan oleh backend).
3. Buka browser dan pergi ke URL tersebut. Anda akan diarahkan ke halaman login.
