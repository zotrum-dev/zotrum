import { criarBotaoWhatsapp } from "./componentes.js"
import {criarBlocoServico} from "./componentes.js"
import {criarBlocoServico2} from "./componentes.js"
import {criarPlanoServico} from "./componentes.js"
import {criaManutencaoServico} from "./componentes.js"
import {criarFAQ} from "./componentes.js"


const meuBotaoWhatsApp = [
  {
    link:`https://wa.me/5573981459793?text=Ol%C3%A1!%20Estou%20no%20celular%20e%20quero%20tirar%20uma%20d%C3%BAvida.`
  }
]

// Botao de whatsApp flutuante fixo

const containerWhatsApp = document.querySelector(".whatsapp")

const htmlGerandoBotaoWhats = meuBotaoWhatsApp.map(botao => {
  return criarBotaoWhatsapp(botao.link)
})

containerWhatsApp.innerHTML = htmlGerandoBotaoWhats.join('')


// Bloco de texto em lista 

const meuBlocoServico = [
  {
    icone:` <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>smartphone</title><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.5 6h3M5 6.8v10.4c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C7.28 22 8.12 22 9.8 22h4.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C19 19.72 19 18.88 19 17.2V6.8c0-1.68 0-2.52-.327-3.162a3 3 0 0 0-1.311-1.311C16.72 2 15.88 2 14.2 2H9.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C5 4.28 5 5.12 5 6.8"/></svg>`,
    nome:"Perfeita no celular",
    descricao:"A maioria dos seus clientes vai abrir pelo celular, então a página é feita pensando nele."
  },
  {
    icone:`<svg class="icon" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><title>cursor-hand-click-line</title><path fill="currentColor" d="M30.4 17.6c-1.8-1.9-4.2-3.2-6.7-3.7q-1.65-.45-3.3-.6c2.8-3.3 2.3-8.3-1-11.1s-8.3-2.3-11.1 1s-2.3 8.3 1 11.1c.6.5 1.2.9 1.8 1.1v2.2l-1.6-1.5c-1.4-1.4-3.7-1.4-5.2 0c-1.4 1.4-1.5 3.6-.1 5l4.6 5.4c.2 1.4.7 2.7 1.4 3.9c.5.9 1.2 1.8 1.9 2.5v1.9c0 .6.4 1 1 1h13.6c.5 0 1-.5 1-1v-2.6c1.9-2.3 2.9-5.2 2.9-8.1v-5.8c.1-.4 0-.6-.2-.7m-22-9.4c0-3.3 2.7-5.9 6-5.8c3.3 0 5.9 2.7 5.8 6c0 1.8-.8 3.4-2.2 4.5v-5a3.4 3.4 0 0 0-3.4-3.2c-1.8-.1-3.4 1.4-3.4 3.2v5.2c-1.7-1-2.7-2.9-2.8-4.9M28.7 24c.1 2.6-.8 5.1-2.5 7.1c-.2.2-.4.4-.4.7v2.1H14.2v-1.4c0-.3-.2-.6-.4-.8c-.7-.6-1.3-1.3-1.8-2.2c-.6-1-1-2.2-1.2-3.4c0-.2-.1-.4-.2-.6l-4.8-5.7c-.3-.3-.5-.7-.5-1.2c0-.4.2-.9.5-1.2c.7-.6 1.7-.6 2.4 0l2.9 2.9v3l1.9-1V7.9c.1-.7.7-1.3 1.5-1.2c.7 0 1.4.5 1.4 1.2v11.5l2 .4v-4.6c.1-.1.2-.1.3-.2c.7 0 1.4.1 2.1.2v5.1l1.6.3v-5.2l1.2.3c.5.1 1 .3 1.5.5v5l1.6.3v-4.6c.9.4 1.7 1 2.4 1.7z" class="clr-i-outline clr-i-outline-path-1"/><path fill="none" d="M0 0h36v36H0z"/></svg>`,
    nome:"Botão de WhatsApp",
    descricao:"O cliente toca e já abre a conversa com você, com mensagem pronta."
  },
  {
    icone:`  <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 48 48"><title>web</title><g fill="none" stroke="currentColor" stroke-width="3"><path stroke-linejoin="round" d="M3 24a21 21 0 1 0 42 0a21 21 0 1 0-42 0"/><path stroke-linejoin="round" d="M15 24a9 21 0 1 1 18 0a9 21 0 1 1-18 0"/><path stroke-linecap="round" d="M4.5 31h39m-39-14h39"/></g></svg>`,
    nome:"Publicação no ar",
    descricao:"Eu cuido da publicação e, se quiser, configuro seu domínio próprio."
  
  }
]

const containerBlocoServico = document.querySelector(".ul-servico")

const htmlGeradoBlocoServico = meuBlocoServico.map(texto => {
  return criarBlocoServico(texto.icone, texto.nome, texto.descricao)
})

containerBlocoServico.innerHTML = htmlGeradoBlocoServico.join('')


// 2º bloco de texto 

const meu2BlocoTexto = [
  {
    numero:"1",
    nome:"Conversa rápida",
    descricao:"Você me conta sobre o negócio e envia os textos e imagens que tiver"
  },
  {
    numero:"2",
    nome:"Proposta e entrada",
    descricao:"Combinamos prazo e valor. Começo o trabalho com 50% de entrada."
  },
  {
    numero:"3",
    nome:"Entrega e ajustes",
    descricao:"Você aprova a página, faço os ajustes e só acertamos e restante."
  },
]

const container2BlocoServico = document.querySelector(".blocos-Servico")

const htmlGeradoBlocoservico2 = meu2BlocoTexto.map(texto2 => {
  return criarBlocoServico2(texto2.numero, texto2.nome, texto2.descricao)
})

container2BlocoServico.innerHTML = htmlGeradoBlocoservico2.join('')


// card de plano pagamento 

const meuPlanoPagemento = [
  {
    nome:" ESSENCIAL",
    preco:" R$ 400",
    lista1:" Landing",
    lista2:" Botão de WhatsApp",
    lista3:" 1 rodada de ajuste",
    lista4:" Suporte por 15 dias",
    botao:" https://www.asaas.com/000/c/f9hl9nmqykxnvmv5",
    botao:" https://wa.me/5573981459793?text=Ol%C3%A1!%20Quero%20negociar%20a%20entrada%20de%2050%25%20do%20plano%20Essencial."
  },
  {
    nome:" RECOMENDADO",
    preco:" R$ 700",
    lista1:" Landing",
    lista2:" Botão de WhatsApp",
    lista3:" 3 rodadas de ajustes",
    lista4:" Suporte por 30 dias",
    botao:" https://www.asaas.com/000/c/a8648u9eowsdit6p",
    botao:" https://wa.me/5573981459793?text=Ol%C3%A1!%20Quero%20negociar%20a%20entrada%20de%2050%25%20do%20plano%20Recomendado."
  },
  {
    nome:"COMPLETO",
    preco:"R$ 1.200",
    lista1:" Tudo completo",
    lista2:" Botão de WhatsApp",
    lista3:" 5 rodadas de ajustes",
    lista4:" Suporte por 90 dia",
    botao1:" https://www.asaas.com/000/c/m9wt7hjychsy8qad",
    botao2:" https://wa.me/5573981459793?text=Ol%C3%A1!%20Quero%20negociar%20a%20entrada%20de%2050%25%20do%20plano%20Completo.",
    selecao:"selecao"
  },
]

const containerPlano = document.querySelector(".servico3")

const htmlGeradoPlano = meuPlanoPagemento.map(plano => {
  return criarPlanoServico(plano.selecao, plano.nome, plano.preco, plano.lista1, plano.lista2, plano.lista3, plano.lista4, plano.botao1, plano.botao2)
})

containerPlano.innerHTML = htmlGeradoPlano.join('')

// Card manutencao servico 

const meuServicoManutencao = [
  {
    nome:" Básico",
    preco:" R$ 80/mês",
    lista1:" Hospedagem inclusa",
    lista2:" Backup de segurança",
    lista3:" Correção de bugs",
    botao:" https://www.asaas.com/000/c/whkio8rjw0m5ndoi",
    texto:" Assinar Básico"
  },
  {
    nome:" Plus",
    preco:" R$ 120/mês",
    lista1:" Tudo do plano Básico incluso",
    lista2:" 1 hora de edição por mês (trocar texto/foto)",
    lista3:" Relatório de visitas",
    botao:" https://www.asaas.com/000/c/und7nrnibrob3gm5",
    texto:" Assinar Plus"
  },
  
  {
    
    nome:" Anual",
    preco:" R$ 1.000/anual",
    lista1:" Tudo do plano Plus incluso",
    lista2:" Economize R$200 (2 meses grátis)",
    lista3:" Suporte prioritário",
    botao:" https://www.asaas.com/000/c/j41gr5f1wpr63kef",
    texto:" Assinar Anual",
    selecao:`selecao`
   
  },
]

const containerManutencaoServico = document.querySelector(".card-manutencao")

const htmlManutencaoCard = meuServicoManutencao.map(manutencao => {
  return criaManutencaoServico(manutencao.selecao, manutencao.nome, manutencao.preco, manutencao.lista1, manutencao.lista2, manutencao.lista3, manutencao.botao, manutencao.texto)
})

containerManutencaoServico.innerHTML = htmlManutencaoCard.join('')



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


const meuFAQ = [
  {
    nome:"Quanto tempo leva para ficar pronta?",
    resposta:"Em geral, de 3 a 7 dias depois que eu receber os textos e imagens. Combinamos o prazo exato na proposta."
  },
  {
    nome:"Preciso ter domínio e hospedagem?",
    resposta:"Não. Eu publico a página para você e explico as opções de domínio próprio (como.com.br) se quiser um endereço personalizado."
  },
  {
    nome:"E se quiser mudar algo depois?",
    resposta:"Os ajustes combinados estão incluídos. Mudanças futuras podem ser feitas à parte, com um valor combinado antes."
  },
  {
    nome:"Como é o pagamento?",
    resposta:"50% de entrada para começar e o restante na aprovação final. Aceito Pix. Ou se preferir pagar 100% a entrada."
  }
]

const containerFAQ = document.querySelector(".FAQ2")

const htmlFAQGerado = meuFAQ.map(FAQ => {
  return criarFAQ(FAQ.nome, FAQ.resposta)
})

containerFAQ.innerHTML = htmlFAQGerado.join('')
