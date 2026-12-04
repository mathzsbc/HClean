// Atualize somente este campo quando o número oficial de WhatsApp estiver confirmado.
// Informe DDI + DDD + número, sem espaços, parênteses, traços ou o sinal +.
const HCLEAN_CONFIG = {
  whatsappPhone: "5519998948854",
};

const whatsappMessage = "Olá! Encontrei a HClean pelo site e gostaria de solicitar um orçamento.";
const toast = document.querySelector("#contact-toast");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.hidden = true;
  }, 5000);
}

document.querySelectorAll("[data-whatsapp]").forEach((button) => {
  button.addEventListener("click", (event) => {
    const phone = HCLEAN_CONFIG.whatsappPhone.replace(/\D/g, "");
    if (!phone) {
      showToast("O WhatsApp oficial da HClean ainda não foi configurado. Em breve você poderá falar com a gente por aqui.");
      return;
    }

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;
    if (button instanceof HTMLAnchorElement) event.preventDefault();
    window.open(url, "_blank", "noopener,noreferrer");
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
