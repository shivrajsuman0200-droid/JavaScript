//  Immediately Invoked Function Expression (IIFE)

// We use IIFE to reduce the pollution of global variables.

(function executing(){
    // Named IIFI
    console.log('executed');
})(); // this will get executed immediately after creation
// here semicolon is necessary else the JS will not know when to stop the execution 


(function executingAgain(){
    // UnNamed IIFI
    console.log('Executed again');
})();

((Username)=>{
console.log(`Name: ${Username}`);
})("shivraj")
