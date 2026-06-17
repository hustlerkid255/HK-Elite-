// External JavaScript enhancements for HK Elite.

const hkNav = document.querySelector(".nav");
const hkThemeToggle = document.getElementById("themeToggle");
const hkCartToggle = document.getElementById("cartToggle");
const hkNewsletterForm = document.getElementById("newsletterForm");
const hkContactForm = document.getElementById("contactForm");

const savedTheme = localStorage.getItem("hkEliteTheme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  const icon = hkThemeToggle?.querySelector("i");
  if (icon) icon.className = "fa-solid fa-sun";
}

function setNavState() {
  hkNav?.classList.toggle("scrolled", window.scrollY > 20);
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function markInvalid(field, invalid) {
  if (!field) return;
  field.classList.toggle("error", invalid);
}

window.addEventListener("scroll", setNavState, { passive: true });
setNavState();

hkThemeToggle?.addEventListener("click", () => {
  localStorage.setItem("hkEliteTheme", document.body.classList.contains("light") ? "light" : "dark");
});

document.addEventListener("click", event => {
  if (event.target.closest(".add-cart")) {
    showToast("Added to your HK Elite cart.");
  }
});

hkCartToggle?.addEventListener("click", () => {
  showToast("Cart opened. Build the full fit.");
});

hkNewsletterForm?.addEventListener("submit", () => {
  const email = document.getElementById("newsletterEmail");
  markInvalid(email, email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
});

hkContactForm?.addEventListener("submit", () => {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  markInvalid(name, name && !name.value.trim());
  markInvalid(email, email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
  markInvalid(message, message && message.value.trim().length < 8);
});
