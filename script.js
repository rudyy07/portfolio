// 1. Dark / Light mode toggle (saved in localStorage)
const themeBtn = document.getElementById("theme-toggle");

if (document.body.classList.contains("dark")) {
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// 2. Mobile menu toggle
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// 3. Project filter buttons (All / Open Source / Web / Python)
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    // Highlight the clicked button
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    // Show matching project cards, hide the rest
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      const matches = selected === "all" || categories.includes(selected);
      card.classList.toggle("hidden", !matches);
    });
  });
});

// 4. Copy email button
const copyBtn = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");

copyBtn.addEventListener("click", async () => {
  const email = "rudrakshsitoke@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied: " + email;
  } catch {
    copyStatus.textContent = "Copy manually: " + email;
  }
});

// 5. Dynamic copyright year in footer
document.getElementById("year").textContent = new Date().getFullYear();
