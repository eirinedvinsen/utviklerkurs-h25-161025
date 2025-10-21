function beregn (){
    let halvpart = numberIn /2;
    let dobbelt = numberIn * 2;
    let trippel = numberIn * 3;
    let kvadrat = numberIn * numberIn;

    let numberOut = `Tallet er $(numberIn),
    Halvparten er $(halvpart),
    dobbelt er $(dobbelt),
    trippel er $(trippel),
    kvadratet er $kvadrat`;

    document.getElementById("numberOut").innerHTML = numberOut;
};