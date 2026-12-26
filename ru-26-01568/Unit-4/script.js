const number1Input = document.getElementById("number1");
const number2Input = document.getElementById("number2");
const resultElement = document.getElementById("result");

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}

function getNumbers() {
    const firstValue = number1Input.value.trim();
    const secondValue = number2Input.value.trim();

    if (firstValue === "" || secondValue === "") {
        resultElement.textContent = "Result: Please enter both numbers.";
        return null;
    }

    const first = Number(firstValue);
    const second = Number(secondValue);

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
        resultElement.textContent = "Result: Please enter valid numbers.";
        return null;
    }

    return { first, second };
}

function formatResult(operationName, value) {
    if (value === null) {
        resultElement.textContent = "Result: Division by zero is not allowed.";
    } else {
        resultElement.textContent = `Result (${operationName}): ${value}`;
    }
}

document.getElementById("add").addEventListener("click", function () {
    const numbers = getNumbers();
    if (numbers) {
        formatResult("Addition", add(numbers.first, numbers.second));
    }
});

document.getElementById("subtract").addEventListener("click", function () {
    const numbers = getNumbers();
    if (numbers) {
        formatResult("Subtraction", subtract(numbers.first, numbers.second));
    }
});

document.getElementById("multiply").addEventListener("click", function () {
    const numbers = getNumbers();
    if (numbers) {
        formatResult("Multiplication", multiply(numbers.first, numbers.second));
    }
});

document.getElementById("divide").addEventListener("click", function () {
    const numbers = getNumbers();
    if (numbers) {
        formatResult("Division", divide(numbers.first, numbers.second));
    }
});
