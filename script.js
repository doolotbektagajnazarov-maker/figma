//! GET ELEMENTS
let header = document.querySelector(".header");
let section = document.querySelector(".hero");
let container = document.querySelectorAll(".container");
let body = document.querySelector("body");

//! CREATE
let logo = document.createElement("img");
let nav = document.createElement("nav");
let navMenu = document.createElement("a");
let navOrders = document.createElement("a");
let navAdmin = document.createElement("a");

let global = document.createElement("div");
let menu = document.createElement("h1");

//! CARD 1
let sa1 = document.createElement("div");
let saw1 = document.createElement("img");
let sawMen1 = document.createElement("h1");
let data1 = document.createElement("div");
let price1 = document.createElement("h1");
let btn1 = document.createElement("button");

//! CARD 2
let sa2 = document.createElement("div");
let saw2 = document.createElement("img");
let sawMen2 = document.createElement("h1");
let data2 = document.createElement("div");
let price2 = document.createElement("h1");
let btn2 = document.createElement("button");

//! CARD 3
let sa3 = document.createElement("div");
let saw3 = document.createElement("img");
let sawMen3 = document.createElement("h1");
let data3 = document.createElement("div");
let price3 = document.createElement("h1");
let btn3 = document.createElement("button");

//! CARD 4
let sa4 = document.createElement("div");
let saw4 = document.createElement("img");
let sawMen4 = document.createElement("h1");
let data4 = document.createElement("div");
let price4 = document.createElement("h1");
let btn4 = document.createElement("button");

//! CARD 5
let sa5 = document.createElement("div");
let saw5 = document.createElement("img");
let sawMen5 = document.createElement("h1");
let data5 = document.createElement("div");
let price5 = document.createElement("h1");
let btn5 = document.createElement("button");

//! CARD 6
let sa6 = document.createElement("div");
let saw6 = document.createElement("img");
let sawMen6 = document.createElement("h1");
let data6 = document.createElement("div");
let price6 = document.createElement("h1");
let btn6 = document.createElement("button");

//! CARD 7
let sa7 = document.createElement("div");
let saw7 = document.createElement("img");
let sawMen7 = document.createElement("h1");
let data7 = document.createElement("div");
let price7 = document.createElement("h1");
let btn7 = document.createElement("button");

//! CARD 8
let sa8 = document.createElement("div");
let saw8 = document.createElement("img");
let sawMen8 = document.createElement("h1");
let data8 = document.createElement("div");
let price8 = document.createElement("h1");
let btn8 = document.createElement("button");

//! SET VALUE
menu.textContent = "Menu";
menu.style.fontWeight = "200"
menu.style.fontSize = "80px"
menu.style.color = "white"
logo.src = "./images/img.png";

[saw1, saw2, saw3, saw4, saw5, saw6, saw7, saw8].forEach((img) => {
  img.src = "./images/sawarma.png";
});

[sawMen1,sawMen2,sawMen3,sawMen4,sawMen5,sawMen6,sawMen7,sawMen8,].forEach((el) => {
  el.textContent = "shawarma";
  el.style.fontSize = "20px";
  el.style.fontWeight = "200"
});

[price1, price2, price3, price4, price5, price6, price7, price8].forEach(
  (el) => {
    el.textContent = "5$";
    el.style.fontWeight = "200"
  },
);

[btn1, btn2, btn3, btn4, btn5, btn6, btn7, btn8].forEach((el) => {
  el.textContent = "to order";
  el.style.width = "100px";
  el.style.height = "40px";
  el.style.borderRadius = "10px";
  el.style.border = "none";
  el.style.backgroundColor = "rgba(221, 170, 39, 1)";
  el.style.color = "#fff";
});

navMenu.textContent = "Menu";
navOrders.textContent = "Orders";
navAdmin.textContent = "Admin";

//! STYLE
body.style.backgroundColor = "#578ea5";

header.style.display = "flex";
header.style.justifyContent = "space-between";
header.style.alignItems = "center";
header.style.height = "100px";
header.style.backgroundColor = "#fff";
header.style.padding = " 0 40px 0";

section.style.display = "flex";
section.style.flexDirection = "column";
section.style.alignItems = "center";

global.style.display = "flex";
global.style.gap = "20px";
global.style.flexWrap = "wrap";
global.style.justifyContent = "center";

[sa1, sa2, sa3, sa4, sa5, sa6, sa7, sa8].forEach((sa) => {
  sa.style.backgroundColor = "#fff";
  sa.style.borderRadius = "20px";
  sa.style.width = "300px";
  sa.style.height = "300px";
  sa.style.padding = "20px";
  sa.style.display = "flex";
  sa.style.flexDirection = "column";
});

[data1, data2, data3, data4, data5, data6, data7, data8].forEach((d) => {
  d.style.display = "flex";
  d.style.justifyContent = "space-between";
  d.style.alignItems = "center";
});

nav.style.display = "flex";
nav.style.gap = "60px";

[navMenu, navOrders, navAdmin].forEach((el) => {
  el.style.fontSize = "24px";
  el.style.color = "black";
});

//! APPEND
nav.append(navMenu, navOrders, navAdmin);
header.append(logo, nav);

section.append(menu, global);

global.append(sa1, sa2, sa3, sa4, sa5, sa6, sa7, sa8);

sa1.append(saw1, sawMen1, data1);
sa2.append(saw2, sawMen2, data2);
sa3.append(saw3, sawMen3, data3);
sa4.append(saw4, sawMen4, data4);
sa5.append(saw5, sawMen5, data5);
sa6.append(saw6, sawMen6, data6);
sa7.append(saw7, sawMen7, data7);
sa8.append(saw8, sawMen8, data8);

data1.append(price1, btn1);
data2.append(price2, btn2);
data3.append(price3, btn3);
data4.append(price4, btn4);
data5.append(price5, btn5);
data6.append(price6, btn6);
data7.append(price7, btn7);
data8.append(price8, btn8);
