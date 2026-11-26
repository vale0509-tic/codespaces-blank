let color = "azul";
color = "verde";
color = "rojo";
console.log(`Con let, el valor puede cambiar: ${color}`);

const pais = "Chile";
try {
  pais = "Perú";
} catch (error) {
  console.log("Con const, no se puede reasignar el valor.");
}

// Observación: let permite reasignar la variable; const no permite asignarle otro valor.