let x = "Estoy fuera del bloque";

{
  let y = "Estoy dentro del bloque";
  console.log("Dentro del bloque:", y);
}

console.log("Desde fuera, x:", x);

try {
  console.log("Desde fuera, y:", y);
} catch (error) {
  console.log("No se puede acceder a y desde fuera del bloque.");
}

// Observación: let tiene alcance de bloque; y solo existe dentro de las llaves.