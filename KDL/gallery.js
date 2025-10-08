document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const imageBoxes = document.querySelectorAll(".image-box");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.getAttribute("data-filter");

      imageBoxes.forEach(box => {
        if (filter === "all") {
          box.classList.remove("hidden");
        } else {
          box.classList.toggle("hidden", !box.classList.contains(filter));
        }
      });
    });
  });
});
