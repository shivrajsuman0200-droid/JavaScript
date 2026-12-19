const clock = document.getElementById('clock')


setInterval(function(){
    let date = new Date()
    // console.log(date.toLocaleTimeString());
    clock.innerHTML = date.toLocaleTimeString()

},1000) // setInterval(function(){},time in miliseconds)

// setInterval is a JavaScript function that repeatedly runs another function at a fixed time interval (in milliseconds) until you stop it using clearInterval.