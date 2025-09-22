document.addEventListener('DOMContentLoaded', () => {
  AOS.init();
  feather.replace();

  const opcoes = ['pedra', 'papel', 'tesoura'];
  const icones = { pedra: 'hexagon', papel: 'file', tesoura: 'scissors' };
  const cores = { pedra: 'blue', papel: 'green', tesoura: 'red' };

  let vitorias = 0, empates = 0, derrotas = 0;

  const escolhaJogador = document.getElementById('escolha-jogador');
  const escolhaComputador = document.getElementById('escolha-computador');
  const resultadoDisplay = document.getElementById('resultado');
  const vitoriasDisplay = document.getElementById('vitorias');
  const empatesDisplay = document.getElementById('empates');
  const derrotasDisplay = document.getElementById('derrotas');
  const botaoReiniciar = document.getElementById('reiniciar');

  document.querySelectorAll('.botao-escolha').forEach(btn => {
    btn.addEventListener('click', () => {
      jogar(btn.dataset.escolha);
    });
  });

  botaoReiniciar.addEventListener('click', reiniciarJogo);

  function jogar(escolhaJogadorValor) {
    mostrarEscolha(escolhaJogador, escolhaJogadorValor);
    animarTremer(escolhaJogador);

    escolhaComputador.innerHTML = '<i data-feather="cpu" class="text-gray-400 w-12 h-12"></i>';
    feather.replace();
    animarTremer(escolhaComputador);

    setTimeout(() => {
      const escolhaComputadorValor = opcoes[Math.floor(Math.random() * opcoes.length)];
      mostrarEscolha(escolhaComputador, escolhaComputadorValor);

      const resultado = determinarResultado(escolhaJogadorValor, escolhaComputadorValor);
      mostrarResultado(resultado);
      atualizarPontuacao(resultado);
    }, 800);
  }

  function mostrarEscolha(container, escolha) {
    container.innerHTML = `<i data-feather="${icones[escolha]}" class="text-${cores[escolha]}-500 w-12 h-12"></i>`;
    feather.replace();
  }

  function animarTremer(el) {
    el.classList.add('tremer');
    setTimeout(() => el.classList.remove('tremer'), 400);
  }

  function determinarResultado(jogador, computador) {
    if (jogador === computador) return 'empate';
    if (
      (jogador === 'pedra' && computador === 'tesoura') ||
      (jogador === 'papel' && computador === 'pedra') ||
      (jogador === 'tesoura' && computador === 'papel')
    ) return 'vitoria';
    return 'derrota';
  }

  function mostrarResultado(resultado) {
    const textos = { vitoria: 'Você ganhou! 🎉', empate: 'Empate 🤝', derrota: 'Você perdeu 😢' };
    const coresTexto = { vitoria: 'text-green-600', empate: 'text-yellow-600', derrota: 'text-red-600' };
    resultadoDisplay.textContent = textos[resultado];
    resultadoDisplay.className = `texto-resultado text-xl font-bold h-8 ${coresTexto[resultado]}`;
  }

  function atualizarPontuacao(resultado) {
    if (resultado === 'vitoria') vitorias++;
    else if (resultado === 'empate') empates++;
    else derrotas++;
    vitoriasDisplay.textContent = vitorias;
    empatesDisplay.textContent = empates;
    derrotasDisplay.textContent = derrotas;
  }

  function reiniciarJogo() {
    vitorias = 0;
    empates = 0;
    derrotas = 0;
    vitoriasDisplay.textContent = 0;
    empatesDisplay.textContent = 0;
    derrotasDisplay.textContent = 0;
    resultadoDisplay.textContent = '';
    escolhaJogador.innerHTML = '<i data-feather="help-circle" class="text-gray-400 w-12 h-12"></i>';
    escolhaComputador.innerHTML = '<i data-feather="help-circle" class="text-gray-400 w-12 h-12"></i>';
    feather.replace();
  }
});
