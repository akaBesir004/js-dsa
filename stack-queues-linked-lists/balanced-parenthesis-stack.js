class Stack {
    constructor() {
        this.items = [];
    }

    push(item) {
        this.items.push(item);
    }

    pop() {
        return this.items.pop();
    }

    isEmpty() {
        return this.items.length === 0;
    }
}


function balancedParenthesis(str) {
    const stack = new Stack();

    for (const character of str) {
        if (character === "(") {
            stack.push(character);
        } else if (character === ")") {
            if (stack.isEmpty()) {
                return false;
            }

            stack.pop();
        }
    }

    return stack.isEmpty();
}

console.log(balancedParenthesis("(a + b) * (c - d)"));
console.log(balancedParenthesis("((a + b)"));