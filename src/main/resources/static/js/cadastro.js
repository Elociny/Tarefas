const API_URL = "http://localhost:8080/tarefas";

document.getElementById("form-tarefa").addEventListener("submit", async (e) => {
    e.preventDefault();

    const tarefa = {
        titulo: document.getElementById("titulo").value,
        responsavel: document.getElementById("responsavel").value,
        dataTermino: document.getElementById("dataTermino").value,
        detalhamento: document.getElementById("detalhamento").value
    };

    const mensagem = document.getElementById("mensagem");
    mensagem.textContent = "";

    try {
        const resp = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tarefa)
        });

        if (resp.ok) {
            mensagem.style.color = "green";
            mensagem.textContent = "✅ Tarefa cadastrada com sucesso!";
            setTimeout(() => window.location.href = "index.html", 1000);
        } else if (resp.status === 400) {
            const erroTexto = await resp.text();

            let msgUsuario = erroTexto;

            try {
                const erroJson = JSON.parse(erroTexto);
                if (erroJson.error) msgUsuario = erroJson.error;
                if (erroJson.message) msgUsuario = erroJson.message;
            } catch (err) {
                msgUsuario = erroTexto;
            }

            mensagem.style.color = "red";
            mensagem.textContent = "❌ Erro ao cadastrar: " + msgUsuario;
        } else {
            mensagem.style.color = "red";
            mensagem.textContent = "❌ Erro inesperado, tente novamente mais tarde.";
        }
    } catch (err) {
        mensagem.style.color = "red";
        mensagem.textContent = "❌ Não foi possível conectar com o servidor.";
    }
});
