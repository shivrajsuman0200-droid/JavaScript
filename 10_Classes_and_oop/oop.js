const user = {
    username:"hitesh",
    loginCount:12,
    signedIn:true,
    getUserDetail:function(){
        // console.log("got user details");
        console.log(`Username: ${this.username}`);
        
    }
}

// console.log(user.getUserDetail());


function User(username,loginCount,isLoggedIn){
    this.username = username,
    this.loginCount = loginCount,
    this.isLoggedIn = isLoggedIn,
    this.greeting = function(){
        console.log(`Welcome ${this.username}`)
    // return this  // Even if you dont write return this , it is implicitely understood
}}

const user_1 = new User("shivraj",12,true)
const user_2 = new User("shekhar",10,false)
// console.log(user_1);
// console.log(user_2);

console.log(user_1.constructor);




// -----------about new----------------
// whenever you use new keyword , it creates a new empty object which is called instance
// then a constructor function is called due to new keyword
// it packs all the arguments inside this and return it to you
