// Seleciona os botões
const btnGestao = document.getElementById('gestao');
const btnLiderancas = document.getElementById('liderancas');
const loginError = document.getElementById('login-error');
const btnAlmoxarifado = document.getElementById('almoxarifado');


// Redirecionamento ao clicar em "Lideranças"
btnLiderancas.addEventListener('click', () => {
  loginError.textContent = ""; // limpa mensagem
  window.location.href = "liderancas/index.html"; // redireciona
});

// Redirecionamento ao clicar em "Almox"
btnAlmoxarifado.addEventListener('click', () => {
  loginError.textContent = ""; // limpa mensagem
  window.location.href = "estoque/index.html"; // redireciona
});

// Redirecionamento ao clicar em "Almox"
btnGestao.addEventListener('click', () => {
  loginError.textContent = ""; // limpa mensagem
  window.location.href = "gestao/index.html"; // redireciona
});


// Função para exibir mensagem engraçada/profissional nos botões "Em breve"
function mostrarMensagemBreve() {
  loginError.textContent = "O planejador ainda não conseguiu chegar até aqui, em breve estará disponível 😉";
}
