// class Counter {
// static count = 0;

// increment() {
//     Counter.count++;
// }

// static getCount() {
// return this.count;
// }
// }
// const c1 = new Counter();
// c1.increment(); 

// console.log(Counter.getCount())
// console.log(Counter.count++)
// function identity<T>(arg: T): T {
//   return arg;
// }

// let output1 = identity<string>("myString"); // Type is string
// let output2 = identity<number>(100); 
// console.log(output1)       // Type is number
interface Task { title: string; desc: string; }

// Original (Error: Property 'desc' is missing)
const updateTask = (id: number, fields: Partial<Task>) => {
  // logic...
};

console.log(updateTask(1, { title: "New Title" }));