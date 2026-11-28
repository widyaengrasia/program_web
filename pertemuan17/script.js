// DOM Selection

// deklarasi
const judl = document.getElementById("Judul");

judul.innerHTML = "INI DIUBAH DENGAN JAVASCRIPT";
judul.style.backgroundColor = "pink";
judul.style.color = "white";
judul.style.fontFamily = "roboto";
judul.style.fontStyle = "bold";

// deklarasi by tag name 
const p = document.getElementsByTagName("p");

p[0].style.backgroundColor = "red";
p[1].style.backgroundColor = "blue";
p[2].style.backgroundColor = "green";
p[3].style.backgroundColor = "grey";

for (i = 0; i < p.lenght; i++) {
    p[i].style.color = "white";
    p[i].innerHTML = "paragraf diubah ke " + [i];
    p[i].style.fontStyle = "italic";
    p[i].style.fontSize = "25px";
}

// deklarasi by class name 
const l1 = document.getElementsByClassName("l1")[0];
l1.style.backgroundColor = "lightGreen";
l1.innerHTML = " urutan ke - 1";

const l2 = document.getElementsByClassName("l2")[0];
l2.style.backgroundColor = "lightgrey";

const l3 = document.getElementsByClassName("l3")[0];
l3.style.backgroundColor = "lightBlue";

// deklarasi  query selector
const sectionA = document.querySelector
    ("Section#a");

sectionA.style.backgroundColor = "lightYellow";

const sectionB = document.querySelector
    ("Section#b");

sectionB.style.backgroundColor = "lightPink";

// ubah tag a jadi "Link Instagram" dan center
const a = document.getElementsByTagName("a");

a[0].style.backgroundColor = "orange";
a[0].style.textAlign = "center";
a[0].innerHTML = "Link Instagram";