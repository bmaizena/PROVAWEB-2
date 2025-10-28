const tabela = document.querySelectorAll("table tr");

tabela.forEach((tr) => {

  tr.addEventListener("mouseenter", () => {
    tr.style.backgroundColor = "#c90b0bff";
    tr.style.color = "white";
    
  });
  tr.addEventListener("mouseleave", () => {
    tr.style.backgroundColor = "";
    tr.style.color = ""; 

  });
});


const imagens = document.querySelectorAll(".container-imagens img");

imagens.forEach((img) => {
  img.addEventListener("click", function() {

    document.body.style.backgroundSize = "cover";
    
    if (img.alt === "batman") {
      document.body.style.backgroundImage = "url('imagens/batman.jpg')";

    } else if (img.alt === "endgame") {
      document.body.style.backgroundImage = "url('imagens/endgame.jpg')";

    } else if (img.alt === "homecoming") {
      document.body.style.backgroundImage = "url('imagens/homecoming.jpg')";

    } else if (img.alt === "starwars") {
      document.body.style.backgroundImage = "url('imagens/star.jpg')";

    } else if (img.alt === "tenet") {
      document.body.style.backgroundImage = "url('imagens/tenet.jpg')";

    } else if (img.alt === "us") {
      document.body.style.backgroundImage = "url('imagens/us.jpg')";
    }
  });
});




const btnCad = document.querySelector(".botao");
const forms = document.querySelectorAll(".form-group input, .form-group select");

function Cadastrar() {
    btnCad.style.backgroundColor = "#4CAF50";
    btnCad.style.fontSize = "1.7em";
    btnCad.innerText = "Cadastrado com Sucesso!";
    forms.forEach((input, select) => {
      input.value = "";
      select.value = "";
    });
};

btnCad.addEventListener("click", Cadastrar);



