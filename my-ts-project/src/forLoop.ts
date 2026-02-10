const scores: number[] = [10, 20, 30];
console.log(scores.map(score=>score*2));
// for (const score of scores) {
//   console.log(score * 2); // safe

type User = {
  name: string;
  age: number;
};

const user: User = { name: "Sam", age: 21 };

for (const key in user) {
  console.log(user[key as keyof User]);
}
