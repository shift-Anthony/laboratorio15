const boton = document.getElementById('clonar');
const main = document.querySelector('main');

//clonando articulo
boton.addEventListener('click', () => {
    const articuloOriginal = document.querySelector('article');
    const clon = articuloOriginal.cloneNode(true);
    main.appendChild(clon);
    boton.textContent = 'articulo clonado';
});