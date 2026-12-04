const inputSobre = document.querySelector(".buscaCard")
const cardsSobre = document.querySelector(".containerCardSobre")

let nichos = []

function renderizarCards(lista) {
  if (!cardsSobre) return

  if (lista.length === 0) {
    cardsSobre.innerHTML = `<p>Nenhum nicho encontrado.</p>`
    return
  }

  cardsSobre.innerHTML = lista
    .map(
      (card) => `
      <div class="cardSobre">
        <div class="sobreIMG">
          <img src="zotrum/src/img/${card.img}" alt="${card.nome ?? "img"}">
        </div>
        <div class="sobreTexto">
          <h3>${card.nome}</h3>
          <p>${card.descricao}</p>
        </div>
        <ul>
          <li><a href="zotrum/pages/${card.botao}">Ver</a></li>
        </ul>
      </div>
    `
    )
    .join("")
}

function filtrarNichos(termo = "") {
  const busca = termo.toLowerCase().trim()

  if (!busca) {
    return nichos
  }

  return nichos.filter((card) => {
    const nicho = String(card.nicho ?? "").toLowerCase()
    const nome = String(card.nome ?? "").toLowerCase()
    const descricao = String(card.descricao ?? "").toLowerCase()

    return (
      nicho.includes(busca) ||
      nome.includes(busca) ||
      descricao.includes(busca)
    )
  })
}

async function iniciarCards() {
  try {
    const res = await fetch("zotrum/src/nichos.json")
    if (!res.ok) {
      throw new Error(`Erro ao carregar nichos.json: ${res.status}`)
    }
    nichos = await res.json()
    renderizarCards(nichos)
  } catch (err) {
    console.error(err)
    if (cardsSobre) {
      cardsSobre.innerHTML = `<p>Não foi possível carregar os nichos.</p>`
    }
  }
}

if (inputSobre) {
  inputSobre.addEventListener("input", (e) => {
    const filtrados = filtrarNichos(e.target.value)
    renderizarCards(filtrados)
  })
}

iniciarCards()



document.querySelector(".btn-enviar").addEventListener("click", function (){
    const nome = document.getElementById("nome").value  
    const plano = document.getElementById("plano").value   
    if( nome === '' || plano === ''){
        alert("Por favor, preencha seu nome e escolha um plano.")

        return
    }

    const numeroWhatsApp = "5573981459793"

    const mensagem = `
    Olá! Meu nome é ${nome}. Gostaria e saber mais sobre o plano ${plano}
    `

    const mensagemFormatada = encodeURIComponent(mensagem)

    const linkFinal = `https://wa.me/${numeroWhatsApp}?text=${mensagemFormatada}`;

    window.open(linkFinal, '_blank')
    
});





