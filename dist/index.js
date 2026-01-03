"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// GENERICS 101
// - T is what we call a Type Variable or a Generic
// example #1
function logAndReturnValue(val) {
    console.log(val);
    return val;
}
let value01 = logAndReturnValue("hello");
let value02 = logAndReturnValue(21584);
// example #2
function getRandomArrayValue(val) {
    const i = Math.floor(Math.random() * val.length);
    return val[i];
}
const users = [
    { name: "Naruto Uzumaki", age: 17 },
    { name: "Sasuke Uchiha", age: 17 },
    { name: "Sakura Haruno", age: 17 },
    { name: "Kakashi Hatake", age: 31 },
    { name: "Jiraiya", age: 54 },
];
let ninja = getRandomArrayValue(users);
console.log(ninja);
function addIdToValue(value) {
    const id = Math.random();
    return { ...value, id };
}
let post = addIdToValue({ title: "Some Post Title", likes: 1000 });
console.log(post);
let collection1 = {
    data: ["morning", "afternoon", "evening"],
    title: "daily milestones",
};
let collection2 = {
    data: [1, 2, 3, 4, 5],
    title: "numbers",
};
function randomCollectionItem(item) {
    const i = Math.floor(Math.random() * item.data.length);
    return item.data[i];
}
console.log(randomCollectionItem(collection1));
console.log(randomCollectionItem(collection2));
// GENERIC CLASSES
class DataCollection {
    data;
    constructor(data) {
        this.data = data;
    }
    loadOne() {
        const i = Math.floor(Math.random() * this.data.length);
        return this.data[i];
    }
    loadAll() {
        return this.data;
    }
    add(val) {
        this.data.push(val);
        return this.data;
    }
}
let usersData = new DataCollection([
    { name: "Naruto Uzumaki", age: 17 },
    { name: "Sasuke Uchiha", age: 17 },
    { name: "Sakura Haruno", age: 17 },
    { name: "Kakashi Hatake", age: 31 },
    { name: "Jiraiya", age: 54 },
]);
usersData.add({ name: "Rock Lee", age: 21 });
console.log("loadOne: ", usersData.loadOne());
console.log("loadAll: ", usersData.loadAll());
class DataCollectionE {
    data;
    constructor(data) {
        this.data = data;
    }
    loadOne() {
        const i = Math.floor(Math.random() * this.data.length);
        return this.data[i];
    }
    loadAll() {
        return this.data;
    }
    add(val) {
        this.data.push(val);
        return this.data;
    }
    deleteOne(id) {
        this.data = this.data.filter((item) => item.id !== id);
    }
}
let usersDataE = new DataCollectionE([
    { name: "Naruto Uzumaki", age: 17, id: 1 },
    { name: "Sasuke Uchiha", age: 17, id: 2 },
    { name: "Sakura Haruno", age: 17, id: 3 },
    { name: "Kakashi Hatake", age: 31, id: 4 },
    { name: "Jiraiya", age: 54, id: 5 },
]);
usersDataE.add({ name: "Rock Lee", age: 21, id: 6 });
console.log("loadOne: ", usersDataE.loadOne());
console.log("loadAll: ", usersDataE.loadAll());
//# sourceMappingURL=index.js.map