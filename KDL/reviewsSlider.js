document.addEventListener("DOMContentLoaded", function () {
  let currentIndex = 0;
  const reviews = document.querySelectorAll(".review-item");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  function showReview(index) {
    reviews.forEach((review, i) => {
      review.style.display = "none"; // hide all reviews
    });
    reviews[index].style.display = "block"; // show only the current one
  }

  function nextReview() {
    currentIndex = (currentIndex + 1) % reviews.length;
    showReview(currentIndex);
  }

  function prevReview() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    showReview(currentIndex);
  }

  // Initialize
  if (reviews.length > 0) {
    showReview(currentIndex);
  }

  nextBtn.addEventListener("click", nextReview);
  prevBtn.addEventListener("click", prevReview);
});
