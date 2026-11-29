// Some other important Array methods :

let fruits = ["Apple","Banana","mango","guava","litchi"]
let vegeies = ["potato","onion","brinjal","cucumber","spinach"]

// console.log(Object.keys(fruits)); // will print the indexes of fruits array
// console.log(Object.values(fruits)); // will print the values of fruits array

//  Spread Operator
const food = [...fruits,...vegeies]
// console.log(food);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]


// flat() => creates a new array with all the elements of subarrays concatnated into recursively up to a specified deapth
// flat(depth) | you can also give deapth as "Infinity"
const real_another_array = another_array.flat(Infinity) 
// console.log(real_another_array);


// Array.isArray() => static method that determines whether the passed value is an Array

// console.log(Array.isArray([1, 3, 5]));   // Expected output: true
// console.log(Array.isArray("[]"));    // Expected output: false


// Array.from() => creates a new array from any iterable or array like object
// console.log(Array.from("shivraj suman"));

// Array.of() => creates an array from variable number of arguments , regardless of number or type of the arguments.
// console.log(Array.of("hello","hii","whats up"));

 




