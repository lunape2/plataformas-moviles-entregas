```js

const texto = 
function funcionNegrita() {

    if (texto.style.fontWeight == "bold") {
        texto.style.fontWeight = "normal";
        document.querySelector("#btn-negrita").innerText = "Bold (Negrita)";
    } else {
        texto.style.fontWeight = "bold";
        document.querySelector("#btn-negrita").innerText = "Bold (Activado)";
    }

}


function funcionCursiva() {

    if (texto.style.fontStyle == "italic") {
        texto.style.fontStyle = "normal";
        document.querySelector("#btn-cursiva").innerText = "Italic (Cursiva)";
    } else {
        texto.style.fontStyle = "italic";
        document.querySelector("#btn-cursiva").innerText = "Italic (Activado)";
    }


function funcionSubrayado() {

    if (texto.style.textDecoration == "underline") {
        texto.style.textDecoration = "none";
        document.querySelector("#btn-subrayado").innerText = "Underline (Subrayado)";
    } else {
        texto.style.textDecoration = "underline";
        document.querySelector("#btn-subrayado").innerText = "Underline (Activado)";
    }

}


function funcionColor() {

    if (texto.style.color == "red") {
        texto.style.color = "black";
        document.querySelector("#btn-color").innerText = "Color";
    } else {
        texto.style.color = "red";
        document.querySelector("#btn-color").innerText = "Color (Activado)";
    }

}



function handlerBoton(e) {

    const funcionBoton = e.target.dataset.formato;

    switch (funcionBoton) {

        case "negrita":
            funcionNegrita();
            break;

        case "cursiva":
            funcionCursiva();
            break;

        case "subrayado":
            funcionSubrayado();
            break;

        case "color":
            funcionColor();
            break;
    }


document
    .querySelectorAll("button.btn")
    .forEach(e => e.addEventListener("click", handlerBoton));



const inputTexto = document.querySelector("#input-texto");

inputTexto.addEventListener("input", function() {

    texto.innerText = inputTexto.value;

});


let tamañoTexto = 16;



document.querySelector("#btn-aumentar").addEventListener("click", function() {

    tamañoTexto = tamañoTexto + 2;

    texto.style.fontSize = tamañoTexto + "px";

});



document.querySelector("#btn-disminuir").addEventListener("click", function() {

    tamañoTexto = tamañoTexto - 2;

    texto.style.fontSize = tamañoTexto + "px";

});






document.querySelector("#btn-izquierda").addEventListener("click", function() {

    texto.style.textAlign = "left";

});



document.querySelector("#btn-centro").addEventListener("click", function() {

    texto.style.textAlign = "center";

});



document.querySelector("#btn-derecha").addEventListener("click", function() {

    texto.style.textAlign = "right";

});
```