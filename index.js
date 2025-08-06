const colorRadios = document.querySelectorAll('input[name="color"]');

colorRadios.forEach((radio) => {
  radio.addEventListener("change", function () {
    document.body.style.backgroundColor = this.value;
  });
});

const initialColor = document.querySelector(
  'input[name="color"]:checked'
).value;
document.body.style.backgroundColor = initialColor;

const nameInput = document.getElementById("name-input");
const nameOutput = document.getElementById("name-output");

nameInput.addEventListener("input", function () {
  const inputValue = this.value.trim();
  nameOutput.textContent = inputValue || "незнайомець";
});

const validationInput = document.getElementById("validation-input");
const requiredLength = parseInt(validationInput.dataset.length);

validationInput.addEventListener("blur", function () {
  const inputLength = this.value.length;

  if (inputLength === requiredLength) {
    this.classList.remove("invalid");
    this.classList.add("valid");
  } else {
    this.classList.remove("valid");
    this.classList.add("invalid");
  }
});

const fontSizeControl = document.getElementById("font-size-control");
const textElement = document.getElementById("text");

fontSizeControl.addEventListener("input", function () {
  const fontSize = this.value + "px";
  textElement.style.fontSize = fontSize;
});

textElement.style.fontSize = fontSizeControl.value + "px";
