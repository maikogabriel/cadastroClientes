const API_URL = "https://crudcrud.com/api/401512def3554cce892f557a644878f9/clientes";

// Seleção de elementos do DOM
const form = document.getElementById("clienteForm");
const lista = document.getElementById("listaClientes");

// 1️⃣ Função para cadastrar cliente (POST)
async function cadastrarCliente(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const cliente = { nome, email };

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente)
    });

    form.reset();
    listarClientes(); // Atualiza a lista
}

// 2️⃣ Função para listar clientes (GET)
async function listarClientes() {
    const resposta = await fetch(API_URL);
    const clientes = await resposta.json();

    lista.innerHTML = ""; // limpa a lista

    clientes.forEach(cliente => {
        const div = document.createElement("div");
        div.className = "cliente";

        div.innerHTML = `
            <span>${cliente.nome} — ${cliente.email}</span>
            <button onclick="excluirCliente('${cliente._id}')">Excluir</button>
        `;

        lista.appendChild(div);
    });
}

// 3️⃣ Função para excluir cliente (DELETE)
async function excluirCliente(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    listarClientes();
}

// Inicializa mostrando os clientes
listarClientes();

// Evento do formulário
form.addEventListener("submit", cadastrarCliente);
