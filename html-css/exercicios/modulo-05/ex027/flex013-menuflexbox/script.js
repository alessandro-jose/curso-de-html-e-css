let set = document.getElementsByClassName('nav')
let grol = document.getElementById('grol')

set[0].addEventListener('click', () => {
    set[0].style.display = 'none'
    set[1].style.display = 'block'
    grol.style.left = '0px'
})

set[1].addEventListener('click', () => {
    set[1].style.display = 'none'
    set[0].style.display = 'block'
    grol.style.left = '-150px'
})

let larguraAnterior = window.innerWidth;

function mudarTamanho() {
    let larguraAtual = window.innerWidth;

    // Só executa se cruzou a barreira dos 768px
    if (larguraAtual >= 600 && larguraAnterior < 600) {
        grol.style.left = '0px';
        set[0].style.display = 'none'
        set[1].style.display = 'none'
    } else if (larguraAtual < 600 && larguraAnterior >= 600) {
        grol.style.left = '-150px';
        set[0].style.display = 'block'
        set[1].style.display = 'none'
    }

    // Atualiza a largura para a próxima verificação
    larguraAnterior = larguraAtual;
}
