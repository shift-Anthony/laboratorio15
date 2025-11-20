const boton = document.getElementById('ejecutar');
const seccion = document.getElementById('miSeccion');
//Identificamos el h2 original y lo guardamos
boton.addEventListener('click', () => {
    const h2Original = seccion.querySelector('h2');
    //Creamos el h2
    const h2Nuevo = document.createElement('h2');
    h2Nuevo.textContent = 'Título nuevo';
    seccion.appendChild(h2Nuevo);
    //creamos el parrafo
    const p = document.createElement('p');
    p.textContent = 'Descripción generada';
    seccion.appendChild(p);
    //Creamos la lista
    const ul = document.createElement('ul');
    for (let i = 1; i <= 3; i++) {
        const li = document.createElement('li');
        li.textContent = 'Elemento ' + i;
        ul.appendChild(li);
    }
    seccion.appendChild(ul);
    //eliminando el h2 original
    setTimeout(() => {
        if (h2Original) {
            h2Original.textContent = ' se eliminara en dos segundos' 
            seccion.removeChild(h2Original);
        }
    },2000);
});