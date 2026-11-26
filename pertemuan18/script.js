
let tombol = document.getElementById("tombol");
let area = document.querySelector(".area");
let jumlah = document.getElementById("jumlah");
let percobaan = 0;

tombol.addEventListener("mouseenter", function () {
    let x = Math.random() * (area.clientWidth - tombol.offsetWidth);
    let y = Math.random() * (area.clientHeight - tombol.offsetHeight);

    tombol.style.left = x + "px";
    tombol.style.top = y + "px";

    percobaan++;
    jumlah.textContent = "Jumlah percobaan: " + percobaan;
});
