// js/utils.js

// Função pura: recebe array e retorna HTML formatado
export function gerarHTMLClientes(lista) {
    return lista
        .map(cliente => `
            <div class="cliente">
                <span>${cliente.nome} — ${cliente.email}</span>
                <button class="btnExcluir" data-id="${cliente._id}">Excluir</button>
            </div>
        `)
        .join("");
}

// Validação simples (função pura)
export function validarCampos(nome, email) {
    if (!nome.trim() || !email.trim()) return false;
    if (!email.includes("@")) return false;
    return true;
}

// Exemplo de reduce: calcula quantidade total de clientes
export function contarClientes(lista) {
    return lista.reduce(total => total + 1, 0);
}
