// R3: карточки создаются из массива данных и обновляются по поиску и категории.
const listElement = document.querySelector("#tours-list");
const searchInput = document.querySelector("#tours-search");
const filterButtons = document.querySelectorAll(".tours-filter");
const emptyMessage = document.querySelector("#tours-empty");
const sortSelect = document.querySelector("#tours-sort");

let activeCategory = "all";
let searchText = "";
let sortOrder = "default";

function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
}

function createTourCard(tour) {
    const card = document.createElement("article");
    card.className = "tours-card";

    const photo = document.createElement("div");
    photo.className = "tours-photo";

    if (tour.image) {
        const image = document.createElement("img");
        image.src = tour.image;
        image.alt = tour.imageAlt;
        image.loading = "lazy";
        photo.append(image);
    } else {
        photo.append(createTextElement("span", "tours-photo-placeholder", "✦"));
    }

    photo.append(createTextElement("span", "tours-tag", tour.region));

    const body = document.createElement("div");
    body.className = "tours-body";

    const foot = document.createElement("div");
    foot.className = "tours-foot";

    const bookingLink = createTextElement("a", "button tours-button", "Оставить заявку");
    bookingLink.href = "contacts.html";

    foot.append(
        createTextElement("span", "tours-price", `от ${tour.price.toLocaleString("ru-RU")} ₸`),
        bookingLink
    );
    body.append(
        createTextElement("h2", "tours-name", tour.name),
        createTextElement("p", "tours-meta", tour.meta),
        createTextElement("p", "tours-text", tour.description),
        foot
    );
    card.append(photo, body);
    return card;
}

function getVisibleTours() {
    const query = searchText.trim().toLocaleLowerCase("ru");
    const visibleTours = tours.filter((tour) => {
        const matchesCategory = activeCategory === "all" || tour.category === activeCategory;
        const searchableText = `${tour.name} ${tour.region}`.toLocaleLowerCase("ru");
        return matchesCategory && searchableText.includes(query);
    });

    if (sortOrder === "price-asc") {
        visibleTours.sort((first, second) => first.price - second.price);
    } else if (sortOrder === "price-desc") {
        visibleTours.sort((first, second) => second.price - first.price);
    } else if (sortOrder === "name-asc") {
        visibleTours.sort((first, second) => first.name.localeCompare(second.name, "ru"));
    } else if (sortOrder === "name-desc") {
        visibleTours.sort((first, second) => second.name.localeCompare(first.name, "ru"));
    }

    return visibleTours;
}

function renderCards() {
    const visibleTours = getVisibleTours();
    listElement.replaceChildren(...visibleTours.map(createTourCard));
    emptyMessage.classList.toggle("show", visibleTours.length === 0);
}

searchInput.addEventListener("input", () => {
    searchText = searchInput.value;
    renderCards();
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });
        renderCards();
    });
});

// Дополнительная функция: сортировка карточек по цене или названию в обоих направлениях.
sortSelect.addEventListener("change", () => {
    sortOrder = sortSelect.value;
    renderCards();
});

renderCards();
