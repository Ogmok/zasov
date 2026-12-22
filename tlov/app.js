const $ = id => document.getElementById(id);
const num = n => n.toLocaleString("ru-RU");
const picked = () => document.querySelector("input[name=fish]:checked");
function calc() {
  const f = picked(), min = +f.dataset.min, q = Math.floor(+$("qty").value || 0);
  const ok = q >= Math.max(min, 1), total = num(q * +f.dataset.price) + " ₽";
  $("sum").textContent = ok ? total : "—";
  $("hint").textContent = ok ? "Цена молоди по каталогу. Итог с доставкой уточним по заявке."
    : "Минимальная партия: " + num(min) + " особей.";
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
const params = new URLSearchParams(location.search);
const fish = document.querySelector(`input[name=fish][value="${CSS.escape(params.get("fish") || "")}"]`);
if (fish) fish.checked = true;
if (params.get("need")) $("lead").need.value = params.get("need");
calc();
