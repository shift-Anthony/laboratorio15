const nuevo = document.createElement('p');
const boton = document.getElementById('insertar');
nuevo.textContent = "Elemento insertado con JS";
boton.addEventListener('click', () => {
    document.body.appendChild(nuevo);
    boton.textContent = 'Elemento Insertado'
})

