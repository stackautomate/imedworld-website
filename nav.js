const menuToggle = document.querySelector(".mobile-menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") !== "true";
    navLinks.classList.toggle("active", isExpanded);
    menuToggle.setAttribute("aria-expanded", String(isExpanded));
});
