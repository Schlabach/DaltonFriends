function toggleMenu() {
  const mobileNav = document.querySelector(".mobile-nav");
  const menuButton = document.querySelector(".hamburger-menu");
  if (!mobileNav || !menuButton) return;

  mobileNav.classList.toggle("open");
  menuButton.classList.toggle("active");
  menuButton.setAttribute(
    "aria-expanded",
    mobileNav.classList.contains("open") ? "true" : "false"
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(".animate");

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  animateElements.forEach((el) => {
    observer.observe(el);
  });

  const mobileNav = document.querySelector(".mobile-nav");
  const menuButton = document.querySelector(".hamburger-menu");
  document.querySelectorAll(".mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuButton.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
});
