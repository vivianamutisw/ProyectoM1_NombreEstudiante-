console.log("Bienvenido a Colorfly Studio");

const btnGenerar = document.querySelector("#generate-btn");
const selectTamano = document.querySelector("#palette-size");
const selectFormato = document.querySelector("#color-format");
const contenedorPaleta = document.querySelector("#paleta");
const toast = document.querySelector("#toast");
const btnGuardar = document.querySelector("#save-palette-btn");
const btnRecuperar = document.querySelector("#load-palette-btn");



// Estados de los colores
const coloresBloqueados = [];
const coloresHSL = [];

// Arreglo de la paleta actual
let paletaActual = [];


/* eventos de colores */

btnGenerar.addEventListener("click", alHacerClick);
btnGuardar.addEventListener("click", guardarPaleta);
btnRecuperar.addEventListener("click", recuperarPaleta);


/* generar paletas */

function alHacerClick() {
    const cantidad = Number(selectTamano.value);
    const formato = selectFormato.value;

    generarColor(formato, cantidad);
}


function generarColor(formato, cantidad) {

    const colores = [];

    contenedorPaleta.innerHTML = "";

    for (let i = 0; i < cantidad; i++) {

        console.log("Generador de color número:", i + 1);

        let h, s, l;

        // Comprobar si el color está bloqueado
        if (coloresBloqueados[i] && coloresHSL[i]) {

            h = coloresHSL[i].h;
            s = coloresHSL[i].s;
            l = coloresHSL[i].l;

        } else {

            // Generar valores HSL aleatorios
            h = Math.floor(Math.random() * 360);
            s = Math.floor(Math.random() * 101);
            l = Math.floor(Math.random() * 101);

            coloresHSL[i] = { h, s, l };
        }

        // Convertir HSL a RGB
        const [r, g, b] = hslARgb(h, s, l);

        let color;

        // Convertir al formato seleccionado
        if (formato === "HEX") {

            color = rgbAHex(r, g, b);

        } else if (formato === "RGBA") {

            color = rgbARgba(r, g, b);

        } else if (formato === "HSL") {

            color = `hsl(${h}, ${s}%, ${l}%)`;
        }

        colores.push(color);
    }

    console.log("Mi arreglo de colores:", colores);

    paletaActual = [...colores];

    // Dibujar las tarjetas
    renderizarPaleta();
}


/* icono SVG */

function obtenerIcono(tipo) {

    const iconos = {

        mover: `<svg viewBox="0 0 24 24">
            <circle cx="9" cy="5" r="1.5"/>
            <circle cx="15" cy="5" r="1.5"/>
            <circle cx="9" cy="12" r="1.5"/>
            <circle cx="15" cy="12" r="1.5"/>
            <circle cx="9" cy="19" r="1.5"/>
            <circle cx="15" cy="19" r="1.5"/>
        </svg>`,

        abierto: `<svg viewBox="0 0 24 24">
            <rect x="4" y="10" width="16" height="11" rx="2"/>
            <path d="M8 10V7a4 4 0 0 1 8 0"/>
        </svg>`,

        cerrado: `<svg viewBox="0 0 24 24">
            <rect x="4" y="10" width="16" height="11" rx="2"/>
            <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
        </svg>`,

        editar: `<svg viewBox="0 0 24 24">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>
        </svg>`,

        eliminar: `<svg viewBox="0 0 24 24">
            <path d="M3 6h18"/>
            <path d="M8 6V4h8v2"/>
            <path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v5M14 11v5"/>
        </svg>`
    };

    return iconos[tipo];
}


/* Colores  */

function esColorClaro(color) {

    const elemento = document.createElement("div");

    elemento.style.color = color;

    document.body.appendChild(elemento);

    const colorRGB = getComputedStyle(elemento).color;

    elemento.remove();

    const valores = colorRGB.match(/\d+/g).map(Number);

    const luminosidad =
        (valores[0] * 299 +
         valores[1] * 587 +
         valores[2] * 114) / 1000;

    return luminosidad > 150;
}


/* Tarjetas */

function crearTarjetaColor(color, i) {

    const bloqueColor = document.createElement("div");

    bloqueColor.className = "color-card";
    bloqueColor.style.backgroundColor = color;

    // Determinar el color de los iconos
    const colorIconos = esColorClaro(color) ? "#33343B" : "#FFFFFF";

    // Contenedor de acciones
    const acciones = document.createElement("div");

    acciones.className = "card-actions";
    acciones.style.color = colorIconos;


    /* Boton para mover */

    const botonMover = document.createElement("button");

    botonMover.className = "move-btn";
    botonMover.innerHTML = obtenerIcono("mover");
    botonMover.title = "Arrastrar para mover";
    botonMover.draggable = true;
    botonMover.type = "button";

    botonMover.addEventListener("dragstart", (evento) => {

        evento.stopPropagation();

        evento.dataTransfer.effectAllowed = "move";
        evento.dataTransfer.setData("text/plain", String(i));
    });


    /* boton dde bloquear */

    const botonBloqueo = document.createElement("button");

    botonBloqueo.className = "lock-btn";
    botonBloqueo.type = "button";

    botonBloqueo.innerHTML = coloresBloqueados[i]
        ? obtenerIcono("cerrado")
        : obtenerIcono("abierto");

    botonBloqueo.title = coloresBloqueados[i]
        ? "Desbloquear color"
        : "Bloquear color";

    botonBloqueo.addEventListener("click", (evento) => {

        evento.stopPropagation();

        coloresBloqueados[i] = !coloresBloqueados[i];

        botonBloqueo.innerHTML = coloresBloqueados[i]
            ? obtenerIcono("cerrado")
            : obtenerIcono("abierto");

        botonBloqueo.title = coloresBloqueados[i]
            ? "Desbloquear color"
            : "Bloquear color";
    });


    /* boton editar */

    const botonEditar = document.createElement("button");

    botonEditar.className = "edit-btn";
    botonEditar.innerHTML = obtenerIcono("editar");
    botonEditar.title = "Editar color";
    botonEditar.type = "button";

    botonEditar.addEventListener("click", (evento) => {

        evento.stopPropagation();

        const nuevoColor = prompt("Escribe el nuevo color:", color);

        if (nuevoColor && CSS.supports("color", nuevoColor)) {

            bloqueColor.style.backgroundColor = nuevoColor;
            codigoColor.textContent = nuevoColor;

            paletaActual[i] = nuevoColor;

            // El color editado ya no conserva sus valores HSL anteriores
            coloresHSL[i] = null;

            // El nuevo color comienza desbloqueado
            coloresBloqueados[i] = false;

            botonBloqueo.innerHTML = obtenerIcono("abierto");
            botonBloqueo.title = "Bloquear color";

            // Actualizar el contraste de los iconos
            acciones.style.color = esColorClaro(nuevoColor)
                ? "#33343B"
                : "#FFFFFF";

            mostrarNotificacion("¡Color actualizado!");

        } else if (nuevoColor) {

            mostrarNotificacion("El color introducido no es válido.");
        }
    });


    /* boton eliminar */

    const botonEliminar = document.createElement("button");

    botonEliminar.className = "delete-btn";
    botonEliminar.innerHTML = obtenerIcono("eliminar");
    botonEliminar.title = "Eliminar color";
    botonEliminar.type = "button";

    botonEliminar.addEventListener("click", (evento) => {

        evento.stopPropagation();

        paletaActual.splice(i, 1);
        coloresHSL.splice(i, 1);
        coloresBloqueados.splice(i, 1);

        renderizarPaleta();
    });


    /* agregar botones */

    acciones.appendChild(botonMover);
    acciones.appendChild(botonBloqueo);
    acciones.appendChild(botonEditar);
    acciones.appendChild(botonEliminar);


    /*codigo de color */

    const codigoColor = document.createElement("p");

    codigoColor.textContent = color;


    bloqueColor.appendChild(acciones);
    bloqueColor.appendChild(codigoColor);


    /* Mover tarjeta */

    bloqueColor.addEventListener("dragover", (evento) => {

        evento.preventDefault();
    });

    bloqueColor.addEventListener("drop", (evento) => {

        evento.preventDefault();

        const origen = Number(
            evento.dataTransfer.getData("text/plain")
        );

        if (
            origen === i ||
            origen < 0 ||
            origen >= paletaActual.length
        ) {
            return;
        }

        // Mover el color
        const colorMovido = paletaActual.splice(origen, 1)[0];

        paletaActual.splice(i, 0, colorMovido);

        // Mover sus valores HSL
        const hslMovido = coloresHSL.splice(origen, 1)[0];

        coloresHSL.splice(i, 0, hslMovido);

        // Mover su estado de bloqueo
        const bloqueoMovido = coloresBloqueados.splice(origen, 1)[0];

        coloresBloqueados.splice(i, 0, bloqueoMovido);

        renderizarPaleta();
    });


    /* copiar codigo  */

    bloqueColor.addEventListener("click", () => {

        navigator.clipboard.writeText(color)
            .then(() => {

                mostrarNotificacion("¡Color copiado!");

            })
            .catch(() => {

                mostrarNotificacion("No se pudo copiar el color.");
            });
    });


    // Agregar la tarjeta al contenedor
    contenedorPaleta.appendChild(bloqueColor);
}


function renderizarPaleta() {

    contenedorPaleta.innerHTML = "";

    for (let i = 0; i < paletaActual.length; i++) {

        crearTarjetaColor(paletaActual[i], i);
    }
}


/* convertir de hsl a rbg */

function hslARgb(h, s, l) {

    s = s / 100;
    l = l / 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;

    const x = c * (
        1 - Math.abs(((h / 60) % 2) - 1)
    );

    const m = l - c / 2;

    let r, g, b;

    if (h < 60) {
        r = c;
        g = x;
        b = 0;

    } else if (h < 120) {
        r = x;
        g = c;
        b = 0;

    } else if (h < 180) {
        r = 0;
        g = c;
        b = x;

    } else if (h < 240) {
        r = 0;
        g = x;
        b = c;

    } else if (h < 300) {
        r = x;
        g = 0;
        b = c;

    } else {
        r = c;
        g = 0;
        b = x;
    }

    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);

    return [r, g, b];
}


/* rgb a hex */

function rgbAHex(r, g, b) {

    r = r.toString(16).padStart(2, "0");
    g = g.toString(16).padStart(2, "0");
    b = b.toString(16).padStart(2, "0");

    return `#${r}${g}${b}`;
}


/* rbg a rgba */

function rgbARgba(r, g, b) {

    return `rgba(${r}, ${g}, ${b}, 1)`;
}


/* notificaciones */

function mostrarNotificacion(mensaje) {

    toast.textContent = mensaje;

    setTimeout(() => {

        toast.textContent = "";

    }, 2000);
}


/* guardar paleta */

function guardarPaleta() {

    localStorage.setItem(
        "paletaGuardada",
        JSON.stringify(paletaActual)
    );

    localStorage.setItem(
        "coloresHSLGuardados",
        JSON.stringify(coloresHSL)
    );

    localStorage.setItem(
        "coloresBloqueadosGuardados",
        JSON.stringify(coloresBloqueados)
    );

    mostrarNotificacion("¡Paleta guardada correctamente!");
}


/* recuperar paleta */

function recuperarPaleta() {

    const paletaGuardada = localStorage.getItem("paletaGuardada");

    const coloresHSLGuardados = localStorage.getItem(
        "coloresHSLGuardados"
    );

    const coloresBloqueadosGuardados = localStorage.getItem(
        "coloresBloqueadosGuardados"
    );

    if (!paletaGuardada) {

        mostrarNotificacion("No hay ninguna paleta guardada.");

        return;
    }

    try {

        const paletaRecuperada = JSON.parse(paletaGuardada);

        if (!Array.isArray(paletaRecuperada)) {
            throw new Error("La paleta guardada no es válida.");
        }

        paletaActual = paletaRecuperada;

        // Recuperar valores HSL
        const hslRecuperados = coloresHSLGuardados
            ? JSON.parse(coloresHSLGuardados)
            : [];

        coloresHSL.length = 0;

        for (let i = 0; i < paletaActual.length; i++) {

            coloresHSL[i] = hslRecuperados[i] ?? null;
        }

        // Recuperar estados de bloqueo
        const bloqueosRecuperados = coloresBloqueadosGuardados
            ? JSON.parse(coloresBloqueadosGuardados)
            : [];

        coloresBloqueados.length = 0;

        for (let i = 0; i < paletaActual.length; i++) {

            coloresBloqueados[i] = bloqueosRecuperados[i] ?? false;
        }

        renderizarPaleta();

        mostrarNotificacion("¡Paleta recuperada correctamente!");

    } catch (error) {

        console.error("Error al recuperar la paleta:", error);

        mostrarNotificacion("No se pudo recuperar la paleta.");
    }
}
