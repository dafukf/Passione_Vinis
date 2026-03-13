const cepInput = document.getElementById('cep')
const enderecoDiv = document.querySelector('.oculto')
const rua = document.getElementById('rua')
const bairro = document.getElementById('bairro')
const cidade = document.getElementById('cidade')
const estado = document.getElementById('estado')

cepInput.addEventListener('input', function () {
    let cep = cepInput.value.replace(/\D/g, '')

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((resposta) => resposta.json())
        .then((dados) => {
            if (dados.erro) {
                alert('CEP não encontrado')
                return
            }

            rua.value = dados.logradouro
            rua.readOnly = true
            bairro.value = dados.bairro
            bairro.readOnly = true
            cidade.value = dados.localidade
            cidade.readOnly = true
            estado.value = dados.uf
            estado.readOnly = true

            enderecoDiv.classList.remove('oculto')
            enderecoDiv.classList.add('cadastro-form')
        })
        .catch(() => {
            alert('Erro ao buscar o CEP')
        })
})
