const hargaTiket = 50000;
let jumlahTiket = 3;
const diskonMember = 0.1;
const feeLayanan = 2500;

let totalBayar = 0;
let kembalian = 0;
let uangBayar = 200000;

let subtotal = hargaTiket * jumlahTiket + feeLayanan;
let potongan = subtotal * diskonMember;

totalBayar = subtotal - potongan;
kembalian = uangBayar - totalBayar;

console.log("=== Kasir Tiket Bioskop ===");
console.log(`Total Bayar: ${totalBayar}`);
console.log(`Jumlah Tiket: ${jumlahTiket}`);
console.log(`Kembalian: ${kembalian}`);
