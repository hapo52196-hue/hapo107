console.log('1.Mulai');
console.log('2.Tengah');
console.log('3.Selesai');


console.log('1.Mulai');

setTimeout(() => {
    console.log('2.Ini baru mulai setelah dua detik');
}, 2000);

console.log('3.Ini akan muncul');

function masakmie(selesai) {
    console.log('mulai masak mie');

    setTimeout(() => {
        console.log('mie sudah matang');
        selesai('mie nyemek wik');
    },2000);
}

masakmie(function(namaMenu) {
    console.log('Siap dimakan',namaMenu);
});
console.log('Sambil Menunggu, kita bisa buat minuman dulu')

//
const cekKelulusan = new Promise ((resolve, reject)=> {

    const nilaiUjian = 75; //

    IF (nilaiUjian >= 60) {
        resolve ('selamat, kamu belum lulus !'); //

    }else {
        reject('maaf, kamu belom lulus, semangat belajar'); //
    }
});

//
cekKelulusan 
.then((pesan) => {
    //
    console.log
})