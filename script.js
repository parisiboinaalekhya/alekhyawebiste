// Loader
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 1800); // 12 seconds
});


// Dynamic text in About section
const roles = ["Python Developer", "Data Analyst"];
let roleIndex = 0;
const dynamicText = document.querySelector(".dynamic-text");

setInterval(() => {
  dynamicText.textContent = roles[roleIndex];
  roleIndex = (roleIndex + 1) % roles.length;
}, 2000);

