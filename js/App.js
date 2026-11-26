/* App.js — archivo principal: arranca la página.
   Se carga al final, cuando ya existen todos los componentes y funciones. */
$(function () {
  renderTable(); // dibuja la tabla de precios (usa el componente PriceRow)
  calc();        // calcula el resultado inicial de la calculadora
});
