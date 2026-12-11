// ============================================================
// 1. SYNTAX DASAR
// ============================================================

// if: blok hanya berjalan bila kondisi bernilai true
const suhu = 35;
if (suhu > 30) {
  console.log("Cuaca panas");
}

// if/else: tepat satu dari dua jalur yang berjalan
const saldo = 50000;
const harga = 75000;
if (saldo >= harga) {
  console.log("Pembayaran berhasil");
} else {
  console.log("Saldo tidak cukup");
}

// else if: dicek dari atas, berhenti di kondisi pertama yang true
const nilai = 85;
let predikat;
if (nilai >= 90) {
  predikat = "A";
} else if (nilai >= 80) {
  predikat = "B";
} else if (nilai >= 70) {
  predikat = "C";
} else {
  predikat = "D";
}
console.log(predikat); // B

// ternary: memilih nilai (bukan tindakan), kedua sisi wajib ada
const Status = saldo >= harga ? "Berhasil" : "Gagal";
console.log(Status);

// ternary bisa dipakai di tempat yang membutuhkan nilai
console.log(`Status: ${saldo >= harga ? "Berhasil" : "Gagal"}`);

// ============================================================
// 2. POLA PENERAPAN YANG UMUM
// ============================================================

// pola 1: guard clause, tangani kasus tidak valid lebih dulu
function bagi(a, b) {
  if (b === 0) {
    return "Tidak bisa dibagi nol"; // keluar lebih awal
  }
  return a / b; // jalur utama tetap datar
}

console.log(bagi(10, 2)); // 5
console.log(bagi(10, 0)); // tidak bisa dibagi nol

// pola 2: rentang nilai, urutkan dari batas terkecil ke terbesar
function kategoriUsia(umur) {
  if (umur < 0) {
    return "Tidak valid";
  } else if (umur < 13) {
    return "Anak";
  } else if (umur < 18) {
    return "Remaja";
  } else if (umur < 60) {
    return "Dewasa";
  } else {
    return "Lansia";
  }
}
console.log(kategoriUsia(15)); // Remaja
console.log(kategoriUsia(65)); // Lansia

// pola 3: nilai default dengan ternaryy (string kosong di anggap false)
function sapa(nama) {
  const tampil = nama ? nama : "Tamu";
  return `Halo, ${tampil}`;
}
console.log(sapa("Budi")); // Halo, Budi
console.log(sapa("")); // Halo, Tamu

// pola 4: teks yang berubah menurut jumlah
function labelItem(jumlah) {
  return `${jumlah} ${jumlah === 1 ? "item" : "items"}`;
}
console.log(labelItem(1)); // 1 item
console.log(labelItem(3)); // 3 items

// pola 5: gabungkan syarat dengan && agar tidak bersarang tanpa perlu
function bolehMasuk(umur, punyaTiket) {
  if (umur >= 17 && punyaTiket) {
    return "Silahkan masuk";
  }
  return "Akses ditolak";
}
console.log(bolehMasuk(20, true)); // Silakan masuk
console.log(bolehMasuk(20, false)); // Akses ditolak

// ============================================================
// 3. CONTOH KASUS NYATA
// ============================================================

// Kasus 1: checkout, tiap syarat di cek berurutan sebelum bayar
function checkout(sudahLogin, stok, saldoUser, hargaBarang) {
  if (!sudahLogin) {
    return "Silakan login dahulu";
  }
  if (stok <= 0) {
    return "Stok Habis";
  }
  if (saldoUser < hargaBarang) {
    return "Salo tidak cukup";
  }
  return "Pembayaran berhasil";
}
console.log(checkout(false, 5, 100000, 75000)); // Silakan login dahulu
console.log(checkout(true, 0, 100000, 75000)); // Stok habis
console.log(checkout(true, 5, 50000, 75000)); // Saldo tidak cukup
console.log(checkout(true, 5, 100000, 75000)); // Pembayaran berhasil

// Kasus 3: validasi form registrasi, pesan error pertama yang ditemukan
function validasiRegistrasi(email, password) {
  if (!email.includes("@")) {
    return "Email tidak valid";
  }
  if (password.length < 0) {
    return "Password minimal 8 karakter";
  }
  return "Registrasi Valid";
}
const hasil = validasiRegistrasi("budi@mail.com", "rahasia");
console.log(hasil); // Password minimal 8 karakter

// kasus 4: label ketersedian stok di daftar produk
const produk = { nama: "Keyboard", stok: 0 };
console.log(`${product.nama}: ${product.stok > 0 ? "Tersedia" : "Habis"}`);
// Keyboard: Habis
