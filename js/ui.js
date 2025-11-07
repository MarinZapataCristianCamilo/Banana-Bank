// ===== FUNCIONES DE INTERFAZ =====
function mostrarTransacciones() {
  document.getElementById("inicioSesion").classList.add("oculto");
  document.getElementById("registro").classList.add("oculto");
  document.getElementById("perfil").classList.add("oculto");
  document.getElementById("transacciones").classList.remove("oculto");
  actualizarBienvenida();
}

function actualizarBienvenida() {
  const h = document.getElementById("bienvenida");
  if (clienteActual) {
    h.textContent = `Bienvenido(a), ${clienteActual.nombre} ${clienteActual.apellido}`;
  } else {
    h.textContent = "Bienvenido a Banco Dorado";
  }
}

function mostrarMensajeResultado(html) {
  const cont = document.getElementById("resultado");
  cont.innerHTML = html;
}
