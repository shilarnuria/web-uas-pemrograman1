console.log("Website Pemrograman Web 1 siap digunakan");
function cekJawaban() {
    const jawaban = document.getElementById("jawaban").value.toLowerCase();
    const hasil = document.getElementById("hasil");

    if (jawaban.includes("konten") || jawaban.includes("isi")) {
        hasil.innerHTML = "Tag body berisi seluruh konten utama halaman web.";
        hasil.style.color = "green";
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".fade-up");

    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add("show");
        }, index * 150);
    });
});
