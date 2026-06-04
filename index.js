console.log("saya belajar javascrip eksternal");

const currentYear = new Date() .getFullYear();
const text = 'sekarang adalah tahun $ {currentYear},';

console.log(text);

const nama = "dafa";
const nim = 202451107;

console.log('nama saya adalah ', nama, 'dengan nim saya', nim);
console.log('nama saya adalah $(nama)dengan nim $(nim)');

const alas = 10;
const tinggi = 5;

const luas = 0.5 * alas * tinggi;

console.log("Luas segitiga adalah: " + luas);

function hitungNilai (uts, uas) {
    return (uts * 0.4) + (uas * 0.6);

}

console.log(hitungNilai(80, 90));

function generateUcapan  (){
    return 'halo, dunia';
    console.log('aku tak melihatmu');
}

const pesan = generateUcapan();
console.log(pesan);

const hitungExpression = function(a, b) {
    return a + b;
}
console.log(hitungExpression(3, 4));


function sapa(nama) {
  return "Halo " + nama;
}

console.log(sapa("Budi"));