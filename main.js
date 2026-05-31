const countElement = document.getElementById("count_value");
const incBtn = document.getElementById("increment");
const decBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

let counter = 0;

incBtn.addEventListener("click", () => {
  counter++;
  countElement.textContent = counter;
});

decBtn.addEventListener("click", () => {
  counter--;
  countElement.textContent = counter;
});
resetBtn.addEventListener("click", () => {
  counter = 0;
  countElement.textContent = counter;
});
