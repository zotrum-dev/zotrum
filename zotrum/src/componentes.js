
export function criarBotaoWhatsapp(link){
  return  `
  <a href="${link}" target="_blank">
  <svg viewBox="0 0 24 24" width="30" height="30" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg> 
</a>
  `
}

export function criarBlocoServico(icone, nome, descricao){
  return `
  <div>
  <div class="iconeServico">${icone}</div> 
  <h3>${nome}</h3>
  <p>${descricao}</p>
  </div>
  `
}

export function criarBlocoServico2(numero, nome, descricao){
  return  `
  <div>
  <span>${numero}</span>
  <h4>${nome}<h4>
  <p>${descricao}</p>
  </div>
  `
}

export function criarPlanoServico(selecao, nome, preco, lista1, lista2, lista3, lista4, botao1, botao2){
  return `
  <div id="${selecao}"  class="cards1">
  <h4>${nome}<h4>
  <p class="precos">${preco}</p>
  <ul>
  <li>${lista1}</li>
  <li>${lista2}</li>
  <li>${lista3}</li>
  <li>${lista4}</li>
  </ul>
  <div class="cardBotaoPlano">
  <a href="${botao1}" target="_blank">Contratar</a>
  <p class="text-link">- ou -</p>
  <a class="negociar" href="${botao2}" target="_blank">Dividir 50%</a>
  </div>
  </div>


  `
}

export function criaManutencaoServico(selecao, nome, preco, lista1, lista2, lista3, botao, texto){
  return `
  <div class="${selecao}">
  <div class="manutencaoTexto">
  <h4>${nome}<h4>
  <p class="preco">${preco}</p>
  </div>
  <ul>
   <li>${lista1}</li>
  <li>${lista2}</li>
  <li>${lista3}</li>
  </ul>
  <div class="botaoManutencao">
   <a href="${botao}" target="_blank">${texto}</a>
   </div>
  </div>
  `
}

export function criarCardsSobre(img, nome, descricao, botao){
    return `
    <div>
     <div><img src="src/img/${img}" alt="img"></div>
     <div>
     <h3>${nome}</h3>
     <p>${descricao}</p>
     </div>
     <ul>
       <li><a href="../pages/${botao}">Link</a></li>
     </ul>
    </div>
    `
}

export function criarFAQ(nome, resposta){
  return `
  <details>
  <summary>${nome}</summary>
  <small><p>${resposta}</p></small>
  </details>
  `
}