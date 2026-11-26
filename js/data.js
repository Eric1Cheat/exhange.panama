/* data.js — datos del prototipo, estado compartido y funciones de formato.
   Se carga primero: los demás archivos usan estas variables. */
moment.locale("es");

var REF = "2026-11-18"; // fecha de los precios de referencia
var FEE = { comision: 0.01, rampa: 0.005, spread: 0.004 }; // porcentajes de ejemplo

var MARKET = [
  { id: "BTC", name: "Bitcoin", price: 63828.69, chg: -1.47 },
  { id: "ETH", name: "Ethereum", price: 1789.14, chg: -1.40 },
  { id: "BNB", name: "BNB", price: 589.30, chg: -0.39 },
  { id: "XRP", name: "XRP (Ripple)", price: 0.99, chg: 1.76 },
  { id: "USDT", name: "Tether", price: 1.00, chg: 0 },
  { id: "USDC", name: "USD Coin", price: 1.00, chg: 0 }
];

var PAY = [
  { id: "yappy", n: "Yappy", d: "Desde tu celular, con tu cuenta de banco", t: "Al instante", c: "#1E6BFF", ic: "phone", f: "tel", modes: ["buy", "sell"] },
  { id: "card", n: "Tarjeta Visa o Mastercard", d: "Débito o crédito emitida en Panamá", t: "Al instante", c: "#233049", ic: "card", f: "card", modes: ["buy"] },
  { id: "zinli", n: "Zinli", d: "Billetera digital en dólares", t: "Al instante", c: "#7B3FE4", ic: "wallet", f: "mail", modes: ["buy", "sell"] },
  { id: "ach", n: "Transferencia ACH", d: "Desde o hacia tu cuenta en un banco de Panamá", t: "Hasta 1 día hábil", c: "#1D7549", ic: "bank", f: "acct", modes: ["buy", "sell"] }
];

// Estado compartido
var mode = "buy";            // "buy" o "sell"
var sortKey = null, sortDir = "asc"; // orden de la tabla
var cur = null;              // operación actual de la calculadora
var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

// Formato
var usd = function (n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
var pct = function (n, d) { return n.toLocaleString("es", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 1 }) + " %"; };
var units = function (n, price) { var d = price > 1000 ? 6 : price > 10 ? 4 : 2; return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); };
