//Problem 1:
const filterEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter((num) => {
    return num % 2 === 0;
  });
};
const numbers = [1, 2, 3, 4, 5, 6];
filterEvenNumbers(numbers);

//Problem 2:
const reverseString = (str: string): string => {
  return str.split("").reverse().join("");
};
reverseString("typescript");

//Problem 3:
const checkType = (input: string | number) => {
  if (typeof input === "string") {
    return "String";
  } else {
    return "Number";
  }
};
checkType(34);

//Probem 4:
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  id: 1,
  name: "John Doe",
  age: 21,
};

const result = getProperty(user, "name");

//Probem 5:
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return {
    ...book,
    isRead: true,
  };
}

const myBook: Book = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

const updatedBook = toggleReadStatus(myBook);

//Problem 6:
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}
const student = new Student("Alice", 20, "A");

student.getDetails();

//Problem 7:
function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((item) => arr2.includes(item));
}

const result2 = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
