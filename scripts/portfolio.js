const grid = document.querySelector("#project-grid");
const status = document.querySelector("#gallery-status");
const filterButtons = document.querySelectorAll(".filter-button");
const projectDialog = document.querySelector("#project-dialog");
const projectGallery = document.querySelector("#dialog-project-gallery");
let projects = [];

function getStoredFilter() {
    const saved = localStorage.getItem("iyere-project-filter");
    return ["all", "logos", "identity", "print"].includes(saved) ? saved : "all";
}

function applyFilter(selectedFilter) {
    let visibleCount = 0;
    const cards = grid.querySelectorAll(".work-card");

    filterButtons.forEach((button) => {
        const isSelected = button.dataset.filter === selectedFilter;
        button.classList.toggle("is-active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });

    cards.forEach((card) => {
        const isVisible = selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.hidden = !isVisible;
        visibleCount += Number(isVisible);
    });

    const labels = {
        all: "projects",
        logos: "logo design projects",
        identity: "brand identity projects",
        print: "print and marketing projects"
    };
    status.textContent = `Showing ${visibleCount} ${labels[selectedFilter]}.`;
    localStorage.setItem("iyere-project-filter", selectedFilter);
}

function openProject(project) {
    const images = project.images.map((path, index) => {
        const image = document.createElement("img");
        image.src = path;
        image.alt = project.alts[index];
        image.width = 1800;
        image.height = 1350;
        return image;
    });

    projectGallery.classList.toggle("has-multiple", images.length > 1);
    projectGallery.replaceChildren(...images);
    document.querySelector("#dialog-project-title").textContent = project.title;
    document.querySelector("#dialog-project-client").textContent = project.client;
    document.querySelector("#dialog-project-scope").textContent = project.scope;
    projectDialog.showModal();
}

function renderProjects() {
    grid.replaceChildren(...projects.map((project, index) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = `work-card${project.featured ? " work-card-featured" : ""}`;
        card.dataset.category = project.category;

        const art = document.createElement("span");
        art.className = "work-art";
        const image = document.createElement("img");
        image.src = project.images[0];
        image.alt = "";
        image.width = 1800;
        image.height = 1350;
        image.loading = "lazy";
        art.append(image);

        const details = document.createElement("span");
        details.className = "work-details";
        details.innerHTML = `<span class="work-category">${project.categoryLabel} <span>${String(index + 1).padStart(2, "0")} / 06</span></span><strong>${project.title}</strong><span class="work-open">View project <span aria-hidden="true">↗</span></span>`;
        card.append(art, details);
        card.addEventListener("click", () => openProject(project));
        return card;
    }));
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

async function loadProjects() {
    try {
        const response = await fetch("data/projects.json");
        if (!response.ok) throw new Error(`Project data request failed: ${response.status}`);
        const data = await response.json();
        projects = data;
        renderProjects();
        document.querySelector("#all-count").textContent = String(projects.length).padStart(2, "0");
        applyFilter(getStoredFilter());
    } catch (error) {
        status.textContent = "Project data could not be loaded.";
        grid.innerHTML = `<p class="portfolio-note">${error.message}</p>`;
    }
}

loadProjects();
