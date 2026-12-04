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