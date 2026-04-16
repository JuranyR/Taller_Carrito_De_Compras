const btnAgregar = document.querySelectorAll('.btn-agregar');
const listaCarrito = document.getElementById('lista-carrito');
const badge = document.getElementById('badge');
const btnVaciar = document.getElementById('btn-vaciar');
const mensajeVacio = document.getElementById('mensaje-vacio');

let cantidadItems = 0;
let totalAcomulado = 0;

btnAgregar.forEach((boton) => {
    boton.addEventListener('click', () =>{
        const nombre = boton.dataset.nombre;
        const precio = boton.dataset.precio;
        agregarAlCarrito(nombre, precio);
    });
})

function agregarAlCarrito(nombre, precio) {
    const nuevoProducto = document.createElement('li');
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.classList.add('btn-eliminar');
    nuevoProducto.textContent = `${nombre} - $${parseFloat(precio).toLocaleString('es-CO', {minimumFractionDigits: 0})}`;
    nuevoProducto.appendChild(btnEliminar);
    listaCarrito.appendChild(nuevoProducto);
    const eliminar =nuevoProducto.querySelector('.btn-eliminar');
    eliminar.addEventListener('click', () => {
        eliminarItem(nuevoProducto, precio);
    });
    cantidadItems++;
    updateBadge();

    totalAcomulado += parseFloat(precio);
    updateTotal();
}

function updateBadge() {
    badge.textContent = cantidadItems;
}

function eliminarItem(li, precio) {
    li.remove();
    cantidadItems--;
    totalAcomulado -= parseFloat(precio);
    updateBadge();
    updateTotal();
}

function updateTotal() {
    const total = document.getElementById('total');
    total.textContent = `Total: $${totalAcomulado.toLocaleString('es-CO', {minimumFractionDigits: 0})}`;
}

btnVaciar.addEventListener('click', () => {
    document.querySelectorAll('#lista-carrito li').forEach((li)=> {
        li.remove();
    })
    totalAcomulado = 0;
    cantidadItems = 0;
    updateBadge();
    updateTotal();
    mensajeVacio.style.display = 'block';
});
