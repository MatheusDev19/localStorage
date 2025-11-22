const nameInput = document.getElementById("name");
const colorInput = document.getElementById("color");
const saveBtn = document.getElementById("saveBtn");

const savedNameSpan = document.getElementById("savedName");
const savedColorSpan = document.getElementById("savedColor");
const resultBox = document.getElementById("result");

// Função para mostrar dados salvos
function showSavedData() {
  const savedName = localStorage.getItem("username");
  const savedColor = localStorage.getItem("usercolor");

  if (savedName && savedColor) {
    savedNameSpan.textContent = savedName;
    savedColorSpan.textContent = savedColor;
    resultBox.style.display = "block";
  }
}

saveBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const color = colorInput.value.trim();

  if (name === "" || color === "") {
    alert("Preencha todos os campos!");
    return;
  }

  // Salvando no localStorage
  localStorage.setItem("username", name);
  localStorage.setItem("usercolor", color);

  showSavedData();
});

showSavedData();
