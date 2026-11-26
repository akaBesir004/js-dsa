class Stack {
    constructor(maxsize = Infinity) {
        this.maxsize = maxsize;
        this.stack = [];
    }

    push(item) {
        if (this.isFull()) {
            return false;
        }

        this.stack.push(item);
        return true;
    }

    pop() {
        return this.stack.pop();
    }

    isFull() {
        return this.getLength() >= this.maxsize;
    }

    isEmpty() {
        return this.stack.length === 0;
    }

    getLength() {
        return this.stack.length;
    }

    peek() {
        return this.isEmpty() ? undefined : this.stack[this.stack.length - 1];
    }
}

module.exports = Stack;

if (require.main === module) {
    const stack = new Stack(3);
    stack.push("first");
    stack.push("second");
    console.log(stack.peek());
    console.log(stack.pop());
    console.log(stack.getLength());
}
