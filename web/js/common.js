// R1: мобильное меню открывается по кнопке и закрывается после выбора ссылки.
const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const navLinks = document.querySelectorAll(".nav-link");

burger.addEventListener("change", () => {
    menu.classList.toggle("open", burger.checked);
    burger.setAttribute("aria-expanded", String(burger.checked));
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        burger.checked = false;
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
    });
});

// R2: тема сайта сохраняется в localStorage и восстанавливается на каждой странице.
const themeButton = document.querySelector("#theme-button");

function updateThemeButton() {
    themeButton.textContent = document.body.classList.contains("dark")
        ? "Светлая тема"
        : "Тёмная тема";
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

updateThemeButton();

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
    updateThemeButton();
});

// Дополнительная функция: кнопка плавно возвращает посетителя к началу страницы.
const topButton = document.querySelector("#top-button");

window.addEventListener("scroll", () => {
    topButton.classList.toggle("show", window.scrollY > 300);
}, { passive: true });

topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
