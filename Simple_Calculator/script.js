function calculate(op) {
  const x = document.getElementById("num1").value;
  const y = document.getElementById("num2").value;
  const result = document.getElementById("result");

  if (x === "" || y === "") {
    result.textContent = "Please enter both numbers";
    return;
  }

  const a = Number(x);
  const b = Number(y);
  let answer;

  if (op === "+") answer = a + b;
  else if (op === "-") answer = a - b;
  else if (op === "*") answer = a * b;
  else if (b === 0) answer = "Cannot divide by zero";
  else answer = a / b;

  result.textContent = "Result: " + answer;
}