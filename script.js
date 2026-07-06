// Reference point for the screen display
const display = document.getElementById('display');

// Appends characters onto the current output stream
function appendValue(input) {
    display.value += input;
}

// Resets everything inside the text stream frame
function clearDisplay() {
    display.value = '';
}

// Drops single characters off the current input tail
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Evaluates mathematical equations safely inside a try-catch loop
function calculate() {
    try {
        // Built-in evaluation tool used for structural simplicity
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}
