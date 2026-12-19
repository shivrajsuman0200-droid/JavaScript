const form = document.querySelector("form")
form.addEventListener("submit",function(e){
    e.preventDefault()
    const result = document.querySelector("#results")
    const img = document.querySelector("#image")
    result.innerHTML=""
    img.innerHTML=""
    
    
    const height = parseInt(document.querySelector('#height').value) 
    // parseInt convert the value into integer.
    const weight = parseInt(document.querySelector('#weight').value) 

    //validating the inputs:
    if(height=='' || height<0 || isNaN(height)){
        result.innerHTML = `Please give a valid height: ${height}`
    }
    else if(weight=='' || weight<0 || isNaN(weight)){
        result.innerHTML = `Please give a valid height: ${weight}`
    }
    else{

    // calculation :
    const bmi = (weight / (height/100)**2).toFixed(2)
    let r = "normal"   
    if(bmi<18.4){
        r = "underweight"
    }
    else if(bmi>25){
        r = "overweight"
    }
    
    
    const p = document.createElement("p")
    p.innerHTML = `${r}: ${bmi}`
    result.appendChild(p)


    const image = document.createElement("img") 
    image.setAttribute("src",`${r}.jpg`)
    image.setAttribute("alt",`${r}`)
    img.appendChild(image) }   
})



