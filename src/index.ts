// GENERICS 101
// - T is what we call a Type Variable or a Generic
// example #1
function logAndReturnValue<T>(val: T): T {
  console.log(val);
  return val;
}
let value01 = logAndReturnValue<string>("hello");
let value02 = logAndReturnValue<number>(21584);

// example #2
function getRandomArrayValue<T>(val: T[]): T {
  const i = Math.floor(Math.random() * val.length);
  return val[i];
}

interface User {
  name: string;
  age: number;
}

const users: User[] = [
  { name: "Naruto Uzumaki", age: 17 },
  { name: "Sasuke Uchiha", age: 17 },
  { name: "Sakura Haruno", age: 17 },
  { name: "Kakashi Hatake", age: 31 },
  { name: "Jiraiya", age: 54 },
];

let ninja = getRandomArrayValue<User>(users);
console.log(ninja);

// INTERSECTION TYPES
// - we use intersection type when we extend type aliases
// - "T & HasId" is the expected return of any input + id

interface HasId {
  id: number;
}

function addIdToValue<T>(value: T): T & HasId {
  const id = Math.random();
  return { ...value, id };
}

interface Post {
  title: string;
  likes: number;
}

let post = addIdToValue<Post>({ title: "Some Post Title", likes: 1000 });
console.log(post);

// GENERIC INTERFACE
interface Collection<T> {
  data: T[];
  title: string;
}

let collection1: Collection<string> = {
  data: ["morning", "afternoon", "evening"],
  title: "daily milestones",
};

let collection2: Collection<number> = {
  data: [1, 2, 3, 4, 5],
  title: "numbers",
};

function randomCollectionItem<T>(item: Collection<T>) {
  const i = Math.floor(Math.random() * item.data.length);
  return item.data[i];
}

console.log(randomCollectionItem<string>(collection1));
console.log(randomCollectionItem<number>(collection2));

// GENERIC CLASSES
class DataCollection<T> {
  constructor(private data: T[]) {}

  loadOne(): T {
    const i = Math.floor(Math.random() * this.data.length);
    return this.data[i];
  }

  loadAll(): T[] {
    return this.data;
  }

  add(val: T): T[] {
    this.data.push(val);
    return this.data;
  }
}

interface User {
  name: string;
  age: number;
}

let usersData = new DataCollection<User>([
  { name: "Naruto Uzumaki", age: 17 },
  { name: "Sasuke Uchiha", age: 17 },
  { name: "Sakura Haruno", age: 17 },
  { name: "Kakashi Hatake", age: 31 },
  { name: "Jiraiya", age: 54 },
]);

usersData.add({ name: "Rock Lee", age: 21 });
console.log("loadOne: ", usersData.loadOne());
console.log("loadAll: ", usersData.loadAll());

// GENERIC CONSTRAINTS
// - limiting type of data that can be passed on to functions, type interfaces, or class
// - use the "extends" keyword
interface HasId {
  id: number;
}
class DataCollectionE<T extends HasId> {
  constructor(private data: T[]) {}

  loadOne(): T {
    const i = Math.floor(Math.random() * this.data.length);
    return this.data[i];
  }

  loadAll(): T[] {
    return this.data;
  }

  add(val: T): T[] {
    this.data.push(val);
    return this.data;
  }

  deleteOne(id: number): void {
    this.data = this.data.filter((item) => item.id !== id);
  }
}

interface UserE extends HasId {
  name: string;
  age: number;
}

let usersDataE = new DataCollectionE<UserE>([
  { name: "Naruto Uzumaki", age: 17, id: 1 },
  { name: "Sasuke Uchiha", age: 17, id: 2 },
  { name: "Sakura Haruno", age: 17, id: 3 },
  { name: "Kakashi Hatake", age: 31, id: 4 },
  { name: "Jiraiya", age: 54, id: 5 },
]);
usersDataE.add({ name: "Rock Lee", age: 21, id: 6 });
console.log("loadOne: ", usersDataE.loadOne());
console.log("loadAll: ", usersDataE.loadAll());
