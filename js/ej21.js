const boton = document.getElementById('ejecutar');
const contenedor = document.getElementById('contenedor');
//Ejecutando secuencia y eliminando el segundo parrafo luego de dos segundos
boton.addEventListener('click', () => {
    for (let i = 1; i <= 3; i++) {
        const p = document.createElement('p');
        p.textContent = 'Párrafo ' + i;
        if (i === 2) p.textContent='Este parrafo se elminara en dos segundos';
        contenedor.appendChild(p);
    }
    const segundoParrafo = contenedor.children[1];
    setTimeout(() => {
        if (segundoParrafo) {
            contenedor.removeChild(segundoParrafo);
        }
    }, 2000);
});