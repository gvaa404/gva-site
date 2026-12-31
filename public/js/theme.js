// Set the theme before the stylesheet loads to avoid a flash on navigation.
(() => {
    const root = document.documentElement;
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    let preference;
    let toggle;

    try {
        const saved = localStorage.getItem("gva-theme");
        if (saved === "light" || saved === "dark") preference = saved;
    } catch {
        // Storage can be blocked in private browsing.
    }

    function applyTheme() {
        const theme = preference || (system.matches ? "dark" : "light");
        root.dataset.theme = theme;
        toggle?.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }

    applyTheme();
    system.addEventListener("change", applyTheme);
    document.addEventListener("DOMContentLoaded", () => {
        toggle = document.getElementById("themeToggle");
        if (!toggle) return;
        toggle.hidden = false;
        applyTheme();
        toggle.addEventListener("click", () => {
            preference = root.dataset.theme === "dark" ? "light" : "dark";
            applyTheme();
            try {
                localStorage.setItem("gva-theme", preference);
            } catch {
                // Keep the choice for this page even without storage.
            }
        });
    });
})();
