const display = document.getElementById('display');
let currentExpression = '';

function appendCharacter(char) {
    // Mencegah operator ganda atau titik desimal ganda
    if (isOperator(char) && isOperator(currentExpression.slice(-1))) {
        return;
    }
    if (char === '.' && currentExpression.includes('.')) {
        // Mencegah lebih dari satu titik dalam satu angka
        const lastOperatorIndex = Math.max(currentExpression.lastIndexOf('+'), currentExpression.lastIndexOf('-'), currentExpression.lastIndexOf('*'), currentExpression.lastIndexOf('/'));
        if (!currentExpression.substring(lastOperatorIndex + 1).includes('.')) {
            currentExpression += char;
        }
    } else {
        currentExpression += char;
    }
    display.value = currentExpression;
}

function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

function clearDisplay() {
    currentExpression = '';
    display.value = '';
}

function backspace() {
    currentExpression = currentExpression.slice(0, -1);
    display.value = currentExpression;
}

function calculateResult() {
    try {
        // Menggunakan eval() untuk kesederhanaan. Perhatian: eval() bisa berisiko jika input tidak terkontrol.
        const result = eval(currentExpression);
        if (result === Infinity || isNaN(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
        currentExpression = String(result);
    } catch (error) {
        display.value = 'Error';
        currentExpression = '';
    }
}

document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendCharacter(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendCharacter(key);
    } else if (key === '.') {
        appendCharacter('.');
    } else if (key === 'Enter' || key === '=') {
        calculateResult();
    } else if (key === 'Backspace') {
        backspace();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});
