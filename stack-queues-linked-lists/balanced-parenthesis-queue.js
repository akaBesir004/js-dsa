const Queue = require("./queue");

function balancedParenthesisQueue(str) {
    const queue = new Queue();

    for (const character of str) {
        queue.enqueue(character);
    }

    let openParentheses = 0;

    while (!queue.isEmpty()) {
        const character = queue.dequeue();

        if (character === "(") {
            openParentheses++;
        } else if (character === ")") {
            openParentheses--;

            if (openParentheses < 0) {
                return false;
            }
        }
    }

    return openParentheses === 0;
}

console.log(balancedParenthesisQueue("(a + b) * (c - d)"));
console.log(balancedParenthesisQueue("((a + b)"));
