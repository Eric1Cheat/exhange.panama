/* PayCard.js — componentes de métodos de pago: icono, tarjeta informativa y opción de la ventana de pago */
function payIcon(p, extra) {
  return '<span class="pi" style="background:' + p.c + ";" + (extra || "") + '"><img src="assets/icons/' + p.ic + '.svg" alt="" width="24" height="24"></span>';
}

function PayCard(p) {
  return '<div class="pay">' + payIcon(p) + "<b>" + p.n + "</b><small>" + p.d + '</small><span class="tm">' + p.t + "</span></div>";
}

function PayOption(p) {
  return '<button type="button" class="opt" data-m="' + p.id + '">' + payIcon(p, "margin:0") +
    '<span class="t"><b>' + p.n + "</b><small>" + p.d + " · " + p.t + "</small></span></button>";
}
