document.addEventListener("DOMContentLoaded", carregarDados);

const form = document.getElementById("form");
const listaProdutos = document.getElementById("lista-produtos");
const totalCustoEl = document.getElementById("total-custo");
const totalVendaEl = document.getElementById("total-venda");
const lucroTotalEl = document.getElementById("lucro-total");
const limparBtn = document.getElementById("limpar");

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const produto = document.getElementById("produto").value;
    const custo = parseFloat(document.getElementById("custo").value);
    const preco = parseFloat(document.getElementById("preco").value);

    const lucro = preco - custo;
    produtos.push({ produto, custo, preco, lucro });
    salvarDados();
    renderizarLista();

    form.reset();
});

limparBtn.addEventListener("click", () => {
    if (confirm("Deseja realmente limpar todos os dados?")) {
        produtos = [];
        salvarDados();
        renderizarLista();
    }
});

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function carregarDados() {
    renderizarLista();
}

function renderizarLista() {
    listaProdutos.innerHTML = "";
    let totalCusto = 0;
    let totalVenda = 0;
    let lucroTotal = 0;

    produtos.forEach((item, index) => {
        totalCusto += item.custo;
        totalVenda += item.preco;
        lucroTotal += item.lucro;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.produto}</td>
            <td>R$ ${item.custo.toFixed(2)}</td>
            <td>R$ ${item.preco.toFixed(2)}</td>
            <td>R$ ${item.lucro.toFixed(2)}</td>
            <td><button class="btn btn-sm btn-danger" onclick="removerProduto(${index})">Excluir</button></td>
        `;
        listaProdutos.appendChild(tr);
    });

    totalCustoEl.textContent = totalCusto.toFixed(2);
    totalVendaEl.textContent = totalVenda.toFixed(2);
    lucroTotalEl.textContent = lucroTotal.toFixed(2);
}

function removerProduto(index) {
    produtos.splice(index, 1);
    salvarDados();
    renderizarLista();
}
