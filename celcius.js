document.getElementById("beregn").addEventListener("click", beregn);

function beregn(){
    let celcius = parseFloat(document.getElementById("c").value);

    let f = celcius * 9/5 +32;
    let k = celcius + 273.15;
    let converter = `${celcius} grader Celcius tilsvarer ${f} grader Fahrenheit, og ${k} grader Kelvin`

    document.getElementById("converter").innerHTML = converter;
};