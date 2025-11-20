const boton = document.getElementById('vaciar');
const contenedor = document.getElementById('contenido');
//borrando solo el contenido
boton.addEventListener('click', () => {
    contenedor.innerHTML = '';
    boton.textContent = 'Elementos dentro del contenedor borrados';
});