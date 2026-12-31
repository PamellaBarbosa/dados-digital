const EMAIL = "pamellarbbarbosa.tech@gmail.com";
// Chave do Web3Forms
const ACCESS_KEY = "9245a509-f72d-4feb-b4be-44c41206d35f";

/* Menu hambúrguer */
const button = document.getElementById("mb");
const menu = document.getElementById("menu");
function toggleMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", open);
}
button.onclick = () => toggleMenu(!menu.classList.contains("open"));
menu.onclick = (e) => {
  if (e.target.closest("a")) toggleMenu(false);
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});

/* Páginas de detalhes */
function route() {
  const id = location.hash.slice(1);
  const target = id && document.getElementById(id);
  const isPage = target && target.classList.contains("page");
  document.querySelectorAll("main > *").forEach((section) => {
    section.hidden = isPage ? section !== target : section.classList.contains("page");
  });
  if (isPage || !target) scrollTo({ top: 0, behavior: "instant" });
  else target.scrollIntoView();
}
addEventListener("hashchange", route);
route();

/* Formulário de orçamento */
const form = document.getElementById("f");
const statusText = document.getElementById("status");
const submit = form.querySelector("button");
let autoText = "";

function defaultText(service) {
  const interest = service === "Quero conversar" ? "em conversar sobre um projeto" : `em: ${service}`;
  return `Olá, Pâmella! Tenho interesse ${interest}. Gostaria de receber um orçamento.`;
}

// Preenche a mensagem sem apagar o que o visitante já escreveu
function fillMessage() {
  if (form.m.value && form.m.value !== autoText) return;
  autoText = defaultText(form.s.value);
  form.m.value = autoText;
}

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    form.s.value = link.dataset.service || "Quero conversar";
    statusText.textContent = "";
    fillMessage();
  });
});
form.s.onchange = fillMessage;
fillMessage();

form.onsubmit = async (e) => {
  e.preventDefault();
  submit.disabled = true;
  statusText.textContent = "Enviando...";
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        botcheck: form.botcheck.checked,
        subject: `Orçamento: ${form.s.value}`,
        name: form.n.value,
        email: form.e.value,
        servico: form.s.value,
        message: form.m.value,
      }),
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== "true") throw new Error(result.message);
    form.reset();
    autoText = "";
    fillMessage();
    statusText.textContent = "Pedido enviado! Em breve entro em contato.";
  } catch (error) {
    console.error(error);
    statusText.textContent = `Não foi possível enviar. Escreva para ${EMAIL}. (Motivo: ${error.message})`;
  }
  submit.disabled = false;
};
