console.log('bienvenido a clorfly')


const btnGenerar = document.querySelector('#generate-btn');
const selectTamano = document.querySelector('#palette-size');
const selectFormato = document.querySelector('#color-format');
const contenedorPaleta = document.querySelector('#paleta');
const toast = document.querySelector('#toast');



console.log(btnGenerar);
console.log(selectTamano);
console.log(selectFormato);
console.log(contenedorPaleta);
console.log(toast);


// Agregar un evento de clic al botón "Generar paleta"
btnGenerar.addEventListener("click", alHacerClick);
function alHacerClick() {
    const cantidad = Number(selectTamano.value);
    const formato = selectFormato.value;
    
   // console.log("¡Click! El botón funciona 🎉");
   // console.log("Cantidad de colores", cantidad);
   // console.log("Formato de color", formato);
    generarColor();
}

function generarColor() {
    const h = Math.floor(Math.random() * 360);  
    const s = 70
    const l = 60

    const colorHSL = `hsl(${h}, ${s}%, ${l}%)`;
    console.log(colorHSL);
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

return `rgb(${r}, ${g}, ${b})`;

}


console.log(hslARgb(0, 100, 50));    
console.log(hslARgb(120, 100, 50));
console.log(hslARgb(240, 100, 50));  
console.log(hslARgb(180, 100, 50));