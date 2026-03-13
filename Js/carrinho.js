let carrinho = JSON.parse(localStorage.getItem('passione_carrinho')) || []

const iconeCarrinho = document.getElementById('btn-abrir-carrinho')
const modalCarrinho = document.getElementById('carrinho-overlay')
const btnFecharCarrinho = document.getElementById('fechar-carrinho')
const listaCarrinho = document.getElementById('lista-itens-carrinho')
const spanValorTotal = document.getElementById('carrinho-total')
const spanContador = document.getElementById('contador-carrinho')

iconeCarrinho.addEventListener('click', () => {
    modalCarrinho.classList.remove('carrinho-oculto')

    modalCarrinho.style.display = 'flex'
})

btnFecharCarrinho.addEventListener('click', () => {
    modalCarrinho.classList.add('carrinho-oculto')
    modalCarrinho.style.display = 'none'
})

window.adicionarAoCarrinho = function (id, nome, preco, imagem) {
    const discoExistente = carrinho.find((item) => item.id === id)

    if (discoExistente) {
        discoExistente.quantidade += 1
    } else {
        carrinho.push({ id, nome, preco, quantidade: 1, imagem })
    }

    salvarEAtualizar()

    modalCarrinho.classList.remove('carrinho-oculto')
    modalCarrinho.style.display = 'flex'
}

window.removerDoCarrinho = function (id) {
    carrinho = carrinho.filter((item) => item.id !== id)
    salvarEAtualizar()
}

window.alterarQuantidade = function (id, mudanca) {
    const item = carrinho.find((produto) => produto.id === id)

    if (item) {
        item.quantidade += mudanca

        if (item.quantidade <= 0) {
            window.removerDoCarrinho(id)
            return
        }
    }

    salvarEAtualizar()
}

window.atualizarQuantidadeInput = function (id, valor) {
    const item = carrinho.find((produto) => produto.id === id)
    const novaQuantidade = parseInt(valor)

    if (item) {
        if (novaQuantidade > 0) {
            item.quantidade = novaQuantidade
        } else {
            item.quantidade = 1
        }
    }

    salvarEAtualizar()
}

function salvarEAtualizar() {
    localStorage.setItem('passione_carrinho', JSON.stringify(carrinho))

    listaCarrinho.innerHTML = ''
    let total = 0
    let totalItens = 0

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = ''
    }

    carrinho.forEach((item) => {
        total += item.preco * item.quantidade
        totalItens += item.quantidade

        const li = document.createElement('li')
        li.classList.add('item-carrinho')
        li.innerHTML = li.innerHTML = `
            <img id ="img-carrinho" src="${item.imagem}" alt="${item.nome}" />
            <div class="item-detalhes">
                <h4 ${item.nome}</h4>
                <p >R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</p>
                
                <div id = "btn_alt_quantidade">
                    <button onclick="alterarQuantidade(${item.id}, -1)" >-</button>
                    
                    <input type="number" 
                        value="${item.quantidade}" 
                        min="1" 
                        onchange="atualizarQuantidadeInput(${item.id}, this.value)" 
                    
                    />
                    
                    <button onclick="alterarQuantidade(${item.id}, 1)" >+</button>
                </div>

            </div>
            <button class="remover-item" onclick="removerDoCarrinho(${item.id})>&times;</button>
        `
        !listaCarrinho.appendChild(li)
    })

    spanValorTotal.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`
    spanContador.innerText = totalItens
}

salvarEAtualizar()
