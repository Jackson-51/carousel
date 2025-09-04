
let color_arr = ["#264653", "#2a9d8f", "#e9c46a", "#f4a261", "#e76f51"];
let items = document.querySelectorAll(".images > div");
let bg = document.querySelector("body");

items.forEach((item, index) => {
    item.addEventListener("mouseover", () => {
        bg.style.backgroundColor = `${color_arr[index]}`;
    });
});