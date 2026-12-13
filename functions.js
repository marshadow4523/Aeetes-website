
const slides = document.querySelectorAll(".quote-slide");
const previousButton = document.getElementById("prev-quote");
const nextButton = document.getElementById("next-quote");
const quoteCount = document.getElementById("quote-count");

let currentSlide = 0;

function showSlide(index, direction) {

    // Remove the active state from the current slide
    slides[currentSlide].classList.remove(
        "active", "from-left", "from-right"
    );

    // Calculate the next slide
    currentSlide = (index + slides.length) % slides.length;

    // Display the new slide with its animation
    slides[currentSlide].classList.add("active", direction);

    // Update the slide counter
    quoteCount.textContent =
        String(currentSlide + 1).padStart(2, "0") +
        " / " +
        String(slides.length).padStart(2, "0");
}

// Next button: slide enters from the right
nextButton.addEventListener("click", function() {
    showSlide(currentSlide + 1, "from-right");
});

// Previous button: slide enters from the left
previousButton.addEventListener("click", function() {
    showSlide(currentSlide - 1, "from-left");
});
