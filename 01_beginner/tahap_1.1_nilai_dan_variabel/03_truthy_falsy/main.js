// truthy dan falsy adalah aturan javascript untuk menentukan apakah sebuah nilai di anggap true atau false ketika dipakai di tempat yang menuntut boolean, misalnya kondisi if.

// dalam javascript, if bisa menerima nilai apapun, tidak harus boolean. sebelum mengambil keputusan, javascript mengonversi nilai itu ke boolean. nilai yang hasil konversinya true disebut truthy, dan nilai yang hasil konversinya false disebut falsy.

const nama = "Budi";
const kosong = "";

if (nama) {
  console.log("nama ada isinya");
}

if (kosong) {
  console.log("baris ini tidak akan tercetak");
} else {
  console.log("string kosong dianggap false");
}

// dalam javascript terdapat 8 nilai falsy dan semua selain 8 ini adalah truthy tanpa pengecualian

// false
// 0
// -0
// 0n
// "" => termasuk '' dan ``
// null
// undefined
// NaN

console.log(Boolean("Budi")); // true
console.log(Boolean("")); // false
console.log(Boolean(0)); // false
console.log(Boolean([])); // true

console.log(!!"Budi"); // true
console.log(!!null); // false

// operator &&, ||, dan ?? tidak selalu menghasilkan true dan false.
// salah satu penerapannya dalah untuk memutuskan nilai mana yang dikembalikan.

// 1. || => ambil nilai kiri jika truthy, jika tidak ambil nilai kanan
console.log("Budi" || "Tamu"); // "Budi"
console.log("" || "Tamu"); // "Tamu"

// 2. && => jika nilai kiri falsy, kembalikan nilai kiri; jika truthy, kembalikan nilai kanan
console.log("Budi" && "Halo"); // "Halo"
console.log("" && "Halo"); // ""

// 3. ?? => ambil nilai kanan hanya jika nilai kiri adalah null atau undefined
console.log(null ?? "Tamu"); // "Tamu"
console.log("" ?? "Tamu"); // ""

// contoh jebakan jebakan dari truthy dan falsy
// jebakan 1: array dan object kosong adalah truthy
const daftarTugas = [];

if (daftarTugas) {
  console.log("Tercetak, meskipun array kososng");
}

if (daftarTugas.length) {
  console.log("tidak tercetak");
} else {
  console.log("array kosong terdeteksi lewat length");
}

// jebakan 2: string "0" dan "false" adalah truthy
const inputForm = "0"; // nilai dari kolom input selalu berupa string

if (inputForm) {
  console.log("tercetak, karena string tidak kosong");
}

if (Number(inputForm)) {
  console.log("tidak tercetak");
} else {
  console.log("setelah diubah menjadi angka, 0 falsy");
}

// Jebakan 3: 0 dan "" yang sah diperlakukan sebagai "tidak ada".
function tampilkanStok(stok) {
  const jumlah = stok || "tidak diketahui";
  console.log("Stok:", jumlah);
}

tampilkanStok(0); // Stok: tidak diketahui  (keliru, stok 0 itu valid)
tampilkanStok(undefined); // Stok: tidak diketahui  (benar)

function tampilkanStokBenar(stok) {
  const jumlah = stok ?? "tidak diketahui";
  console.log("Stok:", jumlah);
}

tampilkanStokBenar(0); // Stok: 0
tampilkanStokBenar(undefined); // Stok: tidak diketahui
