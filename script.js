const form = document.getElementById('form-multiplicar');
const numeroA = document.getElementById('numeroA');
const numeroB = document.getElementById('numeroB');
const mensaje = document.getElementById('mensaje');
const resultadoSection = document.getElementById('resultadoSection');
const resultado = document.getElementById('resultado');

function mostrarMensaje(texto, tipo = 'info') {
	mensaje.textContent = texto;
	mensaje.classList.remove('hidden', 'error');
	if (tipo === 'error') mensaje.classList.add('error');
}

function limpiarMensaje() {
	mensaje.textContent = '';
	mensaje.classList.add('hidden');
	mensaje.classList.remove('error');
}

function validarNumero(valor) {
	if (valor === '' || valor === null) return { ok: false, razon: 'Campo vacío' };
	const num = Number(valor);
	if (Number.isNaN(num)) return { ok: false, razon: 'No es un número válido' };
	if (!Number.isFinite(num)) return { ok: false, razon: 'Número no finito' };
	return { ok: true, valor: num };
}

form.addEventListener('submit', (e) => {
	e.preventDefault();
	limpiarMensaje();

	const vA = validarNumero(numeroA.value.trim());
	const vB = validarNumero(numeroB.value.trim());

	if (!vA.ok) {
		mostrarMensaje('Error en Número A: ' + vA.razon, 'error');
		numeroA.focus();
		return;
	}
	if (!vB.ok) {
		mostrarMensaje('Error en Número B: ' + vB.razon, 'error');
		numeroB.focus();
		return;
	}

	const producto = vA.valor * vB.valor;
	resultado.textContent = Number.isInteger(producto) ? producto.toString() : producto.toPrecision(12).replace(/0+$/,'').replace(/\.$/,'');
	resultadoSection.classList.remove('hidden');
	mostrarMensaje('Cálculo realizado correctamente');
});

form.addEventListener('reset', () => {
	setTimeout(() => { // esperar a que el reset limpie
		limpiarMensaje();
		resultado.textContent = '—';
		resultadoSection.classList.add('hidden');
		numeroA.focus();
	}, 0);
});

window.addEventListener('DOMContentLoaded', () => numeroA.focus());
