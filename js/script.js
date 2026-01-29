// ===== NAVIGATION & SECTION SWITCH =====
const navLinks = document.querySelectorAll("header nav a");
const sections = document.querySelectorAll("section");

// nav click
navLinks.forEach((link, index) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // remove active from nav
    navLinks.forEach((nav) => nav.classList.remove("active"));
    link.classList.add("active");

    // hide all sections
    sections.forEach((sec) => sec.classList.remove("active"));

    // show clicked section
    sections[index].classList.add("active");
  });
});

const resumeBtns = document.querySelectorAll(".resume-btn");

resumeBtns.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    const resumeDetails = document.querySelectorAll(".resume-detail");

    resumeBtns.forEach((btn) => {
      btn.classList.remove("active");
    });
    btn.classList.add("active");

    resumeDetails.forEach((detail) => {
      detail.classList.remove("active");
    });
    resumeDetails[idx].classList.add("active");
  });
});

const arrowRight = document.querySelector(".arrow-right");
const arrowLeft = document.querySelector(".arrow-left");

const imgSlide = document.querySelector(".portfolio-carousel .img-slide");
const portfolioDetails = document.querySelectorAll(".portfolio-detail");

const totalSlides = portfolioDetails.length; // 6
let index = 0;

const activePortfolio = () => {
  imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

  portfolioDetails.forEach((detail) => detail.classList.remove("active"));
  portfolioDetails[index].classList.add("active");

  // Disable / enable arrows
  arrowLeft.classList.toggle("disabled", index === 0);
  arrowRight.classList.toggle("disabled", index === totalSlides - 1);
};

arrowRight.addEventListener("click", () => {
  if (index < totalSlides - 1) {
    index++;
    activePortfolio();
  }
});

arrowLeft.addEventListener("click", () => {
  if (index > 0) {
    index--;
    activePortfolio();
  }
});

// initial state
activePortfolio();
