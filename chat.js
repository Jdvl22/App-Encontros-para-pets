const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const chatErro = document.getElementById("chatErro");

const nomePet = new URLSearchParams(location.search).get("pet") || "Pet";
document.getElementById("chatTitulo").textContent = `Chat com ${nomePet}`;

function mostrarErro(texto, erro) {
  console.error(erro);
  chatErro.textContent = texto;
}

function mostrarMensagens(snapshot) {
  chatBox.replaceChildren();
  snapshot.forEach((doc) => {
    const p = document.createElement("p");
    p.textContent = doc.data().texto;
    p.classList.add("mensagem");
    chatBox.appendChild(p);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function iniciarChat() {
  firebase.initializeApp(firebaseConfig);

  // Espera a sessão salva; só cria um visitante novo se não houver nenhuma.
  const auth = firebase.auth();
  const salvo = await new Promise((resolve, reject) => {
    const parar = auth.onAuthStateChanged((usuario) => {
      parar();
      resolve(usuario);
    }, reject);
  });
  const usuario = salvo || (await auth.signInAnonymously()).user;

  const mensagens = firebase
    .firestore()
    .collection("usuarios")
    .doc(usuario.uid)
    .collection("conversas")
    .doc(`pet-${encodeURIComponent(nomePet)}`)
    .collection("mensagens");

  mensagens
    .orderBy("horario")
    .limitToLast(100)
    .onSnapshot(mostrarMensagens, (erro) => mostrarErro("Não foi possível carregar as mensagens.", erro));

  chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const texto = chatInput.value.trim();
    if (texto === "") return;

    chatInput.value = "";
    chatErro.textContent = "";
    try {
      await mensagens.add({
        texto,
        horario: firebase.firestore.FieldValue.serverTimestamp(),
      });
    } catch (erro) {
      chatInput.value = texto;
      mostrarErro("Não foi possível enviar a mensagem.", erro);
    }
  });

  sendBtn.disabled = false;
}

iniciarChat().catch((erro) => mostrarErro("Não foi possível abrir o chat.", erro));
