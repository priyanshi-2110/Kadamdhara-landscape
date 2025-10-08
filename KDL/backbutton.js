document.addEventListener("DOMContentLoaded", () => {
  const backBox = document.getElementById("backBox");

  backBox.addEventListener("mouseenter", () => {
    backBox.style.backgroundColor = "#76c776";
    backBox.style.transform = "scale(1.05)";
  });

  backBox.addEventListener("mouseleave", () => {
    backBox.style.backgroundColor = "#90ee90";
    backBox.style.transform = "scale(1)";
  });
});
