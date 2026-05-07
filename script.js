var RAPIDAPI_KEY = "de8ef9b2c1msh86a993717d2004dp12fcd8jsn50195292278e";

async function buscarExercicios() {
  var grupo = document.getElementById("grupo-muscular").value;
  var statusEl = document.getElementById("status");
  var listaEl = document.getElementById("lista-exercicios");

  if (!grupo) {
    statusEl.textContent = "Escolha um grupo muscular primeiro.";
    listaEl.innerHTML = "";
    return;
  }

  statusEl.textContent = "Carregando...";
  listaEl.innerHTML = "";

  try {
    var url = "https://exercisedb.p.rapidapi.com/exercises/bodyPart/" + encodeURIComponent(grupo) + "?limit=20&offset=0";

    var resposta = await fetch(url, {
      method: "GET",
      headers: {
        "x-rapidapi-key": RAPIDAPI_KEY,
        "x-rapidapi-host": "exercisedb.p.rapidapi.com",
        "Content-Type": "application/json"
      }
    });

    if (!resposta.ok) {
      throw new Error("Erro " + resposta.status);
    }

    var dados = await resposta.json();

    if (dados.length === 0) {
      statusEl.textContent = "Nenhum exercício encontrado.";
      return;
    }

    statusEl.textContent = dados.length + " exercícios encontrados";

    for (var i = 0; i < dados.length; i++) {
      var ex = dados[i];

      var card = document.createElement("div");
      card.className = "card";
      card.innerHTML =
        "<h3>" + ex.name + "</h3>" +
        "<span class='tag'>" + ex.target + "</span>" +
        "<span class='tag equipamento'>" + ex.equipment + "</span>";

      listaEl.appendChild(card);
    }

  } catch (erro) {
    statusEl.textContent = "Erro ao buscar: " + erro.message;
  }
}
