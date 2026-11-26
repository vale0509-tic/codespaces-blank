```js
let precio = "350";
console.log("Precio original:", precio, "| tipo:", typeof precio);

let precioNumero = Number(precio);
console.log("Precio convertido a número:", precioNumero, "| tipo:", typeof precioNumero);

precioNumero += 100;
console.log("Después de sumar 100:", precioNumero);

let precioConTexto = String(precioNumero) + " pesos colombianos";
console.log("Resultado final:", precioConTexto);
```