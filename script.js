/* =====================================================
   KOPI SENJA — JAVASCRIPT
   ===================================================== */


/* =====================================================
   HEADER SCROLL EFFECT
   ===================================================== */

const header = document.getElementById("header");

function handleHeader() {
  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", handleHeader);

handleHeader();


/* =====================================================
   MOBILE MENU
   ===================================================== */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
  nav.classList.remove("open");

  document.body.classList.remove("menu-open");

  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  document.body.classList.toggle("menu-open", isOpen);

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});


navLinks.forEach((link) => {

  link.addEventListener("click", () => {

    closeMenu();

  });

});


/* =====================================================
   ACTIVE NAVIGATION
   ===================================================== */

const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {

  const scrollPosition = window.scrollY + 180;

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;

    const sectionHeight = section.offsetHeight;

    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {

      navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
          link.getAttribute("href") === `#${sectionId}`
        ) {
          link.classList.add("active");
        }

      });

    }

  });

}

window.addEventListener("scroll", updateActiveNav);


/* =====================================================
   MENU FILTER
   ===================================================== */

const filterButtons =
  document.querySelectorAll(".filter-btn");

const menuItems =
  document.querySelectorAll(".menu-item");


filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const filter =
      button.getAttribute("data-filter");


    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");


    menuItems.forEach((item) => {

      const category =
        item.getAttribute("data-category");


      if (
        filter === "all" ||
        category === filter
      ) {

        item.classList.remove("hidden");

      } else {

        item.classList.add("hidden");

      }

    });

  });

});


/* =====================================================
   CURRENT YEAR
   ===================================================== */

const yearElement =
  document.getElementById("year");

if (yearElement) {

  yearElement.textContent =
    new Date().getFullYear();

}


/* =====================================================
   ESC KEY — CLOSE MOBILE MENU
   ===================================================== */

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    closeMenu();

  }

});


/* =====================================================
   IMAGE FALLBACK
   ===================================================== */

const images =
  document.querySelectorAll("img");

images.forEach((image) => {

  image.addEventListener("error", () => {

    image.style.display = "none";

  });

});