/* calculator.js — calculadora de compra y venta */
var lastKey = "", lastN = 0, raf;

function calc() {
  var amt = parseFloat(String($("#monto").val()).replace(/,/g, ""));
  var a = _.find(MARKET, { id: $("#activo").val() });
  var $o = $("#out");
  if (!(amt > 0)) { cur = null; $o.html('<p class="empty">Escribe un monto en dólares para ver el costo completo.</p>'); return; }
  var rows, big, cost, bigN, bigF, fc;
  if (mode === "buy") {
    var c = amt * FEE.comision, r = amt * FEE.rampa, net = amt - c - r;
    var got = net / (a.price * (1 + FEE.spread)), sp = net - got * a.price;
    cost = c + r + sp;
    rows = [["Tú pagas", usd(amt)], ["Comisión por operación (" + pct(FEE.comision * 100) + ")", "– " + usd(c)],
      ["Comisión de la rampa en dólares (" + pct(FEE.rampa * 100, 1) + ")", "– " + usd(r)],
      ["Diferencia de precio de compra (" + pct(FEE.spread * 100, 1) + ")", "– " + usd(sp)],
      ["Precio de referencia de " + a.id, usd(a.price)]];
    big = ["Recibes aproximadamente", units(got, a.price) + " " + a.id];
    bigN = got; bigF = function (v) { return units(v, a.price) + " " + a.id; }; fc = [c, r, sp];
  } else {
    var spc = amt * FEE.spread, gross = amt - spc, c2 = gross * FEE.comision, r2 = gross * FEE.rampa, rec = gross - c2 - r2;
    cost = spc + c2 + r2;
    rows = [["Vendes", units(amt / a.price, a.price) + " " + a.id + " (" + usd(amt) + ")"],
      ["Diferencia de precio de venta (" + pct(FEE.spread * 100, 1) + ")", "– " + usd(spc)],
      ["Comisión por operación (" + pct(FEE.comision * 100) + ")", "– " + usd(c2)],
      ["Comisión de la rampa en dólares (" + pct(FEE.rampa * 100, 1) + ")", "– " + usd(r2)],
      ["Precio de referencia de " + a.id, usd(a.price)]];
    big = ["Recibes en dólares", usd(rec)];
    bigN = rec; bigF = usd; fc = [c2, r2, spc];
  }
  $o.html(_.map(rows, function (x) { return '<div class="row"><span>' + x[0] + "</span><b>" + x[1] + "</b></div>"; }).join("") +
    '<div class="big"><small>' + big[0] + "</small><strong>" + big[1] + "</strong></div>" +
    '<p class="total">Entre comisiones y diferencia de precio pagas ' + usd(cost) + " (" + pct((cost / amt) * 100, 1) + " del monto).</p>" + splitBar(amt, cost, fc));
  countUp(bigN, bigF, mode + a.id);
  cur = { amt: amt, a: a, mode: mode, big: bigF(bigN), cost: cost };
}

function setMode(m) {
  mode = m;
  $("#b-buy").attr("aria-pressed", m === "buy"); $("#b-sell").attr("aria-pressed", m === "sell");
  $("#l-monto").text(m === "buy" ? "¿Cuántos dólares quieres gastar?" : "¿Cuántos dólares valen los activos que vendes?");
  calc();
}

// Barra de colores con el reparto del monto
function splitBar(amt, cost, fc) {
  var cs = ["var(--orange)", "#5B6B8C", "#8FA0BF", "#C8D1E0"], nm = ["Lo que conservas", "Comisión", "Rampa", "Diferencia de precio"];
  var vals = [amt - cost].concat(fc);
  return '<div class="split" role="img" aria-label="Reparto del monto">' + _.map(vals, function (v, i) { return '<i style="width:' + (v / amt * 100).toFixed(2) + "%;background:" + cs[i] + '"></i>'; }).join("") +
    '</div><p class="legend">' + _.map(nm, function (n, i) { return '<em style="--c:' + cs[i] + '">' + n + "</em>"; }).join("") + "</p>";
}

// Anima el número del resultado
function countUp(target, fmt, key) {
  var el = $("#out .big strong"), from = key === lastKey ? lastN : 0, t0 = null; lastKey = key; lastN = target;
  cancelAnimationFrame(raf);
  if (RM) { el.text(fmt(target)); return; }
  el.addClass("pop");
  (function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - p, 3); el.text(fmt(from + (target - from) * e)); if (p < 1) raf = requestAnimationFrame(step); })(performance.now());
}

$(function () {
  // Selector de activos
  $("#activo").html(_.map(MARKET, function (a) { return '<option value="' + a.id + '">' + a.name + " (" + a.id + ")</option>"; }).join(""));

  $("#b-buy").on("click", function () { setMode("buy"); });
  $("#b-sell").on("click", function () { setMode("sell"); });
  $("#monto").on("input", calc); $("#activo").on("change", calc);
  $(".chips button").on("click", function () { $("#monto").val($(this).data("v")); calc(); });
  $("#rango").on("input", function () { $("#monto").val(this.value); calc(); });
  // Mantiene el deslizador igual al monto escrito
  $("#monto, .chips button").on("input click", function () { var v = parseFloat(String($("#monto").val()).replace(/,/g, "")); if (v > 0) $("#rango").val(v); });
});
