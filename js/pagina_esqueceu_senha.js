
const recoveryForm = document.getElementById("recoveryForm");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");

const firebaseConfig = {
    apiKey: "COLOQUE_SUA_API_KEY",
    authDomain: "COLOQUE_SEU_AUTH_DOMAIN",
    projectId: "COLOQUE_SEU_PROJECT_ID",
    storageBucket: "COLOQUE_SEU_STORAGE_BUCKET",
    messagingSenderId: "COLOQUE_SEU_MESSAGING_SENDER_ID",
    appId: "COLOQUE_SEU_APP_ID"
};

const firebaseConfigurado = !Object.values(firebaseConfig).some(valor =>
    valor.startsWith("COLOQUE_")
);

if (firebaseConfigurado && typeof firebase !== "undefined") {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
}

function mostrarMensagem(texto, tipo) {
    message.textContent = texto;
    message.className = `message ${tipo}`;
}

recoveryForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = emailInput.value.trim();

    if (!email) {
        mostrarMensagem("Digite seu e-mail para continuar.", "error");
        return;
    }

    if (!firebaseConfigurado || typeof firebase === "undefined") {
        mostrarMensagem(
            "A recuperação de senha ainda não foi conectada ao Firebase. Configure os dados do projeto primeiro.",
            "error"
        );
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Enviando...";

    try {
        await firebase.auth().sendPasswordResetEmail(email);

        mostrarMensagem(
            "Se houver uma conta cadastrada com esse e-mail, você receberá as instruções para redefinir sua senha. Verifique também o spam.",
            "success"
        );

        recoveryForm.reset();

    } catch (error) {
        console.error("Erro ao recuperar senha:", error);

        mostrarMensagem(
            "Não foi possível enviar as instruções agora. Confira o e-mail e tente novamente.",
            "error"
        );

    } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Enviar instruções <span>→</span>';
    }
});
