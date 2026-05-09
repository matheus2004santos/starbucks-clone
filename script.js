const circulo = document.querySelector(".circulo")
const imagem = document.querySelector(".starbucks")

function trocarVisual(cor, imagemSrc) {

    circulo.style.background = cor

    imagem.src = imagemSrc
}