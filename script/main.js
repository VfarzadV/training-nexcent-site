AOS.init({
    duration: 1200
});
const images = [
  "./image/image/Illustration.png",
  "./image/image/pana.png",
  "./image/image/rafiki.png"
];
let current = 0;
setInterval(() => {
  const slider = document.getElementById("slider");
  slider.classList.add("fade");
  setTimeout(() => {
    current = (current + 1) % images.length;
    slider.src = images[current];
    slider.classList.remove("fade");
  }, 700); 
}, 3000);

const HamMenu =document.querySelector('.hamburger');
const Menu =document.querySelector('.menu');
const loginbtn =document.querySelector('.login_btn');

HamMenu.addEventListener("click", function() {
    HamMenu.classList.toggle('active');
    Menu.classList.toggle('active');
    loginbtn.classList.toggle('loginbtn_pad')
})