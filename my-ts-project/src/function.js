"use strict";
// let add= function (x: number, y: number) : string{
//   return "x+y";// assigning a function to an add variable
// };
// console.log(add(5,8));
// function multiply(a: number, b: number, c?: number): number{
Object.defineProperty(exports, "__esModule", { value: true });
//     if (typeof c !== 'undefined') {
//         return a * b * c;
//     }
//     return a * b;
// }
// function log(message: string, level: string = "info"){
//   console.log(`[${level}] ${message}`);
// }
// log("Server started");       // info
// log("Server crashed", "err"); // err
// export function sameCase(a : string, b : string): number {
//   if (!/^[A-Za-z]$/.test(a) || !/^[A-Za-z]$/.test(b)) {
//     return -1;
//   }
//   if (/^[A-Z]$/.test(a) && /^[A-Z]$/.test(b)) {
//     return 1;
//   }
//   if (/^[a-z]$/.test(a) && /^[a-z]$/.test(b)) {
//     return 1;
//   }
//  return 0;
// }
// console.log(sameCase("abd","Abs"))
// const User={
//   name:"best",
//   age:45,
//   isAvtive:true
// }
// function createUser({name: string, isPaid: boolean}){
// }
// let newUser={name:"raissa",isPaid:true,age:67,isAvtive:true}
// console.log(createUser(newUser));
// function createCourse():{
//   name:string,price:number
// }{
//   return {name:"typescript",price:60000}
// }
// console.log(createCourse())
function generateShape(int) {
    let result = "";
    for (let i = 0; i < int; i++) {
        result += "+".repeat(int);
        if (i < int - 1)
            result += "\n";
    }
    return result;
}
console.log(generateShape(8));
//# sourceMappingURL=function.js.map