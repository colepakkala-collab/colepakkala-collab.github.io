const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// This is intentionally a demo. Connect the signup form to a mailing-list
// provider before collecting real registrations.
document.getElementById("signupForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formNote").textContent =
    "This demo form is not connected yet. Please connect a signup service before launch.";
});
