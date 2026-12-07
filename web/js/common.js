// R1: бургер-меню. Кнопка открывает и закрывает меню, клик по ссылке закрывает его
const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const navLinks = document.querySelectorAll(".nav-link");

burger.addEventListener("click", () => {
  menu.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
  });
});

// R2: сохранение выбранной темы между страницами.
const themeButton = document.querySelector("#theme-button");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeButton.textContent = "Light";
}

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeButton.textContent = "Light";
  } else {
    localStorage.setItem("theme", "light");
    themeButton.textContent = "Dark";
  }
});
