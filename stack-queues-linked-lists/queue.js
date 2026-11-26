class Queue {
    constructor(maxsize = Infinity) {
        this.head = 0;
        this.tail = 0;
        this.maxsize = maxsize;
        this.queue = [];
    }

    enqueue(item) {
        if (this.isFull()) {
            return false;
        }

        this.queue[this.tail] = item;
        this.tail++;
        return true;
    }

    isFull() {
        return this.getLength() >= this.maxsize;
    }

    isEmpty() {
        return this.head === this.tail;
    }

    dequeue() {
        if (this.isEmpty()) {
            return undefined;
        }

        const item = this.queue[this.head];
        delete this.queue[this.head];
        this.head++;

        if (this.isEmpty()) {
            this.head = 0;
            this.tail = 0;
            this.queue = [];
        } else if (this.head >= 64 && this.head * 2 >= this.tail) {
            this.queue = this.queue.slice(this.head);
            this.tail -= this.head;
            this.head = 0;
        }

        return item;
    }

    getLength() {
        return this.tail - this.head;
    }

    peek() {
        return this.isEmpty() ? undefined : this.queue[this.head];
    }
}

module.exports = Queue;

if (require.main === module) {
    const queue = new Queue(3);
    queue.enqueue("first");
    queue.enqueue("second");
    console.log(queue.peek());
    console.log(queue.dequeue());
    console.log(queue.getLength());
}
