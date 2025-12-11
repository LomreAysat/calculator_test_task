
var display = document.getElementById('display');

var firstNumber = '';  
var operator = '';     
var secondNumber = '';  

function updateDisplay() {
    display.value = firstNumber + operator + secondNumber;
}


function pressDigit(digit) {
   
    if (operator === '') {
        firstNumber = firstNumber + digit;
    } else {
        secondNumber = secondNumber + digit;
    }
    updateDisplay();
}


function pressOperator(selectedOperator) {
    if (firstNumber === '') {
        return;
    }
    if (operator !== '' && secondNumber === '') {
        return; 
    }
    operator = selectedOperator;
    updateDisplay();
}

function pressDot() {
    if (operator === '') {
        if (firstNumber.includes('.')) {
            return;
        }
        if (firstNumber === '') {
            firstNumber = '0';
        }
        firstNumber += '.';
    } else {
        if (secondNumber.includes('.')) {
            return;
        }
        if (secondNumber === '') {
            secondNumber = '0';
        }
        secondNumber += '.';
    }

    updateDisplay();
}

function calculateResult() {
    if (firstNumber === '' || operator === '' || secondNumber === '') {
        return;
    }


 var num1 = Number(firstNumber);
 var num2 = Number(secondNumber);

 var result;

    
    if (operator === '+') {
        result = num1 + num2;
    } else if (operator === '-') {
        result = num1 - num2;
    } else if (operator === '*') {
        result = num1 * num2;
    } else if (operator === '/') {
        if (num2 === 0) {
            display.value = 'Ошибка: деление на 0';
            firstNumber = '';
            operator = '';
            secondNumber = '';
            return; 
        }
        result = num1 / num2;
    }

    result = Number(result.toFixed(10));

    display.value = result;

 
    firstNumber = String(result); 
    operator = '';               
    secondNumber = '';            
}

function clearAll() {
    firstNumber = '';
    operator = '';
    secondNumber = '';
    display.value = '';
}
