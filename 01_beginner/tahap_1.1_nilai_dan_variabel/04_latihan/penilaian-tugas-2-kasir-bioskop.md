# Penilaian Tugas 2: Kasir Tiket Bioskop

## Ringkasan

| Kriteria "selesai" | Status | Catatan singkat |
|---|---|---|
| Hasil hitungan benar | Perlu perbaikan | Diskon ikut menyasar biaya layanan, hasil berbeda dari interpretasi yang paling wajar |
| Tidak ada angka "ajaib" di rumus | Terpenuhi | Semua nilai sudah di variabel |
| Pilihan `let`/`const` bisa dijelaskan | Sebagian | Ada 6 variabel `let` yang seharusnya `const`, alasan "mungkin berubah" kurang tepat |
| Tanpa function dan tanpa loop | Terpenuhi | Hanya variabel dan operator |

**Nilai perkiraan: 70/100**

---

## 1. Ketepatan Hasil Hitungan

### Hasil kodemu

```
subtotal   = (50.000 x 3) + 2.500 = 152.500
potongan   = 152.500 x 10%        = 15.250
totalBayar = 152.500 - 15.250     = 137.250
kembalian  = 200.000 - 137.250    = 62.750
```

### Masalahnya

Diskon 10% kamu hitung dari **tiket + biaya layanan**. Padahal soal menyebut biaya layanan sebagai biaya **tetap** per transaksi. Biaya tetap berarti nilainya tidak berubah dan umumnya tidak ikut didiskon. Diskon member biasanya hanya berlaku untuk harga tiket.

### Hasil dengan interpretasi yang paling wajar

```
subtotalTiket = 50.000 x 3        = 150.000
potongan      = 150.000 x 10%     = 15.000
setelahDiskon = 150.000 - 15.000  = 135.000
totalBayar    = 135.000 + 2.500   = 137.500
kembalian     = 200.000 - 137.500 = 62.500
```

| | Kodemu | Interpretasi wajar |
|---|---|---|
| Total bayar | 137.250 | **137.500** |
| Kembalian | 62.750 | **62.500** |

Selisihnya Rp 250 (10% dari 2.500), tetapi di aplikasi kasir yang sebenarnya selisih sekecil ini tetap dianggap salah.

### Soal tentang keraguanmu

Kamu benar bahwa soalnya tidak menyebut dengan jelas diskon berlaku untuk apa. Sikap yang baik ketika aturan ambigu adalah:

1. Pilih interpretasi yang paling masuk akal.
2. **Tulis asumsinya** sebagai komentar di kode atau di jawaban.

Contoh: `// Asumsi: diskon hanya untuk harga tiket, biaya layanan tetap dan ditambahkan setelah diskon`. Dengan begitu, penilai tahu kamu sadar akan ambiguitasnya, dan jawabanmu tetap bisa dinilai benar sesuai asumsimu. Kamu menyadari keraguan ini, hanya belum menuliskannya.

---

## 2. Angka "Ajaib"

Bagian ini sudah bagus. Harga, jumlah tiket, diskon, biaya layanan, dan uang bayar semuanya disimpan di variabel, dan rumus hanya memakai nama variabel. Tidak ada angka yang ditulis langsung di rumus.

---

## 3. Pemilihan `let` dan `const`

### Yang sudah benar

- `hargaTiket`, `diskonMember`, `feeLayanan` memakai `const` dengan alasan "nilainya tidak berubah". Alasan ini tepat.

### Yang perlu diperbaiki

Prinsip dasarnya: **gunakan `const` secara default, ubah ke `let` hanya jika variabel itu benar-benar akan diberi nilai baru (reassign).** Pertanyaannya bukan "apakah variabel ini dipakai di operasi?", melainkan "apakah variabel ini akan ditimpa nilainya setelah dideklarasikan?".

| Variabel | Kodemu | Seharusnya | Alasan |
|---|---|---|---|
| `jumlahTiket` | `let` | `const` | Tidak pernah ditimpa. Dipakai dalam operasi bukan berarti nilainya berubah |
| `uangBayar` | `let` | `const` | Sama, nilainya tetap Rp 200.000 |
| `subtotal` | `let` | `const` | Diisi sekali saat deklarasi |
| `potongan` | `let` | `const` | Diisi sekali saat deklarasi |
| `totalBayar` | `let` | `const` | Lihat catatan di bawah |
| `kembalian` | `let` | `const` | Lihat catatan di bawah |

### Kesalahpahaman yang perlu diluruskan

Penjelasanmu: *"variabel itu digunakan dalam operasi dan mengalami perubahan nilai atau digunakan dalam operasi"*.

- **Dipakai dalam operasi** bukan alasan untuk `let`. `hargaTiket` juga dipakai dalam operasi, tetapi kamu benar memakai `const`.
- **Mengalami perubahan nilai** baru alasan yang valid, tetapi di kodemu tidak ada variabel yang berubah nilainya setelah terisi.
- Alasan **"asumsi akan ada perubahan nilai"** (untuk `jumlahTiket` dan `uangBayar`) adalah menebak kebutuhan masa depan. Lebih baik pakai `const` dulu. Kalau nanti memang perlu berubah, tinggal ganti ke `let`. Keuntungannya, `const` mencegah kamu tidak sengaja menimpa nilai dan memberi sinyal ke pembaca kode bahwa nilai ini stabil.

### Catatan soal `totalBayar` dan `kembalian`

Kamu mendeklarasikan keduanya dengan `let ... = 0`, lalu mengisinya di baris lain. Inilah yang membuat `let` terasa perlu. Padahal tidak ada gunanya mengisi 0 dulu. Cukup hitung langsung saat deklarasi:

```js
const totalBayar = totalSetelahDiskon + feeLayanan;
const kembalian = uangBayar - totalBayar;
```

Dengan begitu keduanya bisa `const`.

---

## 4. Kritik Tambahan (Kualitas Kode)

1. **Penamaan `subtotal` menyesatkan.** Di kodemu `subtotal` sudah termasuk biaya layanan, padahal subtotal biasanya berarti jumlah sebelum diskon dan biaya tambahan. Nama yang lebih jelas: `subtotalTiket` untuk `hargaTiket * jumlahTiket`.
2. **Gabungan bahasa tidak konsisten.** `feeLayanan` (Inggris) bercampur dengan `hargaTiket`, `diskonMember` (Indonesia). Pilih satu, misalnya `biayaLayanan`.
3. **Output kurang informatif.** Kasir biasanya menampilkan rincian: subtotal, diskon, biaya layanan, total, uang bayar, kembalian. Selain itu, angka akan lebih mudah dibaca dengan format rupiah, misalnya `Rp 137.500`, memakai `toLocaleString("id-ID")` (ini method bawaan, bukan function buatanmu, jadi tidak melanggar aturan soal).
4. **Soal menyebut "jelaskan alasan `let`/`const`".** Idealnya penjelasan ini juga ditulis sebagai komentar di kode atau di jawaban, bukan hanya terpisah.
5. **Catatan di luar cakupan soal.** Kalau uang yang diberikan kurang dari total, kembalian akan negatif. Menanganinya butuh `if`, yang tidak diizinkan di tugas ini. Cukup disadari saja, tidak perlu diterapkan sekarang.

---

## 5. Hal yang Sudah Baik

- Semua nilai sudah dipisah ke variabel bernama jelas.
- Kamu paham bahwa nilai konstan (harga, diskon, biaya) cocok memakai `const`.
- Kamu menyadari kekeliruanmu sendiri pada `uangBayar`, itu tanda berpikir kritis.
- Template literal dipakai dengan benar pada `console.log`.
- Tidak ada function dan loop, sesuai batasan soal.
- Biaya layanan ditambahkan **sekali** (per transaksi), bukan dikali jumlah tiket. Ini sudah tepat.

---

## 6. Versi Perbaikan

```js
// Data input (semua tetap, jadi const)
const hargaTiket = 50000;
const jumlahTiket = 3;
const diskonMember = 0.1; // 10%
const biayaLayanan = 2500; // tetap per transaksi
const uangBayar = 200000;

// Asumsi: diskon hanya berlaku untuk harga tiket,
// biaya layanan tetap dan ditambahkan setelah diskon.
const subtotalTiket = hargaTiket * jumlahTiket;
const potongan = subtotalTiket * diskonMember;
const totalSetelahDiskon = subtotalTiket - potongan;
const totalBayar = totalSetelahDiskon + biayaLayanan;
const kembalian = uangBayar - totalBayar;

console.log("=== Kasir Tiket Bioskop ===");
console.log(`Harga Tiket     : Rp ${hargaTiket.toLocaleString("id-ID")} x ${jumlahTiket}`);
console.log(`Subtotal        : Rp ${subtotalTiket.toLocaleString("id-ID")}`);
console.log(`Diskon Member   : -Rp ${potongan.toLocaleString("id-ID")}`);
console.log(`Biaya Layanan   : Rp ${biayaLayanan.toLocaleString("id-ID")}`);
console.log(`Total Bayar     : Rp ${totalBayar.toLocaleString("id-ID")}`);
console.log(`Uang Diberikan  : Rp ${uangBayar.toLocaleString("id-ID")}`);
console.log(`Kembalian       : Rp ${kembalian.toLocaleString("id-ID")}`);
```

Hasil: total bayar **Rp 137.500**, kembalian **Rp 62.500**.

### Penjelasan `let`/`const` untuk versi ini

Semua variabel memakai `const` karena tidak ada satu pun yang ditimpa nilainya setelah dideklarasikan. Tidak ada variabel yang memakai `let` di tugas ini, dan itu tidak masalah. Jawaban "tidak ada yang perlu `let`" justru benar untuk kasus ini.

---

## 7. Saran Belajar

1. **Aturan praktis:** mulai selalu dengan `const`. Ganti ke `let` hanya ketika compiler/error memaksa atau ketika kamu memang menulis `variabel = nilaiBaru` di suatu tempat.
2. **Hitung dulu di kertas** sebelum menulis kode, supaya kamu punya angka pembanding untuk memeriksa hasil program.
3. **Tulis asumsi** setiap kali soal ambigu. Ini kebiasaan penting dalam pekerjaan pemrograman nyata.
4. **Latihan lanjutan:** coba ubah soal agar diskon berlaku untuk seluruh total (seperti interpretasimu), lalu bandingkan hasilnya. Memahami kedua versi akan memperkuat pemahamanmu tentang urutan operasi dalam perhitungan harga.
