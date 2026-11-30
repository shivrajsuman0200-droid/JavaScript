
// defining functions

function greet(){
    console.log("Hello"); 
}

greet()

function sum(number1,number2){
    console.log(number1+number2); // function returns undefined when nothing is returned 
}

sum(1,"2")  // 12

// Parameter: the number1 and number2 used while defining the function are called parameters.
// Argument: the number1 and number2 given while calling the function are called arguments


function loginUserMessage(username = "sam"){
    if(!username){
        console.log("PLease enter a username");
        return
    }
    return `${username} just logged in`
}
// console.log(loginUserMessage("hitesh"))
// console.log(loginUserMessage("hitesh"))


function calculateCartPrice(val1, val2, ...num1){ // here we used rest operator , for unknown number of inputs.
    return num1
}

// console.log(calculateCartPrice(200, 400, 500, 2000))

const Product={
    Product_name : "Cricket_bat",
    price : 1499
}
function handleObject(anyobject){
    return (`Product: ${anyobject.Product_name} , Price: ${anyobject.price}`);    
}

// console.log(handleObject(Product))

// console.log(handleObject({
//     Product_name: "Basketball",
//     price : 1899
// }));


const newArray = [200,400,100,600]

function returnSecondValue(getArray){
    return getArray[1];
}

// console.log(returnSecondValue(newArray));

 
