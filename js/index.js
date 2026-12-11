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
    
    const modeTriggers = [
        ...root.querySelectorAll("[data-mode-btn]"),
        ...document.querySelectorAll(".maxa-nav-link[data-mode-btn]"),
    ];
    const textElements = root.querySelectorAll("[data-text-pobocka][data-text-online]");

    function setGameMode(mode) {
        const isOnline = mode === "online";

        root.classList.toggle("mode-online", isOnline);
        root.dataset.mode = isOnline ? "online" : "pobocka";

        modeTriggers.forEach((trigger) => {
            const isActive = trigger.dataset.modeBtn === mode;
            trigger.classList.toggle("is-active", isActive);
            if (trigger.hasAttribute("aria-pressed")) {
                trigger.setAttribute("aria-pressed", isActive ? "true" : "false");
            }
        });

        textElements.forEach((el) => {
            el.textContent = isOnline ? el.dataset.textOnline : el.dataset.textPobocka;
        });
    }

    modeTriggers.forEach((trigger) => {
        trigger.addEventListener("click", (e) => {
            const mode = trigger.dataset.modeBtn;
            if (!mode) return;

            if (trigger.tagName === "A") {
                e.preventDefault();
            }

            setGameMode(mode);
        });
    });

    const initialMode = root.classList.contains("mode-online") || root.dataset.mode === "online"
        ? "online"
        : "pobocka";
    setGameMode(initialMode);
});
