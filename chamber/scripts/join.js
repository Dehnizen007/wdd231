const timestampField = document.querySelector("#timestamp");

if (timestampField) {
    timestampField.value = new Date().toISOString();
}

const joinForm = document.querySelector(".join-form");
const submitControl = joinForm?.querySelector(".submit-control");
const submitButton = submitControl?.querySelector(".join-submit");

if (joinForm && submitControl && submitButton) {
    joinForm.addEventListener("submit", () => {
        submitControl.classList.add("is-loading");
        joinForm.setAttribute("aria-busy", "true");
        submitButton.value = "Submitting application...";
        submitButton.disabled = true;
        submitControl.querySelector(".submit-status").textContent = "Submitting your membership application.";
    });
}

document.querySelectorAll(".membership-card a").forEach((link) => {
    link.addEventListener("click", (event) => {
        const dialog = document.querySelector(link.getAttribute("href"));
        if (dialog instanceof HTMLDialogElement) {
            event.preventDefault();
            dialog.showModal();
        }
    });
});

document.querySelectorAll(".membership-dialog").forEach((dialog) => {
    dialog.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            dialog.close();
        }
    });
});
