// Extra feature: Scroll to top
const topButton = document.querySelector("#top-button");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo(0, 0);
});
