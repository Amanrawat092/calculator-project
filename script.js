// grab the inputs
const num1 = document.getElementById("number");
const num2 = document.getElementById("number2");
const result = document.getElementById("result");

// simple helper to convert to number
function getValues() {
    return {
        a: Number(num1.value),
        b: Number(num2.value)
    };
}

// event listeners for buttons
document.getElementById("add").addEventListener("click", function() {
    const { a, b } = getValues();
    result.textContent = "Result: " + (a + b);
});

document.getElementById("sub").addEventListener("click", function() {
    const { a, b } = getValues();
    result.textContent = "Result: " + (a - b);
});

document.getElementById("mul").addEventListener("click", function() {
    const { a, b } = getValues();
    result.textContent = "Result: " + (a * b);
});

document.getElementById("div").addEventListener("click", function() {
    const { a, b } = getValues();
    if (b === 0) {
        result.textContent = "Cannot divide by zero.";
    } else {
        result.textContent = "Result: " + (a / b);
    }
});