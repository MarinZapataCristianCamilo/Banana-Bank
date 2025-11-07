// ===== PERFIL (modificación de datos personales) =====
document.addEventListener("DOMContentLoaded", () => {
  const btnPerfil = document.getElementById("btnPerfil");
  const formPerfil = document.getElementById("formPerfil");
  const btnVolverPerfil = document.getElementById("volverTransacciones");

  if (btnPerfil) {
    btnPerfil.addEventListener("click", () => {
      if (!clienteActual) return alert("No hay usuario autenticado.");
      document.getElementById("perfilNombre").value = clienteActual.nombre;
      document.getElementById("perfilApellido").value = clienteActual.apellido;
      document.getElementById("perfilDireccion").value = clienteActual.direccion;
      document.getElementById("perfilContrasena").value = clienteActual.contrasena;
      document.getElementById("transacciones").classList.add("oculto");
      document.getElementById("perfil").classList.remove("oculto");
    });
  }

  if (formPerfil) {
    formPerfil.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!clienteActual) return alert("No hay usuario autenticado.");
      clienteActual.nombre = document.getElementById("perfilNombre").value.trim();
      clienteActual.apellido = document.getElementById("perfilApellido").value.trim();
      clienteActual.direccion = document.getElementById("perfilDireccion").value.trim();
      clienteActual.contrasena = document.getElementById("perfilContrasena").value.trim();
      guardarClientes();
      alert("Datos actualizados correctamente.");
      document.getElementById("perfil").classList.add("oculto");
      document.getElementById("transacciones").classList.remove("oculto");
      actualizarBienvenida();
    });
  }

  if (btnVolverPerfil) {
    btnVolverPerfil.addEventListener("click", () => {
      document.getElementById("perfil").classList.add("oculto");
      document.getElementById("transacciones").classList.remove("oculto");
    });
  }
});
