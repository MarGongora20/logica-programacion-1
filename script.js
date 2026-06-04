document.body.style.backgroundColor = "black";

let boton = document.getElementById("boton");

let solucion = document.getElementById("resultado")
let solucion1 = document.getElementById("resultado1")
let solucion2 = document.getElementById("resultado2")

boton.addEventListener("click",function compararNumeros() {
    let a = Number(document.getElementById("n1").value);
    let b = Number(document.getElementById("n2").value);
    let c = Number(document.getElementById("n3").value);

    const ordenados = [a, b, c].sort((x, y) => x - y);
    const [menor, medio, mayor] = ordenados;

    if (a === b && a === c) {
        solucion.textContent = "Los tres números son iguales."
    } else {
        if (a === b) solucion.textContent = a+" y "+b+" son iguales";
        if (a === c) solucion.textContent = a+" y "+c+" son iguales";
        if (b === c) solucion.textContent = b+" y "+c+" son iguales";
    }
    

    solucion1.textContent = "De mayor a menor: "+mayor+", "+medio+", "+menor;
    solucion2.textContent = "De menor a mayor: "+menor+", "+medio+", "+mayor;
});