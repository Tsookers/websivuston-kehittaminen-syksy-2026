const slides = document.querySelectorAll(".slide");
const slider = document.querySelector(".slider");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentSlide = 0;
let slideCount = slides.length;

function goToSlide(index) {
    currentSlide = (index +slideCount) % slideCount;
    slider.style.transform = `translateX(-${currentSlide * 100}%)`
}

function handleNextSlide () {
    goToSlide(currentSlide + 1);
}

function handlePrevSlide () {
    goToSlide(currentSlide - 1);
}

prevBtn.addEventListener("click", handlePrevSlide);
nextBtn.addEventListener("click", handleNextSlide);