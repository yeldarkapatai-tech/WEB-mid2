// R3 · Карточки из данных с поиском, фильтром и сортировкой (страница «Туры»).
// Карточки и таблица дат не написаны в HTML: их создаёт JavaScript из data.js.

// 1. Находим элементы на странице
const listElement = document.getElementById("tours-list");
const searchInput = document.getElementById("tours-search");
const filterButtons = document.querySelectorAll(".tours-filter");
const emptyMessage = document.getElementById("tours-empty");
const countElement = document.getElementById("tours-count");
const sortSelect = document.getElementById("tours-sort");
const resetButton = document.getElementById("tours-reset");
const datesBody = document.getElementById("tours-dates-body");

// 2. Текущее состояние: категория, текст поиска и вид сортировки
let activeCategory = "all";
let searchText = "";
let sortMode = "default";

// Создаёт элемент с классом и текстом. textContent безопасен (не innerHTML).
function createElementWithText(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

// Ссылка на форму заявки с названием тура: contacts.html?tour=Дубай
function createRequestLink(tourName) {
    return "contacts.html?tour=" + encodeURIComponent(tourName);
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
    link.href = createRequestLink(tour.name);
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

// Сортирует копию списка, исходный массив tours не меняется
function sortTours(list) {
    const sorted = [...list];
    if (sortMode === "price-asc") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
        sorted.sort((a, b) => b.price - a.price);
    } else if (sortMode === "name") {
        sorted.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    }
    return sorted;
}

// «1 тур», «2 тура», «5 туров»
function pluralTours(number) {
    const lastTwo = number % 100;
    const last = number % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return number + " туров";
    if (last === 1) return number + " тур";
    if (last >= 2 && last <= 4) return number + " тура";
    return number + " туров";
}

// Перерисовывает список, счётчик и сообщение «ничего не найдено»
function renderCards() {
    const visibleTours = sortTours(getVisibleTours());
    listElement.textContent = "";
    visibleTours.forEach((tour) => {
        listElement.append(createCard(tour));
    });
    countElement.textContent = "Найдено: " + pluralTours(visibleTours.length);
    emptyMessage.classList.toggle("show", visibleTours.length === 0);
}

// 3. Таблица «Ближайшие даты» из массива departures
function parseDate(iso) {
    return new Date(iso + "T00:00:00");
}

// «12–20 декабря» или «27 декабря – 4 января»
function formatRange(start, end) {
    const options = { day: "numeric", month: "long" };
    const startDate = parseDate(start);
    const endDate = parseDate(end);
    if (startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear()) {
        return startDate.getDate() + "–" + endDate.toLocaleDateString("ru-RU", options);
    }
    return startDate.toLocaleDateString("ru-RU", options) + " – " + endDate.toLocaleDateString("ru-RU", options);
}

function renderDates() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Только выезды, которые ещё не начались, по возрастанию даты
    const upcoming = departures
        .filter((item) => parseDate(item.start) >= today)
        .sort((a, b) => parseDate(a.start) - parseDate(b.start));

    datesBody.textContent = "";

    if (upcoming.length === 0) {
        const row = document.createElement("tr");
        const cell = createElementWithText("td", "", "Ближайших выездов пока нет. Оставьте заявку, и мы подберём даты.");
        cell.colSpan = 6;
        row.append(cell);
        datesBody.append(row);
        return;
    }

    upcoming.forEach((item) => {
        const tour = tours.find((t) => t.id === item.tourId);
        if (!tour) return;

        const row = document.createElement("tr");
        const linkCell = document.createElement("td");
        const link = createElementWithText("a", "tours-link", "Записаться");
        link.href = createRequestLink(tour.name);
        linkCell.append(link);

        row.append(
            createElementWithText("td", "", tour.name),
            createElementWithText("td", "", formatRange(item.start, item.end)),
            createElementWithText("td", "", item.duration),
            createElementWithText("td", "", String(item.seats)),
            createElementWithText("td", "", tour.price.toLocaleString("ru-RU") + " ₸"),
            linkCell
        );
        datesBody.append(row);
    });
}

// 4. События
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

sortSelect.addEventListener("change", () => {
    sortMode = sortSelect.value;
    renderCards();
});

// Сброс: категория «Все», пустой поиск, сортировка по умолчанию
resetButton.addEventListener("click", () => {
    activeCategory = "all";
    searchText = "";
    sortMode = "default";
    searchInput.value = "";
    sortSelect.value = "default";
    filterButtons.forEach((item) => {
        item.classList.toggle("active", item.dataset.category === "all");
    });
    renderCards();
});

// 5. Первый показ при загрузке страницы
renderCards();
renderDates();