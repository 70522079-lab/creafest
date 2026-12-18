document.addEventListener("DOMContentLoaded", () => {
  // 1. Menú hamburguesa móvil
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    // Cierra el menú al hacer clic en un enlace
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // 2. Guarda la actividad al hacer clic en una tarjeta y la preselecciona en el formulario
  document.querySelectorAll(".card[data-actividad]").forEach((card) => {
    card.addEventListener("click", () => {
      sessionStorage.setItem("actividadElegida", card.dataset.actividad);
    });
  });

  const selectActividad = document.getElementById("actividad");
  if (selectActividad) {
    const actividadGuardada = sessionStorage.getItem("actividadElegida");
    if (actividadGuardada) {
      selectActividad.value = actividadGuardada;
      sessionStorage.removeItem("actividadElegida");
    }
  }

  // 3. Mensaje de confirmación al enviar el formulario válido
  const form = document.getElementById("inscripcionForm");
  const mensajeExito = document.getElementById("mensajeExito");

  if (form && mensajeExito) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.hidden = true;
      mensajeExito.hidden = false;
      mensajeExito.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
});