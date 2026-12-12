// 1. jumlahkan semua bilangan ganjil dari 1 sampai 100
let totalBilanganGanjil = 0;
for (let i = 1; i <= 100; i++) {
  if (i % 2 !== 0) {
    totalBilanganGanjil += i;
  }
}
console.log(
  `Hasil dari menjumlahkan bilangan ganji 1 sampai 100 adalah: ${totalBilanganGanjil}`,
);
// alasan menggunakan for disini karena tahu harus berapa kali melakukan iterasi

// 2. hitung faktorial suatu angka
const angka = 10;
let hasil = 1;
for (let i = 2; i <= angka; i++) {
  hasil *= i;
}
console.log(`faktorial dari ${angka} adalah ${hasil}`);
// soal ini dibantu ai karena aku tidak mengerti bagaimana cara faktorial di hitung. tapi aku bisa menjelaskan dan paham kenapa bentuknya seperti ini
// alasaan menggunakan for disini adalah karena jumlah iterasi yang sudah diketahui (dari 2 sampai angka) dan lebih terkendali dari while. karena for mengurangi kelupaan menaruh perubahan nilai iterasi dan iterasi hanya hidup dibagian for jadi tidak mubazir dibandingkan while

// 3. cetak pola segitiga bintang dengan tinggi n; tiap bari dibangun dengan menggabungkan string.
let tinggi = 5;
for (let i = 1; i <= tinggi; i++) {
  let baris = "";
  for (let b = 1; b <= i; b++) {
    baris += "*";
  }
  console.log(baris);
}
// sama seperti nomor 2, nomor ini dibantu ai karena aku tidak mengerti konsep soal bukan konsep kode. aku masih tetap bisa menjelaskan alurnya
// alasan penggunaan nested for ini adalah karena kita butuh dua perulangan untuk dua kondisi yang berbeda.
// 1. untuk menentukan baris.
// 2. untuk menentukan jumlah bintang dalam baris.

// 4. hitung jumlah huruf vokal dalam sebuah kalimat (mengabaikan besar kecil huruf)
const kata = "main";
const vokal = "aiueo";
let jumlahVocal = 0;
for (const huruf of kata) {
  for (const v of vokal) {
    if (huruf === v) {
      jumlahVocal += 1;
    }
  }
}
console.log(`Jumlah vokal dari kata ${kata} adalah ${jumlahVocal}`);
// alasan dari penggunan nested for of karena kita butuh perulangan untuk mengecek setiap huruf dari kata dan kemudian membandingkan nya dengan setiap huruf dalam variabel vokal
// loop kedua juga dipilih karena lebih efisien untuk mengecek setiap kondisi daripada menggunakan if statement dengan banyak kondisi.

// 5. balik sebuah string dengan menyusun string baru lewat perulangan
const stringLama = "node";
let stringBaru = "";
for (const huruf of stringLama) {
  stringBaru = huruf + stringBaru;
}
console.log(`versi terbaik dari ${stringLama} adalah ${stringBaru}`);
// nomor ini sedikit dibantu ai tapi hanya dari satu hal spesifik saja yaitu mencari tahu "bagaimana cara mengisi string dari depan pada javascritp". sisanya murni dari ku.
// alasan penggunaan for of adalah kemudahan untuk mengatur iterasi dan kebutuhan yang spesifik yaitu looping semua huruf dalam string. tanpa kondisi rumit apapun.

// perhatikan bahwa semua alasan ku berorientasi pada kebutuhan dan bukan pada apakah cara ini lebih benar atau tida
// itu karena aku adalah orang yang berorientasi pada cara tercepat dan seberapa cepat aku menemukan solusi dibandingkan menghabiskan waktu menentukan apakah cara 1 lebih benar dari cara 2
