/* effects.js — efectos visuales: aparición al hacer scroll, cambio de tema,
   inclinación de la calculadora y partículas del encabezado */
$(function () {
  $("html").addClass("js");

  // Secciones que aparecen al entrar en pantalla
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { $(e.target).addClass("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    $(".rv").each(function () { io.observe(this); });
  } else { $(".rv").addClass("in"); }

  // Botón de tema claro / oscuro
  $("#tema").on("click", function () {
    var t = $("html").attr("data-theme"), dark = t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    $("html").attr("data-theme", dark ? "light" : "dark");
  });

  // Calculadora que se inclina con el mouse
  var $c = $("#calculadora");
  if (!RM && matchMedia("(pointer:fine)").matches) {
    $c.on("mousemove", function (e) { var r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; this.style.transform = "perspective(900px) rotateY(" + x * 5 + "deg) rotateX(" + (-y * 5) + "deg)"; })
      .on("mouseleave", function () { this.style.transform = ""; });
  }

  // Monedas flotantes en el encabezado (canvas)
  var cv = document.getElementById("fx"), cx = cv.getContext("2d"), P = [], W, H, mx = 0, G = ["$", "₿", "Ξ", "$", "$", "₮"];
  function size() { var d = window.devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  function mk() { var n = Math.max(14, Math.min(34, Math.round(W / 40))); P = []; for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: 10 + Math.random() * 22, v: 0.15 + Math.random() * 0.45, ph: Math.random() * 6.28, g: G[i % G.length], o: 0.12 + Math.random() * 0.25 }); }
  function draw(t) {
    cx.clearRect(0, 0, W, H);
    P.forEach(function (p) {
      if (!RM) { p.y -= p.v; if (p.y < -40) { p.y = H + 40; p.x = Math.random() * W; } }
      var x = p.x + Math.sin(t / 1800 + p.ph) * 22 + mx * p.r * 0.4;
      cx.globalAlpha = p.o; cx.beginPath(); cx.arc(x, p.y, p.r, 0, 6.283); cx.fillStyle = p.r > 20 ? "#F39A4A" : "#F4F1EA"; cx.fill();
      cx.globalAlpha = Math.min(1, p.o * 2.4); cx.fillStyle = "#233049"; cx.font = "700 " + p.r + "px Arial"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(p.g, x, p.y + 1);
    });
    if (!RM) requestAnimationFrame(draw);
  }
  size(); mk(); requestAnimationFrame(draw);
  $(window).on("resize", function () { size(); mk(); if (RM) requestAnimationFrame(draw); });
  $("header.top").on("mousemove", function (e) { mx = e.clientX / window.innerWidth - 0.5; });
});
