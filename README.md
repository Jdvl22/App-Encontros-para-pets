# Tinder de Pets

App web para encontrar novos amigos para o seu pet: cadastre seu bichinho, explore outros
perfis e veja com quem deu match. Trabalho da disciplina de Desenvolvimento Web.

![Tela de explorar, com o perfil de um cachorro e os botões Não e Sim](.github/imagens/explorar.png)

## Funcionalidades

- Cadastro de pets com nome, tipo, idade e foto
- Tela de explorar, com os botões "Sim" e "Não"
- Lista de matches
- Chat em tempo real com Firebase Firestore
- Formulário de contato com validação (o envio é simulado)

<details>
<summary>Ver mais telas</summary>

![Tela inicial](.github/imagens/inicio.png)

![Lista de matches](.github/imagens/matches.png)

</details>

## Tecnologias

HTML, CSS, JavaScript, Node.js, Express e Firebase Firestore.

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
- O chat é uma sala única, compartilhada por todos os matches.
- O chat depende do projeto Firebase configurado em `chat.html`.

## Créditos

Repositório de origem do trabalho: [devjhon23/Tinder-pets](https://github.com/devjhon23/Tinder-pets).
