const Username = "shivaji"
const repoCount = 50
console.log(Username+repoCount+"value"); //shivraj50value
console.log(`Hello my name is ${Username}`);



console.log(Username.charAt(2)); // give the index and value is returned
console.log(Username.indexOf('i')); // give the value and it returns the first index of it


// for slicing we use .substring(start,end,step) 
console.log(Username.substring(0,4)); // this doesnt take negative indexes and replace it with 0

console.log(Username.slice(-3,-1)) // also takes negative indexes

// getting rid of spaces
const str = "      hitesh        "
const newStr = str.trim()
console.log(str);
console.log(newStr);

// Find and Replace or ReplaceALl
console.log(newStr.replaceAll("h","*")) // Replaces all the h with *

// split method 
console.log(newStr.split("h"));

// ------------------------------------------------
// IMPORTANT STRING METHODS : 

// Extraction Methods
// 1) slice(start,end)  returns a new extracted string
// 2) substring(start,end)  similar to slice but negative values are treated as 0
// 3) charAt(index) and At(index)   returns the character at a specific index. At() supports negative indexing.

// Modification Methods
// 1) toUpperCase() and toLowerCase() : Converts all the characters to upper or lowercase and returns a new string
// 2) replace(searchValue,newValue) : Replaces the first occurance of a substring or a pattern with a new string. 
// 3) replaceAll(searchValue,newValue) : Replaces all occurance of substring 
// 4) concat(str1,str2.....) : Combines multiple strings into one.

// Searching Methods 
// 1) indexOf(substring) and lastIndexOf(substring) : Return the index of first or last occurance of a substring.
// 2) includes(substring) : checks if a string contains the substring , returns boolean values
// 3) startWith(substring) and endsWith(substring) : Determines if the string begins or ends with the substring

// Trimming and Padding 
// 1) trim(),trimStart(),trimEnd() : Removes spaces from start/end/both ends of a string
// 2) padStart(Target_length , padString) and padEnd(target_length , padString) : Add padding to the beginning or end of a string to reach the desired length.

// Other useful Methods
// 1) split(separator)
// 2) length property 





