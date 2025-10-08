const API_URL = "http://localhost:8080/tarefas";

async function carregarTarefas() {
  const resp = await fetch(API_URL);
  const tarefas = await resp.json();
  const container = document.getElementById("tarefas");

  if (tarefas.length === 0) {
    container.innerHTML += "<p>Nenhuma tarefa cadastrada.</p>";
    return;
  }

  tarefas.forEach(t => {
    const dataTermino = new Date(t.dataTermino + "T23:59:59");
    const estaAtrasada = dataTermino < new Date();

    const tarefaDiv = document.createElement("div");
    tarefaDiv.classList.add("tarefa");
    if (estaAtrasada) {
        tarefaDiv.classList.add("atrasada");
    }

    const maxLength = 100;
    let detalhamento = t.detalhamento || "";
    let textoExibido = detalhamento;

    let precisaLeiaMais = false;
    if (detalhamento.length > maxLength) {
        textoExibido = detalhamento.substring(0, maxLength) + "...";
        precisaLeiaMais = true;
    }

    tarefaDiv.innerHTML = `
        <h3>${t.titulo}</h3>
        <p><b>Responsável:</b> ${t.responsavel}</p>
        <p><b>Prazo:</b> ${t.dataTermino}</p>
        <br/>
        <p class="detalhamento">${textoExibido}</p>
        ${precisaLeiaMais ? '<button class="btn-leia-mais">Leia mais</button>' : ''}
    `;

    container.appendChild(tarefaDiv);

    if (precisaLeiaMais) {
        const btn = tarefaDiv.querySelector(".btn-leia-mais");
        const p = tarefaDiv.querySelector(".detalhamento");
        let expandido = false;

        btn.addEventListener("click", () => {
            if (!expandido) {
                p.textContent = detalhamento;
                btn.textContent = "Leia menos";
                expandido = true;
            } else {
                p.textContent = textoExibido;
                btn.textContent = "Leia mais";
                expandido = false;
            }
        });
    }
});


}

document.addEventListener("DOMContentLoaded", carregarTarefas);
