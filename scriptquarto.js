const formQuarto = document.getElementById("Cadastrarquarto")
const apiUrlQuarto = "http://localhost:5167/api/Quartos"
const apiUrlHotel = "http://localhost:5167/api/Hoteis"

const divCards = document.getElementById("cards");

async function listarQuartos() {
     try {
    const resposta = await fetch(apiUrlQuarto);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    } 
    const dados = await resposta.json();
    divCards.innerHTML = "";
    dados.forEach((dado) => {
      //criar elementos HTML para exibir os dados
      let card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `<h2>${dado.tipo}</h2>
                        <p>preco: ${dado.preco}</p>
                        <p>Hotel: ${dado.nomeHotel}</p>`;

      divCards.appendChild(card);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados", error);
  }
  
}
async function CadastrarQuarto(event) {
    
    event.preventDefault();
  const hotelId = document.getElementById("Hoteis").value;
  const tipo = document.getElementById("tipo").value;
  const preco = document.getElementById("preco").value;
  try {
    console.log("aqui")
    const resposta = await fetch(apiUrlQuarto, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        hotelId: hotelId,
        tipo: tipo,
        preco: preco
      }),
    });
    console.log("Resposta da API", resposta);
    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar Quartos", error);
    }
   // const dados = await resposta.json();
    //console.log("Cadastrado com sucesso", dados);
    formQuarto.reset();
    await BuscarQuartos();
  } catch (error) {
    console.log("Erro ao cadastrar o Quarto:", error);
  }
}

async function BuscarHoteis() {
  try {
    const resposta = await fetch(apiUrlHotel);
    if (!resposta.ok) {
      throw new Error("Erro HTTP: ${resposta.status}");
    }
    const dados = await resposta.json();
    //aqui vai o resto do código

    const selecthotel = document.getElementById("Hoteis");
    selecthotel.innerHTML = "<option value = '' >Selecione um hotel </option>";
    dados.forEach((dado)=> {
        const option = document.createElement("option");
        option.value =dado.id;
        option.textContent = dado.nome;
        selecthotel.appendChild(option);
    })



  } catch (error) {
    console.log("Erro ao buscar os dados", error);
  }
  
}


listarQuartos();
BuscarHoteis();
  formQuarto.addEventListener("submit", CadastrarQuarto);
