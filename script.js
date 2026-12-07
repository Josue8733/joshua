const navButtons = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");
const crumb = document.getElementById("crumb");
const sidebar = document.getElementById("sidebar");

function showPage(pageName) {
  pages.forEach(page => page.classList.toggle("active-page", page.id === pageName));
  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageName);
  });
  const active = document.querySelector(`.nav-item[data-page="${pageName}"]`);
  crumb.textContent = active ? active.textContent.trim() : pageName;
  sidebar.classList.remove("open");
  window.scrollTo({top: 0, behavior: "smooth"});
}
navButtons.forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));

document.getElementById("menuToggle").addEventListener("click", () => sidebar.classList.toggle("open"));
document.addEventListener("click", event => {
  if (window.innerWidth <= 760 && sidebar.classList.contains("open") &&
      !sidebar.contains(event.target) && !event.target.closest("#menuToggle")) {
    sidebar.classList.remove("open");
  }
});

const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("campusly-theme") === "dark") document.body.classList.add("dark-mode");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("campusly-theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
});

const profileForm = document.getElementById("profileForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const saveMessage = document.getElementById("saveMessage");
const savedProfile = JSON.parse(localStorage.getItem("campusly-profile") || "null");
if (savedProfile) {
  nameInput.value = savedProfile.name || nameInput.value;
  emailInput.value = savedProfile.email || emailInput.value;
  phoneInput.value = savedProfile.phone || phoneInput.value;
  document.getElementById("profileName").textContent = nameInput.value;
}
document.getElementById("editProfile").addEventListener("click", () => {
  nameInput.focus();
  nameInput.scrollIntoView({behavior:"smooth", block:"center"});
});
profileForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!profileForm.reportValidity()) return;
  const profile = {name:nameInput.value.trim(), email:emailInput.value.trim(), phone:phoneInput.value.trim()};
  localStorage.setItem("campusly-profile", JSON.stringify(profile));
  document.getElementById("profileName").textContent = profile.name;
  document.querySelectorAll(".side-user strong, .top-user span:first-of-type").forEach(el => el.textContent = profile.name);
  const initials = profile.name.split(/\s+/).filter(Boolean).slice(0,2).map(part => part[0].toUpperCase()).join("");
  document.querySelectorAll(".avatar").forEach(el => el.textContent = initials || "JD");
  saveMessage.textContent = "Changes saved in this browser.";
  setTimeout(() => saveMessage.textContent = "", 3000);
});

const today = new Date();
document.getElementById("todayLabel").textContent = today.toLocaleDateString("en-US", {weekday:"long", month:"long", day:"numeric", year:"numeric"}).toUpperCase();
