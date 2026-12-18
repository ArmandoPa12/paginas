document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('compraModal');
    const btnCerrar = document.getElementById('btnCerrarModal');
    const formCompra = document.getElementById('formCompra');
    const btnConfirmar = document.getElementById('btnConfirmarCompra');
    const snack = document.getElementById('snackCompra');
    const snackMensaje = document.getElementById('snackMensaje');

    // Si en esta página no está el modal, no hacemos nada (evita el error)
    if (!modal || !btnCerrar || !formCompra) return;

    let juegoActual = '';

    document.querySelectorAll('.btn-abrir-compra').forEach((boton) => {
        boton.addEventListener('click', () => {
            juegoActual = boton.dataset.titulo;
            document.getElementById('modalJuegoTitulo').textContent = juegoActual;
            document.getElementById('modalJuegoPrecio').textContent = boton.dataset.precio;
            document.getElementById('modalJuegoPlataforma').textContent = boton.dataset.plataforma;
            document.getElementById('modalJuegoImg').src = boton.dataset.imagen;
            btnConfirmar.textContent = `Pagar ${boton.dataset.precio}`;
            btnConfirmar.disabled = false;

            modal.classList.remove('d-none');
            modal.classList.add('d-flex');
        });
    });

    function cerrarModal() {
        modal.classList.add('d-none');
        modal.classList.remove('d-flex');
    }

    btnCerrar.addEventListener('click', cerrarModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) cerrarModal();
    });

    formCompra.addEventListener('submit', (e) => {
        e.preventDefault();
        const correo = document.getElementById('correoEntrega').value;

        btnConfirmar.disabled = true;
        btnConfirmar.textContent = 'Procesando...';

        setTimeout(() => {
            cerrarModal();
            formCompra.reset();

            snackMensaje.textContent = `¡Compraste "${juegoActual}"! Enviamos la clave a ${correo}.`;
            snack.classList.remove('d-none');

            setTimeout(() => {
                snack.classList.add('d-none');
            }, 4000);
        }, 800);
    });
});