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

console.log("=== Operator dan === vs == ===");

console.log("=== operator ===");
// operator
// yaitu simbol yang memerintahkan javascript melakukan suatu operasi pada nilai, seperti menghitung, membandingkan, aatau menggabungkan kondisi.

// empat kelompok operator

// 1. operator aritmatika, yaitu operator untuk melakukan operasi matematika
console.log("=== operator aritmatika");

// operator nya terdiri dari => +, -, *, /, %, dan ** (pangkat)

console.log(7 + 2); // 9 => penjumlahan
console.log(7 - 2); // 5 => pengurangan
console.log(7 * 2); // 14 => perkalian
console.log(7 / 2); // 3.5 => pembagian
console.log(7 % 2); // 1 => mencari sisa pembagian
console.log(2 ** 3); // 8 => perpangkatan

// perilaku unik yang dimiliki operator + adalah bisa digunakan untuk menggabungkan string. yang biasanya dinamakan string concatination
console.log("5" + 3); // "53" => digabung bukan dijumlahkan
console.log("5" - 3); // 3 => operator lain mengubah string menjadi angka, biasanya disebut type conversion/Numeric coercion.

// 2. Assignment operator, yaitu operator yang dipakai untuk mengisi nilai ke variabel
console.log("=== Assignment operator ===");

// operator nya terdiri dari => =, +=, -=, *=

let saldo = 100; // mengisi nilai variable
saldo += 50; // 150 => menambahkan nilai ke variable
saldo -= 50; // 100 => mengurangi nilai dari variable
saldo *= 2; // 200 => mengkalikan nilai dari variable
console.log(saldo);

// 3. perbanding operator, membandingkan dua nilai operand(variable) dan mengembalikan true atau false
console.log("=== operator perbandingan ===");

// operator nya terdiri dari => >. <, >=, ==, ===, !=, dan !==

const x = 10;
const y = 12;

console.log(x > y); // false, karena x tidak lebih besar dari y. operator > membandingkan apakah operand 1 lebih besar dari operand 2
console.log(x < y); // true, karena x lebih kecil dari y. operator < membandingkan apakah operand 1 lebih kecil dari operand 2
console.log(x >= y); // false, karena x tidak lebih besar atau sama dengan dari y. operator >= membandingkan apakah operand 1 lebih besar atau sama dengan operand 2
console.log(x <= y); // true, karena meskipun x tidak sama dengan y tapi dia lebih kecil dari y. operator <= membandingkan apakah operand 1 lebih keicl atau sama dengan dari operand 2
console.log(x == y); // false, operator ini membandingkan apakah operand 1 dan operand 2 memiliki nilai yang sama
console.log(x === y); // false, operator ini membandingkan nilai dan tipe data yang dimiliki operand. mengembalikan true ketika keduanya sama.
console.log(x != y); // true, operator ini menilai apakah dua operator tidak sama
console.log(x !== y); // true, berbeda dengan ===, operator !== menilai apakah kedua operand tidak sama persis dan mengembalikan true meskipun tipenya sama

console.log("=== operator logika ===");

// operatornya terdiri dari => && (dan), || (atau), ! (kebalikan)

const umur2 = 20;
const punyaKTP = true;

console.log(umur >= 17 && punyaKTP); // true, operator && bernilai true jika kedua operand bernilai true
console.log(umur < 17 || punyaKTP); // true, operator || bernilai true jika salah satu operand bernilai true
console.log(!punyaKTP); // false, operator ! adalah operator NOT yang fungsinya membalik nilai boolean. dari false ke true, true ke false.

console.log("=== strict equality ===");
// strich equality yaitu ===, membandingkan apakah nilai dan tipe datanya sama. tidak ada konversi apapun.
console.log(5 === 5); // true
console.log(5 === "5"); // false (number vs string)
console.log(0 === false); // false (number vs boolean)

console.log("=== loose equality ===");
// loose equaltiy yaitu ==, membandingkan nilainya saja. tetapi ketika tipe nya berbeda, dia akan mengubah salah satu (umumnnya menjadi angka) sebelum membandingkan. proses ini disebut type coercion. jika tipenya sama hasilnya identik dengan ===
console.log(5 == "5"); // true  ("5" diubah menjadi 5)
console.log(0 == false); // true  (false diubah menjadi 0)
console.log("" == false); // true  ("" menjadi 0, false menjadi 0)
console.log(null == undefined); // true (aturan khusus)
console.log(null == 0); // false (aturan khusus, tidak diubah menjadi angka)

// Contoh terakhir menunjukkan mengapa == sulit diprediksi: aturan konversinya punya banyak pengecualian. Penjelasan "diubah menjadi angka" di atas hanyalah gambaran sederhana, karena aturan lengkapnya lebih rumit.
