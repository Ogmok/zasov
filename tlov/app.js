const $ = id => document.getElementById(id);
const num = n => n.toLocaleString("ru-RU");
const picked = () => document.querySelector("input[name=fish]:checked");
function calc() {
  const f = picked(), min = +f.dataset.min, q = Math.floor(+$("qty").value || 0);
  const ok = q >= Math.max(min, 1), total = num(q * +f.dataset.price) + " ₽";
  $("sum").textContent = ok ? total : "—";
  $("hint").textContent = ok ? "Цена молоди по каталогу. Итог с доставкой уточним по заявке."
    : "Минимальная партия: " + num(min) + " особей.";
  document.querySelectorAll("[data-q]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.q === q));
  return ok ? `${f.dataset.name}, ${num(q)} особей, ориентировочно ${total}` : "";
}
$("calc").addEventListener("input", e => {
  if (e.target.id === "range") $("qty").value = e.target.value;
  if (e.target.id === "qty") $("range").value = e.target.value;
  calc();
});
$("take").addEventListener("click", () => { const t = calc(); if (t) $("lead").need.value = t; });
$("lead").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  location.href = "mailto:info@tlovrr.ru?subject=" + encodeURIComponent("Заявка с сайта") +
    "&body=" + encodeURIComponent(`${f.who.value}\n${f.contact.value}\n\n${f.need.value}`);
});
function setNeed(text) {
  $("lead").need.value = text;
  document.querySelectorAll("#lead [data-need]").forEach(b => b.setAttribute("aria-pressed", b.dataset.need === text));
}
document.querySelectorAll("[data-q]").forEach(b => b.addEventListener("click", () => {
  $("qty").value = $("range").value = b.dataset.q;
  calc();
}));
document.querySelectorAll("[data-need]").forEach(b => b.addEventListener("click", () => setNeed(b.dataset.need)));
$("copy").addEventListener("click", async () => {
  const f = $("lead");
  if (!f.reportValidity()) return;
  try {
    await navigator.clipboard.writeText(`${f.who.value}\n${f.contact.value}\n\n${f.need.value}`);
    $("status").textContent = "Текст скопирован. Отправьте его на info@tlovrr.ru.";
  } catch {
    $("status").textContent = "Не получилось скопировать. Позвоните нам: +7 (86141) 5-12-34.";
  }
});
const params = new URLSearchParams(location.search);
const fish = document.querySelector(`input[name=fish][value="${CSS.escape(params.get("fish") || "")}"]`);
if (fish) fish.checked = true;
if (params.get("need")) $("lead").need.value = params.get("need");
calc();
