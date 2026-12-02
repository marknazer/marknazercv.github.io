const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

if (burger) {
  burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

/* Smooth Fade Transition */
document.querySelectorAll("a").forEach(link => {
  if (link.hostname === window.location.hostname) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      document.body.style.opacity = 0;
      setTimeout(() => {
        window.location = this.href;
      }, 300);
    });
  }
});

window.onload = () => {
  document.body.style.opacity = 1;
};