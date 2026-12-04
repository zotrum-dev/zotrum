import { criarIconeWhatsapp } from './componentes.js';
import {criarCards} from './componentes.js'
import {criarCardsOferta} from './componentes.js'
import {criarCardsAvaliacao} from './componentes.js';
import {criarDetails} from './componentes.js'

const meuWhatsapp = [
    {
        link:`https://wa.me/5573981459793?text=Ol%C3%A1%21%20Vim%20pelo%20site%20e%20gostaria%20de%20conhecer%20o%20card%C3%A1pio.%20Poderia%20me%20informar%20os%20valores%20e%20as%20op%C3%A7%C3%B5es%20dispon%C3%ADveis%3F`
    }
]

const containerWhatsapp = document.querySelector(".WhtasApp")

const htmlGeraWhatsapp = meuWhatsapp.map(link => {
    return criarIconeWhatsapp(link.link)
})

containerWhatsapp.innerHTML = htmlGeraWhatsapp.join('')

const botao = document.querySelector(".menu-toggle")
const menu = document.querySelector(".menu-nav")

botao.addEventListener("click", () => {
    menu.classList.toggle('ativo')

    if(menu.classList.contains('ativo')){
        botao.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>hamburger-close</title><path fill="currentColor" d="M3 6h10v2H3zm0 10h10v2H3zm0-5h12v2H3zm13-4l-1.42 1.39L18.14 12l-3.56 3.61L16 17l5-5z"/></svg>
        <style>

        .menu-toggle{
        color:black;
        position:absolute;
        right:12rem;
        top:1rem;
        animation-name:menu;
        animation-duration: 1s;
        }

        
        </style>`
       
    } else {
        botao.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>hamburger-menu</title><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>
        
        `
    }

    menu.innerHTML = `
    

    
    <style>

  

      .menu-nav.ativo{
    display:block;
    position:absolute;
    top:0;
    right:0;
    width:15rem;
    background-color:var(--cor-branco);
    padding-top:5rem;
    color:black;
    animation-name:menu;
    animation-duration: 1s;

}
    .menu-nav ul{
      list-style:none;
      color:black;
    }

    @keyframes menu{
         from{
            transform: translateX(20px);
            
            
            
         }
         to{
            
            transform:translateX(0px);
         }
    }

    </style>

    <ul>
    <li><a href="../../../index.html">Início</a></li>
    <li><a href="#diferencial">Diferenciais</a></li>
    <li><a href="#cardapio">Cardápio</a></li>
    <li><a href="#combo">Combos</a></li>
    <li><a href="#sobre">Sobre</a></li>
    <li><a href="#avaliacao">Avaliações</a></li>
    <li><a href="#contato">Contato</a></li>
    </ul>
    `
    
})

// Cards para seção deferenciais 

const ServicoDiferenciais = [
    {
        icone:`<svg  class="icone xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>hamburger-check</title><path fill="currentColor" d="M21 9H3s0-6 9-6s9 6 9 6m-7.65 8H3v1c0 1.66 1.34 3 3 3h7.35c-.22-.63-.35-1.3-.35-2s.13-1.37.35-2m8.51-3.27A2 2 0 0 0 20 11h-9l-2.5 2L6 11H4c-1.1 0-2 .9-2 2s.9 2 2 2h10.54c1.1-1.22 2.69-2 4.46-2c1.04 0 2 .26 2.86.73m-.52 2.11l-3.59 3.59l-1.59-1.59L15 19l2.75 3l4.75-4.75z"/></svg>`,
        nome:"Ingredientes selecionados",
        desc:"Ingredientes fresquinhos e de qualidade para garantir muito mais sabor em cada mordida."
    },
    {
        icone:`<svg class="icone" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>hamburger-check</title><path fill="currentColor" d="M21 9H3s0-6 9-6s9 6 9 6m-7.65 8H3v1c0 1.66 1.34 3 3 3h7.35c-.22-.63-.35-1.3-.35-2s.13-1.37.35-2m8.51-3.27A2 2 0 0 0 20 11h-9l-2.5 2L6 11H4c-1.1 0-2 .9-2 2s.9 2 2 2h10.54c1.1-1.22 2.69-2 4.46-2c1.04 0 2 .26 2.86.73m-.52 2.11l-3.59 3.59l-1.59-1.59L15 19l2.75 3l4.75-4.75z"/></svg>`,
        nome:"Preparado na hora",
        desc:"Seu pedido é preparado na hora para chegar até você com muito sabor e qualidade."
    },
    {
        icone:`<svg class="icone" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>hamburger-check</title><path fill="currentColor" d="M21 9H3s0-6 9-6s9 6 9 6m-7.65 8H3v1c0 1.66 1.34 3 3 3h7.35c-.22-.63-.35-1.3-.35-2s.13-1.37.35-2m8.51-3.27A2 2 0 0 0 20 11h-9l-2.5 2L6 11H4c-1.1 0-2 .9-2 2s.9 2 2 2h10.54c1.1-1.22 2.69-2 4.46-2c1.04 0 2 .26 2.86.73m-.52 2.11l-3.59 3.59l-1.59-1.59L15 19l2.75 3l4.75-4.75z"/></svg>`,
        nome:"Combinações especiais",
        desc:"Molhos irresistíveis, queijos deliciosos e combinações pensadas para surpreender seu paladar."
    },
    {
        icone:`<svg class="icone" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>hamburger-check</title><path fill="currentColor" d="M21 9H3s0-6 9-6s9 6 9 6m-7.65 8H3v1c0 1.66 1.34 3 3 3h7.35c-.22-.63-.35-1.3-.35-2s.13-1.37.35-2m8.51-3.27A2 2 0 0 0 20 11h-9l-2.5 2L6 11H4c-1.1 0-2 .9-2 2s.9 2 2 2h10.54c1.1-1.22 2.69-2 4.46-2c1.04 0 2 .26 2.86.73m-.52 2.11l-3.59 3.59l-1.59-1.59L15 19l2.75 3l4.75-4.75z"/></svg>`,
        nome:"Pedido sem complicação",
        desc:"Escolha seu favorito, faça seu pedido e aproveite. Simples, rápido e prático!"
    }
];

const containerDF = document.querySelector(".cardDiferencial");

const cardsGeradoDF = ServicoDiferenciais.map(servico => {
    return criarCards(servico.icone, servico.nome, servico.desc);
})

containerDF.innerHTML = cardsGeradoDF.join('');

// Sistema de busca de catalogos e filtragem de dados

const inputCatalogo = document.querySelector(".buscaCatalogo")
const CardPesquisa = document.querySelector(".containerPesquisa")
let itensCardapio = []

function renderizarCatalogo(lista) {
    CardPesquisa.innerHTML = ''

    lista.forEach(catalogo => {
        CardPesquisa.innerHTML += `
        <div class="cardCatalogo">
            <img class="imgPesquisa" src="src/img/${catalogo.img}" alt="imagem">
            <div class="cardImpressado">
                <div class="catalogoTexto">
                    <h3>${catalogo.cardapio}</h3>
                    <p class="precoPesquisa">${catalogo.preco}</p>
                    <p>${catalogo.descricao}</p>
                </div>
                <ul>
                    <li><a href='${catalogo.botao}' target="_blank">Eu quero</a></li>
                </ul>
            </div>
        </div>
        `
    })
}

async function carregarCatalogo() {
    const res = await fetch("src/servico.json")
    const dados = await res.json()

    itensCardapio = dados
    renderizarCatalogo(itensCardapio)
}

inputCatalogo.addEventListener("input", (e) => {
    const termo = e.target.value.toLowerCase()
    const filtrados = itensCardapio.filter(catalogo =>
        catalogo.cardapio.toLowerCase().includes(termo)
    )

    renderizarCatalogo(filtrados)
})

carregarCatalogo()


// Cards para seção Combo e ofertas

const meuServicoCombos = [
    {
        icone:`<img src="src/img/comboIndividual.jpg" alt="Imagem">`,
        nome:"Combo Individual",
        desc:"Seu hambúrguer favorito acompanhado de batata frita crocante e uma bebida bem gelada para completar essa combinação deliciosa.",
        preco:"R$ 20,00"
        
    },
    {
        icone:`<img class="imgComboDuplo" src="src/img/comboDuplo.jpg" alt="Imagem">`,
        nome:"Combo Individual",
        nome:"Combo Duplo",
        desc:"Dois hambúrgueres suculentos, batata frita para compartilhar e duas bebidas geladas. A escolha perfeita para aproveitar a dois.",
        preco:"R$ 40,00"
        
    },
    {
        icone:`<img src="src/img/comboFamiliar.jpg" alt="Imagem">`,
        nome:"Combo Família",
        desc:"Uma seleção especial de hambúrgueres saborosos, acompanhamentos irresistíveis e bebidas geladas para reunir todo mundo.",
        preco:"R$ 60,00",
       
    }
]

const containerCombos = document.querySelector(".CardsOferta")

const htmlCombosGerados = meuServicoCombos.map(servico => {
    return criarCardsOferta(servico.icone ,servico.nome, servico.desc, servico.preco)
})

containerCombos.innerHTML = htmlCombosGerados.join('')

// Cards da seção avaliacao

const avaliacoes = [
    {
        icone:`<div class="avaliacao-estrelas">
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
</div>`,
       
        desc:"Atendimento maravilhoso! O hambúrguer chegou quentinho, muito bem preparado e cheio de sabor. Com certeza vou pedir novamente!",
        avaliacao:" - João Silva"
    },
    {
        icone:`<div class="avaliacao-estrelas">
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
</div>`,
       
        desc:"Experiência incrível! Hambúrguer suculento, ingredientes fresquinhos e atendimento excelente. Tudo estava perfeito, desde o pedido até a entrega!",
        avaliacao:" — Maria Oliveira"
    },
    {
        icone:`<div class="avaliacao-estrelas">
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
</div>`,
    
        desc:"Simplesmente delicioso! A batata estava crocante, o hambúrguer muito saboroso e a combinação ficou perfeita. Recomendo demais!",
        avaliacao:" — Pedro Santos"
    }
]

const containerAvaliacao = document.querySelector(".cardsAvaliacao")

const htmlAvaliacaoGerada = avaliacoes.map(avaliacao => {
    return criarCardsAvaliacao(avaliacao.icone, avaliacao.nome, avaliacao.desc, avaliacao.avaliacao)
})

containerAvaliacao.innerHTML = htmlAvaliacaoGerada.join('')



// Caixa de perguntas do FAQ

const meuFAQ = [
    {
        nome:"Como faço meu pedido?",
        resposta:"Escolha seus produtos no cardápio, adicione suas opções e finalize seu pedido pelo WhatsApp."
    },
    {
        nome:"Vocês fazem entregas?",
        resposta:"Sim! Consulte as regiões atendidas e as condições de entrega pelo nosso atendimento."
    },
    {
        nome:"Quais formas de pagamento são aceitas?",
        resposta:"Consulte as opções disponíveis pelo WhatsApp antes de finalizar seu pedido."
    },
    {
        nome:"Posso personalizar meu hambúrguer?",
        resposta:"Consulte as opções de personalização disponíveis para cada produto."
    },
    {
        nome:"Qual é o horário de funcionamento?",
        resposta:"Confira nossos horários de atendimento diretamente pelo site ou WhatsApp."
    }
]

const containerFAQ = document.querySelector(".containerFAQ")

const htmlFAQgerado = meuFAQ.map(FAQ => {
return criarDetails(FAQ.nome, FAQ.resposta)
})



containerFAQ.innerHTML = htmlFAQgerado.join('')