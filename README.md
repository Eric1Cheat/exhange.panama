# Exchange Panamá

Prototipo académico (Universidad de Panamá, CRU de Coclé · Herramientas para el Desarrollo de Sitios Web I).
Calcula en dólares el costo completo de comprar o vender un activo virtual. Los pagos son una simulación.

## Cómo abrirlo
1. Descarga o clona el repositorio.
2. Abre `index.html` en el navegador (necesita internet para jQuery, Lodash, Moment, A-Frame y model-viewer).
3. Publicado con GitHub Pages: la realidad aumentada solo funciona en celular y con HTTPS.

## Estructura
```
index.html
css/        variables, fonts, layout, components, animations, responsive
js/
  App.js        archivo principal (arranque)
  data.js       datos, comisiones y formato
  calculator.js market.js  checkout.js  effects.js  xr.js
  components/   PriceRow.js  PayCard.js  Ticker.js
assets/
  images/   logo, ilustración y textura de la moneda
  icons/    iconos SVG (pagos, interfaz y criptomonedas)
  fonts/    Bricolage Grotesque e Instrument Sans (licencia OFL)
  models/   coin.glb (modelo 3D para realidad aumentada)
```
