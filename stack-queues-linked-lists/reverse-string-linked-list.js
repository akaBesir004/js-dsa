const { LinkedList } = require("./linked-list");

function reverseStringLinkedList(str) {
    const list = new LinkedList();

    for (const character of str) {
        list.add(character);
    }

    let previous = null;
    let current = list.head;
    list.tail = list.head;

    while (current) {
        const next = current.next;
        current.next = previous;
        previous = current;
        current = next;
    }

    list.head = previous;

    const characters = [];
    current = list.head;

    while (current) {
        characters.push(current.data);
        current = current.next;
    }

    return characters.join("");
}

console.log(reverseStringLinkedList("Hello World"));
