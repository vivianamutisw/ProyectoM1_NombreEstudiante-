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