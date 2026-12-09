# Tinder de Pets

App web para encontrar novos amigos para o seu pet: cadastre seu bichinho, explore outros
perfis e veja com quem deu match. Trabalho da disciplina de Desenvolvimento Web.

**[Abrir o app](https://jdvl22.github.io/App-Encontros-para-pets/)**

![Tela de explorar, com o perfil de um cachorro e os botões Não e Sim](.github/imagens/explorar.png)

## Funcionalidades

- Cadastro de pets com nome, tipo, idade e foto
- Tela de explorar, com os botões "Sim" e "Não"
- Lista de matches
- Chat separado por pet e privado para cada visitante, com Firebase
- Formulário de contato com validação (o envio é simulado)

<details>
<summary>Ver mais telas</summary>

![Tela inicial](.github/imagens/inicio.png)

![Lista de matches](.github/imagens/matches.png)

![Chat com um pet](.github/imagens/chat.png)

</details>

## Tecnologias

HTML, CSS, JavaScript, Node.js, Express e Firebase (Firestore e login anônimo).

## Como rodar

Requer Node.js 18 ou mais novo.

```bash
git clone https://github.com/Jdvl22/App-Encontros-para-pets.git
cd App-Encontros-para-pets
npm install
npm start
```

Abra http://localhost:3000.

## Limitações

- Os pets e os matches ficam salvos só no navegador (`localStorage`).
- Os pets são de exemplo, então ninguém responde no chat.

## Segurança do chat

Cada visitante recebe um login anônimo. As regras em [`firestore.rules`](firestore.rules) só deixam
cada um ler e escrever as próprias mensagens, com até 500 caracteres.

Para usar o seu próprio Firebase, ative o login anônimo, publique essas regras e troque os valores
de `firebase-config.js`.

## Créditos

Desenvolvido por Davila. Trabalho entregue em grupo na disciplina de Desenvolvimento Web; a
configuração original do Firebase foi feita por um colega.
