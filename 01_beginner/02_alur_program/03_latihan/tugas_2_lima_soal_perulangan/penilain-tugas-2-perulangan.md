# Penilaian Tugas 2 — Lima Soal Perulangan

> Catatan metode: hasil setiap program ditelusuri secara manual (tidak dijalankan di lingkungan eksekusi). Untuk kode sependek ini, penelusuran manual cukup andal, tetapi sebaiknya Anda tetap menjalankannya sendiri untuk memastikan.

## Ringkasan Nilai

| No  | Soal                         | Kebenaran Kode                 | Kepatuhan Batasan | Nilai  |
| --- | ---------------------------- | ------------------------------ | ----------------- | ------ |
| 1   | Jumlah bilangan ganjil 1–100 | Benar (hasil 2500)             | Sesuai            | 9/10   |
| 2   | Faktorial                    | Benar (10! = 3628800)          | Sesuai            | 9/10   |
| 3   | Segitiga bintang             | Benar                          | Sesuai            | 9/10   |
| 4   | Hitung huruf vokal           | **Belum memenuhi syarat soal** | Sesuai            | 6/10   |
| 5   | Balik string                 | Benar                          | Sesuai            | 9/10   |
| —   | Alasan pemilihan perulangan  | Cukup, belum membandingkan     | —                 | 6,5/10 |

**Nilai akhir: 7,5 / 10**

**Status syarat selesai:** belum sepenuhnya terpenuhi. Syarat pertama ("kelima soal berjalan benar") gagal pada soal 4 karena soal meminta huruf besar/kecil diabaikan, sedangkan kode belum menanganinya. Perbaikannya kecil (satu baris), sehingga status ini mudah dibalik.

---

## Pembahasan per Soal

### Soal 1 — Jumlah bilangan ganjil 1 sampai 100 (9/10)

Kode benar: perulangan `for` dari 1 sampai 100, kondisi `i % 2 !== 0` menyaring bilangan ganjil, dan hasilnya 2500.

Alasan Anda memakai `for` (jumlah iterasi sudah diketahui) tepat dan menjadi alasan standar yang benar.

Catatan kecil: ada salah ketik pada pesan keluaran ("ganji" seharusnya "ganjil"). Selain itu, terdapat cara yang tidak memerlukan `if`, yaitu memulai dari 1 dan menaikkan `i += 2`. Cara Anda tetap sah dan lebih mudah dibaca, jadi ini sekadar wawasan tambahan, bukan kesalahan.

### Soal 2 — Faktorial (9/10)

Kode benar. Memulai perulangan dari 2 adalah keputusan yang tepat karena perkalian dengan 1 tidak mengubah hasil. Nilai awal `hasil = 1` juga benar dan otomatis menangani kasus angka 0 (0! = 1) karena perulangan tidak berjalan.

Alasan Anda yang paling matang ada di soal ini: Anda menyebut bahwa `for` memusatkan inisialisasi, kondisi, dan perubahan nilai di satu tempat sehingga mengurangi risiko lupa menaikkan penghitung, dan variabel iterasi hanya hidup di dalam blok `for`. Itu argumen yang benar dan tidak banyak pemula yang sampai ke sana.

Catatan:

- Soal menyebut contoh angka 5 dan 10, tetapi Anda hanya menguji 10. Karena kata "misal", ini tidak melanggar, tetapi menguji juga 5 (hasil 120) dan 0 (hasil 1) akan memperkuat keyakinan bahwa kode Anda benar.
- Anda jujur bahwa konsep faktorial dibantu AI. Kejujuran itu patut dihargai. Saran saya: hitung manual 5! = 5 × 4 × 3 × 2 × 1 di kertas satu kali, lalu cocokkan dengan jejak variabel `hasil` dalam kode Anda. Setelah itu soal sejenis tidak akan terasa asing lagi.
- Batas teknis untuk diketahui: tipe `Number` kehilangan presisi mulai sekitar 19!. Untuk soal ini tidak berdampak.

### Soal 3 — Segitiga bintang (9/10)

Kode benar dan sesuai ketentuan: setiap baris dibangun dengan `baris += "*"`, bukan memakai `repeat`. Deklarasi `let baris = ""` di dalam perulangan luar sudah tepat, sehingga baris ter-reset setiap iterasi. Kesalahan umum pemula di sini adalah menaruhnya di luar, dan Anda tidak melakukannya.

Alasan nested `for` (satu untuk baris, satu untuk jumlah bintang) benar dan jelas. Kelemahannya: Anda menjelaskan mengapa dua perulangan, tetapi tidak menjelaskan mengapa `for` dan bukan `while`. Padahal itulah yang diminta syarat selesai. Jawaban singkatnya sama dengan soal 1: jumlah iterasi kedua perulangan diketahui sejak awal (`tinggi` dan `i`).

Catatan kecil: nama variabel `b` kurang deskriptif; `kolom` atau `j` lebih mudah dibaca.

### Soal 4 — Jumlah huruf vokal (6/10)

Ini soal yang perlu diperbaiki.

**Masalah utama (kesalahan, bukan sekadar saran):** soal meminta perbedaan huruf besar/kecil diabaikan. Kode Anda membandingkan `huruf === v` dengan `vokal = "aiueo"` (huruf kecil semua). Akibatnya, kalimat "Apel" menghasilkan 1 (hanya "e"), padahal jawaban yang benar adalah 2. Kode lolos pada data uji Anda hanya karena kata "main" kebetulan seluruhnya huruf kecil. Dengan kata lain, ujinya tidak cukup menantang untuk memperlihatkan bug.

**Masalah kedua:** soal meminta _kalimat_, sedangkan data uji Anda hanya satu kata. Kalimat memuat spasi, huruf kapital, dan mungkin tanda baca; semua itu tidak teruji.

**Masalah ketiga (klaim yang kurang tepat):** Anda menulis bahwa perulangan kedua "lebih efisien" daripada `if` dengan banyak kondisi. Itu tidak benar secara kinerja. Perulangan bersarang tetap melakukan hingga lima perbandingan per huruf, sama dengan rangkaian `if`, bahkan tanpa `break` ia terus membandingkan setelah menemukan kecocokan. Keunggulan nyata pendekatan Anda adalah **keterbacaan dan kemudahan diubah**: daftar vokal berada di satu variabel, bukan tersebar dalam lima kondisi. Gunakan alasan itu, bukan "efisien".

**Versi yang benar dan lengkap:**

```js
const kalimat = "Saya Belajar JavaScript Setiap Hari";
const vokal = "aiueo";
let jumlahVokal = 0;
for (const huruf of kalimat.toLowerCase()) {
  for (const v of vokal) {
    if (huruf === v) {
      jumlahVokal += 1;
    }
  }
}
console.log(`Jumlah vokal dalam kalimat: ${jumlahVokal}`);
```

Perubahannya: `.toLowerCase()` pada kalimat, data uji berupa kalimat berhuruf campuran, dan nama variabel `jumlahVokal` (sebelumnya `jumlahVocal`, ejaan berbeda dari variabel `vokal` di sebelahnya).

### Soal 5 — Membalik string (9/10)

Kode benar dan elegan: `stringBaru = huruf + stringBaru` menaruh setiap huruf di depan hasil sebelumnya, sehingga urutan terbalik tanpa perlu indeks. Anda juga berhasil menemukan sendiri teknik utamanya (menyusun dari depan), dan itu inti soalnya.

Alasan `for...of` sudah benar secara arah: Anda tidak butuh indeks, hanya setiap karakter. Agar lebih kuat, tambahkan pembandingnya: alternatif `for` berindeks mundur (`i = panjang - 1` sampai 0) menyelesaikan hal yang sama tetapi memerlukan pengelolaan indeks yang tidak perlu di sini.

Catatan kecil: pesan "versi terbaik dari node" adalah candaan yang menyenangkan, tetapi ganti dengan "hasil pembalikan" bila ini dikumpulkan sebagai tugas formal.

---

## Penilaian Alasan Pemilihan Perulangan (6,5/10)

Syarat selesai meminta Anda menjelaskan _kenapa memilih_ `for`, `for...of`, atau `while`. Kata "memilih" berarti ada perbandingan. Kondisi saat ini:

| Soal | Alasan menyebut alternatif yang ditolak?                    |
| ---- | ----------------------------------------------------------- |
| 1    | Tidak                                                       |
| 2    | **Ya** (dibandingkan dengan `while`)                        |
| 3    | Tidak                                                       |
| 4    | Tidak (hanya dibandingkan dengan `if`, dan klaimnya keliru) |
| 5    | Tidak                                                       |

Hanya soal 2 yang memenuhi harapan dengan baik. Empat soal lainnya menjelaskan "mengapa ini cocok", tetapi tidak "mengapa yang lain kurang cocok".

### Tanggapan atas pernyataan penutup Anda

Anda menulis bahwa alasan Anda berorientasi pada kebutuhan, bukan pada benar-tidaknya sebuah cara, karena Anda mengutamakan solusi tercepat. Sebagian benar, sebagian perlu saya bantah:

- **Yang benar:** berpikir dari kebutuhan adalah dasar pemilihan perulangan yang sehat. Aturan praktisnya memang begitu: `for` bila jumlah iterasi diketahui, `for...of` bila hanya butuh setiap elemen, `while` bila berhenti berdasarkan kondisi yang tidak diketahui jumlahnya. Itu sudah merupakan "kebutuhan".
- **Yang keliru:** menganggap menimbang cara 1 versus cara 2 sebagai pemborosan waktu. Pada soal ini, jawabannya bisa dicapai dalam satu kalimat per soal. Dan pada tugas ini, itu justru syarat penyelesaian.
- **Bukti dari kode Anda sendiri:** orientasi "tercepat" yang tidak disertai verifikasi menghasilkan bug pada soal 4. Menemukan solusi cepat yang salah bukan lebih cepat, karena perbaikannya tetap memakan waktu, dan di proyek nyata biayanya lebih mahal. Kecepatan yang sebenarnya adalah cepat menuju solusi yang benar.

Kebiasaan sederhana yang menyelesaikan keduanya: sebelum menganggap sebuah soal selesai, ajukan dua pertanyaan: _"Data apa yang bisa merusak kode ini?"_ dan _"Kenapa bukan `while`?"_ Keduanya memakan kurang dari satu menit.

---

## Hal yang Layak Diapresiasi

1. **Kejujuran tentang bantuan AI.** Anda menyebut dengan jelas soal mana yang dibantu dan pada bagian apa (konsep faktorial, konsep soal segitiga, satu teknik penyusunan string). Pembedaan "tidak paham konsep soal" versus "tidak paham konsep kode" juga matang: itu dua hal yang berbeda dan Anda tahu bedanya.
2. **Kepatuhan batasan sempurna.** Tidak ada rekursi, tidak ada function buatan sendiri, semua input diambil dari variabel.
3. **Penguasaan ruang lingkup variabel.** Penempatan `let baris = ""` di dalam perulangan luar dan argumen tentang variabel iterasi yang "hanya hidup di bagian for" menunjukkan pemahaman yang melampaui sekadar menyalin pola.
4. **Pilihan alat yang tepat pada soal 5.** `for...of` untuk karakter tanpa indeks adalah pilihan yang benar, dan teknik menyusun dari depan Anda temukan sendiri.
5. **Konsistensi dan kerapian.** Format kode seragam, komentar menjelaskan alasan, dan hasil dicetak dengan label yang jelas.
6. **Kemampuan memberi alasan yang berbobot.** Argumen pada soal 2 menunjukkan Anda mampu berpikir seperti itu. Tinggal diterapkan secara konsisten pada soal lain.

---

## Kritik dan Saran (Ringkas, Berurutan Prioritas)

1. **Perbaiki soal 4 dengan versi pada bagian pembahasan.** Ini satu-satunya hal yang menghalangi status selesai.
2. **Lengkapi alasan di soal 1, 3, 4, 5** dengan satu kalimat pembanding: "bukan `while` karena …". Untuk soal 1, 3, dan 4: jumlah iterasi diketahui atau berasal dari isi data. Untuk soal 5: `for...of` lebih sederhana dari `for` berindeks.
3. **Biasakan menguji dengan data yang sengaja menyulitkan:** huruf kapital, spasi, string kosong, angka 0. Kebiasaan ini menangkap bug seperti soal 4 sebelum orang lain menemukannya.
4. **Hapus klaim "lebih efisien"** pada soal 4. Ganti dengan "lebih mudah dibaca dan diubah".
5. **Hitung faktorial sekali secara manual** agar konsepnya tidak lagi bergantung pada bantuan.

## Penutup

Fondasi Anda sudah baik: empat dari lima soal benar, pola pikir Anda terhadap lingkup variabel dan pemilihan alat sudah terarah, dan kejujuran Anda adalah aset yang akan sangat berguna dalam belajar jangka panjang. Selisih antara 7,5 dan nilai tinggi bukan soal kemampuan, melainkan kebiasaan: menguji dengan data yang tajam dan membandingkan pilihan secara singkat. Keduanya mudah dilatih, dan dengan satu perbaikan kecil pada soal 4, tugas ini dapat dinyatakan selesai.
