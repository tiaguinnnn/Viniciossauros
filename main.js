let imagem = document.getElementById('oculta');
let botao = document.getElementById('mostrarImagem');


botao.addEventListener('click', () => {
    imagem.classList.remove('fundo')
})