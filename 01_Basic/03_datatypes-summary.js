//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);


// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3


// ------------------------------------------------------------

// Stack (Primitive) , Heap (Non-primitive) :

//Stack memory stores fixed-size, short-lived data like primitives and function calls, while heap memory stores dynamic, complex data like objects and arrays, managed via garbage collection.
let name = "shivraj suman"

console.log(name);
let anotherName = name;
console.log(anotherName);
anotherName = "Reeema chaowdhary"
console.log(name) // the reference remains the same even when the anotherName changes
console.log(anotherName)


let obj1 = { name: "Alice" };
let obj2 = obj1; // obj2 references the same object
obj2.name = "Bob"; // obj1.name is now "Bob"
console.log(obj1);







