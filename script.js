
const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

if (menu && nav) {

    menu.addEventListener("click", function () {

        nav.classList.toggle("open");

        menu.setAttribute(
            "aria-expanded",
            nav.classList.contains("open")
        );

    });

    nav.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {
            nav.classList.remove("open");
            menu.setAttribute("aria-expanded", "false");
        });

    });

}
