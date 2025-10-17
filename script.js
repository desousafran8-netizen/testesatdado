// URL do Apps Script (adicione a sua depois de publicar o script no Google)
const SCRIPT_URL = "";

// Elementos principais
const form = document.getElementById("cadastroForm");
const tabelaBody = document.querySelector("#tabelaPessoas tbody");
const cadastroSection = document.getElementById("cadastroSection");
const listaSection = document.getElementById("listaSection");
const btnCadastro = document.getElementById("btnCadastro");
const btnLista = document.getElementById("btnLista");

let pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

// Alternar telas
btnCadastro.onclick = () => {
  cadastroSection.classList.remove("hidden");
  listaSection.classList.add("hidden");
};

btnLista.onclick = () => {
  cadastroSection.classList.add("hidden");
  listaSection.classList.remove("hidden");
  atualizarTabela();
};

// Calcular idade automaticamente
document.getElementById("dataNascimento").addEventListener("change", (e) => {
  const data = new Date(e.target.value);
  if (!isNaN(data)) {
    const hoje = new Date();
    let idade = hoje.getFullYear() - data.getFullYear();
    const m = hoje.getMonth() - data.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < data.getDate())) idade--;
    document.getElementById("idade").value = idade;
  }
});

// Salvar pessoa
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const pessoa = {
    nome: document.getElementById("nome").value,
    cidade: document.getElementById("cidade").value,
    dataNascimento: document.getElementById("dataNascimento").value,
    idade: document.getElementById("idade").value,
    cpf: document.getElementById("cpf").value,
    sexo: document.getElementById("sexo").value,
  };

  pessoas.push(pessoa);
  localStorage.setItem("pessoas", JSON.stringify(pessoas));

  atualizarTabela();
  form.reset();
  alert("Pessoa cadastrada com sucesso!");

  // Enviar para planilha Google (se configurado)
  if (SCRIPT_URL) {
    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(pessoa),
        headers: { "Content-Type": "application/json" },
      });
      console.log("Cadastro enviado para o Google Sheets.");
    } catch (err) {
      console.error("Erro ao enviar para o Google Sheets:", err);
    }
  }
});

// Atualizar tabela
function atualizarTabela() {
  tabelaBody.innerHTML = "";
  pessoas.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.nome}</td>
      <td>${p.cidade}</td>
      <td>${p.idade}</td>
      <td>${p.dataNascimento}</td>
      <td>${p.cpf}</td>
      <td>${p.sexo}</td>
    `;
    tabelaBody.appendChild(tr);
  });
}
