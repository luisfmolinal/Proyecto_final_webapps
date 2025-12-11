// PROYECTO: INVENTARIO DE VIDEOJUEGOS 
// ===================================
// 1. Crear matrices - Inventario inicial

const juegosDisponibles = ["The Witcher 3", "Cyberpunk 2077", "Elden RIng", "Red Dead Redemption 2", "God of War"];

const precios = [60, 50, 70, 45, 65];

const mezcla = ["Inventario", 2025, true, null];

const arrayEspecial = new Array(3);
// Poniendo elementos en espacios especificos (indice 3 y 4)
 arrayEspecial[3] = "Elemento_4";
arrayEspecial[4] = "Elemento_5";
console.log("Array creado con new Array(3) y elementos asignados manualmente:", arrayEspecial);

// Imprimimos algunos datos del inventario inicial
console.log("\n--- Chequeo Inicial de Listas ---");
// Con .length vemos cuantos juegos hay
console.log(`Cantidad total de videojuegos en juegosDisponibles: ${juegosDisponibles.length}`);

// Recordar que el indice empieza en 0. El tercer juego es el indice 2.
console.log(`El tercer videojuego es: ${juegosDisponibles[2]}`);
console.log("\n");


// 3. Metodos de agregacion - Actualizacion del catalogo

console.log("--- Agregando y Quitandole al Catalogo ---");

// .push() mete un juego nuevo al final
juegosDisponibles.push("Death Stranding");
console.log("Se agrego 'Death Stranding' al final usando push().");

// .unshift() mete un juego nuevo al inicio
juegosDisponibles.unshift("Starfield");
console.log("Se agrego 'Starfield' al inicio usando unshift().");

// .pop() quita el ultimo juego
const juegoEliminadoPop = juegosDisponibles.pop();
 console.log(`Se elimino el ultimo juego ('${juegoEliminadoPop}') usando pop().`);

// .shift() quita el primer juego
const juegoEliminadoShift = juegosDisponibles.shift();
console.log(`Se elimino el primer juego ('${juegoEliminadoShift}') usando shift().`);

// El catalogo despues de los cambios
console.log("\nCatalogo de juegos despues de agregacion/eliminacion:");
console.log(juegosDisponibles);
console.log("\n");


// 4. slice() y Splice() - Operaciones de mantenimiento

console.log("--- Operaciones Especiales: Copiar y Cortar/Pegar ---");

// .slice(0, 3) copia los primeros 3 juegos SIN tocar la lista original
const subCatalogo = juegosDisponibles.slice(0, 3);
console.log("Subcatalogo (Copia de los Primeros 3 juegos):");
console.log(subCatalogo);

// Usamos .splice() para modificar la lista original (juegosDisponibles):
// .splice(2, 1) -> Empezar en indice 2, quitar 1 elemento
const juegoEliminadoSplice = juegosDisponibles.splice(2, 1);
console.log(`\nJuego eliminado en la posicion 2: ${juegoEliminadoSplice}`);
console.log("Catalogo despues de eliminar un juego en el indice 2:");
console.log(juegosDisponibles);

// .splice(2, 0, ...) -> Empezar en indice 2, QUITAR 0, METER estos dos juegos
juegosDisponibles.splice(2, 0, "Deathloop", "Resident Evil 4");
 console.log("\nCatalogo despues de insertar dos juegos en el indice 2:");
console.log(juegosDisponibles);
console.log("\n");


// 5. Recorrido de Arrays - Reportes

console.log("--- Mirando Cada Precio de Diferentes Formas ---");

// i. Recorrido clasico con ciclo for (usando el indice 'i')
console.log("\n[i] Recorrido usando ciclo for tradicional:");
for (let i = 0; i < precios.length; i++) {
    console.log(`Precio en la posicion ${i}: $${precios[i]}`);
}

// ii. Ciclo for...of (recorre los valores directamente)
console.log("\n[ii] Recorrido usando for...of: ");
for (const precio of precios) {
    console.log(`Precio: $${precio}`);
}

// iii. Metodo .forEach (funcion propia del array)
console.log("\n[iii] Recorrido usando forEach (nos da el valor y el indice):");
precios.forEach((valor, indice) => {
  console.log(`Indice ${indice} -> Valor: $${valor}`);
});
console.log("\n");


// 6. Busqueda y filtrado - Gestion de DIsponibilidad

// Usamos la lista de objetos para los filtros
const juegos = [
    { nombre: "Zelda", precio: 60, genero: "Aventura", stock: 10 },
    { nombre: "Mario Kart", precio: 50, genero: "Carreras", stock: 3 },
    { nombre: "Dark Souls", precio: 40, genero: "RPG", stock: 0 },
    { nombre: "FIFA", precio: 70, genero: "Deportes", stock: 12 },
    { nombre: "Halo", precio: 55, genero: "Shooter", stock: 5 }
];

console.log("--- Buscando y Filtrando Juegos en Inventario ---");

// i. .includes() y .indexOf()
// Sacamos solo los nombres para usar estos metodos
const nombresJuegos = juegos.map(juego => juego.nombre);

// .includes() -> ¿Esta FIFA?
const incluyeFIFA = nombresJuegos.includes("FIFA");
console.log(`\n[i] ¿La lista incluye "FIFA"? ${incluyeFIFA}`);

// .indexOf() -> ¿En que posicion esta Dark Souls?
const indiceDarkSouls = nombresJuegos.indexOf("Dark Souls");
console.log(`Posicion de "Dark Souls": ${indiceDarkSouls}`);

// ii. .find() para el primer Juego AGotado (stock 0)
// .find() devuelve el primer objeto que cumple la condicion
const juegoAgotado = juegos.find(juego => juego.stock === 0);
console.log("\n[ii] Primer juego agotado (stock 0):");
console.log(juegoAgotado);

// iii. .findIndex() para el primer juego caro (precio > 60)
// .findIndex() devuelve la posicion (indice) que cumple la condicion
const indicePrecioAlto = juegos.findIndex(juego => juego.precio > 60);
console.log(`\n[iii] Posicion del primer juego con precio mayor a $60: ${indicePrecioAlto}`);

// iv. .filter() para obtener todos los juegos con buen stock (> 5)
// .filter() devuelve una lista NUEVA con todos los que cumplen la condicion
const juegosConAltoStock = juegos.filter(juego => juego.stock > 5);
console.log("\n[iv] Juegos con stock mayor a 5:");
console.log(juegosConAltoStock);
console.log("\n");


// 7. Transformacion - Map, Reduce, FLatMap (Requerido por la tarea)

console.log("--- Transformando y Calculando Totales ---");

const tasaDolar = 0.13; // 1 unidad monetaria = 0.13 dolares

// i. .map() para convertir precios a dolares
// Creamos una lista nueva aplicando una formula a cada elemento de la lista vieja
const preciosEnDolares = juegos.map(juego => {
    const precioDolar = juego.precio * tasaDolar;
  return parseFloat(precioDolar.toFixed(2));
});
console.log("\n[i] Precios convertidos a Dolares (usando map()):");
console.log(preciosEnDolares);

// ii. .map() para poner nombres en mayusculas
const nombresMayusculas = juegos.map(juego => juego.nombre.toUpperCase());
console.log("\n[ii] Nombres en mayusculas (usando map()):");
console.log(nombresMayusculas);

// iii. .reduce() para calcular el valor TOtal del stock en dolares
// El .reduce() agarra toda la lista y la convierte en un UNICO numero
const valorTotalInventarioDolar = juegos.reduce((acumulador, juegoActual) => {
    // Calculamos el valor de cada juego (precio * stock * tasa)
    const valorJuego = juegoActual.precio * juegoActual.stock * tasaDolar;
  return acumulador + valorJuego;
}, 0); // Empezamos la suma desde 0

console.log(`\n[iii] Valor total del inventario en Dolares (usando reduce()): $${valorTotalInventarioDolar.toFixed(2)}`);

console.log("\n");


// 8. Ordenamiento - Comparaciones y reglas

console.log("--- Ordenando las Listas ---");

// i. .sort() para ordenar nombres alfabeticamente
const nombresParaOrdenar = juegos.map(juego => juego.nombre);
nombresParaOrdenar.sort(); // .sort() por defecto ordena letras de A-Z
console.log("\n[i] Nombres ordenados alfabeticamente:");
console.log(nombresParaOrdenar);

// ii. Ordenar precios de menor a mayor
const preciosParaOrdenar = [...precios]; // Copia para no Mdificar el original
// Para numeros, necesitamos una funcion (a - b)
preciosParaOrdenar.sort((a, b) => a - b);
console.log("\n[ii] Precios ordenados de menor a mayor:");
console.log(preciosParaOrdenar);

// iii. Ordenar objetos por: precio y luego genero
const juegosPorPrecio = [...juegos];
juegosPorPrecio.sort((a, b) => a.precio - b.precio);
console.log("\n[iii] Juegos ordenados por precio ascendente:");
console.log(juegosPorPrecio.map(j => `${j.nombre}: $${j.precio}`));

const juegosPorGenero = [...juegos];
juegosPorGenero.sort((a, b) => a.genero.localeCompare(b.genero));
console.log("\nJuegos ordenados por genero (A-Z):");
console.log(juegosPorGenero.map(j => `${j.genero}: ${j.nombre}`));

// iv. Ordenar por multiples reglas (primero genero, si son iguales, por precio)
const juegosMulticriterio = [...juegos];
juegosMulticriterio.sort((a, b) => {
    const comparacionGenero = a.genero.localeCompare(b.genero);

    // Si son de diferente genero, ordenamos por genero.
    if (comparacionGenero !== 0) {
        return comparacionGenero;
    }

    // Si son del mismo geero, ordenamos por precio.
    return a.precio - b.precio;
});

console.log("\n[iv] Juegos ordenados por Genero, y luego por Precio:");
console.log(juegosMulticriterio.map(j => `(${j.genero}) ${j.nombre}: $${j.precio}`));
console.log("\n");


// 9. Arrays multidimensionales - Estructura pr plataforma

console.log("--- Plataformas y sus Detalles ---");

// Un array que tiene arrays adentro
const plataformas = [
    ["PC", "Steam", "Epic Games", "Ubisoft"],
    ["Nintendo", "Switch"],
    ["Xbox", "Series X", "Game Pass"],
    ["PlayStation", "PS4", "PS5"]
];

// i. Mostrar todo con doble for...of
console.log("\n[i] Recorrido con dos ciclos for...of:");
for (const plataformaPrincipal of plataformas) {
    console.log(`\nPlataforma Principal: ${plataformaPrincipal[0]}`);
    console.log("Detalles:");
    for (const detalle of plataformaPrincipal) {
        console.log(`- ${detalle}`);
    }
}

// ii. Acceso especifico (Fila 2, Posicion 2)
const servicioEspecifico = plataformas[2][2];
console.log(`\n[ii] Acceso especifico: ${servicioEspecifico}`);

// iii. .flat() para juntar todos los arrays en uno solo
const listaPlana = plataformas.flat();
console.log("\n[iii] Array aplanado (usando flat()):");
console.log(listaPlana);
console.log("\n");


// 10. Ejercicio final - Analisis completo de ventas

console.log("--- Reporte Final de Ventas ---");

const ventas = [
    { titulo: "Zelda", unidades: 120, precio: 60 },
    { titulo: "Mario Kart", unidades: 200, precio: 50 },
    { titulo: "Halo", unidades: 80, precio: 55 },
    { titulo: "FIFA", unidades: 150, precio: 70 }
];

// i. .map() para calcular el ingreso total por juego
const reporteIngresos = ventas.map(venta => {
    const ingresos = venta.unidades * venta.precio;
    // ...venta copia los datos anteriores, y anadimos 'ingresos'
  return { ...venta, ingresos: ingresos };
});

console.log("\n[i] Calculo de ingresos por videojuego:");
console.log(reporteIngresos);


// ii. Top 3 juegos mas vendidos
const topVentas = [...reporteIngresos];
// Ordenamos de mayor a menor ingreso (b - a)
topVentas.sort((a, b) => b.ingresos - a.ingresos);
// .slice(0, 3) se queda solo con los 3 primeros
const top3Juegos = topVentas.slice(0, 3);

console.log("\n[ii] Top 3 juegos mas vendidos:");
console.log(top3Juegos.map(j => `${j.titulo} - Q${j.ingresos}`));


// iii. .reduce() para el Total Global de ingresos
const totalGlobalIngresos = reporteIngresos.reduce((acumulador, venta) => {
    return acumulador + venta.ingresos;
}, 0);

console.log(`\n[iii] Total global de ingresos: Q${totalGlobalIngresos}`);


// iv. Lista unica de titulos vendidos
// new Set() elimina duplicados, y ... lo convierte en array otra vez
const titulosUnicos = [...new Set(ventas.map(venta => venta.titulo))];

console.log("\n[iv] Titulos unicos vendidos (usando Set):");
console.log(titulosUnicos);

// v. Reporte final en la Terminal.
console.log("\n--- REPORTE FINAL ---");

// Mostrar Ingresos por juego
reporteIngresos.forEach(juego => {
    console.log(`${juego.titulo} -> Q${juego.ingresos}`);
});

console.log("---------------------");
console.log(`Total global: Q${totalGlobalIngresos}`);

// Lista de Top 3
const nombresTop3 = top3Juegos.map(j => j.titulo).join(', ');
console.log(`Top 3: ${nombresTop3}`);
console.log("---------------------\n");