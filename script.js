const input = document.getElementById("text-input");
const output = document.getElementById("output");

let debounceTimer;

input.addEventListener("input", () => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    output.textContent = input.value;
  }, 300);
});
