// class Student {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }
// }

// let s1 = new Student("Bhavana", 20);

// console.log("Name:", s1.name);
// console.log("Age:", s1.age);
class Student {
  public name: string;     
  private rollNo: number;  
  constructor(name: string, rollNo: number) {
    this.name = name;
    this.rollNo = rollNo;
  }
  showRollNo(): void {
    console.log("Roll No:", this.rollNo);
  }
}
let s2 = new Student("Bhavana", 101);
console.log("Name:", s2.name); 
s2.showRollNo();      
