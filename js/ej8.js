const boton = document.getElementById('cambiar');
const divs = document.querySelectorAll('div');

// array de colores
const colores = ['#FF6666', '#66FF66', '#6666FF', '#FFFF66'];

boton.addEventListener('click', () => {
    divs.forEach((div, index) => {
        const colorAsignado = colores[index % colores.length];
        div.style.backgroundColor = colorAsignado;
    });
    boton.textContent = 'colores cambiados'
});