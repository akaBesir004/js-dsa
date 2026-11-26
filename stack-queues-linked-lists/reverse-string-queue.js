const Queue = require("./queue");

function reverseStringQueue(str) {
    const queue = new Queue();

    for (const character of str) {
        queue.enqueue(character);
    }

    let reversedString = "";

    while (!queue.isEmpty()) {
        const rotations = queue.getLength() - 1;

        for (let i = 0; i < rotations; i++) {
            queue.enqueue(queue.dequeue());
        }

        reversedString += queue.dequeue();
    }

    return reversedString;
}

console.log(reverseStringQueue("Hello World"));
