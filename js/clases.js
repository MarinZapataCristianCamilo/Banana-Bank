// ===== CLASES =====

// Clase base: Cuenta
class Cuenta {
  constructor(numeroCuenta, saldo = 50000, tipoCuenta = "ahorros") {
    this.numeroCuenta = String(numeroCuenta);
    this.saldo = Number(saldo);
    this.tipoCuenta = tipoCuenta;
  }

  consultarSaldo() {
    return this.saldo;
  }

  realizarDeposito(monto) {
    const num = Number(monto);
    if (isNaN(num) || num <= 0) return false;
    this.saldo += num;
    return true;
  }

  realizarRetiro(monto) {
    const num = Number(monto);
    if (isNaN(num) || num <= 0) return false;
    if (num <= this.saldo) {
      this.saldo -= num;
      return true;
    }
    return false;
  }
}

// Clase hija: Cuenta Ahorros
class CuentaAhorros extends Cuenta {
  constructor(numeroCuenta, saldo = 50000) {
    super(numeroCuenta, saldo, "ahorros");
  }

  realizarRetiro(monto) {
    const num = Number(monto);
    if (num <= this.saldo) {
      this.saldo -= num;
      return true;
    }
    return false;
  }
}

// Clase hija: Cuenta Corriente
class CuentaCorriente extends Cuenta {
  constructor(numeroCuenta, saldo = 50000) {
    super(numeroCuenta, saldo, "corriente");
    this.limiteSobregiro = 500000;
  }

  realizarRetiro(monto) {
    const num = Number(monto);
    if (num <= this.saldo + this.limiteSobregiro) {
      this.saldo -= num;
      return true;
    }
    return false;
  }
}

// Clase Cliente
class Cliente {
  constructor(nombre, apellido, direccion, identificacion, usuario, contrasena, tipoCuenta) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.direccion = direccion;
    this.identificacion = identificacion;
    this.usuario = usuario;
    this.contrasena = contrasena;
    this.tipoCuenta = tipoCuenta;
    const numeroCuenta = Date.now().toString();
    this.cuenta =
      tipoCuenta === "ahorros"
        ? new CuentaAhorros(numeroCuenta)
        : new CuentaCorriente(numeroCuenta);
    this.historial = [];
  }
}
