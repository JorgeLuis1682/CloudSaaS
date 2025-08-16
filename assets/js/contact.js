document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".contact-form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const namePattern = /^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]{2,}$/;
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

    // Validaciones
    if (!name || !email || !message) {
      showToast("⚠️ Please complete all fields.", "error");
      return;
    }

    if (!namePattern.test(name)) {
      showToast("❌ The name must only contain letters and spaces.", "error");
      return;
    }

    if (!emailPattern.test(email)) {
      showToast("✉️ The email address is not valid.", "error");
      return;
    }

    if (message.length < 5) {
      showToast("📝 The message must be at least 5 characters.", "error");
      return;
    }

    // Notificación de éxito
    showToast("✅ Message sent successfully!", "success");

    // Redirigir después de 1 segundo
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  });

  // Función para mostrar notificaciones
  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 100);
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }
});
