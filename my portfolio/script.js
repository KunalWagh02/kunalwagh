// 1. Mobile menu: show/hide links when the ☰ button is clicked
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu after a link is tapped (on phones)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", false);
  });
});

// 2. Highlight the menu link of the section currently on screen
const sections = document.querySelectorAll("main section");
const links = navLinks.querySelectorAll("a");

window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 100) current = section.id;
  });
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

// 3. Contact form (DEMO ONLY – nothing is sent or saved)
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    showStatus("Fill in your name, email and message.", "error");
  } else if (!emailPattern.test(email)) {
    showStatus("Enter a valid email address, like name@example.com.", "error");
  } else {
    showStatus("Demo: your message was checked but not sent. Database connectivity will be added later.", "ok");
    form.reset();
  }
});

function showStatus(text, type) {
  statusText.textContent = text;
  statusText.className = "form-status " + type;
}

// 4. Show the current year in the footer automatically
document.getElementById("year").textContent = new Date().getFullYear();
