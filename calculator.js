/**
 * ============================================
 *  INTERACTIVE CALCULATOR - JavaScript Basics
 *  Week 08 - Task 01
 * ============================================
 *
 *  Completed TODOs 1-7 of the task.
 *  Topics: DOM selection, variables, events, conditionals, functions
 */

// ============================================
// 1: Get DOM Elements
// ============================================
// References to the display elements and all buttons.

const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearBtn = document.getElementById("clearBtn");
const backspaceBtn = document.getElementById("backspaceBtn");
const equalsBtn = document.getElementById("equalsBtn");

// ============================================
// 2: Calculator State Variables
// ============================================

let currentValue = "0";        // the number being typed
let previousValue = "";        // the number stored before the operator
let operator = null;           // the pending operator
let shouldResetDisplay = false; // true after an operator or after "="

// ============================================
// 3: Number Button Click Handler
// ============================================

function appendNumber(number) {
    // A digit typed after "Error" starts a fresh calculation
    if (currentValue === "Error") {
        currentValue = "0";
    }

    // After an operator or after "=" the next digit starts a new number
    if (shouldResetDisplay) {
        currentValue = "0";
        shouldResetDisplay = false;
    }

    // Do not allow more than one decimal point
    if (number === "." && currentValue.includes(".")) {
        return;
    }

    if (currentValue === "0" && number !== ".") {
        currentValue = number;
    } else {
        currentValue += number;
    }

    updateDisplay();
}

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

// ============================================
// 4: Operator Button Click Handler
// ============================================

function chooseOperator(op) {
    // Nothing to calculate after an error
    if (currentValue === "Error") {
        return;
    }

    // If an operation is already waiting, solve it first (2 + 3 + ... shows 5)
    if (operator !== null && !shouldResetDisplay) {
        calculate();

        if (currentValue === "Error") {
            return;
        }
    }

    previousValue = currentValue;
    operator = op;
    shouldResetDisplay = true;

    previousDisplay.textContent = previousValue + " " + operator;

    // Highlight only the operator that is currently selected
    operatorButtons.forEach(button => {
        button.classList.toggle("active", button.dataset.operator === op);
    });
}

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

// ============================================
// 5: Calculate Function
// ============================================

function calculate() {
    // Nothing to do without a pending operation
  [٢٨/‏١٢, ٣:٤٦ م] Instinct: if (operator === null || previousValue === "") {
        return;
    }

    const previousNumber = parseFloat(previousValue);
    const currentNumber = parseFloat(currentValue);
    let result;

    if (Number.isNaN(previousNumber) || Number.isNaN(currentNumber)) {
        return;
    }

    switch (operator) {
        case "+":
            result = previousNumber + currentNumber;
            break;
        case "-":
            result = previousNumber - currentNumber;
            break;
        case "*":
            result = previousNumber * currentNumber;
            break;
        case "/":
            if (currentNumber === 0) {
                showError();
                return;
            }
            result = previousNumber / currentNumber;
            break;
        case "%":
            if (currentNumber === 0) {
                showError();
                return;
            }
            result = previousNumber % currentNumber;
            break;
        default:
            return;
    }

    if (!Number.isFinite(result)) {
        showError();
        return;
    }

    // Keep decimal results short: 0.1 + 0.2 shows 0.3, not 0.30000000000000004
    currentValue = parseFloat(result.toFixed(10)).toString();

    operator = null;
    previousValue = "";
    shouldResetDisplay = true;

    operatorButtons.forEach(button => {
        button.classList.remove("active");
    });

    updateDisplay();
    previousDisplay.textContent = "";
}

equalsBtn.addEventListener("click", calculate);

// ============================================
// 6: Edge Cases (clear, backspace, error)
// ============================================

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldResetDisplay = false;

    operatorButtons.forEach(button => {
        button.classList.remove("active");
    });

    currentDisplay.textContent = "0";
    previousDisplay.textContent = "";
}

function backspace() {
    // After "Error" or after a result, backspace simply starts over
    if (currentValue === "Error" || shouldResetDisplay) {
        currentValue = "0";
        shouldResetDisplay = false;
        updateDisplay();
        return;
    }

    currentValue = currentValue.slice(0, -1);

    if (currentValue === "" || currentValue === "-") {
        currentValue = "0";
    }

    updateDisplay();
}

// Division by zero and impossible results show "Error"
function showError() {
    currentValue = "Error";
    previousValue = "";
    operator = null;
    shouldResetDisplay = true;

    operatorButtons.forEach(button => {
        button.classList.remove("active");
    });

    updateDisplay();
    previousDisplay.textContent = "";
}

clearBtn.addEventListener("click", clearCalculator);
backspaceBtn.addEventListener("click", backspace);

// ============================================
// 7: Keyboard Support
// ============================================

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (key >= "0" && key <= "9") {
        appendNumber(key);
    } else if (key === ".") {
        appendNumber(".");
    } else if (key === "+" || key === "-" || key === "*" || key === "/") {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        calculate();
    } else if (key === "Escape") {
        clearCalculator();
[٢٨/‏١٢, ٣:٤٦ م] Instinct: } else if (key === "Backspace") {
        backspace();
    } else {
        return;
    }

    event.preventDefault();
});

// ============================================
// Helper: Update Display
// ============================================

function updateDisplay() {
    // Format the display value
    let displayValue = currentValue;

    // Limit display length
    if (displayValue.length > 12) {
        displayValue = parseFloat(displayValue).toExponential(6);
    }

    currentDisplay.textContent = displayValue;
}
