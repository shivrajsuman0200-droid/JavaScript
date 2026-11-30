const user = {
    username:"shivraj",
    price: 999,
    welcomeMessage: function(){
    console.log(`${this.username} , Welcome to website`); 
    console.log(this);    // This refers to the context
}
}

// console.log(user);
// user.welcomeMessage();
// user.username = "sam"
// user.welcomeMessage()


// -------------------------------------

// console.log(this);  // return empty object

// but when logged inside of a function :

function thisss(){
    let user = "ramesh"
    console.log(this);
    console.log(this.user); // logs undefined , doesnt work as it did in objects
}

// thisss()

// -------------- other ways to define a function ---------

const hello = function(){
console.log("hello");
}

const hi = ()=>{
    console.log("hi");
}

// hello()
// hi()


// ---------------------- Arrow function ------------------------------

const add = (num1,num2)=>{
return num1+num2; //explicit return
}
// console.log(add(1,2));

const subtract = (num1,num2)=>num1-num2 // implicit return 
// console.log(subtract(4,2));

const multiply = (a,b) => (a*b) // these parenthesis help u return objects etc
// console.log(multiply(2,3));

