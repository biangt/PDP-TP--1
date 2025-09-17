//Integrantes:
//Andrada, Abril;
//Arias, Abigail;
//Torres, Bianca.

const prompt = require("prompt-sync")({ sigint: true });//este sirve para cortar la ejecucion con ctrl+c

// Declaración de la matriz para almacenar las tareas
let tareas = [];
let entrada, opcion, inModificar, nro;
let cantTareas = 0;

// Función para agregar una fila a las tareas
function agregarFila(tareas) {
    tareas.push([]);
}

//Funcion para guardar una fecha
function formatoFecha(fechaCualquiera) {
    let año = fechaCualquiera.getFullYear();
    let mes = fechaCualquiera.getMonth() + 1; // Sumar 1 al mes para obtener un valor legible (enero es 1)
    let dia = fechaCualquiera.getDate();

    let fechaFinal = dia + "/" + mes + "/" + año;
    return fechaFinal;
}

function contadorDeTareas(cantTareas, tipoDeTarea) {

    let contador = 0;

    for (i = 0; i < cantTareas; i++) {
        if (tareas[i][2] == tipoDeTarea) {
            contador = contador + 1
        }
    }

    return contador;
}

//Funcion para mostrar la dificultad con emojis
function mostrarDificultad(dificultad) {
    switch (dificultad.toLowerCase()) {
        case "facil":
            return "😎🟡🟡"; // o 🌕🌑🌑//por si los emojis son confusos
        case "media":
            return "😐😐🟡"; // o 🌕🌕🌑
        case "dificil":
            return "😭😭😭"; // o 🌕🌕🌕
        default:
            return "???"; // si se cargó algo inválido (no deberia pasar)
    }
}



// Función para agregar un elemento a una fila existente
function agregarElemento(tareas, fila, elemento) {
    if (fila < tareas.length) {
        tareas[fila].push(elemento);
    } else {
        console.error('La fila especificada no existe en la tareas.');
    }
}

//Funcion para obtener la altura de una matriz (la cantidad de filas que tiene o sea tareas)
function obtenerAlturaMatriz(matriz) {
    let altura = 0;

    for (let i = 0; i < matriz.length; i++) {
        if (Array.isArray(matriz[i])) {
            altura++;
        }
    }

    return altura;
}

//Funcion para buscar una tarea
function buscarTarea(tareas) {
    let nombres = []

    for (i = 0; i < obtenerAlturaMatriz(tareas); i++) {
        nombres[i] = tareas[i][0]
    }

    let coincidencias = [];

    console.log("Introduce el título de una Tarea para buscarla:");
    const input = prompt("> ").toLowerCase(); //lo pone minúscula para que no importe si el usuario pone mayusculas o minusculas
    console.log();

    coincidencias = nombres
        .map((nombre, indeentrada) => ({ nombre, indice: indeentrada }))
        .filter(item => item.nombre.toLowerCase().includes(input))
        .map(item => item.indice + 1);

    if (coincidencias.length > 0) {
        console.log("Estas son las tareas relacionadas:");
        console.log();
        coincidencias.forEach(indice => console.log(`  [${indice}] ${nombres[indice - 1]}`));
        return coincidencias;
    } else {
        console.log("No hay tareas relacionadas con la búsqueda.");
        console.log("Presione enter para continuar");
        return 0;
    }
}

//Función que evalua el valor asignado opcion modifica la lista 
function cambiarValor(entrada, nroTarea, n) {
    if (entrada == "d") {
        tareas[nroTarea - 1][n] = ""
    }
    if (entrada == "") {
        return null;
    }
    if (entrada !== "d" && entrada !== "") {
        tareas[nroTarea - 1][n] = entrada;
    }
}

// Función para ver opcion modificar los valores a cambiar de la tarea
function Modificar(nroTarea) {
    console.clear();
    console.log(`Estas editando la tarea ${tareas[nroTarea - 1][0]}`);
    console.log("-Si deseas mantener los valores de un atributo, simplemente presiona enter");
    console.log("-Si deseas dejar en blanco un atributo, escribe un espacio");
    console.log("");
    entrada = prompt("1. Descripcion: ");
    cambiarValor(entrada, nroTarea, 1);

    entrada = prompt("2. Estado: -[1] Pendiente, [2] En curso, [3] Terminada, [4] Cancelada- : ");

    while (entrada != 1 && entrada != 2 && entrada != 3 && entrada != 4 && entrada !="" && entrada !=" ") {
        console.log("Opcion invalida, elija un valor dentro de los posibles");
        entrada = prompt("2. Estado -[1] Pendiente, [2] En curso, [3] Terminada, [4] Cancelada- : ");
    }
    
    switch (entrada) {
        case "1":
            entrada = "Pendiente";
            break;
        case "2":
            entrada = "En curso";
            break;
        case "3":
            entrada = "Terminada";
            break;
        case "4":
            entrada = "Cancelada";
            break;
        default:
            console.log("El estado no se modifico");
            entrada = entrada;
            break;
    }
    cambiarValor(entrada, nroTarea, 2);

    entrada = prompt(`3. Dificultad -[1] Facil, [2] Medio, [3] Dificil- : `);

    while (entrada != 1 && entrada != 2 && entrada != 3 && entrada !="" && entrada !=" ") {
        console.log("Opcion invalida, elija un valor dentro de los posibles");
        entrada = prompt(`3. Dificultad -[1] Facil, [2] Medio, [3] Dificil- : `);
    }

    switch (entrada) {
        case "1":
            entrada = "Facil";
            break;
        case "2":
            entrada = "Medio";
            break;
        case "3":
            entrada = "Dificil";
            break;
        default:
            console.log("La dificultad no se modifico");
            entrada = entrada;
            break;
    }
    cambiarValor(entrada, nroTarea, 3);

    let fechaVen = new Date(prompt(`4. Vencimiento(formato: aaaa/mm/dd): `));
    
    if (fechaVen === "Invalid Date") {
        console.log("Fecha invalida, se guardará 'Sin datos'");
        cambiarValor(tareas, cantTareas, "Sin Datos");
    }
    else {
        cambiarValor(formatoFecha(fechaVen), nroTarea, 4);
    }

    let fechaActual = new Date();
    cambiarValor(formatoFecha(fechaActual), nroTarea, 6);

}

//Funcion que imprime los detalles de la tarea seleccionada
function verTarea(nroTarea) {
    console.clear();
    console.log(`-------------------------------------------------------`);
    console.log(`Nombre de la tarea:     ${tareas[nroTarea - 1][0]}`);
    console.log(`Descripcion:            ${tareas[nroTarea - 1][1]}`);
    console.log(`Estado:                 ${tareas[nroTarea - 1][2]}`);
    //console.log(`Dificultad:             ${tareas[nroTarea - 1][3]}`);
    let dificultad = tareas[nroTarea - 1][3];
    console.log(`Dificultad:             ${mostrarDificultad(dificultad)} (${dificultad})`);//esta linea es para que muestre los emojis
    console.log(`F. de vencimiento:      ${tareas[nroTarea - 1][4]}`);
    console.log(`F. de cracion:          ${tareas[nroTarea - 1][5]}`);
    console.log(`F. ultima modificacion: ${tareas[nroTarea - 1][6]}`);
    console.log(`-------------------------------------------------------`);
    console.log(``);
    console.log(`Si deseas editarlo presione 1 o 0 para salir`);
    let entrada = prompt("indique la opcion: ");
       while (isNaN(entrada) || entrada < 0 || entrada > 1) {
                console.log("Opcion invalida, elija un valor dentro de los posibles");
                entrada = prompt("Indique la opcion: ");
                opcion2 = parseInt(entrada);
        }
    opcion2 = parseInt(entrada);
    if (opcion2 == 1) {
        Modificar(nroTarea);
    }
    else {
        entrada = prompt("Presione enter para continuar")
    }
}

//Funcion para ver las listas de tareas segun su estado
function verTareaFiltro(opcion2) {
    switch (opcion2) {
        case 1:
            console.clear();
            console.log(`Lista de tareas: `);
            for (i = 0; i < cantTareas; i++) {
                console.log(`Tarea [${i + 1}]: ${tareas[i][0]} `);
            }
            console.log(``);
            console.log(`---¿Deseas ver el detalle de alguna?---`);
            console.log(`Introduce el numero de la tarea para verla o "0" para salir`);
            entrada = prompt("Indique la opcion: ");
            nro = parseInt(entrada);

            while (isNaN(nro) || nro < 0 || nro > cantTareas) {
                console.log("Opcion invalida, elija un valor dentro de los posibles");
                entrada = prompt("Indique la opcion: ");
                nro = parseInt(entrada);
            }
            if (nro == 0) {
                console.log("Presione enter para continuar");
                entrada = prompt("");
            }
            else {
                verTarea(nro);
            }

            break;

        case 2:
            console.clear();

            if (contadorDeTareas(cantTareas, "Pendiente") > 0) {
                console.log(`Tareas pendientes:`);
                for (i = 0; i <= cantTareas - 1; i++) {
                    if (tareas[i][2] == "Pendiente") {
                        console.log(`Tarea n[${i + 1}]: ${tareas[i][0]} `);
                    }
                }
                console.log(``);
                console.log(`---¿Deseas ver el detalle de alguna?---`);
                console.log(`Introduce el numero de la tarea para verla o "0" para salir`);
                entrada = prompt("Indique la opcion: ");
                nro = parseInt(entrada);

                if (nro == 0) {
                    entrada = prompt("");
                }
                else {
                    verTarea(nro);
                }
            }
            else {
                console.log("No existen tareas Pendientes");
                console.log("Presione enter para continuar");
                entrada = prompt("");
            }


            break;
        case 3:
            console.clear();
            if (contadorDeTareas(cantTareas, "En curso") > 0) {
                console.log(`Tareas en curso:`);
                for (i = 0; i <= cantTareas - 1; i++) {
                    if (tareas[i][2] == "En curso") {
                        console.log(`Tarea n[${i + 1}]: ${tareas[i][0]} `);
                    }
                }
                console.log(``);
                console.log(`---¿Deseas ver el detalle de alguna?---`);
                console.log(`Introduce el numero de la tarea para verla o "0" para salir`);
                entrada = prompt("Indique la opcion: ");
                nro = parseInt(entrada);

                if (nro == 0) {
                    entrada = prompt("");
                }
                else {
                    verTarea(nro);
                }
            }
            else{
                console.log("No existen tareas En Curso");
                console.log("Presione enter para continuar");
                entrada = prompt("");
            }

            break;

        case 4:
            console.clear();
            if (contadorDeTareas(cantTareas, "Terminada") > 0){
                console.log(`Tareas Terminadas: `);
                for (i = 0; i <= cantTareas - 1; i++) {
                    if (tareas[i][2] == "Terminada") {
                        console.log(`Tarea n[${i + 1}]: ${tareas[i][0]} `);
                    }
                }
                console.log(``);
                console.log(`---¿Deseas ver el detalle de alguna?---`);
                console.log(`Introduce el numero de la tarea para verla o "0" para salir`);
                entrada = prompt("Indique la opcion: ");
                nro = parseInt(entrada);
    
                if (nro == 0) {
                    entrada = prompt("");
                }
                else {
                    verTarea(nro);
                }
            }
            else{
                console.log("No existen tareas Terminadas");
                console.log("Presione enter para continuar");
                entrada = prompt("");
            }

            break;
    }
}

//Funcion que imprime el menu
function Menu() {
    console.clear();
    console.log(`
    ██████╗░██╗███████╗███╗░░██╗██╗░░░██╗███████╗███╗░░██╗██╗██████╗░░█████╗░  ░█████╗░██╗░░░░░
    ██╔══██╗██║██╔════╝████╗░██║██║░░░██║██╔════╝████╗░██║██║██╔══██╗██╔══██╗  ██╔══██╗██║░░░░░
    ██████╦╝██║█████╗░░██╔██╗██║╚██╗░██╔╝█████╗░░██╔██╗██║██║██║░░██║██║░░██║  ███████║██║░░░░░
    ██╔══██╗██║██╔══╝░░██║╚████║░╚████╔╝░██╔══╝░░██║╚████║██║██║░░██║██║░░██║  ██╔══██║██║░░░░░
    ██████╦╝██║███████╗██║░╚███║░░╚██╔╝░░███████╗██║░╚███║██║██████╔╝╚█████╔╝  ██║░░██║███████╗
    ╚═════╝░╚═╝╚══════╝╚═╝░░╚══╝░░░╚═╝░░░╚══════╝╚═╝░░╚══╝╚═╝╚═════╝░░╚════╝░  ╚═╝░░╚═╝╚══════╝
    
    ███╗░░░███╗███████╗███╗░░██╗██╗░░░██╗  ██████╗░███████╗  ████████╗░█████╗░██████╗░███████╗░█████╗░░██████╗██╗
    ████╗░████║██╔════╝████╗░██║██║░░░██║  ██╔══██╗██╔════╝  ╚══██╔══╝██╔══██╗██╔══██╗██╔════╝██╔══██╗██╔════╝██║
    ██╔████╔██║█████╗░░██╔██╗██║██║░░░██║  ██║░░██║█████╗░░  ░░░██║░░░███████║██████╔╝█████╗░░███████║╚█████╗░██║
    ██║╚██╔╝██║██╔══╝░░██║╚████║██║░░░██║  ██║░░██║██╔══╝░░  ░░░██║░░░██╔══██║██╔══██╗██╔══╝░░██╔══██║░╚═══██╗╚═╝
    ██║░╚═╝░██║███████╗██║░╚███║╚██████╔╝  ██████╔╝███████╗  ░░░██║░░░██║░░██║██║░░██║███████╗██║░░██║██████╔╝██╗
    ╚═╝░░░░░╚═╝╚══════╝╚═╝░░╚══╝░╚═════╝░  ╚═════╝░╚══════╝  ░░░╚═╝░░░╚═╝░░╚═╝╚═╝░░╚═╝╚══════╝╚═╝░░╚═╝╚═════╝░╚═╝ `);
    console.log(`   
                              ╔═══════════════════════════════════╗
                              ║      [1] Ver mis tareas           ║
                              ║      [2] Buscar mis tareas        ║
                              ║      [3] Agregar una tarea        ║​
                              ║      [0] Salir                    ║​
                              ╚═══════════════════════════════════╝ `);
}

// "Main:"
do {
    Menu();
    entrada = prompt("Indique la opcion: ");
    opcion = parseInt(entrada);// Transforma la cadena de entrada ingresada en entrada a INT 

    switch (opcion) {
        case 1:
            console.clear();
            if (tareas[0] === undefined) {
                console.log("No hay tareas cargadas");
                console.log("Presione enter para continuar");
                entrada = prompt("");
            }
            else {
                console.log(`¿Que tareas deseas ver?

                ╔═══════════════════════════════════╗
                ║      [1] Todas                    ║
                ║      [2] Pendientes               ║
                ║      [3] En curso                 ║​
                ║      [4] Terminadas               ║​
                ║​      [0] Salir                    ║​
                ╚═══════════════════════════════════╝ `);
                entrada = prompt("Indique la opcion: ");
                let opcion2 = parseInt(entrada);
                verTareaFiltro(opcion2);

            }
            break;

        case 2:
            if (cantTareas === 0) {
                console.clear();
                console.log("No hay tareas cargadas");
                console.log("Presione enter para continuar");
                entrada = prompt("");
            }
            else{
            buscarTarea(tareas);
            entrada = prompt("");
            }
            break;

        case 3:

            console.clear();
            // Agregar una fila
            agregarFila(tareas);

            inModificar = prompt("Ingrese el titulo de la tarea (al menos 4 caracteres):");

            while (inModificar.length < 4) {
                console.log("Titulo invalido o vacio, intentelo de nuevo");
                inModificar = prompt("Ingrese el titulo de la tarea (al menos 4 caracteres):");
            }

            agregarElemento(tareas, cantTareas, inModificar);
            console.log(`--------------------------------------------------------------`);
            inModificar = prompt(`Ingrese la descripcion de la tarea :`);
            if (inModificar == "") {
                agregarElemento(tareas, cantTareas, "Sin descripcion");
            }
            else {

                agregarElemento(tareas, cantTareas, inModificar);
            }
            console.log(`--------------------------------------------------------------`);
            entrada = prompt(`Elija el estado de la tarea -[1] Pendiente, [2] En curso, [3] Terminada- : `);
            inModificar = parseInt(entrada);
            switch (inModificar) {
                case 1:
                    agregarElemento(tareas, cantTareas, "Pendiente");
                    break;

                case 2:
                    agregarElemento(tareas, cantTareas, "En curso");
                    break;

                case 3:
                    agregarElemento(tareas, cantTareas, "Terminada");
                    break;

                default:
                    console.log("Opcion invalida o vacía, se asignara Pendiente por defecto");
                    agregarElemento(tareas, cantTareas, "Pendiente");
                    break;
            }
            console.log(`--------------------------------------------------------------`);
            entrada = prompt(`Elija la dificultar de la tarea -[1] Facil, [2] Medio, [3] Dificil- : `);
            inModificar = parseInt(entrada);
            switch (inModificar) {
                case 1:
                    agregarElemento(tareas, cantTareas, "Facil");
                    break;

                case 2:
                    agregarElemento(tareas, cantTareas, "Medio");
                    break;

                case 3:
                    agregarElemento(tareas, cantTareas, "Dificil");
                    break;
                default:
                    console.log("Opcion invalida o vacía, se asignara Facil por defecto");
                    agregarElemento(tareas, cantTareas, "Facil");
                    break;
            }

            console.log(`--------------------------------------------------------------`);
            let fechaVen = new Date(prompt(`¿Cuando vence? (formato: aaaa/mm/dd): `));

            if (fechaVen == "Invalid Date") {
                console.log("Fecha invalida, se guardará como 'Sin Datos'");
                agregarElemento(tareas, cantTareas, "Sin Datos");
            }
            else {
                agregarElemento(tareas, cantTareas, formatoFecha(fechaVen));
            }

            let fechaActual = new Date(); //si ponemos el date solo se pone la fecha opcion hora actual
            agregarElemento(tareas, cantTareas, formatoFecha(fechaActual));//fecha creacion
            agregarElemento(tareas, cantTareas, formatoFecha(fechaActual));//fecha ultima modificacion
            agregarElemento(tareas, cantTareas, cantTareas);//nro de la tarea

            console.log(`----TAREA CARGADA----`);
            console.log("Presione enter para continuar");

            cantTareas = cantTareas + 1;
            entrada = prompt("");
            break;

        case 0:
            console.log(`Hasta la proxima...`);
            break;
        default:
            console.log(`-OPCION NO VALIDA-`);
            console.log("Presione enter para continuar");
            entrada = prompt("");
            break;
    }

} while (opcion !== 0);