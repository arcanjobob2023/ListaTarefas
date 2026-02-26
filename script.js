let lista = [];

const itemInput = document.getElementById("itemInput");
const removerInput = document.getElementById("removerInput");
const buscarNomeInput = document.getElementById("buscarNomeInput");
const buscarPosicaoInput = document.getElementById("buscarPosicaoInput");
const listaUl = document.getElementById("lista");
const resultado = document.getElementById("resultado");

const btnAdicionar = document.getElementById("btnAdicionar");
const btnRemover = document.getElementById("btnRemover");
const btnBuscarNome = document.getElementById("btnBuscarNome");
const btnBuscarPosicao = document.getElementById("btnBuscarPosicao");

function atualizarLista() {
    listaUl.innerHTML = "";

    lista.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${index} - ${item}`;
        listaUl.appendChild(li);
    });
}

btnAdicionar.addEventListener("click", () => {
    const item = itemInput.value.trim();

    if (item === "") {
        alert("Digite um item válido!");
        return;
    }

    lista.push(item);
    itemInput.value = "";
    atualizarLista();
});

btnRemover.addEventListener("click", () => {
    const item = removerInput.value.trim();
    const index = lista.indexOf(item);

    if (index !== -1) {
        lista.splice(index, 1);
        resultado.innerText = "Item removido com sucesso!";
    } else {
        resultado.innerText = "Item não encontrado!";
    }

    removerInput.value = "";
    atualizarLista();
});

btnBuscarNome.addEventListener("click", () => {
    const item = buscarNomeInput.value.trim();
    const index = lista.indexOf(item);

    if (index !== -1) {
        resultado.innerText = `Item encontrado na posição ${index}`;
    } else {
        resultado.innerText = "Item não encontrado!";
    }

    buscarNomeInput.value = "";
});

btnBuscarPosicao.addEventListener("click", () => {
    const pos = parseInt(buscarPosicaoInput.value);

    if (!isNaN(pos) && pos >= 0 && pos < lista.length) {
        resultado.innerText = `Item na posição ${pos}: ${lista[pos]}`;
    } else {
        resultado.innerText = "Posição inválida!";
    }

    buscarPosicaoInput.value = "";
});