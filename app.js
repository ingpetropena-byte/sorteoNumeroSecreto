//let titulo = document.querySelector ('h1');
//titulo.innerHTML = 'Juegoo del numero Secreto';
let numeroSecreto = 0;
let intentos = 1;
let listaDeNumerosSorteados = [];
let numeroMaximo = 10;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroSecreto);
    
    if (numeroDeUsuario === numeroSecreto){
        //asignarTextoElemento('p', 'Acertaste el numero');
        asignarTextoElemento('p', `acertaste en numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciarJuego').removeAttribute('disabled');
    }
        else{
            if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'el numero secreto es menor');
        }
        else {
            asignarTextoElemento('p', 'el numero secreto es mayor');
        
        }
        intentos++;
        limpiarCaja();
    }

}


function limpiarCaja(){
    //let valorCaja = document.querySelector('#valorUsuario'); otra opcion es asi
    //valorCaja.value = '';
     document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(listaDeNumerosSorteados);

    if (listaDeNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento ('p','Ya se agotaron los numeros a sortear');
    } else {
        if (listaDeNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaDeNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    
    }

}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del Numero Secreto');
    asignarTextoElemento('p', `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar caja;
    limpiarCaja();
    // indicar mensaje de intervalos de numeros;
    //generar numero aleatorio;
    //reiniciar el contador de intentos;
    condicionesIniciales();
    //deshabilitar el boton de nuevo juegos;
    document.querySelector('#reiniciarJuego').setAttribute('disabled', 'true');

    
}

condicionesIniciales();



