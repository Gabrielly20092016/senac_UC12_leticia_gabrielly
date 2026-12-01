
const registerForm = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const cpfInput = document.getElementById("cpf");
const telefoneInput = document.getElementById("telefone");
const setorInput = document.getElementById("setor");
const funcaoInput = document.getElementById("funcao");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");
const message = document.getElementById("message");

// FORMATAR CPF

cpfInput.addEventListener("input", () => {
    let cpf = cpfInput.value.replace(/\D/g, "").substring(0, 11);

    cpf = cpf.replace(/(\d{3})(\d)/, "$1.$2");
    cpf = cpf.replace(/(\d{3})(\d)/, "$1.$2");
    cpf = cpf.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpfInput.value = cpf;
});

// FORMATAR TELEFONE

telefoneInput.addEventListener("input", () => {
    let telefone = telefoneInput.value.replace(/\D/g, "").substring(0, 11);

    if (telefone.length > 10) {
        telefone = telefone.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
    } else if (telefone.length > 6) {
        telefone = telefone.replace(/(\d{2})(\d{4})(\d{1,4})/, "($1) $2-$3");
    } else if (telefone.length > 2) {
        telefone = telefone.replace(/(\d{2})(\d+)/, "($1) $2");
    }

    telefoneInput.value = telefone;
});

// MOSTRAR E OCULTAR SENHA

document.querySelectorAll(".show-password").forEach(button => {
    button.addEventListener("click", () => {
        const target = document.getElementById(button.dataset.target);
        const showing = target.type === "text";

        target.type = showing ? "password" : "text";

        button.setAttribute("aria-pressed", String(!showing));
        button.setAttribute(
            "aria-label",
            showing ? "Mostrar senha" : "Ocultar senha"
        );
    });
});

// MENSAGENS

function showMessage(text, type = "error") {
    message.textContent = text;
    message.classList.toggle("success", type === "success");
}

// REALIZAR CADASTRO

registerForm.addEventListener("submit", event => {
    event.preventDefault();

    const nome = nameInput.value.trim();
    const email = emailInput.value.trim();
    const cpf = cpfInput.value.replace(/\D/g, "");
    const telefone = telefoneInput.value.trim();
    const setor = setorInput.value.trim();
    const funcao = funcaoInput.value.trim();

    const senha = passwordInput.value;
    const confirmarSenha = confirmPasswordInput.value;

    if (nome.length < 3 || !nome.includes(" ")) {
        showMessage("Digite seu nome completo.");
        nameInput.focus();
        return;
    }

    if (!emailInput.checkValidity() || !email) {
        showMessage("Digite um e-mail válido.");
        emailInput.focus();
        return;
    }

    if (cpf.length !== 11) {
        showMessage("Digite um CPF válido.");
        cpfInput.focus();
        return;
    }

    if (telefone.replace(/\D/g, "").length < 10) {
        showMessage("Digite um telefone válido.");
        telefoneInput.focus();
        return;
    }

    if (!setor) {
        showMessage("Informe seu setor.");
        setorInput.focus();
        return;
    }

    if (!funcao) {
        showMessage("Informe sua função.");
        funcaoInput.focus();
        return;
    }

    if (senha.length < 8) {
        showMessage("A senha precisa ter pelo menos 8 caracteres.");
        passwordInput.focus();
        return;
    }

    if (senha !== confirmarSenha) {
        showMessage("As senhas não são iguais.");
        confirmPasswordInput.focus();
        return;
    }

    if (!termsInput.checked) {
        showMessage("Você precisa aceitar os termos de uso.");
        termsInput.focus();
        return;
    }

    // SALVAR INFORMAÇÕES PARA O PERFIL

    const dadosParticipante = {
        nome: nome,
        email: email,
        telefone: telefone,
        nascimento: "",
        setor: setor,
        funcao: funcao
    };

    localStorage.setItem(
        "dadosParticipante",
        JSON.stringify(dadosParticipante)
    );

    // REDIRECIONAR PARA O PERFIL

    window.location.href = "perfil.html";
});

// LIMPAR MENSAGENS

registerForm.addEventListener("input", () => {
    message.textContent = "";
    message.classList.remove("success");
});
