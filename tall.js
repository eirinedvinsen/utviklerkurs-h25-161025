document.getElementById("beregn").addEventListener("click", beregn);

function beregn(){
    let numberIn = document.getElementById("numberIn").value;

    let halvpart = numberIn / 2;
    let dobbelt = numberIn * 2; 
    let trippel = numberIn*3;
    let kvadrat = numberIn*numberIn;

    let numberOut = `Tallet er ${numberIn}.
    Halvparten er ${halvpart}, dobbelt er ${dobbelt}, og kvadratet er ${kvadrat}`

    document.getElementById("numberOut").innerHTML = numberOut;
};

