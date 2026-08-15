    const CONTRASENA_CORRECTA = "1314jesus";

    function validarContrasena() {
      const input = document.getElementById("passwordInput").value;
      const mensaje = document.getElementById("mensajeResultado");

      if (input === CONTRASENA_CORRECTA) {
        mensaje.textContent = "¡Contraseña correcta!";
        mensaje.className = "mensaje correcto";
      } else {
        mensaje.textContent = "Contraseña incorrecta. Intente de nuevo.";
        mensaje.className = "mensaje incorrecto";
      }
    }