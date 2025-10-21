const five = 5;
const PI = 3.141592653589793;
const value = PI + five;

console.log(PI + five);

document.getElementById("button").addEventListener("click", function(){
    let navn = document.getElementById("fornavn").value;
    console.log("Fornavn", navn);
    document.getElementById("navn").innerHTML = "Hei " + navn;
});

document.getElementById("changeColor").addEventListener("click", function(){
    let valgtFarge = document.getElementById("color").value;
    document.body.style.backgroundColor= valgtFarge;
});
