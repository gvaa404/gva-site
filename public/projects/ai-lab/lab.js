const lab = document.querySelector(".lab");
const experiments = [...lab.querySelectorAll(".experiment")];
const links = lab.querySelectorAll(".lab-index a");
const picker = lab.querySelector("select");

function selectExperiment(id) {
    const active = experiments.find(item => item.id === id) || experiments[0];
    for (const item of experiments) item.hidden = item !== active;
    for (const link of links) {
        if (link.hash === "#" + active.id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
    }
    picker.value = active.id;
}

function changeExperiment(id) {
    selectExperiment(id);
    history.replaceState(null, "", "#" + id);
    const active = document.getElementById(id);
    if (active.getBoundingClientRect().top < document.querySelector(".site-header").offsetHeight) {
        active.scrollIntoView({block: "start"});
    }
}

for (const link of links) {
    link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        changeExperiment(link.hash.slice(1));
    });
}
picker.addEventListener("change", () => changeExperiment(picker.value));
window.addEventListener("hashchange", () => selectExperiment(location.hash.slice(1)));

for (const item of experiments) {
    const views = item.querySelectorAll(".views a");
    const full = item.querySelector(".result-image");
    const image = full.querySelector("img");
    views[0].setAttribute("aria-current", "true");
    for (const view of views) {
        view.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            for (const other of views) other.removeAttribute("aria-current");
            view.setAttribute("aria-current", "true");
            image.src = view.href;
            image.alt = view.dataset.alt;
            image.height = view.href.endsWith("-app.png") ? 900 : 704;
            full.href = view.href;
            item.querySelector(".save-image").href = view.href;
        });
    }
}
selectExperiment(location.hash.slice(1));
lab.querySelector(".lab-select").hidden = false;
lab.classList.add("interactive");
