const menuButton = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".work-card");
const projectDialog = document.querySelector("#project-dialog");
const projectGallery = document.querySelector("#dialog-project-gallery");
const inquiryDialog = document.querySelector("#inquiry-dialog");
const inquiryService = document.querySelector("#inquiry-service");
const inquiryForm = document.querySelector("#inquiry-form");
const formStatus = document.querySelector("#form-status");

function setMenuOpen(isOpen) {
    primaryNavigation.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}

menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuButton.focus();
    }
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach((filterButton) => {
            const isSelected = filterButton === button;
            filterButton.classList.toggle("is-active", isSelected);
            filterButton.setAttribute("aria-pressed", String(isSelected));
        });

        projectCards.forEach((card) => {
            const isVisible = selectedFilter === "all" || card.dataset.category === selectedFilter;
            card.hidden = !isVisible;
            visibleCount += Number(isVisible);
        });

        const categoryLabels = {
            all: "projects",
            logos: "logo design projects",
            identity: "brand identity projects",
            print: "print and marketing projects"
        };
        document.querySelector("#gallery-status").textContent = `Showing ${visibleCount} ${categoryLabels[selectedFilter]}.`;
    });
});

projectCards.forEach((card) => {
    card.addEventListener("click", () => {
        const imagePaths = card.dataset.images.split("|");
        const imageDescriptions = card.dataset.alts.split("|");
        const projectImages = imagePaths.map((path, index) => {
            const image = document.createElement("img");
            image.src = path;
            image.alt = imageDescriptions[index];
            image.width = 1800;
            image.height = 1350;
            return image;
        });

        projectGallery.classList.toggle("has-multiple", projectImages.length > 1);
        projectGallery.replaceChildren(...projectImages);
        document.querySelector("#dialog-project-title").textContent = card.dataset.title;
        document.querySelector("#dialog-project-client").textContent = card.dataset.client;
        document.querySelector("#dialog-project-scope").textContent = card.dataset.scope;
        projectDialog.showModal();
    });
});

document.querySelectorAll("[data-open-inquiry]").forEach((button) => {
    button.addEventListener("click", () => {
        const requestedService = button.dataset.service;
        setMenuOpen(false);
        inquiryService.value = requestedService || "";
        formStatus.textContent = "";
        inquiryDialog.showModal();
    });
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });
});

document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            dialog.close();
        }
    });

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});

inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Your details are filled in for this preview, but no inquiry was sent. Connect a form service to receive submissions.";
});

inquiryForm.addEventListener("input", () => {
    formStatus.textContent = "";
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
