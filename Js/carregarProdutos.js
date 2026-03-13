// importação da array de vinis
import { vinis } from './vinis.js'
const divCards = document.querySelector('#cards')
const ulMenuSecoes = document.querySelector('#menuSecoes')
const inputPesquisa = document.querySelector('#pesquisa')

//função para obter seções unicas utilizando MAP
const obterSecoes = () => {
    //criação do objeto MAP
    const secoesMap = new Map()
    vinis.forEach((elem) => {
        secoesMap.set(elem.secao.idSecao, elem.secao)
    })
    return Array.from(secoesMap.values())
}

//função para exibir os cards
const exibirCards = (listaDeProdutos) => {
    divCards.innerHTML = ''

    listaDeProdutos.forEach((elem) => {
        const card = document.createElement('div')
        card.setAttribute('class', 'card')

        card.innerHTML = `
            <img src="${elem.caminhoImagem}" alt="${elem.descricaoProduto}" title="${elem.descricaoProduto}"/>
            <h3>${elem.emoji ? elem.emoji + ' ' : ''}${elem.descricaoProduto}</h3>
            <p>${elem.caracteristicaProduto}</p>
            <span class="valorUnitario">R$ ${elem.valorUnitario.toFixed(2).replace('.', ',')}</span>
        `
        const btnAdicionar = document.createElement('button')
        btnAdicionar.textContent = 'Adicionar'
        btnAdicionar.addEventListener('click', () => {
            adicionarAoCarrinho(
                elem.idProduto,
                elem.descricaoProduto,
                elem.valorUnitario,
                elem.caminhoImagem,
            )
        })
        card.appendChild(btnAdicionar)
        divCards.appendChild(card)
    })
}

//função para filtar is vinis por seção
const filtrarProdutosPorSecao = (idSecao) => {
    let produtosFiltrados = []
    if (idSecao === 0) {
        produtosFiltrados = vinis
    } else {
        produtosFiltrados = vinis.filter(
            (elem) => elem.secao.idSecao === idSecao,
        )
    }
    exibirCards(produtosFiltrados)
}

//função para pesquisar pelos vinis
const filtrarProdutosPorInput = (textoPesquisa) => {
    const produtosFiltrados = vinis.filter((elem) =>
        elem.descricaoProduto
            .toLocaleLowerCase()
            .includes(textoPesquisa.toLowerCase()),
    )
    exibirCards(produtosFiltrados)
}

//Event Listener para receber informações do input de pesquisa
inputPesquisa.addEventListener('input', (evt) => {
    const txtInput = evt.target.value
    filtrarProdutosPorInput(txtInput)
})

//criando o menu seções
const criarMenuSecoes = () => {
    ulMenuSecoes.innerHTML = ''

    const liTodos = document.createElement('li')
    const aTodos = document.createElement('a')
    aTodos.setAttribute('href', '#')
    aTodos.textContent = 'Todos os Produtos'
    aTodos.addEventListener('click', (e) => {
        e.preventDefault()
        filtrarProdutosPorSecao(0)
    })
    liTodos.appendChild(aTodos)
    ulMenuSecoes.appendChild(liTodos)

    //link para seções especificas
    const secoes = obterSecoes()
    secoes.forEach((secao) => {
        const li = document.createElement('li')
        const a = document.createElement('a')
        a.setAttribute('href', '#')
        a.textContent = secao.nomeSecao
        a.addEventListener('click', (e) => {
            e.preventDefault()
            filtrarProdutosPorSecao(secao.idSecao)
        })
        li.appendChild(a)
        ulMenuSecoes.appendChild(li)
    })
}

//função de inicialização
const inicializar = () => {
    criarMenuSecoes()
    filtrarProdutosPorSecao(0)
}

//carregar o event listener quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', inicializar)
