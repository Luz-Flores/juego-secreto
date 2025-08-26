let numeroSecreto = 0; //Ambito Global. La variable ya no tiene la función, ya que tiene que generar un nuevo numero cuando reinicia el juego
let intentos = 0; // La variable tiene valor igual a 1 , en la función reiniciarJuego();

/*Asi que los dos variables tienen su valor correspondiente en la función reiniciarJuego() donde al cargar el programa la función se ejecuta.
 aqui como las estamos declarando, le damos un valor por buenas prácticas.
*/
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p", `Acertaste el número en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número secreto es menor");
        } else {
            asignarTextoElemento("p", "El número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    }
    return;

}

function limpiarCaja() {
    document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    //let numeroSecreto = Math.floor(Math.random()*10)+1;-> ejemplo de Ambito local
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // Si ya se sortearon todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p", "Ya se sorteron todos los numeros posibles");
    } else {
        // Si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();// Recursividad
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto!"); //llamando a la función
    asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indica el mensaje de inicio y el rango de números.
    //Genera un nuevo número aleatorio.
    //Reinicia el número de intentos.
    condicionesIniciales();
    //Deshabilita el botón Nuevo Juego.
    document.querySelector("#reiniciar").setAttribute("disabled","true");
}

condicionesIniciales(); //La llamo aquí para que me aparezca al inicio del juego