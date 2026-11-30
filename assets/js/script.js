
function esconderPaginas() {
    const paginas = document.querySelectorAll(".pagina");

    paginas.forEach(function(pagina) {
        pagina.style.display = "none";
        pagina.classList.remove("ativa");
    });
}

function mostrarPagina(id) {
    const pagina = document.getElementById(id);

    if (!pagina) {
        console.error("Página não encontrada: " + id);
        return;
    }

    esconderPaginas();

    pagina.style.display = "block";
    pagina.classList.add("ativa");

    if (id === "login") {
        document.getElementById("cabecalho").style.display = "none";
        document.getElementById("rodape").style.display = "none";
        pagina.style.display = "flex";
    } else {
        document.getElementById("cabecalho").style.display = "flex";
        document.getElementById("rodape").style.display = "block";
    }

    window.scrollTo(0, 0);
}

const formularioLogin = document.getElementById("formLogin");

formularioLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("emailLogin").value.trim();
    const senha = document.getElementById("senhaLogin").value.trim();

    if (email === "" || senha === "") {
        alert("Preencha todos os campos!");
        return;
    }

    mostrarPagina("inicio");
});

document.querySelectorAll("[data-pagina]").forEach(function(botao) {
    botao.addEventListener("click", function(event) {
        event.preventDefault();

        const destino = this.getAttribute("data-pagina");

        mostrarPagina(destino);
    });
});

document.querySelectorAll(".botao-personalizar").forEach(function(botao) {
    botao.addEventListener("click", function() {
        const modelo = this.getAttribute("data-modelo");

        document.getElementById("nomePreview").textContent = modelo;

        mostrarPagina("personalizar");
    });
});

const corPrincipal = document.getElementById("corPrincipal");
const corDetalhe = document.getElementById("corDetalhe");

if (corPrincipal) {
    corPrincipal.addEventListener("input", function() {
        document.querySelector(".corpo-tenis").style.backgroundColor = this.value;
    });
}

if (corDetalhe) {
    corDetalhe.addEventListener("input", function() {
        document.querySelector(".bico").style.backgroundColor = this.value;
        document.querySelector(".solado").style.backgroundColor = this.value;
    });
}

document.querySelectorAll(".estilo").forEach(function(botao) {
    botao.addEventListener("click", function() {
        document.querySelectorAll(".estilo").forEach(function(item) {
            item.classList.remove("selecionado");
        });

        this.classList.add("selecionado");

        document.getElementById("estiloPreview").textContent =
            "Estilo: " + this.dataset.estilo;
    });
});

const salvar = document.getElementById("salvarPersonalizacao");

if (salvar) {
    salvar.addEventListener("click", function() {
        const dados = {
            modelo: document.getElementById("nomePreview").textContent,
            corPrincipal: corPrincipal.value,
            corDetalhe: corDetalhe.value,
            estilo: document.getElementById("estiloPreview").textContent
        };

        localStorage.setItem("tenisPersonalizado", JSON.stringify(dados));

        alert("Personalização salva com sucesso!");
    });
}

const formularioContato = document.getElementById("formContato");

if (formularioContato) {
    formularioContato.addEventListener("submit", function(event) {
        event.preventDefault();

        const nome = document.getElementById("nomeContato").value;

        alert("Obrigada pelo contato, " + nome + "!");

        formularioContato.reset();
    });
}

mostrarPagina("login");
