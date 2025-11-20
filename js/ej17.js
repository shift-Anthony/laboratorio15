const boton = document.getElementById('ordenar');
const contenedores = document.querySelectorAll('div');
//ordenando el contenedor seleccionado
boton.addEventListener('click', () => {
    const contenedorAOrdenar = contenedores[1];
    const parrafos = contenedorAOrdenar.querySelectorAll('p');
    const arrayParrafos = Array.from(parrafos);
    arrayParrafos.sort((a, b) => {
        return a.textContent.localeCompare(b.textContent);
    });
    arrayParrafos.forEach(parrafo => {
        contenedorAOrdenar.appendChild(parrafo);
    });
    boton.textContent = 'Contenedor Ordenado';
});