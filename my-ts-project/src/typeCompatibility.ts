interface Point {
  x: number;
  y: number;
  
}

var p1: Point = { x: 10, y: 20 };
var p2: { x: number; y: number}=p1

console.log(p2.x); 