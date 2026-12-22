const promise_1 = new Promise((resolve,reject)=>{
    setTimeout(() => {
        let error = true
        if(!error){
            resolve({
                username : "shivraj",
                language : "JavaScript"
            })
        }
        else{
            reject(`Error: JS went wrong`)
        }
        
    }, 2000);
})

// this async and await doesnt handle the errors : 
// to handle the error we need to wrap it inside try and catch block
async function consumePromise_1(){
   try {const response = await promise_1 
    console.log(response);}
    catch(error){
        console.log(error);
    }
}


consumePromise_1()