/* market.js — tabla de precios (búsqueda, orden) y cinta de precios.
   Usa los componentes PriceRow y Ticker (carpeta js/components) */
function renderTable() {
  var q = _.toLower($.trim($("#buscar").val()));
  var list = _.filter(MARKET, function (a) { return !q || _.includes(_.toLower(a.name + " " + a.id), q); });
  if (sortKey) list = _.orderBy(list, [sortKey === "name" ? function (a) { return _.toLower(a.name); } : sortKey], [sortDir]);
  $("#filas").html(list.length ? _.map(list, PriceRow).join("") : '<tr><td colspan="4" class="empty" style="padding:20px">No encontramos ese activo. Prueba con “Bitcoin” o “ETH”.</td></tr>');
  $("th[aria-sort]").attr("aria-sort", "none");
  if (sortKey) $('th button[data-k="' + sortKey + '"]').closest("th").attr("aria-sort", sortDir === "asc" ? "ascending" : "descending");
}

$(function () {
  // Fecha de los precios
  $("#fecha").text("Precios de referencia del " + moment(REF).format("D [de] MMMM [de] YYYY") + " (" + moment(REF).fromNow() + ")");

  // Cinta de precios (se duplica para que el movimiento no tenga saltos)
  $("#tk").html(Ticker(MARKET));

  $("#buscar").on("input", renderTable);
  $("th button[data-k]").on("click", function () {
    var k = $(this).data("k");
    sortDir = (sortKey === k && sortDir === "asc") ? "desc" : "asc"; sortKey = k; renderTable();
  });
  // Botón "Calcular" de cada fila
  $("#filas").on("click", ".try", function () {
    $("#activo").val($(this).data("id")); calc();
    $("#calculadora")[0].scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" });
    $("#monto").trigger("focus");
  });
});
