// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = 0;

function agregarAmigo(){
    let amigo = document.getElementById("amigo").value;

    if(amigo.trim().length == 0){
        limpiarElemento("amigo");
        alert("Escriba un nombre"); return;
    }

    const miLista = document.getElementById("listaAmigos");
    const nuevoItem = document.createElement("li");
    nuevoItem.textContent = amigo;
    
    miLista.appendChild(nuevoItem);

    limpiarElemento("amigo");
    amigos++;
    //console.log(amigos);
}

function sortearAmigo(){
    if(amigos<2){
        alert(`Agregue por lo menos ${2-amigos} ${ amigos==1 ? `amigo` : `amigos` } mas`); return;
    }

    const ul = document.getElementById('listaAmigos'); 
    const lista = ul.querySelectorAll('li');
    const numero = generarNumero(amigos);
    //console.log("numero secreto: " + numero);

    for(let i=0; i<lista.length; i++){
        if((i+1)==numero){
            /*
            console.log("i: " + i);
            console.log(lista[i]); 
            */
            
            const miLista = document.getElementById("resultado");
            const nuevoItem = document.createElement("li");
            nuevoItem.textContent = lista[i].textContent;
            
            miLista.appendChild(nuevoItem);
            alert(`Tu amigo secreto es ${lista[i].textContent}`);

            break;
        }
    }
}

function limpiarElemento(elemento){
    let valor = document.querySelector(`#${elemento}`);
    valor.value = '';
}

function generarNumero(limite){
    return Math.floor(Math.random()*limite)+1;
}