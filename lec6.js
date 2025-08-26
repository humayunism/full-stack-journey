class node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class linkedlist {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    //append a new node to the end of the list
    append(data) {
        const newNode = new node(data);
        if (!this.head) {
            this.head = newNode;
        }
        else {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
    }

    // prepend a new node to the start of the list
    prepend(data) {
        const newNode = new node(data);
        newNode.next = this.head;
        this.head = newNode;
    }


}