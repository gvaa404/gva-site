(() => {
    const header = document.getElementById("header");
    const menu = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");
    const mobile = window.matchMedia("(max-width: 960px)");

    function setMenu(open) {
        menu.setAttribute("aria-expanded", String(open));
        menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
        links.hidden = mobile.matches && !open;
    }

    menu.hidden = false;
    setMenu(false);
    mobile.addEventListener("change", () => setMenu(false));
    menu.addEventListener("click", () => setMenu(links.hidden));
    links.addEventListener("click", () => setMenu(false));
    document.addEventListener("click", event => {
        if (!header.contains(event.target)) setMenu(false);
    });
    header.addEventListener("focusout", event => {
        if (!header.contains(event.relatedTarget)) setMenu(false);
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
            setMenu(false);
            menu.focus();
        }
    });

    // The archive and case studies have their current link set in the HTML.
    const sections = [...links.querySelectorAll('a[href^="#"]')].map(link => ({
        link, section: document.getElementById(link.hash.slice(1))
    }));
    if (!sections.length) return;

    let current;
    function markSection() {
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        const visible = atEnd ? sections.at(-1) : sections.findLast(({ section }) =>
            section.getBoundingClientRect().top <= header.offsetHeight + 48
        );
        if (current === visible) return;
        current?.link.removeAttribute("aria-current");
        visible?.link.setAttribute("aria-current", "location");
        current = visible;
    }

    markSection();
    window.addEventListener("scroll", markSection, { passive: true });
    window.addEventListener("resize", markSection);
})();
