/**
 * Tarea #3: Aplicación y Análisis de Funciones en JavaScript (Node.js)
 * Archivo: tarea3.js
 */

// *********************************************************************************
// 1. Función básica — Cálculo de impuestos
// *********************************************************************************
/**
 * Calcula el subtotal, el IVA (12%) y el total final de una lista de precios.
 * @param {number[]} precios - Arreglo de precios de productos.
 * @returns {{subtotal: number, IVA: number, total: number}} Objeto con los resultados.
 */
function calcularTotalCompra(precios) {
    // Definimos la tasa de IVA (12% o 0.12)
    const TASA_IVA = 0.12;

    // i. Calcular el subtotal sin impuestos.
    const subtotal = precios.reduce((acumulador, precio) => acumulador + precio, 0);

    // ii. Calcular el IVA total (Subtotal * Tasa de IVA).
    const IVA = subtotal * TASA_IVA;

    // Calcular el total final.
    const total = subtotal + IVA;

    // iii. Retornar un objeto con los valores.
    return {
        subtotal: parseFloat(subtotal.toFixed(2)),
        IVA: parseFloat(IVA.toFixed(2)),
        total: parseFloat(total.toFixed(2))
    };
}

// Ejemplo de uso para verificar el funcionamiento
const preciosProductos = [150.50, 45.99, 320.00, 10.75];
const resultados = calcularTotalCompra(preciosProductos);

console.log("--- 1. Función básica (Cálculo de impuestos) ---");
console.log("Precios:", preciosProductos);
console.log("Resultados:", resultados);
console.log("-------------------------------------------------");
// *********************************************************************************
// 2. Función anónima — Conversión de unidades
// *********************************************************************************
/**
 * Función anónima asignada a la variable 'convertirDistancias'.
 * Recibe un arreglo de distancias en metros y devuelve un nuevo arreglo en kilómetros.
 * Utiliza el método map() para transformar cada elemento del arreglo.
 */
const convertirDistancias = function(distanciasMetros) {
    // 1 km = 1000 metros
    const distanciasKilometros = distanciasMetros.map(metros => metros / 1000);

    return distanciasKilometros;
};

// Ejemplo de uso
const metros = [500, 12000, 3500, 800];
const kilometros = convertirDistancias(metros);

console.log("\n--- 2. Función anónima (Conversión de unidades) ---");
console.log("Distancias en metros:", metros);
console.log("Distancias en kilómetros:", kilometros);
console.log("-----------------------------------------------------");
// *********************************************************************************
// 3. Función flecha — Cálculo de descuentos
// *********************************************************************************
/**
 * Implementa una función flecha para calcular el precio final después de un descuento.
 * Aplica 15% por defecto, o 20% si el precio es mayor a 1000.
 * @param {number} precio - El precio original del producto.
 * @param {number} [descuento=0.15] - Tasa de descuento por defecto.
 * @returns {number} El precio final después de aplicar el descuento.
 */
const precioFinal = (precio, descuento = 0.15) => {
    // a. Determinar el descuento a aplicar
    let tasaDescuento = descuento;
    if (precio > 1000) {
        tasaDescuento = 0.20; // 20% de descuento si el precio es mayor a Q1000
    }

    // Calcular el monto del descuento y el precio final
    const montoDescuento = precio * tasaDescuento;
    const precioConDescuento = precio - montoDescuento;

    // b. Imprimir en consola un mensaje explicativo
    console.log(`\n--- 3. Función flecha (Cálculo de descuentos) ---`);
    console.log(`Precio Original: Q${precio.toFixed(2)}`);
    console.log(`Tasa de Descuento Aplicada: ${(tasaDescuento * 100).toFixed(0)}%`);
    console.log(`Descuento Total: Q${montoDescuento.toFixed(2)}`);
    console.log(`Precio Final: Q${precioConDescuento.toFixed(2)}`);
    console.log(`-----------------------------------------------------`);

    return parseFloat(precioConDescuento.toFixed(2));
};

// Ejemplos de uso para verificar:
precioFinal(950); // Debería aplicar el 15% (Q950 * 0.85 = Q807.50)
precioFinal(1250); // Debería aplicar el 20% (Q1250 * 0.80 = Q1000.00)

// *********************************************************************************
// 4. Parámetros predeterminados — Generación de mensajes
// *********************************************************************************
/**
 * Simula el envío de un correo electrónico.
 * Usa parámetros predeterminados si el destinatario o el mensaje no son proporcionados.
 * @param {string} [destinatario="soporte@empresa.com"] - Dirección de correo del destinatario.
 * @param {string} [mensaje="Consulta general"] - Contenido del mensaje.
 */
function enviarCorreo(destinatario = "soporte@empresa.com", mensaje = "Consulta general") {
    console.log(`\n--- 4. Parámetros predeterminados (Generación de mensajes) ---`);
    console.log(`[SIMULACIÓN DE ENVÍO DE CORREO]`);
    console.log(`Destinatario: ${destinatario}`);
    console.log(`Asunto/Mensaje: "${mensaje}"`);
    console.log(`-----------------------------------------------------`);
}

// Ejemplos de uso para verificar:

// Caso 1: Usando todos los valores predeterminados
enviarCorreo();

// Caso 2: Proporcionando solo el destinatario
enviarCorreo("gerente@empresa.com");

// Caso 3: Proporcionando ambos valores
enviarCorreo("cliente@externo.com", "Necesito un reporte del mes pasado.");

// *********************************************************************************
// 5. Parámetros Rest — Procesamiento de valores variables
// *********************************************************************************
/**
 * Calcula el promedio de una cantidad variable de valores numéricos.
 * @param {...number} valores - Argumentos numéricos a promediar.
 * @returns {number|string} El promedio con dos decimales o un mensaje de error.
 */
function calcularPromedio(...valores) {
    console.log(`\n--- 5. Parámetros Rest (Cálculo de promedio) ---`);

    // b. La función deberá validar que todos los elementos sean numéricos.
    const esSoloNumeros = valores.every(valor => typeof valor === 'number');

    if (!esSoloNumeros) {
        console.error("Error: Todos los argumentos deben ser valores numéricos.");
        console.log("-----------------------------------------------------");
        return "Error de tipo de dato";
    }

    if (valores.length === 0) {
        console.log("Advertencia: No se proporcionaron valores. El promedio es 0.");
        console.log("-----------------------------------------------------");
        return 0;
    }

    // a. Construir la función calcularPromedio
    const suma = valores.reduce((acumulador, valor) => acumulador + valor, 0);
    const promedio = suma / valores.length;

    const resultadoFormateado = parseFloat(promedio.toFixed(2));
    
    console.log(`Valores recibidos: [${valores.join(', ')}]`);
    console.log(`Suma total: ${suma.toFixed(2)}`);
    console.log(`Promedio (dos decimales): ${resultadoFormateado}`);
    console.log("-----------------------------------------------------");

    return resultadoFormateado;
}

// Ejemplos de uso para verificar:
calcularPromedio(10, 20, 35, 40, 50); // Ejemplo válido
calcularPromedio(10.5, 20.75); // Ejemplo válido con decimales
calcularPromedio(5, 15, "texto", 25); // Ejemplo con error de tipo

// *********************************************************************************
// 6. Callbacks — Ejecución condicional de funciones
// *********************************************************************************

// i. Callback 1: Comisión por transferencia (5%)
const comisionTransferencia = (monto) => {
    const tasa = 0.05; // 5%
    const comision = monto * tasa;
    return {
        tipo: 'Transferencia',
        tasa: tasa,
        comision: comision,
        montoFinal: monto - comision
    };
};

// ii. Callback 2: Comisión por pago de servicio (2%)
const comisionPagoServicio = (monto) => {
    const tasa = 0.02; // 2%
    const comision = monto * tasa;
    return {
        tipo: 'Pago de Servicio',
        tasa: tasa,
        comision: comision,
        montoFinal: monto - comision
    };
};
/**
 * Ejecuta una transacción aplicando la comisión definida por la función callback.
 * @param {number} monto - El monto inicial de la transacción.
 * @param {function} callback - La función que calcula la comisión (e.g., comisionTransferencia).
 */
function ejecutarTransaccion(monto, callback) {
    // El callback es ejecutado aquí
    const resultado = callback(monto);

    // b. La función debe mostrar en consola la comisión aplicada y el monto final.
    console.log(`\n--- 6. Callbacks (Ejecución condicional de funciones) ---`);
    console.log(`Monto inicial: Q${monto.toFixed(2)}`);
    console.log(`Operación: Comisión de ${resultado.tipo}`);
    console.log(`Tasa aplicada: ${(resultado.tasa * 100).toFixed(0)}%`);
    console.log(`Comisión deducida: Q${resultado.comision.toFixed(2)}`);
    console.log(`Monto final: Q${resultado.montoFinal.toFixed(2)}`);
    console.log("----------------------------------------------------------");
}

// Ejemplos de uso para verificar:

// Ejemplo 1: Aplicar comisión de transferencia (5%)
ejecutarTransaccion(2000, comisionTransferencia);

// Ejemplo 2: Aplicar comisión de pago de servicio (2%)
ejecutarTransaccion(500, comisionPagoServicio);

// *********************************************************************************
// 7. Función recursiva — Búsqueda jerárquica
// *********************************************************************************

// c. Ejemplo del objeto JSON: Estructura de carpetas anidada
const sistemaArchivos = {
    nombre: "raiz",
    contenido: [
        { nombre: "documentos", tipo: "carpeta", contenido: [
            { nombre: "informe_2024.docx", tipo: "archivo" },
            { nombre: "personal", tipo: "carpeta", contenido: [
                { nombre: "cv_juan.pdf", tipo: "archivo" }
            ]},
        ]},
        { nombre: "codigos", tipo: "carpeta", contenido: [
            { nombre: "tarea3.js", tipo: "archivo" },
            { nombre: "lib", tipo: "carpeta", contenido: [
                { nombre: "utils.js", tipo: "archivo" }
            ]}
        ]},
        { nombre: "licencia.txt", tipo: "archivo" }
    ]
};

/**
 * b. Diseña la función buscarArchivo(carpeta, nombreArchivo) que busque de forma recursiva.
 * @param {object} carpeta - La carpeta actual a inspeccionar (objeto JSON).
 * @param {string} nombreArchivo - El nombre del archivo que se busca.
 * @param {string} [rutaActual=''] - Parámetro interno que almacena la ruta construida.
 * @returns {boolean} Retorna true si el archivo existe, false en caso contrario.
 */
function buscarArchivo(carpeta, nombreArchivo, rutaActual = '') {
    // Para la primera llamada (o inicio de la búsqueda)
    if (rutaActual === '') {
        console.log(`\n--- 7. Función recursiva (Búsqueda jerárquica) ---`);
        console.log(`Buscando archivo: "${nombreArchivo}"...`);
    }
    
    // Construye la ruta de la carpeta actual
    const nuevaRuta = rutaActual === '' ? carpeta.nombre : `${rutaActual}/${carpeta.nombre}`;

    // Itera sobre el contenido de la carpeta actual
    if (carpeta.contenido) {
        for (const elemento of carpeta.contenido) {
            
            // Caso base 1: El archivo fue encontrado
            if (elemento.tipo === 'archivo' && elemento.nombre === nombreArchivo) {
                const rutaEncontrada = `${nuevaRuta}/${elemento.nombre}`;
                console.log(`✅ ¡Archivo encontrado!`);
                console.log(`Ruta: ${rutaEncontrada}`);
                console.log("----------------------------------------------------------");
                return true; // Retorna true inmediatamente al encontrarlo
            }
            
            // Caso recursivo: Si el elemento es una carpeta, llama a la función de nuevo
            if (elemento.tipo === 'carpeta') {
                // Llama a la función recursivamente, pasando la subcarpeta como la nueva 'carpeta'
                const encontradoEnSubcarpeta = buscarArchivo(elemento, nombreArchivo, nuevaRuta);
                
                // Si la llamada recursiva encuentra el archivo, propaga el true hacia arriba
                if (encontradoEnSubcarpeta) {
                    return true;
                }
            }
        }
    }

    // Caso base 2: El archivo no fue encontrado en esta rama o nivel, y la ruta actual es la raíz
    if (rutaActual === '') {
        // Solo imprimimos el mensaje de no encontrado una vez, al final de la recursión
        // (y solo si no se encontró antes)
        if (!buscarArchivo.encontrado) {
             console.log(`❌ Archivo "${nombreArchivo}" no encontrado en el sistema.`);
             console.log("----------------------------------------------------------");
        }
        delete buscarArchivo.encontrado; // Limpia la bandera después de la búsqueda
    }
    
    return false;
}

// Ejemplos de uso para verificar:
buscarArchivo(sistemaArchivos, "cv_juan.pdf"); // Archivo en subcarpeta anidada
buscarArchivo(sistemaArchivos, "licencia.txt"); // Archivo en la raíz
buscarArchivo(sistemaArchivos, "archivo_inexistente.zip"); // Archivo que no existe

// *********************************************************************************
// 8. Closures — Encapsulación de contexto
// *********************************************************************************
/**
 * a. Crea una función llamada crearSesion(usuario) que retorne una función 
 * capaz de registrar las acciones realizadas por dicho usuario.
 * @param {string} usuario - El nombre del usuario para la sesión.
 * @returns {function} La función interna para registrar acciones.
 */
function crearSesion(usuario) {
    let contadorAcciones = 0; // Esta variable queda "cerrada" o encapsulada por el closure.
    
    /**
     * Función interna que registra una acción y actualiza el contador.
     * b. Cada llamada deberá mostrar en consola cuántas acciones lleva realizadas.
     */
    return function registrarAccion(accion = "acción genérica") {
        contadorAcciones++;
        console.log(`[Sesión de ${usuario}] - Acción #${contadorAcciones}: ${accion}`);
        return contadorAcciones;
    };
}

// Ejemplo de uso para verificar:

console.log(`\n--- 8. Closures (Encapsulación de contexto) ---`);

// Creamos dos closures independientes
const sesionAdmin = crearSesion("Administrador");
const sesionInvitado = crearSesion("Invitado");

// El Administrador realiza acciones (el contador solo aumenta para él)
sesionAdmin("Iniciar sesión"); 
sesionAdmin("Ver reporte de ventas"); 

// El Invitado realiza acciones (su contador empieza desde 1, independientemente del Admin)
sesionInvitado("Abrir página principal");
sesionInvitado("Cerrar sesión");

// El Administrador realiza otra acción (su contador continúa)
sesionAdmin("Cerrar sesión"); 
console.log("----------------------------------------------------------");

// *********************************************************************************
// 9. Método dentro de objeto — Representación de entidades
// *********************************************************************************
// a. Crear un objeto usuario con propiedades y métodos
const usuario = {
    nombre: "Ana",
    edad: 28,

    /**
     * El método presentarse() debe mostrar los datos actuales del usuario.
     */
    presentarse() {
        // Usamos 'this' para acceder a las propiedades del objeto (nombre y edad)
        console.log(`\n--- 9. Método dentro de objeto (Entidades) ---`);
        console.log(`¡Hola! Mi nombre es ${this.nombre} y tengo ${this.edad} años.`);
    },

    /**
     * El método cumplirAños() debe incrementar la edad en uno.
     */
    cumplirAños() {
        this.edad += 1; // Usamos 'this' para modificar la propiedad edad
        console.log(`${this.nombre} ha cumplido un año más. Su nueva edad es ${this.edad}.`);
    }
};

// Ejemplo de uso para verificar:

// 1. Mostrar presentación inicial
usuario.presentarse();

// 2. Incrementar la edad
usuario.cumplirAños();

// 3. Mostrar la presentación actualizada para verificar el cambio
usuario.presentarse();
console.log("----------------------------------------------------------");

// *********************************************************************************
// 10. Función constructora — Modelado de entidades
// *********************************************************************************

console.log(`\n--- 10. Función constructora (Modelado de entidades) ---`);

/**
 * a. Construir la función Producto(nombre, precio).
 * Esta función inicializa las propiedades de un nuevo objeto Producto.
 * @param {string} nombre - Nombre del producto.
 * @param {number} precio - Precio inicial del producto.
 */
function Producto(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
}

/**
 * Agregar el método aplicarDescuento(porcentaje) al prototipo.
 * Esto asegura que el método sea compartido y no se recree en cada instancia.
 * El método modifica el precio según el porcentaje proporcionado.
 * @param {number} porcentaje - Porcentaje de descuento (ej: 0.10 para 10%).
 */
Producto.prototype.aplicarDescuento = function(porcentaje) {
    if (porcentaje >= 0 && porcentaje <= 1) {
        this.precio = this.precio * (1 - porcentaje);
        // Ajustamos a dos decimales
        this.precio = parseFloat(this.precio.toFixed(2));
    } else {
        console.warn(`Advertencia: Porcentaje de descuento inválido (${porcentaje}).`);
    }
};


// b. Crear tres instancias y mostrar sus precios antes y después del descuento.
const productoA = new Producto("Laptop", 1500.00);
const productoB = new Producto("Teclado Mecánico", 120.50);
const productoC = new Producto("Mouse Inalámbrico", 45.99);

const productos = [productoA, productoB, productoC];

console.log("Precios ANTES del descuento:");
productos.forEach(p => console.log(`- ${p.nombre}: Q${p.precio}`));

// Aplicar descuentos
productoA.aplicarDescuento(0.10); // 10%
productoB.aplicarDescuento(0.25); // 25%
productoC.aplicarDescuento(0.05); // 5%

console.log("\nPrecios DESPUÉS del descuento:");
productos.forEach(p => console.log(`- ${p.nombre}: Q${p.precio}`));

console.log("----------------------------------------------------------");

// *********************************************************************************
// 11. Función generadora — Secuencias controladas
// *********************************************************************************

/**
 * a. Desarrollar function* generadorTickets() que asigne números consecutivos de atención.
 */
function* generadorTickets() {
    let ticketNum = 1;
    
    // Bucle infinito que se pausa con 'yield' y se reanuda al llamar 'next()'
    while (true) {
        // 'yield' pausa la ejecución y devuelve el valor actual (el número de ticket)
        yield ticketNum++; 
    }
}

// Ejemplo de uso para verificar:

console.log(`\n--- 11. Función generadora (Secuencias controladas) ---`);

// Creamos la instancia del generador (el iterador)
const tickets = generadorTickets();

// b. Generar tres tickets, imprimiendo el resultado al invocar next().
console.log("Generando Ticket 1...");
let t1 = tickets.next().value;
console.log(`Ticket #1 asignado: ${t1}`);

console.log("Generando Ticket 2...");
let t2 = tickets.next().value;
console.log(`Ticket #2 asignado: ${t2}`);

console.log("Generando Ticket 3...");
let t3 = tickets.next().value;
console.log(`Ticket #3 asignado: ${t3}`);

console.log("----------------------------------------------------------");

// *********************************************************************************
// 12. Función asíncrona — Manipulación de promesas
// *********************************************************************************

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * a. Implementar async function obtenerUsuarios() que obtenga datos desde una API.
 */
async function obtenerUsuarios() {
    console.log(`\n--- 12. Función asíncrona (Manipulación de promesas) ---`);
    console.log(`Intentando obtener datos de usuarios desde: ${API_URL}`);

    // b. El código deberá incluir un bloque try...catch para capturar posibles errores de red.
    try {
        // Petición de los datos
        const response = await fetch(API_URL);

        // Validar si la respuesta HTTP fue exitosa (código 200-299)
        if (!response.ok) {
            // Lanza un error si la respuesta HTTP no es exitosa
            throw new Error(`Error de red o servidor: ${response.status} ${response.statusText}`);
        }

        // Convertir la respuesta a JSON
        const usuarios = await response.json();

        // Imprimir los nombres y correos de los usuarios
        console.log("✅ Datos de usuarios obtenidos exitosamente:");
        usuarios.forEach(usuario => {
            console.log(`- Nombre: ${usuario.name} | Correo: ${usuario.email}`);
        });

    } catch (error) {
        // Capturar y manejar errores de red, JSON o lanzados manualmente
        console.error("❌ Ocurrió un error al obtener o procesar los datos:", error.message);
    }
    
    console.log("----------------------------------------------------------");
}
// NOTA: En entornos Node.js más antiguos, `fetch` no está disponible de forma nativa. 
// Para este ejercicio asumiremos un entorno Node.js moderno (v18+) o que ya se tiene `node-fetch`.

// *********************************************************************************
// 13. Integrando las funciones
// *********************************************************************************

/**
 * Función principal que integra la ejecución de todos los ejercicios anteriores.
 */
async function main() {
    console.log(`\n======================================================`);
    console.log(`=== INICIO DE LA FUNCIÓN PRINCIPAL (main) ===`);
    console.log(`======================================================\n`);

    // i. Calcular un total de compra (Ejercicio 1)
    console.log(`[Paso 1: Cálculo de Compra y Descuentos]`);
    const preciosParaMain = [200, 350.50, 100];
    const resultadoCompra = calcularTotalCompra(preciosParaMain, 0.10); // Usando 10% IVA
    console.log(`Total de la compra (10% IVA): Q${resultadoCompra.total}`);
    
    precioFinal(1500, 0.15); // Descuento condicional (Debería usar 20%)
    
    // ii. Crear una sesión de usuario y registrar acciones (Ejercicio 8)
    console.log(`\n[Paso 2: Closures - Sesión de Usuario]`);
    const sesionIntegracion = crearSesion("TesterMain");
    sesionIntegracion("Abrir módulo de configuración");
    sesionIntegracion("Guardar cambios");
    
    // iii. Generar tres tickets (Ejercicio 11)
    console.log(`\n[Paso 3: Función Generadora - Tickets]`);
    const generador = generadorTickets();
    console.log(`Ticket generado: ${generador.next().value}`);
    console.log(`Ticket generado: ${generador.next().value}`);
    console.log(`Ticket generado: ${generador.next().value}`);

    // iv. Obtener datos externos mediante la función asíncrona (Ejercicio 12)
    console.log(`\n[Paso 4: Función Asíncrona - Datos de API]`);
    // Usamos await para esperar a que se complete la obtención de datos
    await obtenerUsuarios(); 

    // v. Mostrar los resultados de cada etapa en consola (Ya incluido en los logs)
    
    console.log(`\n======================================================`);
    console.log(`=== FIN DE LA FUNCIÓN PRINCIPAL (main) ===`);
    console.log(`======================================================`);
}

// Ejecución de la función principal
main();
