const CLIENTES_URL = "http://localhost:8080/clientes";
const TERMOS_URL = "http://localhost:8080/termos";

const clienteForm = document.getElementById("cliente-form");
const termoForm = document.getElementById("termo-form");
const mensagemEl = document.getElementById("mensagem");

document.addEventListener("DOMContentLoaded", () => {
    configurarEventos();
    carregarClientes();
    carregarTermos();
});

function configurarEventos() {
    clienteForm.addEventListener("submit", salvarCliente);
    termoForm.addEventListener("submit", salvarTermo);

    document.getElementById("cancelar-cliente").addEventListener("click", limparFormularioCliente);
    document.getElementById("cancelar-termo").addEventListener("click", limparFormularioTermo);
}

function mostrarMensagem(texto, tipo = "sucesso") {
    mensagemEl.textContent = texto;
    mensagemEl.className = `mensagem ${tipo}`;

    setTimeout(() => {
        mensagemEl.className = "mensagem hidden";
        mensagemEl.textContent = "";
    }, 4000);
}

async function tratarResposta(response) {
    if (response.ok) {
        if (response.status === 204) {
            return null;
        }
        return response.json();
    }

    let erro = "Nao foi possivel concluir a operacao.";

    try {
        const dadosErro = await response.json();
        erro = dadosErro.error || JSON.stringify(dadosErro.messages) || erro;
    } catch (e) {
        erro = `Erro ${response.status} na comunicacao com a API.`;
    }

    throw new Error(erro);
}

function validarCliente(cliente) {
    if (!cliente.nome.trim() || !cliente.telefone.trim() || !cliente.email.trim()) {
        mostrarMensagem("Preencha nome, telefone e email do cliente.", "erro");
        return false;
    }

    const emailValido = /\S+@\S+\.\S+/.test(cliente.email);
    if (!emailValido) {
        mostrarMensagem("Informe um email valido para o cliente.", "erro");
        return false;
    }

    return true;
}

function validarTermo(termo) {
    if (!termo.descricao.trim() || !termo.data) {
        mostrarMensagem("Preencha descricao e data do termo.", "erro");
        return false;
    }

    return true;
}

function obterPayloadCliente() {
    return {
        nome: document.getElementById("cliente-nome").value,
        telefone: document.getElementById("cliente-telefone").value,
        email: document.getElementById("cliente-email").value,
        termoUso: document.getElementById("cliente-termo").checked
    };
}

function obterPayloadTermo() {
    const data = document.getElementById("termo-data").value;

    return {
        descricao: document.getElementById("termo-descricao").value,
        data: data ? new Date(`${data}T00:00:00`).toISOString() : "",
        status: document.getElementById("termo-status").checked
    };
}

async function carregarClientes() {
    try {
        const response = await fetch(CLIENTES_URL);
        const clientes = await tratarResposta(response);
        renderizarClientes(clientes);
    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

async function carregarTermos() {
    try {
        const response = await fetch(TERMOS_URL);
        const termos = await tratarResposta(response);
        renderizarTermos(termos);
    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

function renderizarClientes(clientes) {
    const tabela = document.getElementById("cliente-tabela");

    if (!clientes || clientes.length === 0) {
        tabela.innerHTML = "<tr><td colspan='5' class='empty-state'>Nenhum cliente cadastrado.</td></tr>";
        return;
    }

    tabela.innerHTML = clientes.map((cliente) => `
        <tr>
            <td>${escapeHtml(cliente.nome)}</td>
            <td>${escapeHtml(cliente.telefone)}</td>
            <td>${escapeHtml(cliente.email)}</td>
            <td>${cliente.termoUso ? "Aceito" : "Pendente"}</td>
            <td>
                <div class="inline-actions">
                    <button class="btn edit" onclick="preencherFormularioCliente('${cliente.id}')">Editar</button>
                    <button class="btn delete" onclick="deletarCliente('${cliente.id}')">Excluir</button>
                </div>
            </td>
        </tr>
    `).join("");
}

function renderizarTermos(termos) {
    const tabela = document.getElementById("termo-tabela");

    if (!termos || termos.length === 0) {
        tabela.innerHTML = "<tr><td colspan='4' class='empty-state'>Nenhum termo cadastrado.</td></tr>";
        return;
    }

    tabela.innerHTML = termos.map((termo) => `
        <tr>
            <td>${escapeHtml(termo.descricao)}</td>
            <td>${formatarData(termo.data)}</td>
            <td>${termo.status ? "Ativo" : "Inativo"}</td>
            <td>
                <div class="inline-actions">
                    <button class="btn edit" onclick="preencherFormularioTermo('${termo.id}')">Editar</button>
                    <button class="btn delete" onclick="deletarTermo('${termo.id}')">Excluir</button>
                </div>
            </td>
        </tr>
    `).join("");
}

async function salvarCliente(event) {
    event.preventDefault();

    const clienteId = document.getElementById("cliente-id").value;
    const cliente = obterPayloadCliente();

    if (!validarCliente(cliente)) {
        return;
    }

    const metodo = clienteId ? "PUT" : "POST";
    const url = clienteId ? `${CLIENTES_URL}/${clienteId}` : CLIENTES_URL;

    try {
        const response = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cliente)
        });

        await tratarResposta(response);
        mostrarMensagem(clienteId ? "Cliente atualizado com sucesso." : "Cliente cadastrado com sucesso.");
        limparFormularioCliente();
        carregarClientes();
    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

async function salvarTermo(event) {
    event.preventDefault();

    const termoId = document.getElementById("termo-id").value;
    const termo = obterPayloadTermo();

    if (!validarTermo(termo)) {
        return;
    }

    const metodo = termoId ? "PUT" : "POST";
    const url = termoId ? `${TERMOS_URL}/${termoId}` : TERMOS_URL;

    try {
        const response = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(termo)
        });

        await tratarResposta(response);
        mostrarMensagem(termoId ? "Termo atualizado com sucesso." : "Termo cadastrado com sucesso.");
        limparFormularioTermo();
        carregarTermos();
    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

async function preencherFormularioCliente(id) {
    try {
        const response = await fetch(`${CLIENTES_URL}/${id}`);
        const cliente = await tratarResposta(response);

        document.getElementById("cliente-id").value = cliente.id;
        document.getElementById("cliente-nome").value = cliente.nome;
        document.getElementById("cliente-telefone").value = cliente.telefone;
        document.getElementById("cliente-email").value = cliente.email;
        document.getElementById("cliente-termo").checked = cliente.termoUso;

        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

async function preencherFormularioTermo(id) {
    try {
        const response = await fetch(`${TERMOS_URL}/${id}`);
        const termo = await tratarResposta(response);

        document.getElementById("termo-id").value = termo.id;
        document.getElementById("termo-descricao").value = termo.descricao;
        document.getElementById("termo-data").value = termo.data ? termo.data.slice(0, 10) : "";
        document.getElementById("termo-status").checked = termo.status;

        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

async function deletarCliente(id) {
    const confirmou = window.confirm("Deseja realmente excluir este cliente?");
    if (!confirmou) {
        return;
    }

    try {
        const response = await fetch(`${CLIENTES_URL}/${id}`, { method: "DELETE" });
        await tratarResposta(response);
        mostrarMensagem("Cliente excluido com sucesso.");
        carregarClientes();
    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

async function deletarTermo(id) {
    const confirmou = window.confirm("Deseja realmente excluir este termo?");
    if (!confirmou) {
        return;
    }

    try {
        const response = await fetch(`${TERMOS_URL}/${id}`, { method: "DELETE" });
        await tratarResposta(response);
        mostrarMensagem("Termo excluido com sucesso.");
        carregarTermos();
    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

function limparFormularioCliente() {
    document.getElementById("cliente-id").value = "";
    document.getElementById("cliente-nome").value = "";
    document.getElementById("cliente-telefone").value = "";
    document.getElementById("cliente-email").value = "";
    document.getElementById("cliente-termo").checked = false;
}

function limparFormularioTermo() {
    document.getElementById("termo-id").value = "";
    document.getElementById("termo-descricao").value = "";
    document.getElementById("termo-data").value = "";
    document.getElementById("termo-status").checked = false;
}

function formatarData(data) {
    if (!data) {
        return "-";
    }

    return new Date(data).toLocaleDateString("pt-BR");
}

function escapeHtml(texto) {
    return String(texto ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}
