// ===== JavaScript Basics =====
console.log("Welcome to Sonam Wangchuk’s Portfolio!");

// Display a dynamic greeting based on time
window.addEventListener("DOMContentLoaded", () => {
  const greeting = document.querySelector("#home h2 span");
  const hour = new Date().getHours();
  let message = "";

  if (hour < 12) {
    message = "Good Morning ☀️";
  } else if (hour < 18) {
    message = "Good Afternoon 🌞";
  } else {
    message = "Good Evening 🌙";
  }

  greeting.textContent = ` ${message}`;
});

// ===== DOM Manipulation =====
// Add a new skill dynamically
const newSkill = document.createElement("li");
newSkill.textContent = "React.js (Learning)";
document.querySelector(".skills-grid ul").appendChild(newSkill);

// Add a new project card dynamically
const projectContainer = document.querySelector(".project-cards");
const newProject = document.createElement("div");
newProject.classList.add("project-card");
newProject.innerHTML = `
  <h3>Quiz App</h3>
  <p>A simple interactive quiz built using JavaScript and DOM manipulation.</p>
`;
projectContainer.appendChild(newProject);

// ===== Event Handling =====

// Contact form validation
const form = document.querySelector(".contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    alert("⚠️ Please fill in all fields before submitting!");
    return;
  }

  alert(`✅ Thank you, ${name}! Your message has been received.`);
  form.reset();
});

// ===== Responsive Navigation Toggle =====
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

// Create a mobile menu icon dynamically
const menuIcon = document.createElement("div");
menuIcon.textContent = "☰";
menuIcon.style.color = "#fff";
menuIcon.style.fontSize = "1.8rem";
menuIcon.style.cursor = "pointer";
menuIcon.classList.add("menu-toggle");
navbar.appendChild(menuIcon);

// Toggle visibility of nav links on small screens
menuIcon.addEventListener("click", () => {
  const isVisible = getComputedStyle(navLinks).display === "flex";
  navLinks.style.display = isVisible ? "none" : "flex";
});
