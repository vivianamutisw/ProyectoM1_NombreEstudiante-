console.log('bienvenido a clorfly')


const btnGenerar = document.querySelector('#generate-btn');
const selectTamano = document.querySelector('#palette-size');
const selectFormato = document.querySelector('#color-format');
const contenedorPaleta = document.querySelector('#paleta');
const toast = document.querySelector('#toast');
const btnGuardar = document.querySelector('#save-palette-btn');
const btnRecuperar = document.querySelector('#load-palette-btn');

const coloresBloqueados = [];
const coloresHSL = [];
let paletaActual = [];

//console.log(btnGenerar);
//console.log(selectTamano);
//console.log(selectFormato);
//console.log(contenedorPaleta);
//console.log(toast);


// Agregar un evento de clic al botón "Generar paleta"
btnGenerar.addEventListener("click", alHacerClick);
btnGuardar.addEventListener("click", guardarPaleta);
btnRecuperar.addEventListener("click", recuperarPaleta);

function alHacerClick() {
    const cantidad = Number(selectTamano.value);
    const formato = selectFormato.value;
    
   // console.log("¡Click! El botón funciona 🎉");
   // console.log("Cantidad de colores", cantidad);
   // console.log("Formato de color", formato);
    generarColor(formato, cantidad );
}

function generarColor(formato, cantidad) {
    const colores = []; 
    

    contenedorPaleta.innerHTML = "";

    for (let i = 0; i < cantidad; i++) {
    console.log("Generador de color numero:", i + 1);    
    
    
    let h, s, l;

    if (coloresBloqueados[i] && coloresHSL[i]) {

         h = coloresHSL[i].h;
         s = coloresHSL[i].s;
         l = coloresHSL[i].l;

    } else {

    h = Math.floor(Math.random() * 360);
    s = 70;
    l = 60;

    coloresHSL[i] = { h, s, l };
}

        const [r, g, b] = hslARgb(h, s, l);

        let color;

        if (formato === "HEX") {
            color = rgbAHex(r, g, b);

        } else if (formato === "RGBA") {
            color = rgbARgba(r, g, b);

        } else if (formato === "HSL") {
            color = `hsl(${h}, ${s}%, ${l}%)`;
        }

        console.log("Color final:", color);

        colores.push(color);
        
    }

    console.log("Mi arreglo de colores:", colores);
    
    
paletaActual = [...colores];

    for (let i = 0; i < colores.length; i++) {
    crearTarjetaColor(colores[i], i);

};  
}


function crearTarjetaColor(color, i) {
    const bloqueColor = document.createElement("div");
    bloqueColor.className = "color-card";
    bloqueColor.style.backgroundColor = color;

    const botonBloqueo = document.createElement("button");
    botonBloqueo.className = "lock-btn";
    botonBloqueo.textContent = coloresBloqueados[i] ? "🔒" : "🔓";

    botonBloqueo.addEventListener("click", (evento) => {
        evento.stopPropagation();

        coloresBloqueados[i] = !coloresBloqueados[i];

        botonBloqueo.textContent = coloresBloqueados[i] ? "🔒" : "🔓";
    });

    const codigoColor = document.createElement("p");
    codigoColor.textContent = color;

    bloqueColor.appendChild(botonBloqueo);
    bloqueColor.appendChild(codigoColor);

    bloqueColor.addEventListener("click", () => {
        navigator.clipboard.writeText(color);

        toast.textContent = "¡Color copiado!";

        setTimeout(() => {
            toast.textContent = "";
        }, 2000);
    });

    contenedorPaleta.appendChild(bloqueColor);
}
 

function hslARgb(h, s, l) {
    s = s/ 100;
    l = l / 100;    

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;

    let r, g, b;
    if (h <60) { r= c; g = x; b = 0; }
    else if (h < 120) { r = x; g = c; b = 0; }
    else if (h < 180) { r = 0; g = c; b = x; }
    else if (h < 240) { r = 0; g = x; b = c; }
    else if (h < 300) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }

r = Math.round((r + m) * 255);
g = Math.round((g + m) * 255);
b = Math.round((b + m) * 255);

return [r, g, b];

}

console.log(hslARgb(0, 100, 50));    
console.log(hslARgb(120, 100, 50));
console.log(hslARgb(240, 100, 50));  
console.log(hslARgb(180, 100, 50));


function rgbAHex(r, g, b) {
    r = r.toString(16).padStart(2, '0');
    g = g.toString(16).padStart(2, '0');
    b = b.toString(16).padStart(2, '0');
    return `#${r}${g}${b}`;
}

function rgbARgba(r, g, b) {
    return `rgba(${r}, ${g}, ${b}, 1)`;
}

// console.log(rgbAHex(255, 0, 0));     
// console.log(rgbAHex(59, 130, 246)); 
// console.log(rgbARgba(59, 130, 246)); 


function guardarPaleta() {
    localStorage.setItem("paletaGuardada", JSON.stringify(paletaActual));
    localStorage.setItem("coloresHSLGuardados", JSON.stringify(coloresHSL));

    toast.textContent = "¡Paleta guardada correctamente!";

    setTimeout(() => {
        toast.textContent = "";
    }, 2000);
}

function recuperarPaleta() {
    const paletaGuardada = localStorage.getItem("paletaGuardada");
    const coloresHSLGuardados = localStorage.getItem("coloresHSLGuardados");

    if (paletaGuardada) {
        paletaActual = JSON.parse(paletaGuardada);
        coloresHSL.length = 0;
        coloresHSL.push(...JSON.parse(coloresHSLGuardados));

        contenedorPaleta.innerHTML = "";

       for (let i = 0; i < paletaActual.length; i++) {
    crearTarjetaColor(paletaActual[i], i);
}
    }
}