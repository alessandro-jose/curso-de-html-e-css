const botao = document.getElementById('botao-tema');
const body = document.body;

// Persistência do tema
const temasalvo = localStorage.getItem('tema');
temaEscuro(temasalvo === 'escuro');

// Função para alternar entre tema claro e escuro
function temaEscuro(tipo) {
  if (tipo == true) {
    body.classList.add('escuro');
    botao.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun preview-icon"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  } else {
    body.classList.remove('escuro');
    botao.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon preview-icon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>';
  }
}

botao.addEventListener('click', () => {
  const isescuro = body.classList.toggle('escuro');
  temaEscuro(isescuro);
  localStorage.setItem('tema', isescuro ? 'escuro' : 'claro');
});

// Scroll suave para links de navegação
const navLinks = document.querySelectorAll('.link');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight + 2;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});


// Função que faz o número contar de 0 até o valor final
function animarNumero(elemento, valorFinal, duracao) {
  let inicio = null;

  function atualizar(tempoAtual) {
    if (!inicio) inicio = tempoAtual;
    const progresso = Math.min((tempoAtual - inicio) / duracao, 1);
    
    // Calcula o número atual proporcional ao tempo
    const valorAtual = Math.floor(progresso * valorFinal);
    elemento.textContent = valorAtual + '%';

    if (progresso < 1) {
      requestAnimationFrame(atualizar);
    } else {
      elemento.textContent = valorFinal + '%'; // Garante que termine no número exato
    }
  }

  requestAnimationFrame(atualizar);
}

// Seu observer atualizado
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const barra = entry.target;
      barra.classList.add('visivel');

      // Procura o texto da porcentagem dentro do bloco pai da barra
      const textoPorcentagem = barra.parentElement.querySelector('.porcent');
      
      if (textoPorcentagem) {
        // Lê o número que está escrito no HTML (ex: "90%" vira 90)
        const valorFinal = parseInt(textoPorcentagem.textContent);
        textoPorcentagem.textContent = '0%'; // Zera antes de começar
        animarNumero(textoPorcentagem, valorFinal, 1500); // 1500ms = 1.5s (mesmo tempo do CSS)
      }

      observer.unobserve(barra);
    }
  });
}, {
  threshold: 0.3
});

document.querySelectorAll('.barra').forEach((barra) => {
  observer.observe(barra);
});


