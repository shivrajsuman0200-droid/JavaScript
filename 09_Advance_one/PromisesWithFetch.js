async function getAllUser(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        // console.log(response);
        const data = await response.json()
        for(let i=0;i<5;i++){
            console.log("Username:",data[i].name);
            
        }
        
    }
    catch(error){
        console.log("E:",error);        
    }
}

// getAllUser()


fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{return response.json()})
.then((data)=>{console.log(data[6].name)})  
.catch((error)=>{console.log("E:",error);
})
