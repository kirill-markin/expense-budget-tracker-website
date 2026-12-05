---
title: "Cara Mengimpor Rekening Koran ke Aplikasi Pencatat Pengeluaran"
description: "Baca rekening koran CSV atau PDF dengan agen AI, periksa duplikat dan transfer, lalu cocokkan saldo sebelum mengimpor baris yang Anda setujui."
date: "2026-03-16"
updated: "2026-09-05"
image: "/blog/how-to-import-bank-statements-into-an-expense-tracker-v2.png"
keywords:
  - "impor rekening koran ke aplikasi pencatat pengeluaran"
  - "impor mutasi rekening dari CSV"
  - "impor rekening koran dari PDF"
  - "baca rekening koran dengan AI"
  - "rekonsiliasi rekening koran"
  - "pencatat pengeluaran tanpa menghubungkan rekening bank"
---

Rekening koran atau laporan transaksi kartu untuk periode yang sudah berakhir mungkin tampak siap diimpor. Coba cek dulu catatan Anda. Beberapa transaksi mungkin sudah tercatat dari struk. Pembayaran tagihan kartu juga mudah terbaca sebagai pengeluaran baru, meski pembeliannya sudah dicatat beberapa minggu sebelumnya.

Untuk **mengimpor rekening koran ke aplikasi pencatat pengeluaran** dengan aman, simpan file asli dari bank dan minta agen AI menyiapkan draf yang bisa Anda periksa. Setujui hanya baris yang Anda pahami. Setelah impor, cocokkan saldo setiap rekening yang terdampak.

Nentaf tidak menyediakan fitur bawaan untuk mengunggah CSV atau PDF sekali klik dan tidak mempertahankan koneksi ke bank. Dalam alur ini, agen AI atau skrip eksternal membaca rekening koran dan mengakses Nentaf. Anda memeriksa draf dan menentukan perubahan mana yang boleh dijalankan di buku besar.

![Petugas pos memeriksa paket di jalur sortir. Satu paket duplikat disisihkan.](/blog/how-to-import-bank-statements-into-an-expense-tracker-v2.png)

## Mulai dari satu file yang mudah ditelusuri

Simpan rekening koran asli tanpa mengubahnya. Beri agen salinan sebagai lampiran atau tunjukkan lokasi persis file salinannya. Sebutkan rekening, mata uang, serta tanggal awal dan akhir periode yang sudah berakhir.

Usahakan satu file hanya mencakup satu rekening dan satu periode. Jika file dari bank menggabungkan dua kartu, mencampur transaksi tertunda dengan transaksi yang sudah dibukukan, atau memuat periode yang tumpang tindih, pisahkan data itu saat memeriksanya sebelum Anda menyeragamkan format transaksi. Dengan begitu, selisih saldo lebih mudah ditelusuri.

Untuk periode yang sudah berakhir, impor hanya transaksi yang sudah dibukukan. Nominal, deskripsi, atau tanggal transaksi yang masih tertunda bisa berubah. Masukkan transaksi tertunda ke daftar pantauan terpisah sampai bank membukukannya.

Risiko salah baca bergantung pada format file. CSV menyimpan mutasi rekening dalam kolom terstruktur. PDF bisa berisi teks yang dapat diekstrak atau gambar halaman.

- CSV terstruktur biasanya paling mudah diolah. Agen tetap perlu memastikan karakter pemisah kolom, format tanggal, pemisah desimal, mata uang, dan cara nominal ditulis. Debit dan kredit bisa muncul di kolom terpisah atau di satu kolom dengan tanda positif atau negatif.
- Di PDF berbasis teks, posisi kolom bisa bergeser saat data diekstrak meski teks transaksinya terbaca. Pada setiap baris draf, cantumkan nomor halaman beserta nomor urut transaksi atau referensi baris agar Anda bisa mengecek sumbernya.
- PDF hasil pemindaian atau PDF yang hanya berisi gambar perlu dibaca dengan OCR atau alat pembaca gambar. Halaman yang terpotong, cetakan samar, dan kolom yang menyatu kadang membuat data tak bisa dibaca dengan akurat. Jika tanggal, nominal, mata uang, atau saldo kurang jelas, hentikan proses dan minta file yang lebih jelas atau konfirmasi manual.

Keandalan **alat AI pembaca rekening koran** bergantung pada kualitas file dan akses alat ke isinya. Meski tabelnya rapi, cek bahwa setiap baris dan digit terbaca dengan benar.

## Periksa transaksi dengan tabel ini

Minta agen membuat draf di luar buku besar. Setiap transaksi yang sudah dibukukan harus mendapat tepat satu baris pemeriksaan, termasuk duplikat dan transaksi yang dikecualikan. Gunakan urutan kolom berikut.

| Kolom | Isi |
|---|---|
| `source_ref` | Nomor baris CSV, atau nomor halaman PDF beserta nomor urut transaksi atau referensi baris |
| `posted_at` | Tanggal dan waktu pembukuan jika tersedia di sumber. Cantumkan zona waktu hanya jika tercantum di sumber atau dikonfirmasi pengguna |
| `raw_description` | Deskripsi persis seperti di sumber, termasuk nama penjual apa adanya |
| `statement_amount` | Nominal debit, kredit, atau nominal bertanda persis seperti di sumber |
| `currency` | Mata uang yang tercantum di sumber. Jangan menyimpulkan mata uang dari simbol tanpa mengonfirmasinya |
| `ledger_amount` | Nominal yang sudah disesuaikan dengan aturan tanda positif dan negatif di buku besar |
| `target_account` | Rekening tujuan yang tepat, dipilih dari rekening yang sudah ada di ruang kerja |
| `proposed_kind` | Nilai persis yang diizinkan skema saat ini untuk jenis mutasi ini |
| `proposed_category` | Nama kategori persis seperti yang tercatat, atau nilai yang diwajibkan skema untuk transfer tanpa kategori |
| `transfer_match` | Rekening di sisi lain transfer beserta referensi sumbernya, atau `unresolved` |
| `duplicate_candidate` | Entri buku besar yang mungkin cocok beserta buktinya, atau `none found` |
| `uncertainty` | Teks, tanggal, nominal, rekening, mata uang, atau klasifikasi yang masih belum jelas |
| `decision` | `insert`, `match existing`, `exclude`, atau `needs review` |

Misalnya, jika transaksi sudah Anda catat dari struk, pertahankan barisnya di tabel dengan keputusan `match existing`. Bukti dari rekening koran tetap tersimpan dan transaksi itu cukup dicocokkan dengan entri yang sudah ada.

Simpan deskripsi dan nominal asli meski agen sudah merapikan kolom lain. Keduanya memudahkan Anda memeriksa sumber jika kategori yang diusulkan atau tanda nominal tampak keliru.

## Hubungkan agen dan periksa data sebelum mengubahnya

Untuk agen di terminal atau skrip yang mengirim permintaan HTTP langsung, mulai dari permintaan berikut.

```text
GET https://api.nentaf.com/v1/
```

Ikuti petunjuk dalam respons penemuan API dan selesaikan verifikasi dengan kode dari email. Simpan `ApiKey` jangka panjang yang Anda terima di luar memori obrolan. Permintaan terautentikasi memakai `Authorization: ApiKey <key>`. Lihat [panduan penyiapan agen AI](/id/docs/agent-setup/) untuk langkah lengkapnya.

Sebelum menyusun SQL, minta agen melakukan pemeriksaan berikut.

1. Konfirmasikan akun yang dipakai untuk masuk dan ruang kerja yang tepat.
2. Pilih ruang kerja tujuan atau sertakan ID-nya dalam permintaan.
3. Panggil `GET /v1/schema` untuk melihat relasi dan kolom yang saat ini diizinkan.
4. Gunakan `POST /v1/sql/query` untuk memeriksa rekening tujuan yang tepat, mata uangnya, kategori yang sudah ada, dan titik terakhir saat saldonya dipastikan cocok.
5. Sebelum mengusulkan perubahan, cari entri yang sudah ada di buku besar selama periode rekening koran beserta rentang tambahan untuk mengecek duplikat.

Saat membuat skrip impor, gunakan daftar kolom dari skema yang berlaku. [Referensi API](/id/docs/api/) menjelaskan endpoint dan aturan SQL. Periksa `/v1/schema` untuk mengetahui relasi dan kolom mana yang saat ini menerima operasi tulis.

Jika klien mendukung MCP, Anda juga bisa menggunakan alamat berikut.

```text
https://mcp.nentaf.com/mcp
```

Koneksi MCP memakai OAuth di browser. Untuk HTTP langsung, kredensialnya adalah `ApiKey`. Minta cakupan `expenses:read` untuk memakai `list_workspaces`, `get_schema`, dan `sql_query`. Tambahkan cakupan opsional `expenses:write` hanya ketika klien siap memanggil `sql_execute`. Cara menghubungkan klien dan menyetujui operasi dijelaskan di [panduan konektor MCP](/id/docs/mcp-connector/).

Kedua jalur mengembalikan maksimal 100 baris per kueri. API langsung juga membatasi dampak setiap permintaan perubahan hingga 100 baris. Jika satu periode memuat lebih banyak baris, pecah kueri baca menurut rentang tanggal atau bagian file sumber yang tidak tumpang tindih. Tunjukkan bahwa setiap transaksi yang sudah dibukukan muncul tepat satu kali di tabel pemeriksaan.

## Cari kemungkinan duplikat dalam rentang yang jelas

Jalankan kueri untuk rekening tujuan dari tiga hari kalender sebelum awal periode sampai tiga hari kalender sesudah akhir periode. Rentang tambahan ini membantu menemukan transaksi yang sudah dicatat dari struk atau pernah diimpor saat tanggal pembelian dan tanggal pembukuan berbeda. Periksa bukti untuk setiap dugaan duplikat dalam rentang itu sebelum menyimpulkan bahwa kedua barisnya mencatat transaksi yang sama.

Jika rekening koran dan buku besar sama-sama mencantumkan ID transaksi bank yang konsisten, ID yang cocok menjadi bukti kuat bahwa transaksi itu sudah tercatat. Jika salah satu sumber tidak memuat ID tersebut, tandai kemungkinan duplikat saat semua kriteria berikut terpenuhi.

- Rekening tujuan sama
- Mata uang sama
- Nominal dan tandanya sama persis
- Selisih tanggal paling lama tiga hari kalender

Lalu bandingkan deskripsi asli, nama pihak dalam transaksi yang sudah diseragamkan, keterangan referensi, dan bukti dari struk jika ada. Dua pembelian di tempat yang sama bisa bernilai persis sama. Minta agen menampilkan kemungkinan duplikat untuk Anda periksa sebelum menghapus, mengubah, atau melewati baris tersebut.

[Panduan pemindaian struk (bahasa Inggris)](/blog/ai-receipt-scanner-expense-tracker/) menjelaskan cara memeriksa rincian satu pembelian, seperti penjual, barang, pajak, tip, dan total. Rekening koran menjadi bukti mutasi rekening dan bisa menunjukkan saldo awal dan akhir. Jika keduanya mencatat pembelian yang sama, cocokkan struk dan baris rekening koran dengan satu entri.

## Gunakan kategori yang sudah ada di buku besar

Periksa kategori di ruang kerja tujuan dan gunakan nama yang sama saat mengelompokkan transaksi. Anggap nama penjual sebagai petunjuk awal. Jika deskripsi hanya menyebut pemroses pembayaran, nama lokapasar, atau keterangan transfer yang asing, kategori akan lebih sulit dipastikan.

Tandai baris yang belum jelas sebagai `needs review`. Catat singkat apa yang perlu dikonfirmasi beserta referensi baris sumbernya. Jika kategorinya belum jelas, biarkan kolom itu kosong.

Untuk pengembalian dana, tampilkan mutasinya di rekening beserta tanda nominal asli. Ikuti cara ruang kerja itu biasa mencatat pengembalian dana. Periksa asal dana sebelum menggolongkan nominal positif sebagai pemasukan.

## Catat transfer tanpa menambah pengeluaran

Transfer internal memindahkan saldo dari satu rekening ke rekening lain tanpa menambah pengeluaran. Jika Anda memantau kedua rekening, catat uang yang keluar dari rekening asal dan uang yang masuk ke rekening tujuan. Hubungkan kedua mutasi sesuai skema yang berlaku agar total pengeluaran tetap sama.

- Perpindahan dana dari rekening giro ke tabungan adalah transfer internal jika keduanya Anda pantau.
- Pembelian dengan kartu kredit tercatat sebagai pengeluaran di rekening kartu.
- Pembayaran dari rekening giro ke rekening kartu kredit yang Anda pantau tercatat sebagai transfer. Pengeluarannya sudah dicatat saat pembelian.
- Biaya bank yang muncul terpisah tetap dihitung sebagai pengeluaran, termasuk biaya yang tercantum bersama transfer.
- Untuk transfer beda mata uang, gunakan nominal dan mata uang dari rekening koran masing-masing. Jika data salah satu sisi belum ada, jangan menebak nilai konversinya.

Jika rekening di sisi lain transfer atau rekening korannya belum tersedia, biarkan `transfer_match` bernilai `unresolved`. Jangan mengarang mutasi di rekening pasangan atau menyetujui baris itu sebagai pengeluaran biasa demi menyelesaikan impor. Lihat [kapan transfer bank dihitung sebagai pengeluaran (bahasa Inggris)](/blog/do-bank-transfers-count-as-expenses/).

Tetapkan aturan pencatatan untuk pembayaran ke atau dari rekening yang tidak Anda pantau dalam anggaran. Pembayaran tersebut bisa berupa pembelian, pelunasan utang, setoran investasi, penggantian biaya, atau transaksi lain. Jika deskripsi bank hanya menyebut “transfer”, tetap periksa tujuan pembayarannya.

## Beri persetujuan untuk satu batch impor

Setelah setiap transaksi yang sudah dibukukan mendapat keputusan, minta agen menampilkan ringkasan di bawah. Keputusan `needs review` berlaku untuk baris yang masih perlu diperiksa.

- Ruang kerja, rekening yang tercantum di rekening koran, mata uang, dan periode
- Jumlah baris transaksi yang sudah dibukukan serta total debit, total kredit, atau total nominal bertanda sesuai penyajian di rekening koran
- Baris yang sudah cocok dengan entri di buku besar
- Baris yang dikecualikan dari impor beserta alasannya
- Kemungkinan duplikat dan transfer yang belum dikonfirmasi
- Pernyataan SQL persis untuk satu batch kecil, disusun berdasarkan skema yang berlaku
- Jumlah baris yang diperkirakan terdampak

Sebutkan secara jelas perubahan yang Anda setujui. Anda bisa memakai contoh berikut.

```text
Saya hanya menyetujui batch impor rekening koran nomor [nomor].
Ruang kerja: [nama dan ID]
Rekening yang tercantum di rekening koran: [nama rekening dan ID]
Periode: [tanggal mulai hingga tanggal akhir]
Referensi sumber yang disetujui: [daftar persisnya]
Perkiraan jumlah baris yang terdampak: [jumlah]
Jalankan hanya SQL yang tercantum di pratinjau terakhir, tanpa perubahan.
Jangan ubah baris lain. Berhenti setelah memeriksa hasilnya lewat kueri ulang.
```

Jika ruang kerja, rekening, SQL, daftar baris sumber, atau dampak yang diperkirakan berubah, minta pratinjau dan persetujuan baru sebelum melanjutkan.

## Impor per batch kecil dan periksa hasilnya

Untuk API langsung, kirim satu pernyataan `INSERT`, `UPDATE`, atau `DELETE` yang sudah disetujui per permintaan ke `POST /v1/sql/execute`. Untuk MCP, gunakan `sql_execute` dengan cakupan `expenses:write`. Satu pernyataan `INSERT` bisa menambahkan beberapa baris. Jaga agar setiap batch cukup kecil untuk diperiksa baris demi baris dengan tabel pemeriksaan. Mulai dari batch terkecil yang masuk akal, misalnya dua mutasi dari satu transfer atau beberapa transaksi biasa. Lanjutkan jika hasil kueri ulang sudah sesuai dan batch berikutnya sudah mendapat pratinjau serta persetujuan tersendiri.

Setiap selesai menjalankan satu batch, baca kembali baris yang sama lewat `/v1/sql/query` atau `sql_query`. Bandingkan rekening, tanggal dan waktu, nominal beserta tandanya, mata uang, jenis transaksi, kategori, dan hubungan antara kedua sisi transfer dengan pratinjau yang disetujui. Cocokkan juga setiap baris hasil kueri ulang dengan referensi sumber yang Anda setujui. Tetap periksa isi buku besar meski respons HTTP menyatakan operasi berhasil.

Kerjakan koreksi data secara terpisah. Jika kueri ulang menemukan nilai yang salah atau entri lama perlu diperbaiki, siapkan pernyataan `UPDATE` atau `DELETE` khusus untuk koreksi itu, jelaskan dampaknya, lalu minta persetujuan baru.

## Cocokkan saldo setiap rekening yang terdampak

Jika rekening koran mencantumkan saldo awal dan akhir, hitung dengan aturan debit, kredit, dan saldo yang dipakai bank pada laporan itu.

```text
Saldo akhir yang diharapkan menurut rekening koran
  = saldo awal rekening koran + jumlah mutasi yang sudah dibukukan menurut rekening koran
```

Untuk buku besar, mulai dari saldo terakhir yang sudah dipastikan benar. Saldo pada awal periode rekening koran belum tentu sudah direkonsiliasi.

```text
Saldo buku besar yang diharapkan pada akhir rentang perhitungan
  = saldo buku besar terakhir yang sudah dipastikan benar
  + jumlah mutasi bertanda di buku besar setelah titik acuan tersebut hingga akhir rentang perhitungan
```

Tunjukkan cara menyesuaikan debit, kredit, atau utang kartu dalam laporan bank dengan aturan tanda positif dan negatif di buku besar. Setelah penyesuaian itu, hasil perhitungan buku besar harus sama dengan saldo akhir rekening tersebut. Cocokkan juga referensi sumber dari baris yang diimpor dengan tabel pemeriksaan. Setiap baris yang sudah dibukukan harus diimpor, dicocokkan dengan entri yang sudah ada, atau secara jelas ditandai sebagai dikecualikan.

Jika impor menambahkan atau mencocokkan kedua sisi transfer internal, rekonsiliasi saldo kedua rekening dengan rekening koran masing-masing atau dengan saldo acuan yang sudah dipastikan benar. Saldo rekening asal bisa cocok meski mutasi di rekening tujuan tercatat tanpa dasar atau tercatat dua kali.

File ekspor mutasi rekening dalam format CSV kadang tidak memuat saldo awal dan akhir. Jika demikian, gunakan saldo dari bank pada tanggal dan waktu yang tepat, atau saldo acuan terakhir yang sudah dipastikan benar. Tanpa acuan saldo, Anda masih bisa memeriksa kelengkapan baris dan totalnya. Untuk menuntaskan **rekonsiliasi rekening koran**, Anda perlu salah satu acuan tersebut.

Hentikan proses jika ada selisih saldo yang belum bisa dijelaskan di rekening mana pun, baris sumber yang belum selesai diperiksa, nominal atau mata uang yang meragukan, atau kemungkinan duplikat atau transfer yang belum dikonfirmasi. Jangan menambah transaksi untuk menutup selisih. Simpan draf dan telusuri masalahnya dengan [panduan mencocokkan anggaran dengan saldo bank (bahasa Inggris)](/blog/how-to-reconcile-your-budget-with-your-bank-balance/).

## Ketahui ke mana data rekening koran dikirim

Meski Anda memakai **aplikasi pencatat pengeluaran tanpa menghubungkan rekening bank**, file rekening koran masih bisa diproses di luar perangkat Anda.

Klien AI atau penyedia model yang Anda pilih dapat memproses file CSV atau PDF beserta informasi keuangan di dalamnya. Periksa ketentuan pengelolaan datanya dan beri akses hanya ke file yang diperlukan. Dalam alur ini, agen mengirim kueri SQL dan operasi tulis terstruktur yang sudah disetujui ke Nentaf. Nentaf mengembalikan baris data terstruktur hasil kueri. Agen membaca file rekening koran asli di luar Nentaf dan tidak mengunggahnya ke aplikasi.

Hosting mandiri Nentaf hanya menentukan di mana aplikasinya berjalan. Agen AI, alat OCR, dan layanan penyedia model adalah sistem terpisah dengan batas akses data masing-masing. Jika Anda ingin menghindari koneksi yang terus aktif ke bank, baca [cara kerja aplikasi anggaran tanpa koneksi ke bank (bahasa Inggris)](/blog/budget-app-without-bank-linking/) sebelum memilih alat untuk tiap tahap.

## Contoh prompt yang bisa dipakai kembali

```text
Siapkan impor rekening koran atau laporan transaksi kartu dari [lokasi file atau lampiran]
ke Nentaf. Gunakan ruang kerja [nama] dan rekening [nama] untuk periode yang sudah berakhir,
dari [tanggal mulai] hingga [tanggal akhir].

Jangan tulis data dulu. Simpan file asli tanpa mengubahnya. Tentukan format file:
CSV terstruktur, PDF berbasis teks, atau PDF hasil pindai atau hanya gambar. Laporkan
kendala saat membaca file. Kecualikan transaksi yang masih tertunda. Buat tabel pemeriksaan
persis seperti di artikel ini. Untuk setiap baris yang sudah dibukukan, cantumkan referensi
sumber, deskripsi asli, nominal asli, nominal yang sudah disesuaikan dengan aturan tanda
di buku besar, dan hal yang masih perlu dikonfirmasi.

Jika memakai HTTP langsung, mulai dari https://api.nentaf.com/v1/ dan ikuti petunjuk
dalam respons penemuan API. Gunakan ApiKey jangka panjang yang diterima atau sudah tersimpan.
Konfirmasikan akun lewat /me dan pastikan ruang kerja tujuan. Periksa /v1/schema
dan baca data melalui /v1/sql/query. Untuk MCP, gunakan list_workspaces, get_schema,
dan sql_query dengan expenses:read. Minta expenses:write hanya untuk menjalankan
operasi tulis sql_execute yang sudah disetujui.

Sebelum mengusulkan SQL, cari transaksi yang sudah ada di rekening tujuan dari tiga hari
kalender sebelum awal periode sampai tiga hari kalender sesudah akhir periode. Patuhi batas
100 baris per hasil kueri. Jika perlu, bagi kueri menjadi beberapa rentang tanpa tumpang
tindih. Tandai kemungkinan duplikat dan beri tahu saya. Gunakan kategori yang sudah ada.
Catat pembayaran tagihan kartu kredit dan perpindahan dana antarrekening yang dipantau
sebagai transfer. Hubungkan kedua mutasi yang benar-benar terjadi sesuai skema yang berlaku.
Jika mutasi pasangannya belum tersedia, biarkan berstatus unresolved dan jangan mengarangnya.

Tampilkan tabel pemeriksaan lengkap, jumlah baris, total dari sumber, bukti kemungkinan
duplikat, pasangan mutasi transfer, baris yang dikecualikan, dan semua hal yang belum
jelas. Lalu tampilkan pernyataan SQL persis berdasarkan skema yang berlaku untuk satu
batch kecil dan jumlah baris yang diperkirakan terdampak. Tunggu persetujuan saya untuk
batch itu.

Setelah disetujui, jalankan hanya satu pernyataan INSERT, UPDATE, atau DELETE itu melalui
/v1/sql/execute atau sql_execute. Jalankan kueri ulang untuk baris yang sama dan bandingkan
dengan pratinjau yang disetujui. Cocokkan saldo setiap rekening yang terdampak dengan saldo
akhir pada rekening koran atau dengan saldo acuan yang sudah dipastikan benar pada satu
waktu yang tepat.
Jika masih ada yang belum bisa dijelaskan, berhenti tanpa menambahkan baris untuk menutup
selisih.
```

Setelah impor selesai, Anda punya bukti asli, keputusan untuk setiap baris sumber, dan catatan perubahan buku besar yang sudah disetujui. Anda juga bisa menjelaskan saldo setiap rekening yang direkonsiliasi.
