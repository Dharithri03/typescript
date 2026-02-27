// interface Calculator {
//   add(a: number, b: number): number;
//   multiply(a: number, b: number): number;
// }

// let calc: Calculator = {
//   add(a: number, b: number): number {
//     return a + b;
//   },
//   multiply(a: number, b: number): number {
//     return a * b;
//   }
// };

// console.log("Addition =", calc.add(10, 5));
// console.log("Multiplication =", calc.multiply(10, 5));
 interface User {
  readonly id: number;
  name: string;
  age?: number;
}

let user1: User = {
  id: 1,
  name: "Bhavana",
  age: 20
};

console.log("ID:", user1.id);