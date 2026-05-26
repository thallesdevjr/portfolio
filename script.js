// Botão Saiba Mais — alterna entre dois textos
let textoAlterado = false

function alterarTexto() {
  let texto = document.getElementById("texto-sobre")
  let btn = document.querySelector(".btn-link[onclick='alterarTexto()']")

  if (!textoAlterado) {
    texto.innerHTML = "Vim da mecanica de veiculos pesados e hoje estou construindo meu caminho na programação. Cada bug resolvido é como um motor voltando a funcionar! 🔧👨‍💻"
    texto.style.color = "#64ffda"
    btn.innerHTML = "Voltar"
    textoAlterado = true
  } else {
    texto.innerHTML = "Estudante de desenvolvimento, aprendendo HTML, CSS, JavaScript, Python e Banco de Dados."
    texto.style.color = "#aaa"
    btn.innerHTML = "Me Conheça"
    textoAlterado = false
  }
}

// Alterna entre tema escuro e claro
function alterarTema() {
  document.body.classList.toggle("tema-claro")

  let btn = document.getElementById("btn-tema")
  if (document.body.classList.contains("tema-claro")) {
    btn.innerHTML = "Tema Escuro"
  } 
  else {
    btn.innerHTML = "Alterar Tema"
  }
}

function voltarTopo() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

window.addEventListener('scroll', function() {
  let btn = document.getElementById('btn-topo')
  if (window.scrollY > 300) {
    btn.classList.add('visivel')
  } else {
    btn.classList.remove('visivel')
  }
})