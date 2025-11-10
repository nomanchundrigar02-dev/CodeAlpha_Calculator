const display = document.getElementById("display");
let expression = "";

document.querySelectorAll(".buttons button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.innerText;

    if (val === "C") {
      expression = "";
    } else if (val === "Del") {
      expression = expression.slice(0, -1);
    } else if (val === "=") {
      try {
        expression = eval(expression);
      } catch {
        expression = "Error";
      }
    } else {
      expression += val;
    }

    display.value = expression;
  });
});
