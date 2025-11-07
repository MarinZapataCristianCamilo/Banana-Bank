// ===== PERSISTENCIA =====
const STORAGE_KEY = "banco_dorado_v1";

let clientes = [];
let clienteActual = null;
let intentosFallidos = 0;

function cargarClientesDesdeStorage() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    clientes = raw.map((c) => {
      const cliente = new Cliente(
        c.nombre || "",
        c.apellido || "",
        c.direccion || "",
        c.identificacion || "",
        c.usuario || "",
        c.contrasena || "",
        c.tipoCuenta || (c.cuenta && c.cuenta.tipoCuenta) || "ahorros"
      );
      if (c.cuenta) {
        const tipo = c.cuenta.tipoCuenta || cliente.tipoCuenta;
        const cuentaInst =
          tipo === "corriente"
            ? new CuentaCorriente(c.cuenta.numeroCuenta || Date.now(), c.cuenta.saldo)
            : new CuentaAhorros(c.cuenta.numeroCuenta || Date.now(), c.cuenta.saldo);
        cliente.cuenta = cuentaInst;
      }
      cliente.historial = Array.isArray(c.historial) ? c.historial : [];
      return cliente;
    });
  } catch (e) {
    console.error("Error cargando clientes:", e);
    clientes = [];
  }
}

function guardarClientes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
}

function buscarClientePorUsuario(usuario) {
  return clientes.find((c) => c.usuario === usuario);
}
