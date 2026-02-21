//PARTE 1
function cifradoCesar(texto, conjunto, desplazamiento, modo = "cifrar") {

    let resultado = "";                  
    let longitud = conjunto.length;      
    if (modo === "descifrar") {
        desplazamiento = -desplazamiento;
    }
    for (let char of texto) {
        let indice = conjunto.indexOf(char.toUpperCase());
        if (indice !== -1) {
            let nuevoIndice = (indice + desplazamiento) % longitud;
            if (nuevoIndice < 0) {
                nuevoIndice += longitud;
            }
            let letraNueva = conjunto[nuevoIndice];
            if (char === char.toLowerCase()) {
                resultado += letraNueva.toLowerCase();
            } else {
                resultado += letraNueva;
            }
        } else {
            resultado += char;
        }
    }

    return resultado;
}

//PARTE 2
function cifradoAtbash(texto, conjunto) {
    let resultado = "";
    let longitud = conjunto.length;
    for (let char of texto) {
        let indice = conjunto.indexOf(char.toUpperCase());
        if (indice !== -1) {
            let nuevoIndice = longitud - 1 - indice;
            let letraNueva = conjunto[nuevoIndice];
            if (char === char.toLowerCase()) {
                resultado += letraNueva.toLowerCase();
            } else {
                resultado += letraNueva;
            }

        } else {
            resultado += char;
        }
    }

    return resultado;
}
//PARTE 3
function cifrar() {
    procesar("cifrar");
}

function descifrar() {
    procesar("descifrar");
}
//PARTE 4
function procesar(modo) {
    let texto = document.getElementById("texto").value;
    let conjunto = document.getElementById("conjunto").value;
    let desplazamiento = parseInt(document.getElementById("desplazamiento").value);
    let metodo = document.getElementById("metodo").value;
    let resultado;
    if (metodo === "cesar") {
        resultado = cifradoCesar(texto, conjunto, desplazamiento, modo);
    } else {
        resultado = cifradoAtbash(texto, conjunto);
    }

    document.getElementById("resultado").innerText = resultado;
}
//PARTE 5
function contienePalabras(texto) {
    let textoMinuscula = texto.toLowerCase();

    for (let palabra of DICCIONARIO) {

        // Buscamos palabra completa
        if (textoMinuscula.includes(" " + palabra + " ") ||
            textoMinuscula.startsWith(palabra + " ") ||
            textoMinuscula.endsWith(" " + palabra) ||
            textoMinuscula === palabra) {

            return true;
        }
    }

    return false;
}
//PARTE 6
document.getElementById("metodo").addEventListener("change", function () {
    let metodo = this.value;
    let grupo = document.getElementById("grupoDesplazamiento");
    if (metodo === "cesar") {
        grupo.style.display = "block";
    } else {
        grupo.style.display = "none";
    }
});
const selectMetodo = document.getElementById("metodo");
const inputDesplazamiento = document.getElementById("desplazamiento");

selectMetodo.addEventListener("change", function () {
    if (this.value === "atbash") {
        inputDesplazamiento.disabled = true;
        inputDesplazamiento.style.opacity = "0.5";
    } else {
        inputDesplazamiento.disabled = false;
        inputDesplazamiento.style.opacity = "1";
    }

});
