const boton = document.getElementById('insertar');
const referencia = document.querySelector('p');
const nuevoH3 = document.createElement('h3');
//insertando
boton.addEventListener('click', () => {
    nuevoH3.textContent = 'parrafo insertado';
    referencia.parentNode.insertBefore(nuevoH3, referencia);
    boton.textContent = 'se inserto el parrafo'
});