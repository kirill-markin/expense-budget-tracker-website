---
title: Kebijakan Privasi
description: Kebijakan privasi Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: November 2026
---
## Data yang Kami Kumpulkan

Saat Anda menggunakan versi cloud, kami menyimpan data keuangan yang Anda masukkan (transaksi, anggaran, dan nama rekening) dan alamat email Anda untuk autentikasi. Instalasi mandiri tidak mengirimkan data apa pun kepada kami.

## Pengelola

Layanan cloud Nentaf dikelola oleh SAMO DANNI EOOD (VAT: BG207395566). Kirill Markin membuat Nentaf. Situs pribadinya, [kirill-markin.com](https://kirill-markin.com/), juga terkait dengan ekosistem produk ini.

Kebijakan ini berlaku untuk situs web, aplikasi, API, dan layanan MCP jarak jauh yang kami kelola. Instalasi mandiri tetap berada di bawah kendali pengelolanya.

## Cara Kami Menggunakan Data Anda

Kami hanya menggunakan data keuangan Anda untuk menyediakan layanan. Kami tidak menjualnya atau menggunakannya untuk iklan. Kami hanya mengungkapkannya kepada klien pihak ketiga atas arahan Anda, misalnya ketika Anda memberikan otorisasi untuk koneksi MCP. Keamanan tingkat baris di Postgres mengisolasi setiap ruang kerja.

## MCP dan Klien AI Pihak Ketiga

Saat Anda menghubungkan klien AI ke layanan MCP terkelola, Nentaf memproses permintaan otorisasi OAuth, alat yang dipanggil beserta argumennya, ruang kerja yang dipilih, dan catatan keuangan yang diperlukan untuk memenuhi permintaan baca atau menjalankan operasi tulis yang telah disetujui. Perubahan lewat MCP tersimpan dalam data keuangan cloud yang sama dengan perubahan lewat aplikasi web.

Layanan menyimpan nama dan URL pengalihan klien yang terdaftar, metadata koneksi dan cakupan akses, waktu pembuatan, aktivitas, dan pencabutan, serta hash satu arah dari kode otorisasi OAuth, token akses, dan token penyegaran. Layanan tidak menyimpan token OAuth dalam bentuk aslinya. Layanan MCP menerima setiap panggilan alat dan mengembalikan hasil yang diminta. Riwayat percakapan klien AI tidak disimpan sebagai percakapan di dalam Nentaf.

Klien AI adalah pihak ketiga yang terpisah dan dapat memproses atau menyimpan prompt, argumen alat, serta data keuangan yang dikembalikan sesuai ketentuan dan kebijakan privasinya sendiri. Tinjau kebijakan klien sebelum menghubungkannya. Anda dapat mencabut koneksi MCP kapan saja melalui **Pengaturan > Akses agen dan program**. Lihat bagian Penghapusan Data di bawah untuk mengetahui cara meminta penghapusan akun Anda pada layanan cloud.

## Penyimpanan Data

Data cloud disimpan di AWS RDS (Postgres) di wilayah eu-central-1 dan dicadangkan secara otomatis setiap hari. Data dienkripsi saat disimpan dan saat dikirim.

## Cookie

Kami menggunakan cookie `session` untuk autentikasi (HttpOnly, Secure, SameSite=Lax). Kami tidak menggunakan cookie pelacakan. Kami juga tidak menggunakan layanan analitik pihak ketiga. Untuk analitik situs kami sendiri, kami menyimpan preferensi Anda dan, jika diizinkan, token ID pengunjung di penyimpanan lokal browser.

## Analitik Situs Web

Kami menggunakan alat analitik kami sendiri di nentaf.com untuk memahami bagaimana orang menemukan dan menggunakan situs ini, serta untuk memperbaiki halaman dan navigasinya.

Saat analitik situs web aktif di browser Anda, kami mencatat kunjungan ke halaman publik tertentu, sinyal bahwa halaman terlihat selama total setidaknya 10 detik dan Anda berinteraksi dengannya, serta klik pada tautan tertentu, seperti tautan untuk membuka aplikasi. Setiap peristiwa mencakup waktu dan ID halaman yang sudah ditetapkan. Untuk klik, kami juga mencatat ID tautan yang sudah ditetapkan. Saat suatu halaman dilihat, kami mencatat bahasa halaman, kategori umum perangkat, dan cara Anda sampai ke halaman tersebut, misalnya melalui pencarian. Jika kami mengenali situs perujuk dari daftar yang sudah ditetapkan, kami juga mencatat namanya.

Permintaan analitik tidak menyertakan cookie login, aktivitas di aplikasi Nentaf, data akun, data keuangan, teks yang Anda masukkan, URL lengkap termasuk URL perujuk, atau parameter URL.

Saat analitik aktif, kami memperkirakan negara asal koneksi Anda untuk menentukan apakah perlu meminta persetujuan. Kami menggunakan ID pengunjung persisten hanya dengan persetujuan Anda di Wilayah Ekonomi Eropa (EEA), Britania Raya, Åland, Guyana Prancis, Guadeloupe, Martinik, bagian Prancis dari Saint Martin, Réunion, dan Mayotte, serta jika kami tidak dapat menentukan negaranya. Dalam kondisi tersebut, kami menampilkan banner persetujuan jika Anda belum memilih. Di negara lain yang dapat kami identifikasi, kami otomatis menetapkan ID pengunjung kami sendiri jika pengaturan analitik Anda mengizinkannya dan Anda belum menolak.

ID dibuat secara acak dan membantu kami mengenali kunjungan kembali dari browser yang sama. Token untuk ID ini disimpan di penyimpanan lokal browser (`localStorage`). Setiap token berlaku selama 90 hari. Kami juga dapat mengaitkan sebagian interaksi dan klik dengan kunjungan ke halaman terkait.

Untuk peristiwa yang dicatat tanpa ID persisten, termasuk saat Anda belum memilih atau setelah Anda menolak ID, layanan kami dapat membuat pseudonim sementara dari alamat IP koneksi yang teramati melalui sumber tepercaya dan user-agent browser, jika kedua data tersebut dapat digunakan. Pseudonim itu hanya dapat mengaitkan aktivitas dalam satu hari kalender UTC yang sama. Kami menggunakan kunci acak baru setiap hari dan menghapusnya tidak lama setelah hari berakhir. Setelah kunci dihapus, alamat IP dan user-agent tidak bisa lagi digunakan untuk membuat ulang pseudonim hari itu. Peristiwa yang sudah tercatat pada hari tersebut tetap dapat memiliki pseudonim yang sama. Kami tidak menyimpan alamat IP atau user-agent mentah dalam data analitik.

Anda dapat menolak ID di banner. Untuk mencabut izin dan menghapus token yang tersimpan, nonaktifkan **Izinkan ID pengunjung** di **Pengaturan analitik** di bagian bawah halaman ini atau di footer situs. Untuk menghentikan semua permintaan analitik dari browser ini, nonaktifkan **Analitik situs web**. Token yang masih diizinkan tetap berada di penyimpanan lokal. Token tidak dapat digunakan setelah kedaluwarsa. Pilihan Anda tersimpan di browser ini. Jika mendeteksi sinyal Global Privacy Control (GPC) atau Do Not Track (DNT), kami menghentikan permintaan analitik, menghapus token yang tersimpan, dan mencabut izin sebelumnya. Kami tetap menyimpan penolakan sebelumnya, jika ada.

Catatan peristiwa di basis data analitik aktif dapat dihapus setelah berumur 90 hari. Pembersihan dijadwalkan setiap lima menit. Jika berhasil, proses ini menghapus secara berkelompok catatan yang sudah mencapai batas usia tersebut. Antrean pemrosesan terenkripsi diatur untuk menyimpan pesan selama satu hari. Antrean terenkripsi untuk pesan yang gagal diproses diatur untuk menyimpannya selama tiga hari. Cadangan RDS disimpan selama tujuh hari dan salinan harian AWS Backup selama 35 hari.

Untuk pertanyaan atau permintaan tentang analitik situs, hubungi [Dukungan](/id/support/). Proses penghapusan akun di aplikasi yang dijelaskan di bawah ini mencakup data akun di layanan cloud.

## Penghapusan Data

Anda dapat meminta penghapusan akun Anda pada layanan cloud melalui Pengaturan di aplikasi. Saat kami menyetujui permintaan tersebut, kami menghapus akun dan catatan pribadi Anda dari basis data yang digunakan layanan, serta menghapus ruang kerja yang hanya beranggotakan Anda. Setelah permintaan disetujui, kami menghapus secara terpisah identitas yang Anda gunakan untuk masuk dan file percakapan yang tersimpan.

Catatan keuangan dan tautan publik di ruang kerja bersama tetap ada, dan anggota lain tetap memiliki akses. Jika ruang kerja yang hanya beranggotakan Anda berisi data pribadi milik akun lain atau pengaturan berbagi data bulanan yang masih tertaut ke akun lain, meskipun fitur berbagi sudah dinonaktifkan, hubungi tim dukungan agar permintaan penghapusan Anda dapat ditinjau.

Cadangan rutin basis data dapat menyimpan salinan data hingga 35 hari. Cadangan lain, log layanan dan audit, serta salinan yang disimpan pihak ketiga mengikuti jadwal penyimpanan tersendiri. Pada instalasi mandiri, Anda mengendalikan basis data secara langsung.

## Sumber Terbuka

Seluruh basis kode bersifat sumber terbuka. Anda dapat mengaudit secara langsung apa yang dilakukan aplikasi terhadap data Anda.
