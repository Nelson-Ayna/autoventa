// Variables globales
let vehiculoSeleccionado = {
    nombre: '',
    precio: 0
};

// Función para validar login
function validarLogin() {
    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;
    
    if (usuario === '' || password === '') {
        alert('❌ Por favor, complete todos los campos');
        return;
    }
    
    // Validación simple (puedes cambiarla)
    if (usuario === 'admin' && password === '1234') {
        alert('✅ ¡Bienvenido al sistema!');
        window.location.href = 'panel.html';
    } else {
        alert('❌ Usuario o contraseña incorrectos');
    }
}

// Función para seleccionar vehículo
function seleccionarVehiculo(nombre, precio) {
    vehiculoSeleccionado = { nombre, precio };
    
    // Guardar en localStorage para usar en otras páginas
    localStorage.setItem('vehiculoSeleccionado', JSON.stringify(vehiculoSeleccionado));
    
    alert(`✅ Vehículo seleccionado: ${nombre} - $${precio}`);
    
    // Redirigir a financiamiento
    window.location.href = 'financiamiento.html';
}

// Función para calcular financiamiento
function calcularFinanciamiento() {
    const precio = parseFloat(document.getElementById('precio').value);
    const cuotaInicial = parseFloat(document.getElementById('cuotaInicial').value);
    const numCuotas = parseInt(document.getElementById('numCuotas').value);
    
    // Validaciones
    if (!precio || precio <= 0) {
        alert('❌ Ingrese un precio válido');
        return;
    }
    
    if (cuotaInicial < 0) {
        alert('❌ La cuota inicial no puede ser negativa');
        return;
    }
    
    if (cuotaInicial >= precio) {
        alert('❌ La cuota inicial no puede ser mayor o igual al precio');
        return;
    }
    
    // Cálculos
    const totalFinanciar = precio - cuotaInicial;
    const valorCuota = totalFinanciar / numCuotas;
    
    // Mostrar resultados
    document.getElementById('totalFinanciar').textContent = totalFinanciar.toFixed(2);
    document.getElementById('valorCuota').textContent = valorCuota.toFixed(2);
    document.getElementById('resultado').style.display = 'block';
    
    // Si hay vehículo seleccionado, mostrarlo
    const vehiculoGuardado = localStorage.getItem('vehiculoSeleccionado');
    if (vehiculoGuardado) {
        const vehiculo = JSON.parse(vehiculoGuardado);
        document.getElementById('vehiculoSeleccionado').value = vehiculo.nombre;
    }
}

// Función para reservar fecha
function reservarFecha(fecha, hora) {
    alert(`✅ Prueba de manejo reservada para el ${fecha} a las ${hora}`);
    
    // Preguntar si quiere ver más opciones
    if (confirm('¿Desea ver más fechas disponibles?')) {
        // Aquí podrías mostrar más opciones
        console.log('Mostrar más fechas');
    }
}

// Cargar datos al iniciar página
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si estamos en la página de financiamiento
    if (window.location.pathname.includes('financiamiento.html')) {
        const vehiculoGuardado = localStorage.getItem('vehiculoSeleccionado');
        if (vehiculoGuardado) {
            const vehiculo = JSON.parse(vehiculoGuardado);
            document.getElementById('vehiculoSeleccionado').value = vehiculo.nombre;
            document.getElementById('precio').value = vehiculo.precio;
        }
    }
});

// Función para cerrar sesión
function cerrarSesion() {
    if (confirm('¿Está seguro que desea cerrar sesión?')) {
        localStorage.clear();
        window.location.href = 'index.html';
    }
}