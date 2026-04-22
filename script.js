// Seleção de elementos
const form = document.getElementById('form-produto');
const tabela = document.getElementById('tabela-corpo');
const buscaInput = document.getElementById('busca');

// Elementos do Resumo
const totalItensEl = document.getElementById('total-itens');
const valorTotalEl = document.getElementById('valor-total');
const totalCategoriasEl = document.getElementById('total-categorias');

// Carregar dados do LocalStorage ou começar vazio
let estoque = JSON.parse(localStorage.getItem('meuEstoque')) || [];

// Função para salvar no LocalStorage
function salvarNoStorage() {
    localStorage.setItem('meuEstoque', JSON.stringify(estoque));
}

// Função para atualizar os números do Dashboard
function atualizarResumo() {
    const totalItens = estoque.length;
    const valorTotal = estoque.reduce((acc, produto) => acc + Number(produto.preco), 0);
    const categoriasUnicas = [...new Set(estoque.map(p => p.categoria))].length;

    totalItensEl.innerText = totalItens;
    valorTotalEl.innerText = `R$ ${valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    totalCategoriasEl.innerText = categoriasUnicas;
}

// Função para renderizar a tabela
function renderizarTabela(dadosParaMostrar = estoque) {
    tabela.innerHTML = '';

    dadosParaMostrar.forEach((produto, index) => {
        const tr = document.createElement('tr');
        tr.className = "border-b hover:bg-slate-50 transition";
        
        tr.innerHTML = `
            <td class="px-6 py-4 font-medium text-slate-900">${produto.nome}</td>
            <td class="px-6 py-4">
                <span class="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-bold">${produto.categoria}</span>
            </td>
            <td class="px-6 py-4">R$ ${Number(produto.preco).toFixed(2)}</td>
            <td class="px-6 py-4 text-center">
                <button onclick="removerItem(${index})" class="text-red-500 hover:text-red-700 p-2">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;
        tabela.appendChild(tr);
    });

    atualizarResumo();
}

// Evento de Adicionar Produto
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const novoProduto = {
        nome: document.getElementById('nome').value,
        categoria: document.getElementById('categoria').value,
        preco: document.getElementById('preco').value
    };

    estoque.push(novoProduto);
    salvarNoStorage();
    renderizarTabela();
    form.reset();
});

// Função para remover item
function removerItem(index) {
    if(confirm("Deseja remover este produto?")) {
        estoque.splice(index, 1);
        salvarNoStorage();
        renderizarTabela();
    }
}

// Novos seletores
const filtroCategoria = document.getElementById('filtro-categoria');

// Função Mestra de Filtragem
function filtrarProdutos() {
    const termoBusca = buscaInput.value.toLowerCase();
    const categoriaSelecionada = filtroCategoria.value;

    const produtosFiltrados = estoque.filter(produto => {
        // Condição 1: O nome deve bater com a busca
        const bateNome = produto.nome.toLowerCase().includes(termoBusca);
        
        // Condição 2: A categoria deve bater ou ser "todos"
        const bateCategoria = categoriaSelecionada === 'todos' || produto.categoria === categoriaSelecionada;

        return bateNome && bateCategoria;
    });

    renderizarTabela(produtosFiltrados);
}

// Ouvintes de eventos para os filtros
buscaInput.addEventListener('input', filtrarProdutos);
filtroCategoria.addEventListener('change', filtrarProdutos);

// Inicialização
renderizarTabela();