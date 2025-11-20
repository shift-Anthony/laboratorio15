const boton = document.getElementById('mover');
const listas = document.querySelectorAll('ul');
//Moviendo el elemento
boton.addEventListener('click', () => {
    const listaseleccionada = listas[1];
    const ultimo = listaseleccionada.lastElementChild;
    listaseleccionada.prepend(ultimo);
    boton.textContent = 'el elemento se ha movido'
});