// ===== BANANA-BANK - LÓGICA PRINCIPAL =====
document.addEventListener("DOMContentLoaded", () => {
  cargarClientesDesdeStorage();

  // === Captura de formularios ===
  const formRegistro = document.getElementById("formRegistro");
  const formLogin = document.getElementById("formLogin");

  // === Captura de campos del formulario de registro ===
  const nombreInput = document.getElementById("nombre");
  const apellidoInput = document.getElementById("apellido");
  const direccionInput = document.getElementById("direccion");
  const identificacionInput = document.getElementById("identificacion");
  const usuarioNuevoInput = document.getElementById("usuarioNuevo");
  const contrasenaNuevaInput = document.getElementById("contrasenaNueva");
  const tipoCuentaSelect = document.getElementById("tipoCuenta");

  // === Mostrar formulario de registro ===
  document.getElementById("mostrarRegistro").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("inicioSesion").classList.add("oculto");
    document.getElementById("registro").classList.remove("oculto");
  });

  // === Volver al login ===
  document.getElementById("volverLogin").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("registro").classList.add("oculto");
    document.getElementById("inicioSesion").classList.remove("oculto");
  });

  // === Registro ===
  formRegistro.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nombreInput.value.trim();
    const apellido = apellidoInput.value.trim();
    const direccion = direccionInput.value.trim();
    const identificacion = identificacionInput.value.trim();
    const usuarioNuevo = usuarioNuevoInput.value.trim();
    const contrasenaNueva = contrasenaNuevaInput.value;
    const tipoCuenta = tipoCuentaSelect.value;

    if (!nombre || !apellido || !usuarioNuevo || !contrasenaNueva) {
      alert("Por favor, completa todos los campos requeridos.");
      return;
    }

    if (buscarClientePorUsuario(usuarioNuevo)) {
      alert("❌ El usuario ya existe. Intente con otro nombre de usuario.");
      return;
    }

    const nuevoCliente = new Cliente(
      nombre,
      apellido,
      direccion,
      identificacion,
      usuarioNuevo,
      contrasenaNueva,
      tipoCuenta
    );

    clientes.push(nuevoCliente);
    guardarClientes();

    alert("✅ Registro exitoso. Tienes $50,000 de saldo inicial.");
    formRegistro.reset();
    document.getElementById("registro").classList.add("oculto");
    document.getElementById("inicioSesion").classList.remove("oculto");
  });

  // === Login ===
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("usuario").value.trim();
    const pass = document.getElementById("contrasena").value;

    const cliente = clientes.find(
      (c) => c.usuario === user && c.contrasena === pass
    );

    if (cliente) {
      clienteActual = cliente;
      intentosFallidos = 0;
      mostrarTransacciones();
    } else {
      intentosFallidos++;
      alert(`❌ Usuario o contraseña incorrectos. Intento ${intentosFallidos}/3`);
      if (intentosFallidos >= 3) {
        alert("Demasiados intentos. Volviendo al inicio.");
        location.reload();
      }
    }

    formLogin.reset();
  });

  // === Botones de operaciones ===
  btnDepositar.addEventListener("click", () => {
    const monto = Number(prompt("Monto a depositar:"));
    if (monto > 0) {
      clienteActual.cuenta.realizarDeposito(monto);
      registrarMovimiento(clienteActual, "Depósito", monto);
      guardarClientes();
      mostrarMensajeResultado(`<p>Depósito de $${monto.toLocaleString()} realizado.</p>`);
    }
  });

  btnRetirar.addEventListener("click", () => {
    const monto = Number(prompt("Monto a retirar:"));
    if (clienteActual.cuenta.realizarRetiro(monto)) {
      registrarMovimiento(clienteActual, "Retiro", monto);
      guardarClientes();
      mostrarMensajeResultado(`<p>Retiro de $${monto.toLocaleString()} realizado.</p>`);
    } else {
      alert("Fondos insuficientes.");
    }
  });

  btnTransferir.addEventListener("click", () => {
    const destinoUser = prompt("Usuario destino:");
    const monto = Number(prompt("Monto a transferir:"));
    const destino = buscarClientePorUsuario(destinoUser);
    if (!destino) {
      alert("Usuario destino no encontrado.");
      return;
    }

    if (clienteActual.cuenta.realizarRetiro(monto)) {
      destino.cuenta.realizarDeposito(monto);
      registrarMovimiento(clienteActual, "Transferencia enviada", monto, destino.usuario);
      registrarMovimiento(destino, "Transferencia recibida", monto, clienteActual.usuario);
      guardarClientes();
      mostrarMensajeResultado(`<p>Transferencia de $${monto.toLocaleString()} enviada a ${destino.usuario}.</p>`);
    } else {
      alert("Fondos insuficientes o límite de sobregiro excedido.");
    }
  });

  btnConsultarSaldo.addEventListener("click", () => {
    mostrarMensajeResultado(`<h3>Saldo actual</h3><p>$${clienteActual.cuenta.saldo.toLocaleString()}</p>`);
  });

  btnHistorial.addEventListener("click", () => mostrarHistorial(clienteActual));

  btnSalir.addEventListener("click", () => {
    clienteActual = null;
    document.getElementById("transacciones").classList.add("oculto");
    document.getElementById("inicioSesion").classList.remove("oculto");
  });
});
