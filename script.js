const add = function(a, b) {
    return a + b;
}

const subtract = function(a, b) {
    return a - b;
}

const multiply = function(a, b) {
    return a * b;
}

const divide = function(a, b) {
    return a / b;
}

let firstNumberInput = "";

let secondNumberInput = "";

let operatorInput = null;

const operate = function(operatorInput, firstNumberInput, secondNumberInput) {
    if(operatorInput === "add"){
        return add(firstNumberInput, secondNumberInput)
    }
    else if(operatorInput === "subtract"){
        return subtract(firstNumberInput, secondNumberInput)
    }
    else if(operatorInput === "multiply"){
        return multiply(firstNumberInput, secondNumberInput)
    }
    else if(operatorInput === "divide"){
        return divide(firstNumberInput, secondNumberInput)
    }

};

const display = document.getElementById('display');

const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.classList.contains('number')) { 
            if (operatorInput === null) {
            firstNumberInput += button.id;
            display.textContent = firstNumberInput;
        } else {
            secondNumberInput += button.id;
            display.textContent = secondNumberInput;
        }}
        else if (button.classList.contains('operator')) {
            if (operatorInput !== null && secondNumberInput !== ""){
            const result = operate(operatorInput, parseFloat(firstNumberInput), parseFloat(secondNumberInput));
            display.textContent = result;
            firstNumberInput = result.toString();
            secondNumberInput = "";}
            else if (button.id === 'add') {
                display.textContent = "+";
            } else if (button.id === 'subtract') {
                display.textContent = "-";
            } else if (button.id === 'multiply') {
                display.textContent = "x";
            } else if (button.id === 'divide') {
                display.textContent = "÷";
            }
            operatorInput = button.id;
        }
        else if (button.id === 'equals') {
            const result = operate(operatorInput, parseFloat(firstNumberInput), parseFloat(secondNumberInput));
            display.textContent = result;
            firstNumberInput = result.toString();
            secondNumberInput = "";
            operatorInput = null;
        }
        else if (button.id === 'clear') {
            firstNumberInput = "";
            secondNumberInput = "";
            operatorInput = null;
            display.textContent = "0";
        }
        else if (button.id === 'backspace') {
            if (operatorInput === null) {
                firstNumberInput = firstNumberInput.slice(0, -1);
                display.textContent = firstNumberInput || "0";
            } else {
                secondNumberInput = secondNumberInput.slice(0, -1);
                display.textContent = secondNumberInput || "0";
            }
        }
        else if (button.id === 'dot') {
            if (operatorInput === null && !firstNumberInput.includes('.')) {
                firstNumberInput += '.'
                display.textContent = firstNumberInput
            }
            else if (operatorInput !== null && firstNumberInput !== "" && !secondNumberInput.includes('.')) {
                secondNumberInput += '.'
                display.textContent = secondNumberInput
            }
            }

    });
});