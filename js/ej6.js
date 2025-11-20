const li = document.querySelectorAll('li')
const boton = document.getElementById('cambiar')    
boton.addEventListener('click', () => {
    li.forEach(element => {
        element.classList.add('resaltado');
        element.classList.remove('oculto');
    });
    boton.textContent = 'clases cambiadas';
});