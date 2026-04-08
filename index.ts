//////////// Product interface///////////////
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

type ProductUpdate = Partial<Product>;

function updateProduct(product: Product, updates: ProductUpdate): Product {
  return { ...product, ...updates };
}
type ReadonlyProduct = Readonly<Product>;

const product1: ReadonlyProduct = {
  id: 1,
  name: "Phone",
  price: 500,
  description: "Smartphone"
};



/////////////////////Namespace//////////////////////
namespace MathOperations {
  export function add(a: number, b: number): number {
    return a + b;
  }

  export function subtract(a: number, b: number): number {
    return a - b;
  }

  export function multiply(a: number, b: number): number {
    return a * b;
  }
}

const a = 10;
const b = 5;

console.log(MathOperations.add(a, b));       
console.log(MathOperations.subtract(a, b));  
console.log(MathOperations.multiply(a, b));  



///////////////Decorators///////////////////

function LogClass(constructor: Function) {
  console.log("Class initialized");
}


function LogMethod(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`Method called: ${propertyKey}`);
    console.log("Arguments:", args);
    return original.apply(this, args);
  };
}

@LogClass
class Example {
  @LogMethod
  sayHello(name: string) {
    console.log(`Hello, ${name}`);
  }
}
const ex = new Example();
ex.sayHello("Ali");



///////////////////Generics///////////////////
function filterByProperty<T>(
  items: T[],
  key: keyof T,
  value: any
): T[] {
  return items.filter(item => item[key] === value);
}

// test
const products: Product[] = [
  { id: 1, name: "Phone", price: 500, description: "A" },
  { id: 2, name: "Laptop", price: 1000, description: "B" },
  { id: 3, name: "Phone", price: 700, description: "C" }
];

const result = filterByProperty(products, "name", "Phone");

console.log(result);




////////////////Utility types/////////////////
function ValidateString(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;

  descriptor.value = function (...args: any[]) {
    for (const arg of args) {
      if (typeof arg === "string" && arg.trim() === "") {
        throw new Error("Invalid string argument!");
      }
    }
    return original.apply(this, args);
  };
}

class User {
  id: number;
  name: string;
  email: string;

  constructor(id: number, name: string, email: string) {
    this.id = id;
    this.name = name;
    this.email = email;
  }
  update(data: Partial<User>) {
    Object.assign(this, data);
  }

  @ValidateString
  changeName(newName: string) {
    this.name = newName;
  }
}
const user = new User(1, "Ali", "ali@mail.com");
user.update({ name: "Vali" });

user.changeName(" "); 

///////////////////////////NEVER////////////////////////
function processValue(value: unknown): number | null {
  if (typeof value === "number") {
    return value * 2;
  }
  return null;
}

console.log(processValue(5));  
console.log(processValue("a")); 

function throwError(message: string): never {
  throw new Error(message);
}
function checkType(value: string | number) {
  if (typeof value === "string") {
    return "string";
  } else if (typeof value === "number") {
    return "number";
  } else {
    return throwError("Unexpected type");
  }
}

/////////////////////////Custom Utility/////////////////////
type ExcludeKeys<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};
interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
}

type SafeUser = ExcludeKeys<IUser, "password">;

const userSafe: SafeUser = {
  id: 1,
  name: "Ali",
  email: "ali@mail.com"
};

///////////////////Async Generic Decorator/////////////////////////////

function LogAsync(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;

  descriptor.value = async function (...args: any[]) {
    console.log(`Calling async method: ${propertyKey}`);
    console.log("Arguments:", args);

    const result = await original.apply(this, args);

    console.log("Result:", result);
    return result;
  };
}

class ApiService {
  @LogAsync
  async fetchData<T>(data: T): Promise<T> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data), 1000);
    });
  }
}
 
const api = new ApiService();
api.fetchData({ name: "Ali" });


////////////////////////log Async////////////////
function LogAsync(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;

  descriptor.value = async function (...args: any[]) {
    console.log("Calling:", propertyKey);
    const result = await original.apply(this, args);
    console.log("Result:", result);
    return result;
  };
}

class Api {
  @LogAsync
  async fetchData(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => resolve("Data loaded"), 1000);
    });
  }
}

new Api().fetchData();



/////////////////////////////ExcludeKeys//////////////////////
type ExcludeKeys<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type SafeUser = ExcludeKeys<User, "password">;

const user: SafeUser = {
  id: 1,
  name: "Ali",
  email: "ali@mail.com"
};

///////////////////////unknown/////////////////
function handleUnknown(value: unknown): void {
  if (typeof value === "string") {
    console.log("String:", value.toUpperCase());
  } else if (typeof value === "number") {
    console.log("Number:", value * 2);
  } else if (Array.isArray(value)) {
    console.log("Array length:", value.length);
  } else {
    console.log("Other type");
  }
}


handleUnknown("hello");
handleUnknown(10);
handleUnknown([1, 2, 3]);

interface IUser {
  id: number;
  name: string;
  email: string;
}

type UserBasic = Pick<IUser, "id" | "name">;

const u: UserBasic = {
  id: 1,
  name: "Ali"
};

function Timestamp<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    createdAt = new Date();
  };
}

@Timestamp
class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

const p = new Person("Ali") as any;
console.log(p.createdAt);


interface Product {
  id: number;
  name: string;
  price: number;
}

function filterExpensive<T extends { price: number }>(items: T[]): T[] {
  return items.filter(item => item.price > 100);
}

const products: Product[] = [
  { id: 1, name: "A", price: 50 },
  { id: 2, name: "B", price: 200 },
  { id: 3, name: "C", price: 150 }
];

console.log(filterExpensive(products));

function Readonly(target: any, propertyKey: string) {
  Object.defineProperty(target, propertyKey, {
    writable: false
  });
}

class Car {
  @Readonly
  brand: string = "BMW";
}

const car = new Car();
console.log(car.brand);

namespace MathUtils {
  export function divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    return a / b;
  }
}

// test
console.log(MathUtils.divide(10, 2)); // 5
// console.log(MathUtils.divide(10, 0)); ❌ error