// --- MOBILNÍ NAVIGACE ---
const menu = document.querySelector(".maxa-nav-wrap");
const hamburger = document.querySelector(".maxa-hamburger-btn");
const menuItems = document.querySelectorAll(".maxa-nav-link");

if (hamburger && menu) {
    hamburger.addEventListener("click", () => {
        menu.classList.toggle("showMenu");
        hamburger.classList.toggle("is-active");
    });

    menuItems.forEach((item) => {
        item.addEventListener("click", () => {
            if (window.innerWidth < 992) {
                menu.classList.remove("showMenu");
                hamburger.classList.remove("is-active");
            }
        });
    });
}


// --- PŘEPÍNÁNÍ REŽIMU POBOČKA / ONLINE A TEXTŮ ---
document.addEventListener("DOMContentLoaded", () => {
    const root = document.querySelector(".maxa-7rychlych");
    if (!root) return;

    const modeButtons = root.querySelectorAll("[data-mode-btn]");
    const textElements = root.querySelectorAll("[data-text-pobocka][data-text-online]");

    function setGameMode(mode) {
        const isOnline = mode === "online";

        root.classList.toggle("mode-online", isOnline);
        root.dataset.mode = isOnline ? "online" : "pobocka";

        modeButtons.forEach((btn) => {
            const isActive = btn.dataset.modeBtn === mode;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        textElements.forEach((el) => {
            el.textContent = isOnline ? el.dataset.textOnline : el.dataset.textPobocka;
        });
    }

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            setGameMode(btn.dataset.modeBtn);
        });
    });

    // Výchozí stav podle aktuální třídy nebo data-mode
    const initialMode = root.classList.contains("mode-online") || root.dataset.mode === "online"
        ? "online"
        : "pobocka";
    setGameMode(initialMode);
});