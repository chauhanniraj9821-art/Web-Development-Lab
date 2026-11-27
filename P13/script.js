
function changeLayout(layout) {
    const container = document.getElementById("project-container");
    const info = document.getElementById("layout-info");

    container.classList.remove("flex-layout", "grid-layout");

    if (layout === "flex") {
        container.classList.add("flex-layout");
        info.textContent = "Current Layout: Flexbox";
    } else {
        container.classList.add("grid-layout");
        info.textContent = "Current Layout: CSS Grid";
    }
}
