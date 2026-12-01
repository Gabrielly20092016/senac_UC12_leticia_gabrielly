
/* =========================================
   1. ELEMENTOS PRINCIPAIS
========================================= */

const menuMobile = document.getElementById("menuMobile");
const sidebar = document.getElementById("sidebar");

const modalPerfil = document.getElementById("modalPerfil");
const modalAviso = document.getElementById("modalAviso");

const formPerfil = document.getElementById("formPerfil");

const fotoArquivo = document.getElementById("fotoArquivo");


/* =========================================
   2. MENU MOBILE
========================================= */

if (menuMobile && sidebar) {

    menuMobile.addEventListener("click", () => {

        const aberto = sidebar.classList.toggle("aberto");

        menuMobile.setAttribute("aria-expanded", aberto);

        menuMobile.innerHTML = aberto
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

}


/* Fechar menu ao clicar em um link */

document.querySelectorAll(".menu-link").forEach(link => {

    link.addEventListener("click", () => {

        sidebar.classList.remove("aberto");

        if (menuMobile) {

            menuMobile.setAttribute("aria-expanded", "false");

            menuMobile.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });

});


/* =========================================
   DADOS DO PARTICIPANTE
========================================= */

let dadosParticipante = JSON.parse(
    localStorage.getItem("dadosParticipante")
) || {

    nome: "",
    email: "",
    telefone: "",
    nascimento: "",
    setor: "",
    funcao: ""

};


/* =========================================
   ATUALIZAR INFORMAÇÕES NA TELA
========================================= */

function atualizarPerfil() {

    document.getElementById("nomeSaudacao").textContent =
        dadosParticipante.nome || "participante!";

    document.getElementById("nomeDado").textContent =
        dadosParticipante.nome || "Não informado";

    document.getElementById("emailDado").textContent =
        dadosParticipante.email || "Não informado";

    document.getElementById("telefoneDado").textContent =
        dadosParticipante.telefone || "Não informado";

    document.getElementById("nascimentoDado").textContent =
        formatarData(dadosParticipante.nascimento);

    document.getElementById("setorDado").textContent =
        dadosParticipante.setor || "Não informado";

    document.getElementById("funcaoDado").textContent =
        dadosParticipante.funcao || "Não informado";

}


/* =========================================
   5. FORMATAR DATA
========================================= */

function formatarData(data) {

    if (!data) {
        return "Não informado";
    }

    const partes = data.split("-");

    if (partes.length !== 3) {
        return "Não informado";
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}


/* =========================================
   6. ABRIR MODAL DE EDIÇÃO
========================================= */

function abrirEdicao() {

    document.getElementById("nome").value =
        dadosParticipante.nome;

    document.getElementById("email").value =
        dadosParticipante.email;

    document.getElementById("telefone").value =
        dadosParticipante.telefone;

    document.getElementById("nascimento").value =
        dadosParticipante.nascimento;

    document.getElementById("setor").value =
        dadosParticipante.setor;

    document.getElementById("funcao").value =
        dadosParticipante.funcao;

    modalPerfil.classList.add("aberto");

}


/* Botão editar */

document.getElementById("editarPerfil")
    .addEventListener("click", abrirEdicao);


/* Atualizar dados pessoais */

document.getElementById("atualizarDados")
    .addEventListener("click", abrirEdicao);


/* =========================================
   7. SALVAR ALTERAÇÕES
========================================= */

formPerfil.addEventListener("submit", function(event) {

    event.preventDefault();

    dadosParticipante = {

        nome: document.getElementById("nome").value.trim(),

        email: document.getElementById("email").value.trim(),

        telefone: document.getElementById("telefone").value.trim(),

        nascimento: document.getElementById("nascimento").value,

        setor: document.getElementById("setor").value.trim(),

        funcao: document.getElementById("funcao").value.trim()

    };


    localStorage.setItem(
        "dadosParticipante",
        JSON.stringify(dadosParticipante)
    );


    atualizarPerfil();

    modalPerfil.classList.remove("aberto");

    mostrarAviso(
        "Perfil atualizado!",
        "Suas informações foram atualizadas neste navegador."
    );

});


/* =========================================
   8. FECHAR MODAIS
========================================= */

document.querySelectorAll("[data-fechar]").forEach(botao => {

    botao.addEventListener("click", () => {

        modalPerfil.classList.remove("aberto");

        modalAviso.classList.remove("aberto");

    });

});


/* Fechar clicando fora */

[modalPerfil, modalAviso].forEach(modal => {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            modal.classList.remove("aberto");

        }

    });

});


/* Fechar com ESC */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        modalPerfil.classList.remove("aberto");

        modalAviso.classList.remove("aberto");

    }

});


/* =========================================
   9. MENSAGENS DE AVISO
========================================= */

function mostrarAviso(titulo, mensagem) {

    document.getElementById("avisoTitulo").textContent = titulo;

    document.getElementById("avisoTexto").textContent = mensagem;

    modalAviso.classList.add("aberto");

}


/* =========================================
   10. ALTERAR FOTO
========================================= */

document.getElementById("alterarFoto")
    .addEventListener("click", () => {

        fotoArquivo.click();

    });


fotoArquivo.addEventListener("change", function() {

    const arquivo = this.files[0];

    if (!arquivo) {
        return;
    }

    if (!arquivo.type.startsWith("image/")) {

        mostrarAviso(
            "Arquivo inválido",
            "Selecione um arquivo de imagem."
        );

        return;

    }

    if (arquivo.size > 3 * 1024 * 1024) {

        mostrarAviso(
            "Imagem muito grande",
            "Escolha uma imagem de até 3 MB."
        );

        return;

    }

    const leitor = new FileReader();

    leitor.onload = function(event) {

        const imagem = event.target.result;

        localStorage.setItem("fotoParticipante", imagem);

        atualizarFoto();

        mostrarAviso(
            "Foto atualizada!",
            "Sua imagem foi alterada neste navegador."
        );

    };

    leitor.readAsDataURL(arquivo);

});


/* =========================================
   11. MOSTRAR FOTO
========================================= */

function atualizarFoto() {

    const fotoSalva = localStorage.getItem("fotoParticipante");

    const area = document.querySelector(".boas-ilustracao");

    if (!area || !fotoSalva) {
        return;
    }

    let foto = document.getElementById("fotoPreview");

    if (!foto) {

        foto = document.createElement("img");

        foto.id = "fotoPreview";

        foto.className = "foto-perfil";

        foto.alt = "Foto do participante";

        area.appendChild(foto);

    }

    foto.src = fotoSalva;

}


/* =========================================
   12. ALTERAR SENHA
========================================= */

document.getElementById("alterarSenha")
    .addEventListener("click", () => {

        mostrarAviso(
            "Alteração de senha",
            "Esta opção precisa estar conectada ao sistema de autenticação para permitir uma troca segura de senha."
        );

    });


/* =========================================
   13. NOTIFICAÇÕES
========================================= */

document.getElementById("notificacoes")
    .addEventListener("click", () => {

        const permitir = confirm(
            "Deseja ativar as notificações do programa?"
        );

        if (permitir) {

            mostrarAviso(
                "Preferência registrada",
                "A opção foi selecionada. O envio de notificações depende da integração com o sistema."
            );

        } else {

            mostrarAviso(
                "Preferência não alterada",
                "Nenhuma alteração foi realizada."
            );

        }

    });


/* =========================================
   14. MEUS CURSOS
========================================= */

document.querySelector(".ver-todos")
    .addEventListener("click", function(event) {

        // A navegação é realizada pelo link HTML.

    });


/* =========================================
   15. SAIR
========================================= */

document.getElementById("sair")
    .addEventListener("click", function(event) {

        event.preventDefault();

        const confirmar = confirm(
            "Deseja realmente sair da área do participante?"
        );

        if (confirmar) {

            window.location.href = "pagina_inicial.html";

        }

    });


/* =========================================
   16. PROGRESSO DOS CURSOS
========================================= */

/*
Os valores começam em zero porque ainda não existe
integração entre esta página e o sistema dos cursos.

Posteriormente, poderão ser atualizados automaticamente.
*/

const progresso = {

    andamento: 0,
    concluidos: 0,
    certificados: 0

};

function atualizarProgresso() {

    document.getElementById("cursosAndamento").textContent =
        progresso.andamento;

    document.getElementById("cursosConcluidos").textContent =
        progresso.concluidos;

    document.getElementById("certificados").textContent =
        progresso.certificados;

}


/* =========================================
   17. INICIALIZAÇÃO
========================================= */

atualizarPerfil();

atualizarFoto();

atualizarProgresso();
