"use strict";

const $ = (selector) => document.querySelector(selector);

// Fix 1: textContent shows the comment as plain characters, never as HTML
$("#sendComment").addEventListener("click", () => {
  $("#commentOutput").textContent = `Customer feedback: ${$("#commentBox").value}`;
});

// Fix 2: a fixed lookup table of operations replaces eval()
const operations = {
  add: (x, y) => x + y,
  subtract: (x, y) => x - y,
  multiply: (x, y) => x * y,
  divide: (x, y) => x / y
};

// Returns an error message, or null when the input is acceptable
function checkInputs(rawFirst, rawSecond, op, y) {
  if (!rawFirst.trim() || !rawSecond.trim()) return "Enter both numbers.";
  if (!Object.hasOwn(operations, op)) return "Unsupported operation.";
  if (op === "divide" && y === 0) return "Cannot divide by zero.";
  return null;
}

$("#computeBtn").addEventListener("click", () => {
  const show = (text) => { $("#computeOutput").textContent = text; };
  const rawFirst = $("#firstValue").value;
  const rawSecond = $("#secondValue").value;
  const op = $("#operatorChoice").value;
  const x = Number(rawFirst);
  const y = Number(rawSecond);

  const problem = checkInputs(rawFirst, rawSecond, op, y);
  if (problem) return show(problem);
  if (![x, y].every(Number.isFinite)) return show("Invalid numeric input.");

  const answer = operations[op](x, y);
  show(Number.isFinite(answer) ? `Result: ${answer}` : "Result is out of range.");
});
