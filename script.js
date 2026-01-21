const display = document.getElementById('display');

function clearDisplay() {
    display.value = "";
}

function appendToDisplay(input) {
    display.value += input;
}

function calculate() {
    try {
        display.value = math.evaluate(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
