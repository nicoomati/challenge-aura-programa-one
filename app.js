// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

//Crear una lista de los nombres que se ingresaran a nuestro juego
let nombres = [];
//Crear una funciòn para agregar amigos 
function agregarAmigo() {
    //Capturar el valor del campo de entrada: Utilizar document.getElementById o document.querySelector para obtener el texto ingresado por el usuario.
    let texto  = document.getElementById('amigo').value;

    if (texto.trim() === '') {
        alert('Ingrese un nombre valido');
        return
        
    } else {
        nombres.push(texto);
    }
//limpiar celda donde se escribe el nombre
    document.getElementById('amigo').value = '';

    actualizarListaAmigos();

}
//Crear una función que actualice la lista de amigos 
function actualizarListaAmigos(){
    let lista = document.getElementById('listaAmigos');//esto agrega los valores ingresados a una nueva lista
    lista.innerHTML = ''; //limpia la lista actual para que no exista nada en ella al actualizar
//Usa un bucle for para recorrer el arreglo amigos y crear elementos de lista (<li>) para cada título.
    for (let i = 0; i < nombres.length; i++) {
        //Crear un elemento
        const li = document.createElement('li');
        li.textContent = nombres[i];
        //agregar el elemento a la lista
        lista.appendChild(li);
    }
}

//Crear funciòn que genere el sorteo del amigo secreto
function sortearAmigo() {
    //Mostrar el resultado: Actualizar el contenido del elemento de resultado utilizando document.getElementById()  e innerHTML para mostrar el amigo sorteado.
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    //Validar que haya amigos disponibles: Antes de sortear, comprobar si el array amigos no está vacío.
    if (nombres.length === 0) {
        alert('No hay amigos para realizar el sorteo');
        return
    }
    //Generar un índice aleatorio: Usar Math.random() y Math.floor() para seleccionar un índice aleatorio del arreglo.
    let indice = Math.floor(Math.random()*nombres.length);
    //Obtener el nombre sorteado: Utilizar el índice aleatorio para acceder al nombre correspondiente en el arreglo.
    let amigoSorteado = nombres[indice];
    //Mostrar el resultado: Actualizar el contenido del elemento de resultado utilizando document.getElementById()  e innerHTML para mostrar el amigo sorteado.
    resultado.innerHTML = `El amigo sorteado es: ${amigoSorteado}`;
}



