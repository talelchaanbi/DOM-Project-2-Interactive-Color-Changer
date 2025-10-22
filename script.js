document.addEventListener("DOMContentLoaded", () => {
  const colorBox = document.getElementById("color-box");
  const changeBtn = document.getElementById("change-color-btn");

  /**
   * getRandomColor
   * Génère une couleur aléatoire au format hexadécimal (#RRGGBB)
   * Exemple de valeur retournée : "#A1B2C3"
   */
  function getRandomColor() {
    // 0xffffff = 16777215 (valeur max pour une couleur RGB sur 24 bits)
    const randomInt = Math.floor(Math.random() * 0xffffff);
    // Conversion en hex et complétion à 6 caractères
    const hex = randomInt.toString(16).padStart(6, "0");
    return `#${hex}`;
  }

  // Ajouter un écouteur d'événement sur le bouton
  // Au clic : changer la couleur de fond de la boîte
  changeBtn.addEventListener("click", () => {
    const color = getRandomColor();
    colorBox.style.backgroundColor = color;
  });
});