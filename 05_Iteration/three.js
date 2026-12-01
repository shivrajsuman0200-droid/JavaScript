// for off

const arr = [1,2,3,4,5,6,7,8,9,10]

// for (const  num of arr) {
//     console.log(num*5);
// }

const greetings = "hello"
for(const greet of greetings){
    console.log(greet)    
}


// --------- Maps -----------------

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")


// console.log(map);

for (const [key, value] of map) {
    // console.log(key, ':-', value);
}

const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
}

// this doesnt work as it did on map:

// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);
    
// }
