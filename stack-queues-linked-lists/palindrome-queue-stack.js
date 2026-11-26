const Queue = require("./queue");
const Stack = require("./stack");

function getNormalizedCharacters(str) {
    return Array.from(str.toLowerCase()).filter((character) =>
        /[\p{L}\p{N}]/u.test(character)
    );
}

function isPalindromeWithQueue(str) {
    const characters = getNormalizedCharacters(str);
    const queue = new Queue();

    for (const character of characters) {
        queue.enqueue(character);
    }

    for (let i = characters.length - 1; i >= 0; i--) {
        if (queue.dequeue() !== characters[i]) {
            return false;
        }
    }

    return true;
}

function isPalindromeWithStack(str) {
    const characters = getNormalizedCharacters(str);
    const stack = new Stack();

    for (const character of characters) {
        stack.push(character);
    }

    for (const character of characters) {
        if (stack.pop() !== character) {
            return false;
        }
    }

    return true;
}

console.log(isPalindromeWithQueue("A man, a plan, a canal: Panama"));
console.log(isPalindromeWithStack("A man, a plan, a canal: Panama"));
