/* checkout.js — métodos de pago y ventana de pago (SIMULACIÓN: no mueve dinero) */
var ckState = { step: 1, m: null };

function dots() { return '<div class="dots">' + _.map([1, 2, 3], function (n) { return '<i class="' + (n <= ckState.step ? "on" : "") + '"></i>'; }).join("") + "</div>"; }

function sum() { var c = cur; return '<div class="row"><span>' + (c.mode === "buy" ? "Compras" : "Vendes") + "</span><b>" + c.a.name + '</b></div><div class="row"><span>Monto</span><b>' + usd(c.amt) + '</b></div><div class="row"><span>Comisiones y diferencia</span><b>' + usd(c.cost) + '</b></div><div class="row"><span>' + (c.mode === "buy" ? "Recibes aprox." : "Recibes") + "</span><b>" + c.big + "</b></div>"; }

// Valida los datos del método elegido; devuelve el mensaje de error o ""
function valid(m) {
  var v = function (i) { return $.trim($("#f" + i).val() || ""); }, d = function (i) { return v(i).replace(/\D/g, ""); };
  if (m.f === "tel") return /^\d{7,8}$/.test(d(1)) ? "" : "Escribe un número de celular de 7 u 8 dígitos.";
  if (m.f === "mail") return /^\S+@\S+\.\S+$/.test(v(1)) ? "" : "Escribe un correo válido.";
  if (m.f === "acct") return d(2).length >= 6 && d(2).length <= 20 ? "" : "El número de cuenta debe tener entre 6 y 20 dígitos.";
  if (d(1).length !== 16) return "El número de tarjeta tiene 16 dígitos.";
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v(2))) return "Escribe el vencimiento como MM/AA.";
  if (!/^\d{3,4}$/.test(v(3))) return "El CVV tiene 3 o 4 dígitos.";
  return v(4).length >= 3 ? "" : "Escribe el nombre que aparece en la tarjeta.";
}

// Dibuja la pantalla actual de la ventana (pasos 1 a 5)
function renderCk() {
  var $b = $("#ckb"), buy = cur.mode === "buy", m = _.find(PAY, { id: ckState.m });
  if (ckState.step === 1) {
    $("#ckt").text(buy ? "Elige cómo pagar" : "Elige dónde recibir tus dólares");
    $b.html(dots() + sum() + '<div style="height:14px"></div>' + _.map(_.filter(PAY, function (p) { return _.includes(p.modes, cur.mode); }), function (p) {
      return PayOption(p);
    }).join(""));
  } else if (ckState.step === 2) {
    $("#ckt").text(m.n);
    var I = function (id, ph, im) { return '<input id="' + id + '" type="text" inputmode="' + (im || "numeric") + '" placeholder="' + ph + '" autocomplete="off">'; };
    var F = {
      tel: '<label for="f1">Número de celular</label>' + I("f1", "6000-0000"),
      mail: '<label for="f1">Correo de tu cuenta Zinli</label>' + I("f1", "correo@ejemplo.com", "email"),
      card: '<label for="f1">Número de tarjeta</label>' + I("f1", "0000 0000 0000 0000") + '<div class="two" style="margin-top:12px"><div><label for="f2">Vence</label>' + I("f2", "MM/AA") + '</div><div><label for="f3">CVV</label>' + I("f3", "123") + '</div></div><label for="f4" style="margin-top:12px">Nombre en la tarjeta</label>' + I("f4", "Como aparece en la tarjeta", "text"),
      acct: '<label for="f1">Banco</label><select id="f1">' + _.map(["Banco General", "Banistmo", "Banco Nacional de Panamá", "BAC Credomatic", "Global Bank", "Multibank", "Caja de Ahorros", "Banesco"], function (b) { return "<option>" + b + "</option>"; }).join("") + '</select><label for="f2" style="margin-top:12px">Número de cuenta</label>' + I("f2", "Solo números")
    };
    $b.html(dots() + '<div class="field">' + F[m.f] + '<p class="err" id="err" role="alert"></p></div><button class="btn" type="button" id="nx">Continuar</button><button class="btn ghost" type="button" id="bk">Atrás</button><p class="note">Esta es una simulación: usa datos de prueba y no escribas información real.</p>');
    $("#f1").trigger("focus");
  } else if (ckState.step === 3) {
    $("#ckt").text("Revisa y confirma");
    $b.html(dots() + sum() + '<div class="row"><span>' + (buy ? "Pagas con" : "Recibes en") + "</span><b>" + m.n + '</b></div><button class="btn" type="button" id="go" style="margin-top:14px">' + (buy ? "Pagar " + usd(cur.amt) : "Confirmar venta") + '</button><button class="btn ghost" type="button" id="bk">Atrás</button>');
  } else if (ckState.step === 4) {
    $("#ckt").text("Procesando");
    $b.html('<div class="spin" role="status" aria-label="Procesando"></div><p style="text-align:center;margin:0 0 20px">Procesando tu ' + (buy ? "pago" : "operación") + "…</p>");
  } else {
    var ref = "EX-" + Math.random().toString(36).slice(2, 10).toUpperCase();
    $("#ckt").text("Operación completada");
    $b.html('<div class="ok"><div class="tick" aria-hidden="true">✓</div><h3 style="font-size:24px;margin-bottom:6px">' + (buy ? "¡Compra realizada!" : "¡Venta realizada!") + '</h3><p style="color:var(--muted);margin:0 0 14px">' + (buy ? "Recibirás aproximadamente " : "Recibirás ") + '<b style="color:var(--ink)">' + cur.big + "</b>" + (m.t === "Al instante" ? " ahora mismo." : " en " + m.t.toLowerCase() + ".") + '</p><div class="row"><span>Referencia</span><b>' + ref + '</b></div><div class="row"><span>Método</span><b>' + m.n + '</b></div><button class="btn" type="button" id="fin" style="margin-top:14px">Listo</button><p class="note">Simulación: no se movió dinero ni se compró ningún activo.</p></div>');
    if (!RM) for (var i = 0; i < 28; i++) $('<i class="cf"></i>').css({ left: Math.random() * 100 + "%", background: _.sample(["#F39A4A", "#1D7549", "#3b66c4", "#C8D1E0"]), animationDelay: Math.random() * 0.5 + "s" }).appendTo(".ok");
  }
}

$(function () {
  var dlg = document.getElementById("ck");

  // Tarjetas informativas de métodos de pago
  $("#pays").html(_.map(PAY, PayCard).join(""));

  // Texto del botón principal según compra o venta
  $("#b-buy,#b-sell").on("click", function () { $("#seguir").text(mode === "buy" ? "Continuar con la compra" : "Continuar con la venta"); });

  $("#seguir").on("click", function () { if (!cur) { $("#monto").trigger("focus"); return; } ckState = { step: 1, m: null }; renderCk(); if (!dlg.open) dlg.showModal(); });
  $("#ckx").on("click", function () { dlg.close(); });
  $(dlg).on("click", function (e) { if (e.target === dlg) dlg.close(); });

  $("#ckb").on("click", ".opt", function () { ckState.m = $(this).data("m"); ckState.step = 2; renderCk(); })
    .on("click", "#bk", function () { ckState.step--; renderCk(); })
    .on("click", "#nx", function () { var e = valid(_.find(PAY, { id: ckState.m })); if (e) { $("#err").text(e); return; } ckState.step = 3; renderCk(); })
    .on("click", "#go", function () { var t = ckState.tk = Math.random(); ckState.step = 4; renderCk(); setTimeout(function () { if (ckState.tk === t) { ckState.step = 5; renderCk(); } }, 1800); })
    .on("click", "#fin", function () { dlg.close(); })
    .on("input", "#f1", function () { if (_.find(PAY, { id: ckState.m }).f === "card") this.value = this.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); })
    .on("input", "#f2", function () { if (_.find(PAY, { id: ckState.m }).f === "card") { var d = this.value.replace(/\D/g, "").slice(0, 4); this.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d; } });
});
