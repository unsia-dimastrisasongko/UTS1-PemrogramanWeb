// Script JS sederhana untuk demo tugas kuliah pemrograman web
document.addEventListener("DOMContentLoaded", function () {
    console.log("JavaScript untuk website CV berhasil dijalankan secara lokal!");

    // Menampilkan alert sederhana saat tombol kontak diklik
    const contactLinks = document.querySelectorAll('#kontak a');
    contactLinks.forEach(link => {
        link.addEventListener('click', function () {
            alert("Anda akan diarahkan ke link eksternal!");
        });
    });
});