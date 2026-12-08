const menuButton = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const inquiryDialog = document.querySelector("#inquiry-dialog");
const inquiryService = document.querySelector("#inquiry-service");
const inquiryForm = document.querySelector("#inquiry-form");
const formStatus = document.querySelector("#form-status");

function setMenuOpen(isOpen) {
    primaryNavigation?.classList.toggle("is-open", isOpen);
    menuButton?.setAttribute("aria-expanded", String(isOpen));
    menuButton?.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}

menuButton?.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

primaryNavigation?.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuButton.focus();
    }
});

document.querySelectorAll("[data-open-inquiry]").forEach((button) => {
    button.addEventListener("click", () => {
        if (!inquiryDialog) return;
        const requestedService = button.dataset.service;
        setMenuOpen(false);
        inquiryService.value = requestedService || "";
        formStatus.textContent = "";
        inquiryDialog.showModal();
        inquiryDialog.querySelector("input, select, textarea")?.focus();
    });
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
        button.closest("dialog")?.close();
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

if (inquiryForm) {
    const savedDraft = localStorage.getItem("iyere-inquiry-draft");
    if (savedDraft) {
        try {
            const draft = JSON.parse(savedDraft);
            Array.from(inquiryForm.elements).forEach((control) => {
                if (control.name && typeof draft[control.name] === "string") {
                    control.value = draft[control.name];
                }
            });
        } catch {
            localStorage.removeItem("iyere-inquiry-draft");
        }
    }

    inquiryForm.addEventListener("input", () => {
        const draft = Object.fromEntries(new FormData(inquiryForm).entries());
        localStorage.setItem("iyere-inquiry-draft", JSON.stringify(draft));
        formStatus.textContent = "";
    });

    inquiryForm.addEventListener("submit", (event) => {
        const draft = Object.fromEntries(new FormData(inquiryForm).entries());
        localStorage.setItem("iyere-inquiry-draft", JSON.stringify(draft));
    });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
