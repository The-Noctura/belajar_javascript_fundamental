// ============================================================
// BAGIAN 1: POLA PIKIR PERULANGAN
// ============================================================
// Setiap perulangan menjawab tiga pertanyaan:
// 1. Mulai dari keadaan apa?
// 2. Kapan masih boleh lanjut?
// 3. Apa yang berubah tiap putaran sampai akhirnya berhenti?

let angka = 1; // 1. keadaan awal
while (angka <= 3) {
  // 2. kondisi untuk lanjut (bukan untuk berhenti)
  console.log("Putaran ke-" + angka);
  angka++; // 3. tanpa ini, perulangan tidak pernah berhenti
}

// ============================================================
// BAGIAN 2: FOR (perulangan dengan penghitung)
// ============================================================
// Syntax: for (awal; kondisi lanjut; perubahan) { isi }
// Urutan: awal (sekali) -> kondisi -> isi -> perubahan -> kondisi ...

for (let i = 0; i < 3; i++) {
  console.log("i =", i);
}

// Mundur: mulai dari besar, ubah dengan i--
for (let mundur = 3; mundur >= 1; mundur--) {
  console.log("Mundur:", mundur);
}

// Lompat: ukuran langkah diatur sendiri
for (let genap = 0; genap <= 10; genap += 2) {
  console.log("Genap:", genap);
}

// Indeks array dimulai dari 0, maka batasnya < length (bukan <=)
const buah = ["Apel", "Jeruk", "Mangga"];
for (let i = 0; i < buah.length; i++) {
  console.log(i + 1, buah[i]);
}

// ============================================================
// BAGIAN 3: WHILE (perulangan berdasarkan kondisi)
// ============================================================
// Syntax: while (kondisi lanjut) { isi }
// Perubahan keadaan ditulis sendiri di dalam isi

let hitungMundur = 3;
while (hitungMundur > 0) {
  console.log("Hitung mundur:", hitungMundur);
  hitungMundur--; // wajib ada agar kondisi akhirnya false
}
console.log("Selesai");

// Kondisi dicek sebelum putaran pertama,
// jadi isi bisa berjalan nol kali
let suhuAir = 100;
while (suhuAir < 50) {
  console.log("Baris ini tidak pernah tampil");
}

// ============================================================
// BAGIAN 4: FOR...OF (perulangan sampai data habis)
// ============================================================
// Syntax: for (const elemen of kumpulanData) { isi }
// Tanpa indeks, tanpa kondisi, berhenti sendiri saat data habis

for (const item of buah) {
  console.log("Buah:", item);
}

// String juga bisa dilewati huruf demi huruf
for (const huruf of "Kopi") {
  console.log("Huruf:", huruf);
}

// Elemen berupa object: akses propertinya dengan titik
const pesanan = [
  { nama: "Kopi", harga: 25000 },
  { nama: "Teh", harga: 15000 },
];
for (const p of pesanan) {
  console.log(p.nama, p.harga);
}

// ============================================================
// BAGIAN 5: BREAK DAN CONTINUE
// ============================================================
// break    : hentikan SELURUH perulangan
// continue : lewati SATU putaran, lanjut ke putaran berikutnya

const stok = [5, 3, 0, 8];

// break: berhenti begitu ketemu masalah
for (const jumlah of stok) {
  if (jumlah === 0) {
    console.log("Ada stok kosong, pengecekan dihentikan");
    break;
  }
  console.log("Stok aman:", jumlah);
}

// continue: abaikan yang tidak relevan, proses sisanya
for (const jumlah of stok) {
  if (jumlah === 0) {
    continue;
  }
  console.log("Stok tersedia:", jumlah);
}

// continue di while: ubah keadaan SEBELUM continue,
// jika tidak, perulangan terjebak selamanya
let putaran = 0;
while (putaran < 5) {
  putaran++;
  if (putaran === 3) {
    continue;
  }
  console.log("Putaran:", putaran);
}

// ============================================================
// BAGIAN 6: POLA PENERAPAN YANG UMUM
// ============================================================

// ------------------------------------------------------------
// Pola 1: Akumulasi (menjumlahkan semua elemen)
// ------------------------------------------------------------
// Siapkan wadah di luar perulangan, tambahkan di dalamnya
const daftarHarga = [10000, 25000, 5000];
let jumlahHarga = 0;
for (const h of daftarHarga) {
  jumlahHarga += h;
}
console.log("Jumlah harga:", jumlahHarga); // 40000

// ------------------------------------------------------------
// Pola 2: Menghitung elemen yang memenuhi syarat
// ------------------------------------------------------------
// Pencacah naik hanya saat if bernilai true
const daftarNilai = [80, 55, 90, 40, 75];
let jumlahLulus = 0;
for (const n of daftarNilai) {
  if (n >= 60) {
    jumlahLulus++;
  }
}
console.log("Jumlah lulus:", jumlahLulus); // 3

// ------------------------------------------------------------
// Pola 3: Mencari nilai terbesar
// ------------------------------------------------------------
// Mulai dari elemen pertama, ganti jika ada yang lebih besar
const daftarSuhu = [28, 31, 25, 33, 29];
let suhuTertinggi = daftarSuhu[0];
for (const s of daftarSuhu) {
  if (s > suhuTertinggi) {
    suhuTertinggi = s;
  }
}
console.log("Suhu tertinggi:", suhuTertinggi); // 33

// ------------------------------------------------------------
// Pola 4: Mencari yang pertama, lalu berhenti
// ------------------------------------------------------------
// -1 berarti "tidak ditemukan"; break agar tidak lanjut sia-sia
const daftarNama = ["Ani", "Budi", "Citra", "Dewi"];
let posisi = -1;
for (let i = 0; i < daftarNama.length; i++) {
  if (daftarNama[i] === "Citra") {
    posisi = i;
    break;
  }
}
console.log("Posisi Citra:", posisi); // 2

// ------------------------------------------------------------
// Pola 5: Menyaring ke array baru
// ------------------------------------------------------------
// push menambahkan elemen ke akhir array
const angkaCampur = [1, 2, 3, 4, 5, 6];
const angkaGenap = [];
for (const a of angkaCampur) {
  if (a % 2 === 0) {
    angkaGenap.push(a);
  }
}
console.log("Angka genap:", angkaGenap); // [ 2, 4, 6 ]

// ------------------------------------------------------------
// Pola 6: Perulangan bersarang (baris dan kolom)
// ------------------------------------------------------------
// Perulangan dalam selesai penuh untuk SETIAP putaran luar
for (let baris = 1; baris <= 3; baris++) {
  let teksBaris = "";
  for (let kolom = 1; kolom <= 3; kolom++) {
    teksBaris += baris * kolom + " ";
  }
  console.log(teksBaris);
}

// ------------------------------------------------------------
// Pola 7: Perulangan dengan dua syarat berhenti
// ------------------------------------------------------------
// Berhenti bila sudah berhasil ATAU percobaan habis
const inputPin = ["1111", "2222", "1234"];
const pinBenar = "1234";
let percobaanKe = 0;
let berhasil = false;
while (!berhasil && percobaanKe < inputPin.length) {
  if (inputPin[percobaanKe] === pinBenar) {
    berhasil = true;
  }
  percobaanKe++;
}
console.log("Berhasil:", berhasil, "setelah", percobaanKe, "percobaan");

// ============================================================
// BAGIAN 7: CONTOH PENGGUNAAN DALAM KASUS NYATA
// ============================================================

// ------------------------------------------------------------
// Kasus 1: Struk belanja (for...of + akumulasi)
// ------------------------------------------------------------
const keranjang = [
  { nama: "Kopi Susu", harga: 18000, qty: 2 },
  { nama: "Roti Bakar", harga: 15000, qty: 1 },
  { nama: "Air Mineral", harga: 5000, qty: 3 },
];

let totalBelanja = 0;
console.log("=== STRUK BELANJA ===");
for (const barang of keranjang) {
  const subtotal = barang.harga * barang.qty;
  totalBelanja += subtotal;
  console.log(`${barang.nama} x${barang.qty} = ${subtotal}`);
}
console.log("Total:", totalBelanja); // 66000

// ------------------------------------------------------------
// Kasus 2: Peringatan bahan menipis (for...of + continue)
// ------------------------------------------------------------
const gudang = [
  { bahan: "Kopi", stok: 12 },
  { bahan: "Susu", stok: 3 },
  { bahan: "Gula", stok: 20 },
  { bahan: "Es Batu", stok: 2 },
];
const batasMinimum = 5;

console.log("=== CEK GUDANG ===");
for (const b of gudang) {
  if (b.stok >= batasMinimum) {
    continue; // stok aman, tidak perlu dilaporkan
  }
  console.log(`Bahan menipis: ${b.bahan} (sisa ${b.stok})`);
}

// ------------------------------------------------------------
// Kasus 3: Laporan nilai kelas (for...of + beberapa pola)
// ------------------------------------------------------------
const siswa = [
  { nama: "Ani", nilai: 85 },
  { nama: "Budi", nilai: 55 },
  { nama: "Citra", nilai: 92 },
  { nama: "Dewi", nilai: 70 },
];
const kkm = 70;

let totalNilai = 0;
let jumlahTuntas = 0;
let nilaiTertinggi = siswa[0].nilai;
let namaTertinggi = siswa[0].nama;

for (const s of siswa) {
  totalNilai += s.nilai; // akumulasi
  if (s.nilai >= kkm) {
    jumlahTuntas++; // menghitung yang memenuhi syarat
  }
  if (s.nilai > nilaiTertinggi) {
    nilaiTertinggi = s.nilai; // mencari yang terbesar
    namaTertinggi = s.nama;
  }
}

const rataRata = totalNilai / siswa.length;
console.log("=== LAPORAN NILAI ===");
console.log("Rata-rata:", rataRata); // 75.5
console.log("Tuntas:", jumlahTuntas, "dari", siswa.length);
console.log("Tertinggi:", namaTertinggi, nilaiTertinggi);

// ------------------------------------------------------------
// Kasus 4: Target tabungan (while, jumlah putaran tidak diketahui)
// ------------------------------------------------------------
let saldoTabungan = 1000000;
const setoranBulanan = 750000;
const targetTabungan = 5000000;
let bulanKe = 0;

while (saldoTabungan < targetTabungan) {
  saldoTabungan += setoranBulanan;
  bulanKe++;
}
console.log(`Target tercapai dalam ${bulanKe} bulan, saldo ${saldoTabungan}`);
// 6 bulan, saldo 5500000

// ------------------------------------------------------------
// Kasus 5: Kembalian kasir (for + while bersarang)
// ------------------------------------------------------------
// Dari pecahan terbesar, ambil sebanyak mungkin lembar
const pecahan = [50000, 20000, 10000, 5000, 2000, 1000];
let sisaKembalian = 68000;

console.log("=== KEMBALIAN ===");
for (const p of pecahan) {
  let jumlahLembar = 0;
  while (sisaKembalian >= p) {
    sisaKembalian -= p;
    jumlahLembar++;
  }
  if (jumlahLembar > 0) {
    console.log(`${p} x ${jumlahLembar}`);
  }
}
