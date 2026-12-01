

const myObject = {
    js:"JavaScript",
    cpp:"c++",
    rb:"ruby",
    swift:"swift by apple"
}

// for(const key in myObject){
//      console.log(key,": ",myObject[key]); 
// }


// const arr = [1,2,3,4,5]
// for(const num in arr){
//     console.log(num); //instead of logging the values of arr it logs the keys of the values
//     console.log(arr[num]); // can be used to get the values  
    
// }

// use of for of loop is suggested to get the values from the array


// for each 

const coding = ["js","ruby","java","python","cpp"]

// coding.forEach(function (item){ // arrayName.forEach(function (<Variable name>){})
// console.log(item);
// })



// coding.forEach((item)=>{console.log(item);
// })



// function printMe(item){
//     console.log(item);
// }



// coding.forEach(printMe) // give the reference of function printme not the whole function printme()

// the forEach doesnt only take 1 "item" parameter , it can take upto three parameters
// item , index , Array :

// coding.forEach((item,index,Arr)=>{
//     console.log(index,item,Arr)})
    



const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    },
]


myCoding.forEach((item)=>{
    console.log(item.languageName);
})

