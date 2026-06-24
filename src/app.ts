/* TypeScript Basics */
// 1. Primitive Data Types:

let title: string = "TypeScript Learning";
let completed: boolean = false;
let totalItems: number = 10;

console.log(title, completed, totalItems); // TypeScript Learning false 10


// 2. Array Data Types:

let todoList: string[] = ["Learn TypeScript", "Build Project"];
let scores: Array<number> = [10, 20, 30]; // Generic Array syntax

console.log(todoList, scores); // [ 'Learn TypeScript', 'Build Project' ] [ 10, 20, 30 ]


// 3. Object Data Types:

let task: { id: number; title: string; isDone: boolean} = {
  id: 1,
  title: "Complete TypeScript Project",
  isDone: false
};

console.log(task); // { id: 1, title: 'Complete TypeScript Project', isDone: false }


// Function Data Types:

function addTask(title: string): string {
  return `Task Added: ${title}`;
}

let result: string = addTask("Learn TypeScript");
console.log(result); // Task Added: Learn TypeScript


// 5. Readonly & interface:

interface Todo {
  readonly id: number; 
  title: string;
  notes?: string;      
}

const myTodo: Todo = {
  id: 1,
  title: "Completed Internship Task"
};

// myTodo.id=2; // can't possible for readyonly property;

console.log(myTodo); // { id: 1, title: 'Complete Internship Task' }