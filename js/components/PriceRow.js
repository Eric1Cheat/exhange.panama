/* PriceRow.js — componente: una fila de la tabla de precios */
function coinIcon(id) {
  return '<img class="sym" src="assets/icons/coin-' + id.toLowerCase() + '.svg" alt="" width="34" height="34">';
}

function PriceRow(a) {
  var cls = a.chg > 0 ? "up" : a.chg < 0 ? "down" : "", sg = a.chg > 0 ? "+" : "";
  return "<tr><td>" + coinIcon(a.id) + a.name + ' <span style="color:var(--muted)">' + a.id + "</span></td>" +
    '<td class="num">' + usd(a.price) + '</td><td class="num ' + cls + '">' + sg + pct(a.chg, 2) + "</td>" +
    '<td class="num"><button class="try" type="button" data-id="' + a.id + '">Calcular</button></td></tr>';
}
