const boton = document.getElementById('reemplazar');
const parr = document.getElementById('parrafoOriginal');
//reemplazando el parrafo
boton.addEventListener('click', () => {
    const nuevo = document.createElement('div');
    nuevo.textContent = 'parrafo reemplazado';
    parr.parentNode.replaceChild(nuevo, parr);
    boton.textContent = 'elemento reemplazado';
})