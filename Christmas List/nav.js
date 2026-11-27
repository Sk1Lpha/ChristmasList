const nav = document.querySelector("nav");
const toggle = document.querySelector(".navToggle");

toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
    toggle.textContent = isOpen ? "✕ Close" : "☰ Menu";
});

// Close the menu after a link is tapped
nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰ Menu";
    });
});
