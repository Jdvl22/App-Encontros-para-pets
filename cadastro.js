const form = document.getElementById("formCadastro");
const msg = document.getElementById("mensagem");

// Reduz a foto antes de salvar, porque o localStorage tem pouco espaço.
async function reduzirFoto(arquivo) {
  const imagem = await createImageBitmap(arquivo);
  const escala = Math.min(1, 480 / Math.max(imagem.width, imagem.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(imagem.width * escala);
  canvas.height = Math.round(imagem.height * escala);
  canvas.getContext("2d").drawImage(imagem, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}

function mostrarMensagem(texto, cor) {
  msg.style.color = cor;
  msg.textContent = texto;
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const especie = document.getElementById("tipo").value;
  const idade = Number(document.getElementById("idade").value);
  const arquivo = document.getElementById("foto").files[0];

  if (!nome) {
    mostrarMensagem("Por favor, preencha o nome do pet!", "red");
    return;
  }

  try {
    const foto = await reduzirFoto(arquivo);
    const pets = JSON.parse(localStorage.getItem("pets")) || [];
    pets.push({ nome, especie, idade, foto });
    localStorage.setItem("pets", JSON.stringify(pets));
  } catch (erro) {
    console.error(erro);
    mostrarMensagem("Não foi possível salvar. Tente com outra foto.", "red");
    return;
  }

  mostrarMensagem(`Pet "${nome}" cadastrado com sucesso! 🐾`, "green");
  form.reset();
});
