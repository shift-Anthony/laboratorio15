const boton = document.getElementById('asignar');
const secciones = document.querySelectorAll('section');
//asignando secciones con index
boton.addEventListener('click', () => {
    secciones.forEach((seccion, index) => {
        seccion.setAttribute('data-index', index + 1);
    });
    boton.textContent = 'indices adicionados'
});