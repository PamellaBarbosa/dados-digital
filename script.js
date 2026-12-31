const EMAIL = "pamellarbbarbosa.tech@gmail.com";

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
document.querySelectorAll("[data-plan]").forEach((link) => {
  link.onclick = () => {
    const plan = link.dataset.plan;
    form.s.value = plan === "Dados" ? "Dados (plano)" : plan;
  };
});
form.onsubmit = (e) => {
  e.preventDefault();
  const subject = encodeURIComponent("Orçamento: " + form.s.value);
  const body = encodeURIComponent(`Nome: ${form.n.value}\nE-mail: ${form.e.value}\n\n${form.m.value}`);
  location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
};
