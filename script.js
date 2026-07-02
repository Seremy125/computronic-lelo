/* ============================================================
   CONFIGURACIÓN CENTRAL DEL SITIO
   Edita este bloque para actualizar el negocio, WhatsApp o redes.
   El número debe incluir código de país y no llevar + ni espacios.
   ============================================================ */
const SITE_CONFIG = {
  businessName: "Computronic Lelo",
  whatsapp: {
    number: "51969252343",
    displayNumber: "969 252 343",
    message:
      "Hola, vengo de la página web de Computronic Lelo. Quisiera consultar por un servicio técnico o digital.",
  },
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
};

const whatsappURL = `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${encodeURIComponent(
  SITE_CONFIG.whatsapp.message
)}`;

// Aplica el enlace configurado a todos los accesos de WhatsApp.
document.querySelectorAll(".js-whatsapp").forEach((link) => {
  link.href = whatsappURL;
});

document.querySelectorAll(".js-whatsapp-number").forEach((element) => {
  element.textContent = SITE_CONFIG.whatsapp.displayNumber;
});

// Selector interactivo del diagnóstico destacado.
const diagnosticCases = {
  slow: {
    title: "Mi laptop está lenta",
    text: "Una laptop puede ponerse lenta por falta de mantenimiento, exceso de programas, disco duro antiguo, poca memoria RAM, temperatura elevada o un sistema mal optimizado. Revisamos el estado del equipo y te orientamos sobre la mejor solución antes de hacer cambios innecesarios.",
    button: "Consultar por laptop lenta",
    message: "Hola, vengo de la web de Computronic Lelo. Mi laptop está lenta y quiero una orientación.",
  },
  system: {
    title: "Necesito instalar sistema operativo",
    text: "Te ayudamos a elegir el sistema que mejor le conviene a tu laptop o PC según sus características. Instalamos Windows, macOS compatible, Linux, ChromeOS Flex y sistemas ligeros cuando el equipo necesita mejor rendimiento.",
    button: "Consultar instalación de sistema",
    message: "Hola, vengo de la web de Computronic Lelo. Quiero consultar por instalación de sistema operativo.",
  },
  sell: {
    title: "Quiero vender mi laptop",
    text: "Podemos revisar el estado de tu laptop, orientarte con un valor aproximado y decirte qué mejoras podrían ayudarte a venderla mejor. También podemos prepararla con limpieza, sistema, programas básicos y presentación lista para entrega.",
    button: "Preparar laptop para venta",
    message: "Hola, vengo de la web de Computronic Lelo. Quiero preparar o evaluar mi laptop para venderla.",
  },
  programs: {
    title: "Necesito programas",
    text: "Si tienes una laptop nueva o recién formateada, instalamos programas esenciales para estudio, trabajo y uso diario. Te orientamos según tu sistema operativo y necesidad: Office, PDF, navegadores, drivers, utilitarios y aplicaciones compatibles. Si una aplicación instalada por nosotros presenta problemas, te damos soporte dentro de la garantía del servicio.",
    button: "Consultar instalación de programas",
    message: "Hola, vengo de la web de Computronic Lelo. Quiero consultar por instalación de programas.",
  },
};

const diagnosticOptions = document.querySelectorAll(".diagnostic-option");
const diagnosticResult = document.querySelector(".diagnostic-result");
const diagnosticTitle = document.querySelector("#diagnostic-title");
const diagnosticText = document.querySelector("#diagnostic-text");
const diagnosticLink = document.querySelector("#diagnostic-link");

diagnosticOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const selectedCase = diagnosticCases[option.dataset.case];
    if (!selectedCase || option.classList.contains("active")) return;

    diagnosticOptions.forEach((item) => {
      const isActive = item === option;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    diagnosticResult.classList.add("changing");
    window.setTimeout(() => {
      diagnosticTitle.textContent = selectedCase.title;
      diagnosticText.textContent = selectedCase.text;
      diagnosticLink.textContent = selectedCase.button;
      diagnosticLink.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">↗</span>');
      diagnosticLink.href = `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${encodeURIComponent(selectedCase.message)}`;
      diagnosticResult.classList.remove("changing");
    }, 180);
  });
});

// Menú móvil accesible.
const menuButton = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");

function closeMenu() {
  menuButton.classList.remove("active");
  navPanel.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menú");
}

menuButton.addEventListener("click", () => {
  const isOpen = navPanel.classList.toggle("open");
  menuButton.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Restablece el menú si la pantalla cambia de celular a escritorio.
window.addEventListener("resize", () => {
  if (window.innerWidth > 860 && navPanel.classList.contains("open")) closeMenu();
});

// Fondo del encabezado al desplazarse.
const header = document.querySelector(".site-header");
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 24);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Aparición suave de elementos al entrar en pantalla.
const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
}

// Resalta la sección visible en el menú superior.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -52%", threshold: 0 }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

// Año automático en el pie de página.
document.querySelector("#current-year").textContent = new Date().getFullYear();
