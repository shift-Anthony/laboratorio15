const boton = document.getElementById('eliminar');
const parrafos = document.querySelectorAll('p');
//Eliminando parrafos
boton.addEventListener('click', () => {
        const ultimo = parrafos[parrafos.length - 1];
        ultimo.parentNode.removeChild(ultimo);
        boton.textContent = 'parrafo eliminado'
});