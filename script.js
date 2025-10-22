document.addEventListener("DOMContentLoaded", () => {
  const colorBox = document.getElementById("color-box");
  const changeBtn = document.getElementById("change-color-btn");

  function getRandomColor() {
    // Hex color like #A1B2C3
    return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
  }

  changeBtn.addEventListener("click", () => {
    colorBox.style.backgroundColor = getRandomColor();
  });
});