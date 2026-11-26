const Stack = require("./stack");

function reverseStringStack(str) {
    const stack = new Stack();

    for (const character of str) {
        stack.push(character);
    }

    let reversedString = "";

    while (!stack.isEmpty()) {
        reversedString += stack.pop();
    }

    return reversedString;
}

console.log(reverseStringStack("Hello World"));