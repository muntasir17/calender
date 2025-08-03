let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".xonta", {
    ...scrollRevealOption,
    origin: "bottom",
});
ScrollReveal().reveal(".xonta", {
     ...scrollRevealOption,
     delay: 500,
});

let bar = document.querySelector(".bar");
let tarikh = document.querySelector(".tarikh");
let saal = document.querySelector(".saal");
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function hello(){
let calendar = new Date();
let day = calendar.getDay();
let actualDay = weekdays[day];
bar.innerHTML = actualDay;
let date = calendar.getDate();
tarikh.innerHTML = date;
let yr = calendar.getFullYear();
saal.innerHTML = yr;
}
hello();


