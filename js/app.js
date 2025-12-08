// js/app.js

import { Cliente, APIService } from "./classes.js";
import { gerarHTMLClientes, validarCampos, contarClientes } from "./utils.js";

const API_URL = "https://crudcrud.com/api/SEU_TOKEN/clientes";

const api = new APIService(API_URL);

const form = document.getElementById("formCliente");
const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const listaDiv = document.getElementById("listaClientes");

// Atualiza tela
async function atualizarLista() {
    const lista = await api.listar();

    // Quantidade total usando reduce()
    const total = contarClientes(lista);

    listaDiv.innerHTML = `
        <p>Total de clientes: ${total}</p>
        ${gerarHTMLClientes(lista)}
    `;

    adicionarEventosExcluir();
}

// Captura evento de cadastro
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = inputNome.value;
    const email = inputEmail.value;

    if (!validarCampos(nome, email)) {
        alert("Preencha corretamente os campos.");
        return;
    }

    const cliente = new Cliente(nome, email);

    await api.criar(cliente);

    inputNome.value = "";
    inputEmail.value = "";

    atualizarLista();
});

// Eventos de excluir (event delegation-like)
function adicionarEventosExcluir() {
    const botoes = document.querySelectorAll(".btnExcluir");

    botoes.forEach(botao => {
        botao.addEventListener("click", async (e) => {
            const id = e.target.dataset.id;
            await api.excluir(id);
            atualizarLista();
        });
    });
}

// Carrega lista inicial
atualizarLista();
