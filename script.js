const formulogar = document.getElementById("formlogar");
const nomelogin = document.getElementById("nome");
const senhalogin = document.getElementById("senha");
const botaologar = document.getElementById("entrar");
const botaocriarconta = document.getElementById("criarconta");
const formcriar = document.getElementById("formcriar");
const criarnome = document.getElementById("criarnome");
const criarsenha = document.getElementById("criarsenha");
const criaridade = document.getElementById("idade");
const criarcpf = document.getElementById("cpf");
const confirmesenha = document.getElementById("confirm");
const salvarconta = document.getElementById("botaoconfirm");
const nomesaudacao = document.getElementById("nomeSaudacao");
const versaldo = document.getElementById("mostrarsaldo");
const saldoatual = document.getElementById("saldo");
const botaodepositar = document.getElementById("dep");
const botaosacar = document.getElementById("saque");
const botaopix = document.getElementById("pix");
const botaohistorico = document.getElementById("historico");
const painel = document.getElementById("iframe");
const criardeposito = document.getElementById("valordeposito");
const criarsaque = document.getElementById("valorsaque");
const chavepix = document.getElementById("chavePix");
const valorpix = document.getElementById("valorPix");
const confirmarpix = document.getElementById("confirmarPix");
const confirmarsaque = document.getElementById("confirmarSaque");
const confirmardeposito = document.getElementById("confirmarDeposito");
const contas = JSON.parse(localStorage.getItem("usuarios")) || [];
const logado = JSON.parse(localStorage.getItem("logado"));
const textohistorico = document.getElementById("historicotransacao");
const historico = JSON.parse(localStorage.getItem("Historico")) || [];
let historicologado = JSON.parse(localStorage.getItem("historicoatual")) || [];

function salvarUsuarios(lista) {
  localStorage.setItem("usuarios", JSON.stringify(lista));
}

function criarConta() {
  const nome = criarnome.value;
  const idade = Number(criaridade.value);
  const cpf = criarcpf.value;
  const senha = criarsenha.value;
  const confirmsenha = confirmesenha.value;

  if (nome === "") {
    return alert("Preencha todos os campos!");
  }

  if (nome.length < 2) {
    return alert("O nome deve ter pelo menos 2 caracteres");
  }

  if (/\d/.test(nome)) {
    return alert("O nome não pode possuir numeros");
  }

  if (contas.find((u) => u.nome === nome)) {
    return alert("Esse usuario ja está cadastrado");
  }

  if (isNaN(idade)) {
    return alert("Digite uma idade valida");
  }

  if (idade <= 16) {
    return alert("Você precisa ter no mínimo 16 anos para criar uma conta");
  }

  if (idade > 120) {
    return alert("Você precisa ser uma pessoa viva para criar uma conta");
  }

  if (idade === "") {
    return alert("Preencha todos os campos!");
  }

  if (isNaN(cpf)) {
    return alert("Digite apenas numeros no seu CPF");
  }

  if (contas.find((u) => u.cpf === cpf)) {
    return alert("Esse cpf ja esta cadastrado");
  }

  if (cpf === "") {
    return alert("Preencha todos os campos!");
  }

  if (confirmsenha !== senha) {
    return alert("As senhas não são iguais");
  }

  if (confirmsenha === "") {
    return alert("Preencha todos os campos!");
  }

  contas.push({
    nome: nome,
    idade: idade,
    cpf: cpf,
    senha: senha,
    saldo: 0,
    saque: 0,
    admin: false,
  });

  salvarUsuarios(contas);

  alert("Bem-vindo ao Moon " + nome + "!");
  window.location.href = "login.html";
}

function login() {
  const nome = nomelogin.value;
  const senha = senhalogin.value;

  usuario = contas.find((u) => u.nome === nome);
  if (!usuario) {
    return alert("Usuario não existe");
  }

  if (usuario.senha !== senha) {
    return alert("senha incorreta");
  }

  logarusuario(usuario);

  window.location.href = "menu.html";
}

function logarusuario(usu) {
  localStorage.setItem("logado", JSON.stringify(usu));
}

function abrirpagina(pagina) {
  painel.src = pagina;
}

function depositar() {
  let limpo = criardeposito.value.replace(",", ".");
  const valor = Number(limpo) * 100;
  if (isNaN(valor) || valor <= 0) {
    return alert("Digite um valor válido para depósito.");
  }
  if (valor > logado.saque) {
    return alert("Você não possui essa quantia de dinheiro");
  }

  banco = contas.find((u) => u.nome === logado.nome);

  logado.saque -= valor;
  logado.saldo += valor;
  banco.saque = logado.saque;
  banco.saldo = logado.saldo;
  salvarUsuarios(contas);
  logarusuario(logado);

  historico.push({
    de: logado.nome,
    tipo: "depósito",
    valor: valor,
    data: new Date(),
  });

  salvarHistorico(historico);

  alert("Depósito realizado com sucesso! atualize a página");
}

function sacar() {
  let limpo = criarsaque.value.replace(",", ".");
  const valor = Number(limpo) * 100;
  if (isNaN(valor) || valor <= 0) {
    return alert("Digite um valor válido para saque.");
  }

  if (valor > logado.saldo) {
    return alert("Saldo insuficiente para saque.");
  }

  banco = contas.find((u) => u.nome === logado.nome);

  logado.saldo -= valor;
  logado.saque += valor;
  banco.saque = logado.saque;
  banco.saldo = logado.saldo;
  salvarUsuarios(contas);
  logarusuario(logado);

  historico.push({
    de: logado.nome,
    tipo: "saque",
    valor: valor,
    data: new Date(),
  });

  salvarHistorico(historico);

  alert("Saque realizado com sucesso! atualize a página");
}

function fazerPix() {
  const chave = chavepix.value;
  let limpo = valorpix.value.replace(",", ".");
  const valor = Number(limpo) * 100;

  destinatario = contas.find((u) => u.cpf === chave || u.nome === chave);

  if (isNaN(valor) || valor <= 0) {
    return alert("Digite um valor válido");
  }

  if (valor > logado.saldo) {
    return alert("Saldo insuficiente");
  }

  if (!destinatario) {
    return alert("Esta chave não é valida");
  }

  banco = contas.find((u) => u.nome === logado.nome);

  logado.saldo -= valor;
  destinatario.saldo += valor;

  banco.saldo = logado.saldo;

  salvarUsuarios(contas);
  logarusuario(logado);

  historico.push({
    de: logado.nome,
    para: destinatario.nome,
    tipo: "pix",
    valor: valor,

    data: new Date(),
  });
  salvarHistorico(historico);

  alert("Pix realizado com sucesso! atualize a página");
}

function salvarHistorico(historic) {
  localStorage.setItem("Historico", JSON.stringify(historic));
}

function logarhistorico() {
  historicologado = historico.filter(
    (h) => h.de === logado.nome || h.para === logado.nome,
  );
  localStorage.setItem("historicoatual", JSON.stringify(historicologado));
}

function atualizahistorico() {
  if (!historicologado || historicologado.length === 0) {
    textohistorico.innerHTML = "<li>Nenhuma transação realizada</li>";
    return;
  }

  textohistorico.innerHTML = historicologado
    .map((h) => {
      if (h.tipo === "pix") {
        if (h.de === logado.nome) {
          return `<li>Você enviou um Pix de R$ ${(h.valor / 100).toLocaleString("pt-BR")} para ${h.para}</li>`;
        } else {
          return `<li>Você recebeu um Pix de R$ ${(h.valor / 100).toLocaleString("pt-BR")} de ${h.de}</li>`;
        }
      }
      if (h.tipo === "depósito" || h.tipo === "saque") {
        return `<li>Tipo: ${h.tipo} - R$ ${(h.valor / 100).toLocaleString("pt-BR")}</li>`;
      }

      return "";
    })
    .join("");
}

if (formulogar) {
  localStorage.removeItem("logado");
  localStorage.removeItem("historicoatual");
  formulogar.addEventListener("submit", function (event) {
    event.preventDefault();
    login();
  });
}

if (formcriar) {
  localStorage.removeItem("logado");
  localStorage.removeItem("historicoatual");
  formcriar.addEventListener("submit", function (event) {
    event.preventDefault();
    criarConta();
  });
}

if (versaldo) {
  if (!logado) {
    window.location.href = "login.html";
  }
  nomesaudacao.textContent = logado.nome;
  saldoatual.textContent = (logado.saldo / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  versaldo.addEventListener("change", function () {
    if (versaldo.checked) {
      saldoatual.classList.add("mostrar");
    } else {
      saldoatual.classList.remove("mostrar");
    }
  });

  botaohistorico.addEventListener("click", logarhistorico());
}

if (confirmardeposito) {
  confirmardeposito.addEventListener("click", function (event) {
    event.preventDefault();
    depositar();
  });
}

if (confirmarsaque) {
  confirmarsaque.addEventListener("click", function (event) {
    event.preventDefault();
    sacar();
  });
}

if (confirmarpix) {
  confirmarpix.addEventListener("click", function (event) {
    event.preventDefault();
    fazerPix();
  });
}

if (textohistorico) {
  window.addEventListener("load", function () {
    atualizahistorico();
  });
}
