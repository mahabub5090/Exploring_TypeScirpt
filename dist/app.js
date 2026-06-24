"use strict";
/* TypeScript Basics */
// 1. Primitive Data Types:
Object.defineProperty(exports, "__esModule", { value: true });
let title = "TypeScript Learning";
let completed = false;
let totalItems = 10;
console.log(title, completed, totalItems); // TypeScript Learning false 10
// 2. Array Data Types:
let todoList = ["Learn TypeScript", "Build Project"];
let scores = [10, 20, 30]; // Generic Array syntax
console.log(todoList, scores); // [ 'Learn TypeScript', 'Build Project' ] [ 10, 20, 30 ]
// 3. Object Data Types:
let task = {
    id: 1,
    title: "Complete TypeScript Project",
    isDone: false
};
console.log(task); // { id: 1, title: 'Complete TypeScript Project', isDone: false }
// Function Data Types:
function addTask(title) {
    return `Task Added: ${title}`;
}
let result = addTask("Learn TypeScript");
console.log(result); // Task Added: Learn TypeScript
const myTodo = {
    id: 1,
    title: "Completed Internship Task"
};
// myTodo.id=2; // can't possible for readyonly property;
console.log(myTodo); // { id: 1, title: 'Complete Internship Task' }
//# sourceMappingURL=app.js.map