const BASE_URL ="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

window.addEventListener("load",()=>{
    updateExchangerate();
})

for(let select of dropdowns){ 
    for (currcode in countryList){
        let newopt = document.createElement("option");
        newopt.innerText = currcode ;
        newopt.value = currcode;
        if(select.name === "from" && currcode === "USD"){
            newopt.selected = "selected" ;
        }else if(select.name === "to" && currcode === "INR"){
            newopt.selected = "selected" ;
        }
        select.append(newopt);

    }
    select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
    })
}

const updateflag =(element)=>{
    let currcode = element.value; 
    let countrycode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img") ;
    img.src = newsrc;
}

btn.addEventListener("click", (evt) =>{
    evt.preventDefault(); 
    updateExchangerate();
});

const updateExchangerate = async()=>{
    let amt = document.querySelector(".amount input"); 
  
    let amtval = amt.value;
    if(amtval === "" || amtval < 1 ){
        amtval = 1;
        amt.value = "1"
    }

    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate= data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalamt = amtval * rate ;
    msg.innerText = `${amtval} ${fromCurr.value} = ${finalamt} ${toCurr.value}` ;
}