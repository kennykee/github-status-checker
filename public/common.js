// Run after DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("btn");

  if (button) {
    button.addEventListener("click", () => {
      const h1 = document.querySelector("h1");
      h1.textContent = "You clicked the button!";
    });
  }
});
