
export function criarCards(icone ,nome, descricao){
    return `
    <div>
    <div>${icone}</div>
     <h3>${nome}</h3>
     <p>${descricao}</p>
    </div>
    `
}



export function criarCardsOferta(icone, nome, descricao, preco){
    return `
    <div>
      <div class="imgCombos">${icone}</div>
      <div class="textoOferta">
      <h3>${nome}</h3>
      <p>${descricao}</p>
      </div>
      <div class="precoTexto"><p class="precoOferta">${preco}</p></div>
    </div>
    `
}

export function criarCardsAvaliacao( icone, nome, descricao, avaliacao){
    return `
    <div>
      
      <div class="textoAvaliacao">
      <div>${icone}</div>
        <p class="p-avaliacao">${descricao}</p>
      </div>
      <div class="nomeAvaliacao">
        <p>${avaliacao}</p>
      </div>
    
      
    </div>
    `
}

export function criarDetails(nome, resposta){
  return `
  <details>
    <summary>${nome}</summary>
    <p>${resposta}</p>
  </details>
  `
}