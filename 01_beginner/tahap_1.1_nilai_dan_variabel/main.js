console.log(
  "=== let, const; tipe data (string, number, boolean, null, undefined) ===",
);
// mendeklarasikan variable
// variable adalah wadah bernama untuk menyimpan nilai.
// untuk memdeklarasikan variabel terdapat 2 cara yang umum digunakan

// 1. let untuk variable yang nilai-nya bisa berubah
let skor = 80;
skor = 90; // bisa dan boleh nilai di ganti

// 2. const untuk variable yang nilainya tetap
const namaGame = "Tes IQ gadungan";
// jika di ganti akan menghasilkan Error: Assignment to constant variable

// tipe data
// yaitu jenis dari sebuah nilai yang menentukan apa yang bisa dilakukan terhadapnya.
// misalnya angka bisa dijumlahkan sedangkan teks bisa digabungkan.
// Di JavaScript, tipe ini ditentukan otomatis dari nilai yang disimpan, sehingga "Noctura" bertipe string dan 25 bertipe number tanpa perlu Anda menuliskannya.

const nama = "Noctura"; // string: teks
const umur = 25; // number: angka (bulat maupun desimal)
const aktif = true; // boolean: true atau false
const alamat = null; // null: sengaja di kosongkan
let telepon; // undefined: dideklrasikan, belum di beri nilai

console.log(typeof nama);
console.log(typeof umur);
console.log(typeof aktif);
console.log(typeof telepon);

// Perbedaan null dan undefined yang perlu diingat: null adalah nilai kosong yang Anda tetapkan sendiri secara sengaja, sedangkan undefined adalah kondisi "belum ada nilai" yang diberikan JavaScript secara otomatis.
