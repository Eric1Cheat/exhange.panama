/* Ticker.js — componente: cinta de precios en movimiento (se duplica para que no haya saltos) */
function Ticker(list) {
  var h = _.map(list, function (a) {
    var c = a.chg > 0 ? "u" : a.chg < 0 ? "d" : "";
    return "<span><b>" + a.id + "</b>" + usd(a.price) + ' <em class="' + c + '" style="font-style:normal">' +
      (a.chg > 0 ? "▲ +" : a.chg < 0 ? "▼ " : "") + pct(a.chg, 2) + "</em></span>";
  }).join("");
  return h + h;
}
