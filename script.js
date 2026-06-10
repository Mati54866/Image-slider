const slides = document.querySelectorAll(".slides img");
let slideIndex = 0;
let intervalId = null;

document.addEventListener("DOMContentLoaded", initializeSlider);

function initializeSlider() {
  if (slides.length > 0) {
    slides[slideIndex].classList.add("displaySlide");
    intervalId = setInterval(nextSlide, 5000); // Automatically advance every 5 seconds
  }
}

function showSlides(index) {
  if (index >= slides.length) {
    slideIndex = 0; // Loop back to the first slide
  } else if (index < 0) {
    slideIndex = slides.length - 1; // Loop to the last slide
  }

  slides.forEach((slide) => {
    slide.classList.remove("displaySlide");
  });

  slides[slideIndex].classList.add("displaySlide");
}

function prevSlide() {
  clearInterval(intervalId); // Stop auto-slide when navigating manually
  slideIndex--;
  showSlides(slideIndex);
  intervalId = setInterval(nextSlide, 5000); // Restart auto-slide
}

function nextSlide() {
  clearInterval(intervalId); // Stop auto-slide when navigating manually
  slideIndex++;
  showSlides(slideIndex);
  intervalId = setInterval(nextSlide, 5000); // Restart auto-slide
}
