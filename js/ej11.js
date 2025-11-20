const boton = document.getElementById('generar');
const seccion = document.getElementById('contenedorLista');
//insertando la lista
boton.addEventListener('click', () => {
    const nuevaLista = document.createElement('ul');

    for (let i = 1; i <= 5; i++) {
        const item = document.createElement('li');
        item.textContent = `Elemento ${i}`;
        nuevaLista.appendChild(item);
    }
    seccion.appendChild(nuevaLista);
    boton.textContent = 'lista generada'
});