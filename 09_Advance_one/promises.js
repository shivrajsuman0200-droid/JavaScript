const promiseOne = new Promise(function(resolve,reject){
    // Do an async task
    // DB calls , cryptography , network 
    setTimeout(() => {
        console.log("Async task is complete");  
        resolve()
    },1000);
})

promiseOne.then(function(){
    console.log("Promise consumed");
})

new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
    },2000)
}).then(function(){
    console.log("Async 2 resolved");
})

const promiseThree = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"Shivraj",email:"shivrajsuman0200@gmail.com"})
    },1000)
    

})

promiseThree.then(function(user){
    console.log(`User: ${user}`);
    
})

const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = false;
        if(!error){
            resolve({username: "hitesh", password: "123"})
        }
        else{
            reject('Something went wrong')
        }
    },3000)
})

promiseFour.then(function(user){
    console.log(user);
    return user.username 
})
.then((username)=>{
    console.log(`Username: ${username}`);
})
.catch(function(error){
    console.log(error);    
})
.finally(()=>{console.log("Promise finally resolved/rejected");
})