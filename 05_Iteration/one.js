// For loop 

for (let i = 1; i <= 10; i++) {
    const element = i;
    if (element==5) {
        // console.log("5 is the best number");
    }
    // console.log(i);
}

// loop in loop: 

for (let i = 0; i <=10; i++) {
    // console.log(`Outer loop Element: ${i}`);
    
    for (let j = 0; j <=10; j++){
        // console.log(`inner loop element ${j}`)
    }  
} 


// Array

const myArray = ["flash","ironman","batman","superman","thor"]
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    // console.log(element);
}



// Break and continue 

// for (let i = 1; i <= 20; i++) {
//     console.log(`Value of i is: ${i}`);
//     if (i==5) {
//         console.log("detected 5");
//         break
//     }
// }


for (let i = 1; i <= 5; i++) {
    if(i==2) {
        console.log("detected 2");
        continue
    }
    console.log(`Value of i is: ${i}`)
}