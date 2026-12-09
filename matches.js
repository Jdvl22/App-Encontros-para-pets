function exibirMatches() {
    const lista = document.getElementById("lista-matches");
    const mensagem = document.getElementById("mensagem");

 
    const matches = JSON.parse(localStorage.getItem("matches")) || [];

    if (lista) { 
        lista.innerHTML = ''; 
    }

    if (matches.length === 0) {
        if (mensagem) {
            mensagem.textContent = "Você ainda não deu match com nenhum pet 😿";
        }
        return;
    }
    
    if (mensagem) {
        mensagem.textContent = ""; 
    }


    matches.forEach((pet) => {
       
        const linkChat = document.createElement("a");
       
        linkChat.href = `chat.html?pet=${encodeURIComponent(pet.nome)}`;
        linkChat.classList.add("match-link"); 

        const card = document.createElement("div");
        card.classList.add("card");

        
        const foto = document.createElement("img");
        foto.src = pet.foto;
        foto.alt = `Foto de ${pet.nome}`;

        const info = document.createElement("div");
        info.classList.add("card-info");
        const nome = document.createElement("h3");
        nome.textContent = pet.nome;
        const detalhes = document.createElement("p");
        detalhes.textContent = `${pet.especie}, ${pet.idade} ano(s)`;
        const acao = document.createElement("p");
        acao.classList.add("chat-action");
        acao.textContent = "Clique para iniciar o Chat";
        info.append(nome, detalhes, acao);

        card.append(foto, info);

        linkChat.appendChild(card); 

        if (lista) {
            lista.appendChild(linkChat);
        }
    });
}

document.addEventListener("DOMContentLoaded", exibirMatches);
