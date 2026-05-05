//1. Ouvir o evento de quando o usuário sair do campo de CEP
document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    //validar CEP
    if(!(cepInformado.length === 8))
        return;

    // Fazer busca no viaCep
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data=> {
            // Processamento da página
            if(!data.erro){
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
            }
            else{
                alert("CEP não encontrado")
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP: ", error));
})

// Salvar dados
function salvarDados() {
    const dados = {
        cep: document.getElementById('cep').value,
        logradouro: document.getElementById('logradouro').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        numero: document.getElementById('numero').value
    };

    localStorage.setItem("endereco", JSON.stringify(dados));
}

// Restaurar Dados
window.addEventListener("load", () => {
    const dadosSalvos = localStorage.getItem("endereco");

    if (dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);

        document.getElementById('cep').value = dados.cep || "";
        document.getElementById('logradouro').value = dados.logradouro || "";
        document.getElementById('bairro').value = dados.bairro || "";
        document.getElementById('cidade').value = dados.cidade || "";
        document.getElementById('estado').value = dados.estado || "";
        document.getElementById('numero').value = dados.numero || "";
    }
});

// salvar ao enviar formulário
document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault(); // evita recarregar

    salvarDados();

    alert("Dados salvos com sucesso!");
});
