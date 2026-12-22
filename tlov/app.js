const $ = id => document.getElementById(id);
const rub = n => n.toLocaleString("ru-RU") + " ₽";
function calc() {
  const o = $("fish").selectedOptions[0], min = +o.dataset.min, q = Math.floor(+$("qty").value || 0);
  const ok = q >= min;
  $("sum").textContent = ok ? rub(q * +o.value) : "—";
  $("hint").textContent = ok ? "Цена молоди по каталогу. Итог с доставкой уточним по заявке."
    : "Минимальная партия: " + min.toLocaleString("ru-RU") + " особей.";
  return ok ? `${o.text.split(",")[0]}, ${q} особей, ориентировочно ${rub(q * +o.value)}` : "";
}
$("calc").addEventListener("input", calc);
$("take").addEventListener("click", () => { const t = calc(); if (t) $("lead").need.value = t; });
$("lead").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  location.href = "mailto:info@tlovrr.ru?subject=" + encodeURIComponent("Заявка с сайта") +
    "&body=" + encodeURIComponent(`${f.who.value}\n${f.contact.value}\n\n${f.need.value}`);
});
calc();
