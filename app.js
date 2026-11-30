const WHATSAPP_NUMBER = "529991208936";

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Los enlaces de cada producto llevan al formulario y seleccionan la categoría.
document.querySelectorAll("[data-product]").forEach(link => {
  link.addEventListener("click", () => {
    const product = link.dataset.product;
    const select = document.querySelector("#product");
    const option = [...select.options].find(item => item.text === product);
    if (option) select.value = option.value;
    else if (product === "Producto personalizado") select.value = "Pastel personalizado";
  });
});

const deliveryRadios = document.querySelectorAll('input[name="delivery"]');
const addressLabel = document.querySelector("#addressLabel");
deliveryRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    const needsAddress = radio.value === "Entrega a domicilio" && radio.checked;
    addressLabel.classList.toggle("hidden", !needsAddress);
    document.querySelector("#address").required = needsAddress;
  });
});

document.querySelector("#date").min = new Date().toISOString().split("T")[0];
document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#orderForm").addEventListener("submit", event => {
  event.preventDefault();

  const product = document.querySelector("#product").value;
  const date = document.querySelector("#date").value;
  const flavor = document.querySelector("#flavor").value.trim();
  const design = document.querySelector("#design").value.trim();
  const details = document.querySelector("#details").value.trim();
  const delivery = document.querySelector('input[name="delivery"]:checked')?.value;
  const address = document.querySelector("#address").value.trim();

  if (!product || !delivery) {
    document.querySelector("#formMessage").textContent = "Selecciona un producto y una modalidad de entrega.";
    return;
  }
  if (delivery === "Entrega a domicilio" && !address) {
    document.querySelector("#formMessage").textContent = "Escribe la dirección para la entrega.";
    document.querySelector("#address").focus();
    return;
  }

  const lines = [
    "¡Hola, Delicias Sofía! Quisiera solicitar información para hacer un pedido.",
    "",
    `Producto: ${product}`,
    date ? `Fecha deseada: ${date}` : "",
    flavor ? `Sabor: ${flavor}` : "",
    design ? `Diseño/decoración: ${design}` : "",
    `Modalidad: ${delivery}`,
    address ? `Dirección: ${address}` : "",
    details ? `Detalles adicionales: ${details}` : "",
    "",
    "¿Me podrían confirmar disponibilidad y precio? Gracias."
  ].filter(Boolean);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
  document.querySelector("#formMessage").textContent = "Se preparó tu solicitud en WhatsApp. Recuerda enviarla desde esa aplicación.";
});
