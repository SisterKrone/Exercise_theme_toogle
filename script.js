let produtos = [];

const form = document.getElementById("form-produto");
const lista = document.getElementById("lista-produtos");
const totalSpan = document.getElementById("total-produtos");
const somaSpan = document.getElementById("soma-precos");
const carosSpan = document.getElementById("caros");
const themeToggle = document.getElementById("toggle-theme");

function renderizarProdutos() {
  lista.innerHTML = "";

  produtos.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.nome} — R$ ${p.preco.toFixed(2)} (${p.categoria})`;
    lista.appendChild(li);
  });

  totalSpan.textContent = produtos.length;

  const soma = produtos.reduce((acc, p) => acc + p.preco, 0);
  somaSpan.textContent = soma.toFixed(2);

  const caros = produtos.filter((p) => p.preco > 50).length;
  carosSpan.textContent = caros;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const produto = {
    nome: document.getElementById("nome").value.trim(),
    preco: parseFloat(document.getElementById("preco").value),
    categoria: document.getElementById("categoria").value.trim(),
  };

  produtos.push(produto);

  form.reset();

  renderizarProdutos();
});


themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});


window.addEventListener("load", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});
