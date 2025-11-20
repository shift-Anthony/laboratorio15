const boton = document.getElementById('cambiarImagen');

boton.addEventListener('click', () => {
    const img = document.querySelector('img');
    img.setAttribute('src', '/img/imagencambiada.png')
    img.setAttribute('alt', 'Imagen Cambiada')
    boton.textContent = 'Imagen cambiada';
})

