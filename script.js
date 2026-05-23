var resultScreen = document.getElementById('result');
var historyScreen = document.getElementById('history');

var currentNumber = '0';
var firstNumber = '';
var selectedOperator = '';
var clearOnNextClick = false;

function pressNum(num) {

    if (num == '.' && currentNumber.includes('.')) {
        return; 
    }

    if (currentNumber == '0' && num != '.') {
        currentNumber = num;
    } else if (clearOnNextClick == true) {
        currentNumber = num;
        clearOnNextClick = false;
    } else {
        currentNumber = currentNumber + num;
    }

    resultScreen.innerText = currentNumber;
}

function pressOp(op) {
    if (currentNumber == '' && firstNumber == '') {
        return;
    }

    if (firstNumber != '' && currentNumber != '') {
        pressEquals();
    }

    selectedOperator = op;
    firstNumber = currentNumber;
    currentNumber = '';

    var niceSymbol = selectedOperator;
    if (selectedOperator == '*') {
        niceSymbol = 'x';
    }
    if (selectedOperator == '/') {
        niceSymbol = '÷';
    }

    historyScreen.innerText = firstNumber + ' ' + niceSymbol;
}

function pressEquals() {
    var finalResult = 0;
    var num1 = parseFloat(firstNumber);
    var num2 = parseFloat(currentNumber);

    if (isNaN(num1) || isNaN(num2)) {
        return;
    }

    if (selectedOperator == '+') {
        finalResult = num1 + num2;
    } else if (selectedOperator == '-') {
        finalResult = num1 - num2;
    } else if (selectedOperator == '*') {
        finalResult = num1 * num2;
    } else if (selectedOperator == '/') {
        if (num2 == 0) {
            alert("Cannot divide by zero");
            pressClear();
            return;
        }
        finalResult = num1 / num2;
    } else {
        return;
    }

    currentNumber = finalResult.toString();
    selectedOperator = '';
    firstNumber = '';
    clearOnNextClick = true;


    resultScreen.innerText = currentNumber;
    historyScreen.innerText = '';
}

function pressClear() {
    currentNumber = '0';
    firstNumber = '';
    selectedOperator = '';
    resultScreen.innerText = '0';
    historyScreen.innerText = '';
}

function pressDelete() {
    if (currentNumber == '0' || currentNumber.length == 1) {
        currentNumber = '0';
    } else {
        currentNumber = currentNumber.substring(0, currentNumber.length - 1);
    }
    resultScreen.innerText = currentNumber;
}

