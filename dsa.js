// ============ Stack lifo(last in first out) ============
let stack = [];

stack.push("A");
stack.push("B");
stack.push("C");
console.log("Top of the stack is:", stack[stack.length - 1]); // Outputs 'C'

console.log("Popping the top element...");
let poppedElement = stack.pop(); // Removes 'C' and stores it
console.log("Popped element:", poppedElement); // Outputs 'C'

console.log("Stack after pop:", stack);

// ============ Queues fifo(first in first out) ============
// pop/dequeue, front/head, back/tail/rear, insert/enqueue
