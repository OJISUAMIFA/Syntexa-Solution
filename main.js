// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Hero stagger
document.getElementById("heroStagger").classList.add("show");

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

// Glow parallax
const glow = document.getElementById("glow");
window.addEventListener("mousemove", e => {
  const x = (e.clientX / window.innerWidth - .5) * 15;
  const y = (e.clientY / window.innerHeight - .5) * 15;
  glow.style.transform = `translate(${x}px, ${y}px)`;
});

const burgerBtn = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (burgerBtn && mobileMenu) {
  burgerBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    burgerBtn.classList.toggle("active", isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when a link is clicked
  mobileMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      burgerBtn.classList.remove("active");
      burgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

