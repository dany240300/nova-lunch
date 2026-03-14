function abrirPanel(nombre){

let panel=document.getElementById("panel")
let titulo=document.getElementById("titulo")

titulo.innerText=nombre

panel.classList.add("activo")

}

function cerrarPanel(){

document.getElementById("panel").classList.remove("activo")

}

function abrirCorreo(){

document.getElementById("correo").style.display="block"

}

function cerrarCorreo(){

document.getElementById("correo").style.display="none"

}