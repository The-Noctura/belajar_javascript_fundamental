# Penilaian Tugas 1 — Prediksi Ekspresi JavaScript

## Ringkasan

| Aspek | Penilaian |
|---|---|
| Hasil akhir benar | 11 dari 12 (hanya nomor 9 yang kosong) |
| Tipe data disebutkan | Hampir tidak ada (soal meminta hasil **dan** tipe data) |
| Alasan benar dan tepat | 6 dari 12 |
| Kesalahan konsep | 2 (nomor 1 dan nomor 6) |
| **Skor keseluruhan** | **5,7 / 10** |

Hasil akhir Anda cukup baik, tetapi soal ini menilai pemahaman, bukan sekadar tebakan hasil. Dari sisi pemahaman, ada dua miskonsepsi nyata dan dua nomor yang belum Anda pahami sama sekali. Skor 5,7 mencerminkan hal itu, bukan jumlah hasil yang kebetulan benar.

## Kunci Jawaban

| No | Ekspresi | Hasil | Tipe data |
|---|---|---|---|
| 1 | `"5" + 3` | `"53"` | string |
| 2 | `"5" - 3` | `2` | number |
| 3 | `"10" / "2"` | `5` | number |
| 4 | `true + 1` | `2` | number |
| 5 | `[] == false` | `true` | boolean |
| 6 | `null == undefined` | `true` | boolean |
| 7 | `null === undefined` | `false` | boolean |
| 8 | `typeof null` | `"object"` | string |
| 9 | `0.1 + 0.2 === 0.3` | `false` | boolean |
| 10 | `NaN === NaN` | `false` | boolean |
| 11 | `!!"0"` | `true` | boolean |
| 12 | `!!""` | `false` | boolean |

## Penilaian per Nomor

### 1. `"5" + 3` — Skor 6/10

**Hasil benar, penjelasan keliru.** Anda menulis bahwa angka 5 di sebelah kiri diubah menjadi string. Itu salah: `"5"` sudah berupa string sejak awal. Yang dikonversi adalah **`3`** (number di sebelah kanan), menjadi `"3"`. Aturan yang benar: jika salah satu operand `+` berupa string, operator melakukan penyambungan string dan operand lainnya dikonversi menjadi string.

Catatan tambahan: Anda menulis bahwa tidak perlu menjelaskan kasus jika 5 berupa number karena tidak ditanyakan. Itu wajar. Namun justru karena itu, penjelasan Anda harus tepat pada kasus yang ditanyakan, dan di sini tidak tepat. Tipe data hasil (string) juga tidak disebutkan.

### 2. `"5" - 3` — Skor 7/10

Hasil benar dan arah penjelasan benar: operator `-` tidak melakukan penyambungan, sehingga `"5"` dikonversi menjadi number. Kekurangannya: frasa "dikurangi seperti apa adanya" kurang jelas, dan tipe hasil (number) tidak disebutkan.

### 3. `"10" / "2"` — Skor 7/10

Hasil benar. Generalisasi Anda bahwa operator aritmetika selain `+` memicu konversi ke number sudah tepat (berlaku untuk `-`, `*`, `/`, `%`, `**`). Perlu ditegaskan bahwa **kedua** operand dikonversi di sini. Tipe hasil (number) tidak disebutkan.

### 4. `true + 1` — Skor 7/10

Hasil benar. Ungkapan "true itu adalah 1" kurang presisi. `true` tetap bertipe boolean; yang terjadi adalah ia **dikonversi** menjadi `1` karena `+` tidak melibatkan string, sehingga operasi berjalan sebagai penjumlahan number. Tipe hasil: number.

### 5. `[] == false` — Skor 3/10

Hasil benar, tetapi Anda sendiri menyatakan tidak tahu alasannya, sehingga ini tidak bisa dihitung sebagai pemahaman. Penjelasannya, langkah demi langkah menurut aturan `==`:

1. Salah satu operand bertipe boolean, maka `false` dikonversi menjadi number `0`. Ekspresi menjadi `[] == 0`.
2. Salah satu operand berupa object, maka `[]` dikonversi menjadi nilai primitif. Hasilnya `""` (string kosong).
3. Ekspresi menjadi `"" == 0`. String kosong dikonversi menjadi number `0`.
4. `0 == 0` bernilai `true`.

Perhatikan jebakan di sini: `[]` itu **truthy** (`Boolean([])` adalah `true`), tetapi `[] == false` tetap `true`. `==` tidak menggunakan aturan truthy/falsy, melainkan algoritma konversinya sendiri.

### 6. `null == undefined` — Skor 4/10

**Hasil benar, alasan salah.** Anda menyebut keduanya sama karena sama-sama falsy atau nilai kosong. Alasan itu keliru dan berbahaya karena mudah menimbulkan bug. Buktinya: `null == 0` bernilai `false` dan `null == false` juga `false`, padahal ketiganya falsy. Alasan yang benar: spesifikasi JavaScript memiliki aturan khusus pada `==` bahwa `null` dan `undefined` hanya sama dengan satu sama lain (dan dengan dirinya sendiri), tidak dengan nilai lain apa pun.

### 7. `null === undefined` — Skor 6/10

Hasil benar. Alasan "nilai kosong yang berbeda" mengarah ke jawaban benar tetapi belum menyebut konsep kuncinya: `===` membandingkan **tipe sekaligus nilai tanpa konversi**. `null` bertipe Null, `undefined` bertipe Undefined, sehingga langsung `false`.

### 8. `typeof null` — Skor 8/10

Hasil benar dan alasan Anda pada dasarnya tepat. Penyempurnaan: ini bukan "perilaku" yang disengaja, melainkan **bug** dari implementasi JavaScript paling awal. Bug itu tidak diperbaiki karena akan merusak banyak situs web yang sudah ada. Fakta penting yang perlu diingat: `null` adalah primitif, bukan object, dan hasil `typeof` selalu berupa string (`"object"`).

### 9. `0.1 + 0.2 === 0.3` — Skor 0/10

Tidak dijawab. Hasilnya `false`. Penyebabnya: JavaScript menyimpan semua number sebagai floating-point biner 64-bit (standar IEEE 754). Nilai `0.1` dan `0.2` tidak dapat direpresentasikan secara persis dalam biner (seperti `1/3` yang tidak bisa ditulis persis dalam desimal), sehingga `0.1 + 0.2` menghasilkan `0.30000000000000004`. Cara membandingkan yang benar: `Math.abs(a - b) < Number.EPSILON`.

Ini bukan keunikan JavaScript. Bahasa lain yang memakai floating-point biner mengalami hal yang sama. Materi ini wajib dipahami, terutama jika kelak menangani data uang.

### 10. `NaN === NaN` — Skor 7/10

Hasil benar. Penjelasan "dinilai sebagai dua hal yang berbeda" masih kabur. Alasan yang lebih tepat: standar IEEE 754 mendefinisikan `NaN` tidak sama dengan nilai apa pun, termasuk dirinya sendiri, karena `NaN` mewakili hasil operasi yang tidak terdefinisi, bukan satu nilai tertentu. Cara memeriksa `NaN` yang benar: `Number.isNaN(x)`.

### 11. `!!"0"` — Skor 7/10

Hasil benar dan alur dua kali negasi Anda tepat. Satu koreksi istilah: `"0"` bukan "true", melainkan **truthy**. Ia string tidak kosong, dan semua string tidak kosong bersifat truthy. Jangan disamakan dengan number `0` yang falsy. Tipe hasil: boolean.

### 12. `!!""` — Skor 6/10

Hasil benar, tetapi alasan inti hilang. Anda hanya mengulang mekanisme negasi, padahal yang ditanyakan adalah **mengapa** `""` menjadi `false`: karena string kosong termasuk daftar nilai falsy. Hafalkan daftarnya: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Selain itu, semuanya truthy.

## Kritik Umum

1. **Tipe data hampir selalu tidak disebutkan.** Soal meminta hasil dan tipe data. Dengan mengabaikannya, Anda kehilangan sebagian poin pada hampir semua nomor.
2. **Dua miskonsepsi konkret** (nomor 1 dan 6). Keduanya lebih berbahaya daripada jawaban kosong, karena Anda yakin padahal keliru.
3. **Alasan sering berhenti pada deskripsi, bukan aturan.** Contohnya "dua-duanya nilai kosong", "dinilai berbeda", "konsepnya sama". Penjelasan yang baik menyebut aturan spesifik yang bekerja.
4. **Celah terbesar ada pada dua area**: algoritma `==` (nomor 5 dan 6) dan representasi floating-point (nomor 9). Ketiganya sengaja saya tandai karena ini sumber bug nyata di kode produksi.

## Saran

Rekomendasi saya satu saja: kuasai terlebih dahulu **perbedaan `==` dan `===`**, dan jadikan `===` kebiasaan default. Setelah itu, perbaiki lima jawaban bermasalah (nomor 1, 5, 6, 9, 12) dengan menulis ulang alasannya sendiri, tanpa melihat berkas ini, lalu uji masing-masing di console untuk memastikan hasilnya. Kebiasaan menulis format "hasil, tipe, alasan berbasis aturan" pada setiap jawaban akan langsung menaikkan skor Anda pada latihan berikutnya.
