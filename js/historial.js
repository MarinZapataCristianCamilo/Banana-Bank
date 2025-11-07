// HISTORIAL DE TRANSACCIONES (historial.js)

function registrarMovimiento(cliente, tipo, monto, destinatario = null) {
  if (!cliente) return;
  if (!cliente.historial) cliente.historial = [];

  const fecha = new Date().toLocaleString();
  const saldoActual = cliente.cuenta && typeof cliente.cuenta.saldo === "number"
    ? cliente.cuenta.saldo
    : null;

  const registro = {
    tipo,
    monto: Number(monto),
    destinatario: destinatario || null,
    fecha,
    saldo: saldoActual
  };

  cliente.historial.push(registro);
  actualizarLocalStorage(cliente);
}

/**
 * mostrarHistorial(cliente)
 * - renderiza tabla en #resultado (usa saldo incluido en cada registro)
 */
function mostrarHistorial(cliente) {
  const contenedor = document.getElementById("resultado");
  if (!cliente || !cliente.historial || cliente.historial.length === 0) {
    contenedor.innerHTML = `
      <p>No hay movimientos registrados.</p>
      <button id="btnVolver">⬅ Volver</button>
    `;
    const btnVolver = document.getElementById("btnVolver");
    if (btnVolver) btnVolver.addEventListener("click", volverMenu);
    return;
  }

  // clonamos y ordenamos por fecha descendente (último primero)
  const historialOrdenado = [...cliente.historial].reverse();

  let html = `
    <h3>Historial de Movimientos</h3>
    <table class="tabla-historial">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Tipo</th>
          <th>Monto</th>
          <th>Destinatario</th>
          <th>Saldo Final</th>
        </tr>
      </thead>
      <tbody>
  `;

  historialOrdenado.forEach(mov => {
    const montoText = mov.monto !== null && mov.monto !== undefined
      ? `$${Number(mov.monto).toLocaleString()}`
      : "-";
    const saldoText = mov.saldo !== null && mov.saldo !== undefined
      ? `$${Number(mov.saldo).toLocaleString()}`
      : "-";

    html += `
      <tr>
        <td>${mov.fecha}</td>
        <td>${mov.tipo}</td>
        <td>${montoText}</td>
        <td>${mov.destinatario || "-"}</td>
        <td>${saldoText}</td>
      </tr>
    `;
  });

  html += `
      </tbody>
    </table>
    <button id="btnVolver">⬅ Volver</button>
  `;

  contenedor.innerHTML = html;

  // Evento para volver al menú principal
  const btnVolver = document.getElementById("btnVolver");
  if (btnVolver) btnVolver.addEventListener("click", volverMenu);
}

function volverMenu() {
  const contenedor = document.getElementById("resultado");
  contenedor.innerHTML = `<p>Selecciona una operación para continuar.</p>`;
}

/**
 * actualizarLocalStorage(cliente)
 * - Reemplaza el objeto cliente dentro del array guardado
 */
function actualizarLocalStorage(cliente) {
  try {
    const clientes = JSON.parse(localStorage.getItem("banco_dorado_v1")) || [];
    const i = clientes.findIndex(c => c.usuario === cliente.usuario);
    if (i !== -1) {
      clientes[i] = cliente;
      localStorage.setItem("banco_dorado_v1", JSON.stringify(clientes));
    }
  } catch (e) {
    console.error("Error actualizando localStorage del historial:", e);
  }
}
