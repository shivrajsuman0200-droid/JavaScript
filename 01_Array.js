// Array 

const myArr = [0,1,2,3,4] 
const myArr2 = new Array(1,2,3,4,4)
// console.log(myArr[2]);
// console.log(myArr2);


// Shallow copy 
// reference point remains same , any change in one will leads to change in other

// Deep copy
// Deep copy of an object do not share the same reference as those of the source object from which the copy was made.


// --------- Array methods ---------------
const Arr = [2,3,4,5]

// .push() =>  Adds one or more elements to the end of an array and returns the new length.
// Arr.push(6) 
// console.log(Arr);


// .unshift() => Adds one or more elements to the beginning of the array and returns the new length/
// Arr.unshift(1)
// console.log(Arr);


// .pop() => Removes and returns the last element
// Arr.pop()
// console.log(Arr)


// .shift() => Removes and returns the first element
// Arr.shift()
// console.log(Arr);


// .slice(startIndex,endIndex) => Extracts a section of the string or array and returns it as a new string or array
// console.log(Arr.slice(0,2));
// console.log(Arr.slice());



// .splice() => Adds/removes/replaces elements at a specific index and modifies the original array.
//          splice(start,deleteCount,item1,item2.........itemN)
//          returns an array of deleted elements
// const deleted_elements = Arr.splice(1,2,1,2,3,4,5,6)
// console.log(deleted_elements) // 2 elements from 1st index is deleted => [3,4]
// console.log(Arr); // (1,2,3,4,5,6) is inserted after 1st index & two elements have been deleted & the rest of the elements are at the as it is placed after the inserted elements



// .indexOf() => Returns the index of the first matching element || if no element found returns -1
// console.log(Arr.indexOf(3)) // 3 is at index 1. 


// .includes() => Returns true if element is present in the array.
// console.log(Arr.includes(100)) 


// .join(sep) => Returns a string with all elements of an array joined 
// console.log(Arr.join("-")); 


// 


















