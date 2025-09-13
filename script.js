// Select menu toggle and nav links
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Toggle menu on click
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.classList.toggle("active");

  // Change icon between ☰ and ✖
  if (menuToggle.classList.contains("active")) {
    menuToggle.innerHTML = "&times;"; // X symbol
  } else {
    menuToggle.innerHTML = "&#9776;"; // Hamburger ☰
  }
});
