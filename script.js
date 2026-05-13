function mostrarTexto(){

    let texto = document.getElementById("textoExtra");

    if(texto.style.display === "none"){
        texto.style.display = "block";
    }else{
        texto.style.display = "none";
    }

}