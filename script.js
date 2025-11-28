const display = document.getElementById("display");

// Handle number buttons
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", () => {
        display.value += button.textContent;
    });
});

// Handle operator buttons
document.querySelectorAll(".op").forEach(button => {
    button.addEventListener("click", () => {
        const value = display.value;
        if (value === "") return; // don't allow operator at start
        const lastChar = value[value.length - 1];

        // Avoid double operators like “5++”
        if ("+-*/".includes(lastChar)) {
            display.value = value.slice(0, -1) + button.textContent;
        } else {
            display.value += button.textContent;
        }
    });
});

// Handle equal button
document.getElementById("equal").addEventListener("click", () => {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
});

// Handle clear button
document.getElementById("clear").addEventListener("click", () => {
    display.value = "";
});