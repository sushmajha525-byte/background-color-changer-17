const colorButtons = document.querySelectorAll(".color-button");
const selectedColor = document.getElementById("selectedColor");

colorButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const color = this.dataset.color;
    const colorName = this.textContent;

    document.body.style.backgroundColor = color;
    selectedColor.textContent = `Current colour: ${colorName}`;
  });
});