const input = document.getElementById("inputtext");
const buttons = document.querySelectorAll("button");

// Perform calculation safely
function calculate(exp) {
    try {
        return eval(exp);   // simple calculation
    } catch {
        return "Error";
    }
}
// Button click logic98+
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let val = btn.innerText;

        if (val === "C") input.value = "";
        else if (val === "DEL") input.value = input.value.slice(0, -1);
        else if (val === "=") input.value = calculate(input.value);
        else input.value += val;
    });
});