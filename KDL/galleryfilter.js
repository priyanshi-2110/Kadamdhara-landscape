document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".gallery-filter a");
  const galleryItems = document.querySelectorAll(".image-box");

  filterButtons.forEach(button => {
    button.addEventListener("click", e => {
      e.preventDefault();
      const category = button.textContent.toLowerCase().replace(/\s+/g, '');

      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      galleryItems.forEach(item => {
        if (category === "all" || item.dataset.category === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
});
