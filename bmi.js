
function calculatebmi(){
    const height=document.getElementById("height").value;
const weight=document.getElementById("weight").value;

    let bmi=weight/(height/100)**2
    let result="your bmi is:" + bmi.toFixed(2);

    document.getElementById("head").textContent=result;

}

