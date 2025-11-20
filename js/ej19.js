const boton = document.getElementById('contar');
const divs = document.querySelectorAll('div');
//Contando divs
boton.addEventListener('click', () => {
    const nuevoParrafo = document.createElement('p');
    nuevoParrafo.textContent = 'Hay un total de ' + divs.length + ' divs en el documento.';
    document.body.appendChild(nuevoParrafo);
    boton.textContent = 'Divs Contados'
});