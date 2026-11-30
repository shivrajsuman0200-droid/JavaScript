if (true) {
    let a=10
    var b=20
    const c = 30
    d = 40
}

// All of the below will give error => a,c is not defined
// console.log(a); // => a not defined
// console.log(c); // c not defined
// console.log(b); // => will log 20
// console.log(d); // => will log 40

let a = 0;
if(true){
    let a = 1000
    console.log(`Inside block scope: ${a}`);
}

console.log(`Inside global scope: ${a}`);


//----------- Nested scope -----------------
function one(){
    const Username = "Tharun"
    function two(){
        const website = "youtube"
        console.log(Username); // => will log (Tharun) on the console
    }
    // console.log(website); // => will give error (website is not defined)
    two()
}
one()

// In nested function , child can access variables declared in parent function.

