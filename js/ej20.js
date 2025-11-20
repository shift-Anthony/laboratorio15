const boton = document.getElementById('crear');
const contenedor = document.getElementById('listaAnidada');
//Creando lista
boton.addEventListener('click', () => {
    const lista = document.createElement('ul');
    for (let i = 0; i < 3; i++) {
        const item = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = 'Nivel interno';

        item.appendChild(span);
        lista.appendChild(item);
    }

    contenedor.appendChild(lista);
    boton.textContent = 'Lista Creada'
});