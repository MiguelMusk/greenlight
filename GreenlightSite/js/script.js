// -------------------- ANO AUTOMÁTICO --------------------
document.addEventListener("DOMContentLoaded", () => { 
  document.getElementById("year").textContent = new Date().getFullYear();
});

// -------------------- CONTADOR REGRESSIVO --------------------
function startCountdown() {
  const targetDate = new Date("2025-09-27T08:30:00").getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      document.getElementById("timer").innerHTML = "<strong>Chegou o dia! 🌱</strong>";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days.toString().padStart(2, "0");
    document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
    document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}
document.addEventListener("DOMContentLoaded", startCountdown);

// -------------------- MOSTRAR MAIS PRODUTOS --------------------
document.addEventListener("DOMContentLoaded", function () {
  const btnMostrarMais = document.getElementById('btnMostrarMais');
  const produtosOcultos = document.querySelectorAll('.card.planta.mais');

  btnMostrarMais.addEventListener('click', function () {
    if (btnMostrarMais.textContent === 'Mostrar mais') {
      produtosOcultos.forEach(produto => produto.style.display = 'flex');
      btnMostrarMais.textContent = 'Mostrar menos';
    } else {
      produtosOcultos.forEach(produto => produto.style.display = 'none');
      btnMostrarMais.textContent = 'Mostrar mais';
      document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// -------------------- CARRINHO --------------------
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const btnCarrinho = document.getElementById("btnCarrinho");
const modal = document.getElementById("carrinhoModal");
const closeCarrinho = document.getElementById("closeCarrinho");
const listaCarrinho = document.getElementById("listaCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");
const finalizarCompra = document.getElementById("finalizarCompra");
const pixArea = document.getElementById("pixArea");
const codigoRetirada = document.getElementById("codigoRetirada");

// Ícone flutuante do carrinho
const cartIcon = document.getElementById("cart-icon");
const cartCount = document.getElementById("cart-count");

// Abrir/fechar modal
btnCarrinho.addEventListener("click", () => modal.style.display = "block");
cartIcon.addEventListener("click", () => modal.style.display = "block");
closeCarrinho.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });

// Adicionar item ao carrinho
document.querySelectorAll(".addCarrinho").forEach(btn => {
  btn.addEventListener("click", () => {
    const nome = btn.getAttribute("data-nome");
    const preco = parseFloat(btn.getAttribute("data-preco"));
    carrinho.push({ nome, preco });
    atualizarCarrinho();
  });
});

// Atualizar carrinho
function atualizarCarrinho() {
  listaCarrinho.innerHTML = "";
  let total = 0;

  carrinho.forEach((item, i) => {
    total += item.preco;

    let li = document.createElement("li");
    li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)} `;

    // botão remover
    let btnRemover = document.createElement("button");
    btnRemover.textContent = "X";
    btnRemover.style.marginLeft = "10px";
    btnRemover.style.background = "red";
    btnRemover.style.color = "white";
    btnRemover.style.border = "none";
    btnRemover.style.padding = "2px 6px";
    btnRemover.style.borderRadius = "6px";
    btnRemover.style.cursor = "pointer";

    btnRemover.addEventListener("click", () => {
      carrinho.splice(i, 1);
      atualizarCarrinho();
    });

    li.appendChild(btnRemover);
    listaCarrinho.appendChild(li);
  });

  totalCarrinho.textContent = total.toFixed(2);

  // 🔹 Atualiza contador do carrinho flutuante
  cartCount.textContent = carrinho.length;

  // Salva no localStorage
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

// Finalizar compra
finalizarCompra.addEventListener("click", () => {
  if (carrinho.length === 0) return;

  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  // Redireciona para página de pagamento
  window.location.href = "pagamento.html";
});

// -------------------- INICIALIZAÇÃO --------------------
atualizarCarrinho();
