const formHotel = document.getElementById("Cadastrarhotel");
const apiUrlHotel = "http://localhost:5167/api/Hoteis";
const divCards = document.getElementById("cards");

async function listarHoteis() {
  try {
    const resposta = await fetch(apiUrlHotel);
    if (!resposta.ok) {
      throw new Error("Erro HTTP: ${resposta.status}");
    }
    const dados = await resposta.json();
    divCards.innerHTML = "";
    dados.forEach((dado) => {
      //criar elementos HTML para exibir os dados
      let card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `<h2>Nome: ${dado.nome}</h2>
            <p>Cidade: ${dado.cidade} </p>
            <p>Quantidade Estrelas: ${dado.qtdEstrelas}</p>
                <button onclick ="mostrarDetalhes(${dado.id})">Ver Detalhes</button>
            <div id="detalhes_hotel_${dado.id}" style="display: none;">
            </div>`;

      divCards.appendChild(card);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados", error);
  }
}

async function mostrarDetalhes(hotelId) {
  console.log("ENTREI", hotelId);
  const detalheDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
  if (detalheDiv.style.display === "none") {
    detalheDiv.style.display = "block";
    mostrarQuartos(hotelId);
  } else {
    detalheDiv.style.display = "none";
    detalheDiv.innerHTML = ""; // Limpa os detalhes para evitar duplicação
  }
}

async function mostrarQuartos(hotelId) {
  try {
    const resposta = await fetch(`${apiUrlHotel}/${hotelId}`);
    if (resposta.ok) {
      const hotel = await resposta.json();
      console.log("quartos: ", hotel.quartos);
      const detalheDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
      let quartosHTML = "<h4>Quartos:</h4>";
      hotel.quartos.forEach((quarto) => {
        quartosHTML += `<div class="quarto-card">
        <h5>Tipo: ${quarto.tipo}</h5>
        <p>Preço: R$${quarto.preco}</p>
        </div>`;
      });
      detalheDiv.innerHTML += quartosHTML;
    }
  } catch (error) {
    console.error("Erro ao carregar quartos:", error);
  }
}

async function Cadastrarhotel(event) {
  event.preventDefault();
  const Nome = document.getElementById("nome").value;
  const Cidade = document.getElementById("cidade").value;
  const QuantidadeEstrelas = document.getElementById("qtdEstrelas").value;
  try {
    console.log("aqui");
    const resposta = await fetch(apiUrlHotel, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: Nome,
        cidade: Cidade,
        qtdEstrelas: QuantidadeEstrelas,
      }),
    });
    console.log("Resposta da API", resposta);
    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar Hoteis", error);
    }
    // const dados = await resposta.json();
    //console.log("Cadastrado com sucesso", dados);
    formCadastro.reset();
    await BuscarHoteis();
  } catch (error) {
    console.log("Erro ao cadastrar o Hotel:", error);
  }
}

listarHoteis();

formHotel.addEventListener("submit", Cadastrarhotel);

