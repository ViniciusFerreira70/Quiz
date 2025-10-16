const confirmNomeBtn = document.getElementById('confirm-nome-btn');
const nomeContainer = document.getElementById('nome-container');
const nomeUsuarioInput = document.getElementById('nome-usuario');

const nextButton = document.getElementById('next-btn');
const QuestaoContainer = document.getElementById('questao-container');
const QuestaoElement = document.getElementById('pergunta');
const respostaButtons = document.getElementById('Botao-resposta');
const scoreContainer = document.getElementById('score-container');
const scoreElement = document.getElementById('score');
const restartButton = document.getElementById('restart-btn');

///VARIAVEIS GLOBAIS//
let shuffledQuestaos, currentQuestaoIndex;
let score = 0;
let nomeusuario = '';

//PERGUNTAS//
const Questaos = [
  { Questao: "Qual dessas não é uma linguagem de programação?", respostas: [
      { text: "Python", correct: false },
      { text: "Java", correct: false },
      { text: "HTML", correct: true },
      { text: "c#", correct: false },
  ]},
  { Questao: "Qual dessas tags é usada pra quebra de linha em HTML?", respostas: [
      { text: "<br>", correct: true },
      { text: "<b>", correct: false },
      { text: "<hr>", correct: false },
      { text: "<sub>", correct: false },
  ]},
  { Questao: "Qual a tag usada em HTML para inserir um link?", respostas: [
      { text: "<lin></lin>", correct: false },
      { text: "<s></s>", correct: false },
      { text: "<li></li>", correct: false },
      { text: "<a></a>", correct: true },
  ]},
  { Questao: "Qual a tag usada em HTML para criar uma lista ordenada?", respostas: [
      { text: "<ul></ul>", correct: false },
      { text: "<li></li>", correct: false },
      { text: "<ol></ol>", correct: true },
      { text: "<i></i>", correct: false },
  ]},
  { Questao: "Qual linguagem é utilizada para dar acabamento visual das paginas web?", respostas: [
      { text: "C#", correct:false },
      { text: "CSS", correct: true },
      { text: "C++", correct: false },
      { text: "C", correct: false },
  ]},
  { Questao: "Qual marcador digital cria uma classe?", respostas: [
    { text: "$", correct: false },
    { text: "*", correct: false },
    { text: "/", correct: false },
    { text: ".", correct: true },
  ]},
  { Questao: "Qual marcador digital cria um ID?", respostas: [
      { text: "#", correct: true },
      { text: "@", correct: false },
      { text: ".", correct: false },
      { text: "&", correct: false },
  ]},
  { Questao: "Como criar um afastamento externo dentro da borda do elemento usando CSS?", respostas: [
    { text: "padding", correct: false },
    { text: "margin", correct: true },
      { text: "space", correct: false },
      { text: "boder-radiun", correct: false },
  ]},
  { Questao: "Qual a tag usada para definir o titulo da pagina web?", respostas: [
      { text: "<title></title>", correct: true },
      { text: "<header></header>", correct: false },
      { text: "<h1></h1>", correct: false },
      { text: "<body></body>", correct: false },
  ]},
  { Questao: "Qual propriedade em CSS muda a cor do texto de um elemento ?", respostas: [
    { text: "backgound-color", correct: false },
    { text: "display", correct: false },
    { text: "backgound", correct: false },
    { text: "color", correct: true },
  ]},
  { Questao: "Qual tag é usada em html para criar um rodapé no site?", respostas: [
      { text: "<footer></footer>", correct: true },
      { text: "<header></header>", correct: false },
      { text: "<div></div>", correct: false },
      { text: "<select></select>", correct: false },
  ]},
  { Questao: "Como inserrir um comentario em HTML?", respostas: [
    { text: "//", correct: false },
    { text: "###", correct: false },
    { text: "<--!-->", correct: true },
      { text: "/**/", correct: false },
  ]},
  { Questao: "Qual a palavra-chave para criar uma variavel em javascript?", respostas: [
    { text: "const", correct: false },
    { text: "document", correct: false },
    { text: "function", correct: false },
    { text: "let", correct: true },
  ]},
  { Questao: "Qual tag usada para incluir o javascript no HTML?", respostas: [
      { text: "<script>", correct: true },
      { text: "<link>", correct: false },
      { text: "<js>", correct: false },
      { text: "<id>", correct: false },
  ]},
  { Questao: "Como declarar uma função em javascript?", respostas: [
    { text: "def", correct: false },
    { text: "function", correct: true },
      { text: "div", correct: false },
      { text: "let", correct: false },
  ]}
];

/// CAPTURA DO NOME ////
confirmNomeBtn.addEventListener('click', () => {
  const Nome = nomeUsuarioInput.value.trim();
  if (Nome === '') {
    alert('Por favor, digite seu nome antes de começar.');
    return;
  }

  nomeusuario = Nome;
  nomeContainer.classList.add('hide');
  QuestaoContainer.classList.remove('hide');
  startQuiz();
});

//// INÍCIO DO QUIZ///
function startQuiz() {
  shuffledQuestaos = Questaos.sort(() => Math.random() - 0.5);
  currentQuestaoIndex = 0;
  score = 0;
  setNextQuestao();
}

function setNextQuestao() {
  resetState();
  showQuestao(shuffledQuestaos[currentQuestaoIndex]);
}

function showQuestao(Questao) {
  QuestaoElement.textContent = Questao.Questao;
  Questao.respostas.forEach(resposta => {
    const button = document.createElement('button');
    button.textContent = resposta.text;
    button.classList.add('btn');
    button.dataset.correct = resposta.correct;
    button.addEventListener('click', selectresposta);
    respostaButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.classList.add('hide');
  respostaButtons.innerHTML = '';
}

//// SELEÇÃO DE RESPOSTA///
function selectresposta(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct === 'true';
  if (correct) score++;

  // Desativa todos os botões e marca cores
  Array.from(respostaButtons.children).forEach(button => {
    button.disabled = true;
    if (button.dataset.correct === 'true') {
      button.classList.add('correcto');
    } else {
      button.classList.add('errado');
    }
  });

  nextButton.classList.remove('hide');
  nextButton.textContent = (currentQuestaoIndex + 1 === shuffledQuestaos.length)
    ? 'Finalizar'
    : 'Próxima';
}

//// AVANÇAR ///
nextButton.addEventListener('click', () => {
  currentQuestaoIndex++;
  if (currentQuestaoIndex < shuffledQuestaos.length) {
    setNextQuestao();
  } else {
    showScore();
  }
});

/// RESULTADO FINAL ///
function showScore() {
  QuestaoContainer.classList.add('hide');
  nextButton.classList.add('hide');
  scoreContainer.classList.remove('hide');

  const total = Questaos.length;
  const percent = Math.round((score / total) * 100);

////MENSAGEM DE DESEMPENHO///
  let message = '';
  if( percent == 100){
    message = 'Uma maquina!🦾'
  }else if (percent >= 80) {
    message = 'Excelente trabalho! 🎉';
  } else if (percent >= 50) {
    message = 'Bom desempenho, continue praticando! 💪';
  } else {
    message = 'Não desanime, tente mais uma vez! 🔥';
  }

  scoreElement.textContent = `${nomeusuario}, você acertou ${score} de ${total} perguntas (${percent}%).\n${message}`;

  drawChart(percent);
}

/// GRÁFICO DE PERCENTUAL///
function drawChart(percent) {
  const ctx = document.getElementById('scoreChart').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Acertos', 'Erros'],
      datasets: [{
        data: [percent, 100 - percent],
        backgroundColor: ['#28a745', '#dc3545']
      }]
    },
    options: {
      plugins: {
        legend: { labels: { color: '#000' } }
      }
    }
  });
}

// ======== REINICIAR ==========
restartButton.addEventListener('click', () => {
  scoreContainer.classList.add('hide');
  nomeContainer.classList.remove('hide');
  nomeUsuarioInput.value = '';
});
