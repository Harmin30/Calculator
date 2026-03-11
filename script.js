const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll(".btn");
const historyPanel = document.getElementById("historyPanel");
const historyList = document.getElementById("history-list");

let expression = "";
let historyData = [];

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Check if it's the delete button by checking for the icon
    const isDelete = btn.querySelector('.fa-delete-left') || btn.innerText === "DEL";
    const val = btn.innerText;

    if (val === "AC") {
      clearDisplay();
    } else if (isDelete) {
      deleteLast();
    } else if (val === "=") {
      solve();
    } else {
      handleInput(val);
    }
  });
});

function handleInput(val) {
  if (val === "" || val === undefined) return; // Ignore icon clicks without text
  
  const ops = ["+", "−", "×", "÷", "%"];
  if (expression === "" && ops.includes(val) && val !== "−") return;
  
  const lastChar = expression.slice(-1);
  if (ops.includes(val) && ops.includes(lastChar)) return;

  expression += val;
  updateDisplay();
}

function solve() {
  if (expression === "") return;
  try {
    let formattedExpr = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/%/g, '/100');

    let result = eval(formattedExpr);
    if (!Number.isInteger(result)) result = parseFloat(result.toFixed(8));

    historyData.unshift(`${expression} = ${result}`);
    expression = result.toString();
    updateDisplay();
    renderHistory();
  } catch (e) {
    input.value = "Error";
    setTimeout(clearDisplay, 1000);
  }
}

function clearDisplay() { expression = ""; input.value = "0"; }
function deleteLast() { expression = expression.slice(0, -1); updateDisplay(); }
function updateDisplay() { input.value = expression === "" ? "0" : expression; }

function renderHistory() {
  historyList.innerHTML = historyData.length === 0 
    ? `<div style="text-align:center;color:#555;margin-top:20px;">Empty</div>`
    : historyData.map((item, idx) => `<div class="history-item" onclick="useHistory(${idx})">${item}</div>`).join('');
}

window.useHistory = (idx) => {
  expression = historyData[idx].split(' = ')[1];
  updateDisplay();
  historyPanel.classList.add("hidden");
};

// UI Toggles
document.getElementById("openHistory").onclick = () => {
  renderHistory();
  historyPanel.classList.remove("hidden");
};
document.getElementById("closeHistory").onclick = () => historyPanel.classList.add("hidden");
document.getElementById("clearHistory").onclick = () => { historyData = []; renderHistory(); };