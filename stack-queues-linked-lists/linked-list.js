class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    add(data) {
        const node = new Node(data);

        if (this.tail) {
            this.tail.next = node;
        } else {
            this.head = node;
        }

        this.tail = node;
        this.length++;
        return node;
    }

    printAll() {
        const values = [];
        let current = this.head;

        while (current) {
            values.push(current.data);
            current = current.next;
        }

        console.log(values.join(" -> "));
        return values;
    }

    get(index) {
        if (!Number.isInteger(index) || index < 0 || index >= this.length) {
            throw new RangeError("Index is out of range");
        }

        let current = this.head;

        for (let i = 0; i < index; i++) {
            current = current.next;
        }

        return current;
    }

    insertAt(index, data) {
        if (!Number.isInteger(index) || index < 0 || index > this.length) {
            throw new RangeError("Index is out of range");
        }

        if (index === this.length) {
            return this.add(data);
        }

        const node = new Node(data);

        if (index === 0) {
            node.next = this.head;
            this.head = node;
        } else {
            const previous = this.get(index - 1);
            node.next = previous.next;
            previous.next = node;
        }

        this.length++;
        return node;
    }

    removeFrom(index) {
        if (!Number.isInteger(index) || index < 0 || index >= this.length) {
            throw new RangeError("Index is out of range");
        }

        let removed;

        if (index === 0) {
            removed = this.head;
            this.head = this.head.next;
        } else {
            const previous = this.get(index - 1);
            removed = previous.next;
            previous.next = removed.next;

            if (removed === this.tail) {
                this.tail = previous;
            }
        }

        removed.next = null;
        this.length--;

        if (this.length === 0) {
            this.tail = null;
        }

        return removed;
    }
}

module.exports = { Node, LinkedList };

if (require.main === module) {
    const list = new LinkedList();
    list.add("first");
    list.add("third");
    list.insertAt(1, "second");
    list.printAll();
    console.log(list.get(1).data);
    list.removeFrom(1);
    list.printAll();
}
