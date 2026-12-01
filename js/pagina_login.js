
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

const togglePassword = document.querySelector(".toggle-password");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const googleLogin = document.getElementById("googleLogin");

// CONFIGURAÇÕES DO FIREBASE

const firebaseConfig = {
    apiKey: "COLOQUE_SUA_API_KEY",
    authDomain: "COLOQUE_SEU_AUTH_DOMAIN",
    projectId: "COLOQUE_SEU_PROJECT_ID",
    storageBucket: "COLOQUE_SEU_STORAGE_BUCKET",
    messagingSenderId: "COLOQUE_SEU_MESSAGING_SENDER_ID",
    appId: "COLOQUE_SEU_APP_ID"
};

// INICIALIZAR FIREBASE

const firebaseConfigurado =
    firebaseConfig.apiKey !== "COLOQUE_SUA_API_KEY" &&
    firebaseConfig.authDomain !== "COLOQUE_SEU_AUTH_DOMAIN" &&
    firebaseConfig.projectId !== "COLOQUE_SEU_PROJECT_ID";

if (firebaseConfigurado && typeof firebase !== "undefined") {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
}

// MENSAGENS

function mostrarMensagem(texto, tipo = "error") {
    message.textContent = texto;
    message.classList.toggle("success", tipo === "success");
}

// VALIDAÇÃO DO LOGIN

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    message.classList.remove("success");

    if (!email || !password) {
        mostrarMensagem(
            "Preencha seu e-mail e sua senha para continuar."
        );
        return;
    }

    if (!emailInput.checkValidity()) {
        mostrarMensagem("Digite um endereço de e-mail válido.");
        emailInput.focus();
        return;
    }

    mostrarMensagem(
        "O login com e-mail e senha precisa ser conectado ao sistema."
    );
});

// MOSTRAR E OCULTAR SENHA

togglePassword.addEventListener("click", () => {
    const showing = passwordInput.type === "text";

    passwordInput.type = showing ? "password" : "text";

    togglePassword.setAttribute(
        "aria-pressed",
        String(!showing)
    );

    togglePassword.setAttribute(
        "aria-label",
        showing ? "Mostrar senha" : "Ocultar senha"
    );
});

// MENU RESPONSIVO

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
    );
});

// FECHAR MENU AO CLICAR EM UM LINK

navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Abrir menu"
        );
    });
});

// RECUPERAÇÃO DE SENHA

document
    .getElementById("forgotPassword")
    .addEventListener("click", (event) => {
        event.preventDefault();

        mostrarMensagem(
            "A recuperação de senha precisa ser configurada no sistema."
        );
    });

// LOGIN COM GOOGLE

googleLogin.addEventListener("click", async () => {

    if (!firebaseConfigurado || typeof firebase === "undefined") {
        mostrarMensagem(
            "Configure o Firebase para ativar o login com Google."
        );
        return;
    }

    try {
        googleLogin.disabled = true;
        googleLogin.textContent = "Conectando ao Google...";

        const provider = new firebase.auth.GoogleAuthProvider();

        const resultado = await firebase.auth().signInWithPopup(provider);

        const usuario = resultado.user;

        const dadosAnteriores = JSON.parse(
            localStorage.getItem("dadosParticipante") || "{}"
        );

        const dadosParticipante = {
            ...dadosAnteriores,
            nome: usuario.displayName || dadosAnteriores.nome || "",
            email: usuario.email || dadosAnteriores.email || "",
            telefone: usuario.phoneNumber || dadosAnteriores.telefone || "",
            nascimento: dadosAnteriores.nascimento || "",
            setor: dadosAnteriores.setor || "",
            funcao: dadosAnteriores.funcao || ""
        };

        localStorage.setItem(
            "dadosParticipante",
            JSON.stringify(dadosParticipante)
        );

        window.location.href = "perfil.html";

    } catch (erro) {
        console.error("Erro no login com Google:", erro);

        if (erro.code === "auth/popup-closed-by-user") {
            mostrarMensagem("A janela de login foi fechada.");
        } else {
            mostrarMensagem(
                "Não foi possível entrar com o Google. Tente novamente."
            );
        }

    } finally {
        googleLogin.disabled = false;
        googleLogin.innerHTML =
            '<span class="google-icon" aria-hidden="true">G</span> Entrar com Google';
    }
});
