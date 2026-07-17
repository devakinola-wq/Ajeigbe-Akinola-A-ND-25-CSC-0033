let askingPrice = 5000;
let minPrice = 3500;
// result = document.getElementById('result');


function check(){
    let userInput = price.value;
    if(!userInput){
        result.innerText = "Please Enter Yuor Price"
    }else if(userInput >=askingPrice){
        result.innerText = "Deal! You carry am Go";
    }else if(userInput>=minPrice && userInput <=4999){
        result.innerText = "Abeg add small money"
    }else if(userInput<minPrice){
        result.innerText = "Ah ah, that price too low oo"
    }else{
        result.innerText = "Invalid"
    }
}

// task B function

function negotiation(){
    let offer = 2000;
    for (let index = 1; index <=5; index++) {
        // console.log(index)
        let message = "";
        if(offer>= 5000){
            message = "Deal! carry am Go"
        }else if(offer >=3500){
            message = "Abeg add small money"
        }else{
           message ="Ah ah, that price too low oo"
        }
        result2.innerHTML+= `<p>Round ${index}: ${offer} - ${message}</p> <br>`
        offer += 500;
    }
}