const telaInicial = document.querySelector('.tela-inicial');
const iniciarBtn = document.querySelector('.iniciar-btn');
const container = document.querySelector('.container');

iniciarBtn.addEventListener('click', iniciaJogo);

function iniciaJogo() {
    telaInicial.classList.remove('mostrar');
    telaInicial.classList.add('esconder');
    container.style