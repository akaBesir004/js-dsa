function calculator(a, b, operator) {
    switch (operator) {
        case '+':
            return a + b;
        case '-':
            return a - b;   
        case '*':
            return a * b;
        case '/':
            if (b === 0) {
                throw new Error("Division by zero is not allowed.");
            }
            return a / b;
        default:
            throw new Error("Invalid operator. Please use '+', '-', '*', or '/'.");
    }   
}

console.log(calculator(10, 5, '-'))