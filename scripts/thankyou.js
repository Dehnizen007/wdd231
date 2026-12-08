const menuButton = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
    primaryNavigation.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

const params = new URLSearchParams(window.location.search);
const fields = [
    ["name", "Your name"],
    ["email", "Email address"],
    ["business", "Business or organization"],
    ["service", "Service"],
    ["budget", "Estimated budget"],
    ["timeline", "Ideal timeline"],
    ["details", "Project details"]
];

const results = document.querySelector("#form-results");
results.replaceChildren(...fields.map(([key, label]) => {
    const wrapper = document.createElement("div");
    const term = document.createElement("dt");
    const value = document.createElement("dd");
    term.textContent = label;
    value.textContent = params.get(key)?.trim() || "Not provided";
    wrapper.append(term, value);
    return wrapper;
}));

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
