import { attractions } from "../data/attractions.mjs";

const discoverGrid = document.querySelector("#discover-grid");
const visitMessage = document.querySelector("#visit-message");
const lastVisitKey = "benin-chamber-discover-last-visit";

function createAttractionCard(attraction) {
    const card = document.createElement("article");
    card.className = `attraction-card attraction-${attraction.area}`;

    const heading = document.createElement("h2");
    heading.textContent = attraction.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = `images/${attraction.image}`;
    image.alt = attraction.imageAlt;
    image.width = 300;
    image.height = 200;
    image.loading = "lazy";
    image.decoding = "async";

    const credit = document.createElement("figcaption");
    const source = document.createElement("a");
    source.href = attraction.photoSource;
    source.textContent = attraction.photoCredit;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    credit.append(source);
    figure.append(image, credit);

    const address = document.createElement("address");
    address.textContent = attraction.address;

    const description = document.createElement("p");
    description.className = "attraction-description";
    description.textContent = attraction.description;

    const detailId = `details-${attraction.area}`;
    const details = document.createElement("p");
    details.className = "attraction-details";
    details.id = detailId;
    details.textContent = attraction.learnMore;
    details.hidden = true;

    const button = document.createElement("button");
    button.className = "attraction-more";
    button.type = "button";
    button.textContent = "Learn more";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", detailId);
    button.addEventListener("click", () => {
        const isExpanded = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(isExpanded));
        details.hidden = !isExpanded;
    });

    card.append(heading, figure, address, description, button, details);
    return card;
}

function displayVisitMessage() {
    try {
        const now = Date.now();
        const previousVisit = localStorage.getItem(lastVisitKey);
        localStorage.setItem(lastVisitKey, String(now));

        if (previousVisit === null) {
            visitMessage.textContent = "Welcome! Let us know if you have any questions.";
            return;
        }

        const elapsed = now - Number(previousVisit);
        if (!Number.isFinite(elapsed) || elapsed < 0) {
            throw new Error("The stored visit timestamp is invalid.");
        }

        if (elapsed < 24 * 60 * 60 * 1000) {
            visitMessage.textContent = "Back so soon! Awesome!";
            return;
        }

        const days = Math.floor(elapsed / (24 * 60 * 60 * 1000));
        visitMessage.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
    } catch (error) {
        console.error("Unable to read or save Discover visit history:", error);
        visitMessage.textContent = "Your visit history is unavailable in this browser.";
    }
}

discoverGrid.replaceChildren(...attractions.map(createAttractionCard));
discoverGrid.setAttribute("aria-busy", "false");
displayVisitMessage();
