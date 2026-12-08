console.log('bienvenido a clorfly')


const btnGenerar = document.querySelector('#generate-btn');
const selectTamano = document.querySelector('#palette-size');
const selectFormato = document.querySelector('#color-format');
const contenedorPaleta = document.querySelector('#paleta');
const toast = document.querySelector('#toast');

//console.log(btnGenerar);
//console.log(selectTamano);
//console.log(selectFormato);
//console.log(contenedorPaleta);
//console.log(toast);


// Agregar un evento de clic al botón "Generar paleta"
btnGenerar.addEventListener("click", alHacerClick);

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
    
    
    const h = Math.floor(Math.random() * 360);
        const s = 70;
        const l = 60;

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

    for (const color of colores) {
       
        const bloqueColor = document.createElement("div");
        bloqueColor.className = "color-card";

        const codigoColor = document.createElement("p");
        codigoColor.textContent = color;


        bloqueColor.style.backgroundColor = color;

        bloqueColor.appendChild(codigoColor);   
       
        bloqueColor.addEventListener("click", () => {
        navigator.clipboard.writeText(color);
        
        toast.textContent = "¡Color copiado!";

        setTimeout(() => {
            toast.textContent = "";
        }, 2000);
        });

        contenedorPaleta.appendChild(bloqueColor);
        //console.log("Bloque agregado:", bloqueColor);



}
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



