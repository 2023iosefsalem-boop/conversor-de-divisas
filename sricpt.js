// Tasas de referencia tomando el Dólar Estadounidense (USD) como base = 1
const tasasReferenciaUSD = {
    USD: 1,
    ARS: 1050.00,
    EUR: 0.92,
    BRL: 5.80
};

// Referencias del DOM
const inputMonto = document.getElementById('monto');
const selectBase = document.getElementById('moneda-base');
const selectDestino = document.getElementById('moneda-destino');
const btnInvertir = document.getElementById('btn-invertir');
const btnConvertir = document.getElementById('btn-convertir');
const mensajeError = document.getElementById('mensaje-error');
const textoResultado = document.getElementById('texto-resultado');
const detalleTasa = document.getElementById('detalle-tasa');

// Función principal siguiendo el flujo de decisión del sketch
function ejecutarConversion() {
    const valorIngresado = parseFloat(inputMonto.value);

    // 1. Validar ingreso (Decisión: ¿Validar Ingreso?)
    if (isNaN(valorIngresado) || valorIngresado <= 0) {
        mensajeError.textContent = '⚠️ Por favor, ingresá un monto numérico mayor a 0.';
        textoResultado.textContent = '---';
        detalleTasa.textContent = 'Esperando un monto válido...';
        inputMonto.focus();
        return; // Vuelve a pedir monto sin calcular
    }

    // Limpiar error si la validación pasó (Rama: Yes)
    mensajeError.textContent = '';

    const monedaBase = selectBase.value;
    const monedaDestino = selectDestino.value;

    // 2. Calcular conversión (Convertir primero a USD y luego a moneda destino)
    const montoEnUSD = valorIngresado / tasasReferenciaUSD[monedaBase];
    const resultadoFinal = montoEnUSD * tasasReferenciaUSD[monedaDestino];
    const tasaDirecta = tasasReferenciaUSD[monedaDestino] / tasasReferenciaUSD[monedaBase];

    // 3. Mostrar resultado formateado
    const formateador = new Intl.NumberFormat('es-AR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    textoResultado.textContent = `${formateador.format(resultadoFinal)} ${monedaDestino}`;
    detalleTasa.textContent = `1 ${monedaBase} = ${tasaDirecta.toFixed(4)} ${monedaDestino}`;
}

// Invertir monedas seleccionadas
btnInvertir.addEventListener('click', () => {
    const temp = selectBase.value;
    selectBase.value = selectDestino.value;
    selectDestino.value = temp;

    if (inputMonto.value !== '') {
        ejecutarConversion();
    }
});

// Eventos de disparo
btnConvertir.addEventListener('click', ejecutarConversion);

inputMonto.addEventListener('keypress', (evento) => {
    if (evento.key === 'Enter') {
        evento.preventDefault();
        ejecutarConversion();
    }
});
