// R3 · Карточки из данных с поиском и фильтром (страница «Туры»).
// Карточки не написаны в HTML: их создаёт JavaScript из массива tours (data.js).

// 1. Находим элементы на странице
const listElement = document.getElementById("tours-list");
const searchInput = document.getElementById("tours-search");
const filterButtons = document.querySelectorAll(".tours-filter");
const emptyMessage = document.getElementById("tours-empty");

// 2. Текущее состояние: выбранная категория и текст поиска
let activeCategory = "all";
let searchText = "";

// Создаёт элемент с классом и текстом. textContent безопасен (не innerHTML).
function createElementWithText(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

// Собирает одну карточку тура из объекта
function createCard(tour) {
    const card = document.createElement("article");
    card.className = "tours-card";

    const photo = document.createElement("div");
    photo.className = "tours-photo";
    if (tour.image) {
        const image = document.createElement("img");
        image.src = tour.image;
        image.alt = "";
        image.loading = "lazy";
        photo.append(image);
    }
    photo.append(createElementWithText("span", "tours-tag", tour.region));

    const body = document.createElement("div");
    body.className = "tours-body";

    const foot = document.createElement("div");
    foot.className = "tours-foot";
    const link = createElementWithText("a", "button tours-button", "Оставить заявку");
    link.href = "contacts.html";
    foot.append(
        createElementWithText("span", "tours-price", "от " + tour.price.toLocaleString("ru-RU") + " ₸"),
        link
    );

    body.append(
        createElementWithText("h3", "tours-name", tour.name),
        createElementWithText("p", "tours-meta", tour.meta),
        createElementWithText("p", "tours-text", tour.description),
        foot
    );

    card.append(photo, body);
    return card;
}

// Выбирает туры, подходящие под категорию и поиск
function getVisibleTours() {
    const query = searchText.trim().toLowerCase();
    return tours.filter((tour) => {
        const matchesCategory = activeCategory === "all" || tour.category === activeCategory;
        const matchesSearch = tour.name.toLowerCase().includes(query)
            || tour.region.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });
}

// Перерисовывает список и показывает сообщение, если ничего не найдено
function renderCards() {
    const visibleTours = getVisibleTours();
    listElement.textContent = "";
    visibleTours.forEach((tour) => {
        listElement.append(createCard(tour));
    });
    emptyMessage.classList.toggle("show", visibleTours.length === 0);
}

// 3. События
searchInput.addEventListener("input", () => {
    searchText = searchInput.value;
    renderCards();
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        filterButtons.forEach((item) => {
            item.classList.toggle("active", item === button);
        });
        renderCards();
    });
});

// 4. Первый показ карточек при загрузке страницы
renderCards();
