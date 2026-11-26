/* xr.js — realidad virtual (A-Frame) y realidad aumentada (model-viewer).
   Solo muestra el estado de cada experiencia y avisa si algo no está disponible. */
$(function () {
  // VR: ¿hay visor compatible con el navegador?
  var $vr = $("#vr-estado");
  if (typeof AFRAME === "undefined") {
    $vr.text("No se pudo cargar la escena 3D. Revisa tu conexión a internet.");
  } else if (navigator.xr && navigator.xr.isSessionSupported) {
    navigator.xr.isSessionSupported("immersive-vr").then(function (ok) {
      $vr.text(ok ? "Visor de realidad virtual detectado: toca el botón VR de la escena." : "Sin visor VR: arrastra con el mouse o el dedo para mirar alrededor.");
    }).catch(function () { $vr.text("Arrastra con el mouse para mirar alrededor."); });
  } else {
    $vr.text("Tu navegador no soporta visores VR; puedes mirar la escena arrastrando.");
  }

  // AR: el visor avisa si el celular puede poner la moneda sobre el piso o la mesa
  var mv = document.getElementById("moneda-ar"), $ar = $("#ar-estado");
  if (mv) {
    mv.addEventListener("load", function () {
      $ar.text(mv.canActivateAR ? "Tu celular soporta AR: toca el botón para ver la moneda en tu mesa." : "Para ver la moneda en AR abre esta página desde un celular compatible.");
    });
    mv.addEventListener("error", function () { $ar.text("No se pudo cargar el modelo 3D."); });
  }
});
