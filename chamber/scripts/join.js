const timestampField = document.querySelector("#timestamp");

if (timestampField) {
    timestampField.value = new Date().toISOString();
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
