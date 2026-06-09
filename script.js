document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  const topo = document.getElementById("topo");

  menuBtn.addEventListener("click", function () {
    menu.classList.toggle("ativo");
  });

  function animarNumero(id, fim) {
    const elemento = document.getElementById(id);
    let numero = 0;

    const intervalo = setInterval(function () {
      numero++;
      elemento.textContent = numero + "%";

      if (numero >= fim) {
        clearInterval(intervalo);
      }
    }, 22);
  }

  animarNumero("prod", 95);
  animarNumero("agua", 88);
  animarNumero("solo", 92);

  function revelarElementos() {
    document.querySelectorAll(".reveal").forEach(function (el) {
      const posicao = el.getBoundingClientRect().top;
      const alturaTela = window.innerHeight;

      if (posicao < alturaTela - 90) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", function () {
    topo.style.display = window.scrollY > 400 ? "block" : "none";
    revelarElementos();
  });

  revelarElementos();

  topo.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const perguntas = [
    {
      pergunta: "Qual prática ajuda a proteger o solo contra erosão?",
      opcoes: ["Queimada", "Plantio direto", "Desmatamento", "Desperdício de água"],
      correta: 1
    },
    {
      pergunta: "Qual tecnologia pode ajudar no monitoramento das lavouras?",
      opcoes: ["Drones e sensores", "Descarte de lixo no campo", "Uso sem planejamento", "Desmatamento"],
      correta: 0
    },
    {
      pergunta: "Por que preservar nascentes é importante?",
      opcoes: ["Para proteger a água", "Para gastar mais recursos", "Para reduzir a biodiversidade", "Para aumentar a erosão"],
      correta: 0
    },
    {
      pergunta: "Qual é uma vantagem da rotação de culturas?",
      opcoes: ["Empobrecer o solo", "Aumentar pragas", "Melhorar a fertilidade do solo", "Desperdiçar água"],
      correta: 2
    },
    {
      pergunta: "Qual é o objetivo do agro sustentável?",
      opcoes: ["Produzir destruindo a natureza", "Equilibrar produção e preservação", "Usar recursos sem controle", "Parar toda produção rural"],
      correta: 1
    }
  ];

  let perguntaAtual = 0;
  let pontos = 0;

  const perguntaEl = document.getElementById("pergunta");
  const opcoesEl = document.getElementById("opcoes");
  const resultadoEl = document.getElementById("resultado");
  const iniciarBtn = document.getElementById("iniciarQuiz");

  iniciarBtn.addEventListener("click", iniciarQuiz);

  function iniciarQuiz() {
    perguntaAtual = 0;
    pontos = 0;
    iniciarBtn.style.display = "none";
    resultadoEl.textContent = "";
    mostrarPergunta();
  }

  function mostrarPergunta() {
    opcoesEl.innerHTML = "";
    resultadoEl.textContent = "";

    if (perguntaAtual >= perguntas.length) {
      perguntaEl.textContent = "Fim do Quiz!";
      resultadoEl.textContent = "Você acertou " + pontos + " de " + perguntas.length + " perguntas.";
      iniciarBtn.textContent = "Jogar Novamente";
      iniciarBtn.style.display = "inline-block";
      return;
    }

    const atual = perguntas[perguntaAtual];
    perguntaEl.textContent = atual.pergunta;

    atual.opcoes.forEach(function (opcao, index) {
      const botao = document.createElement("button");
      botao.textContent = opcao;
      botao.addEventListener("click", function () {
        responder(index);
      });
      opcoesEl.appendChild(botao);
    });
  }

  function responder(index) {
    const atual = perguntas[perguntaAtual];
    const botoes = document.querySelectorAll(".opcoes button");

    botoes.forEach(function (botao, i) {
      botao.disabled = true;

      if (i === atual.correta) {
        botao.classList.add("correta");
      }

      if (i === index && i !== atual.correta) {
        botao.classList.add("errada");
      }
    });

    if (index === atual.correta) {
      pontos++;
      resultadoEl.textContent = "Resposta correta!";
    } else {
      resultadoEl.textContent = "Resposta incorreta. A resposta correta foi: " + atual.opcoes[atual.correta];
    }

    setTimeout(function () {
      perguntaAtual++;
      mostrarPergunta();
    }, 1800);
  }
});
