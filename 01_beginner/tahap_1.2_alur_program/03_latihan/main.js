// 1. konversi nilai angka ke grade A-E

const nilai = 80;
let grade;

if (nilai >= 90) {
  grade = "A";
} else if (nilai >= 80) {
  grade = "B";
} else if (nilai >= 70) {
  grade = "C";
} else if (nilai >= 60) {
  grade = "D";
} else {
  grade = "E";
}
console.log(`Nilai: ${nilai}, Grade: ${grade}`);

// 2. tentukan apakah suatu tahun adalah tahun kabisat
const tahun = 2024;
let kabisat = false;
if (tahun % 4 === 0) {
  console.log(`Tahun ${tahun} adalah tahun kabisat`);
} else {
  console.log(`Tahun ${tahun} bukan tahun kabisat`);
}

// 3. angka terbesar
const angka = [10, 5, 25, 100];
let angkaTerbesar = angka[0];
for (const a of angka) {
  if (a > angkaTerbesar) {
    angkaTerbesar = a;
  }
}
console.log(`Angka terbesar adalah ${angkaTerbesar}`);
