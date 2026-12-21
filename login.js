// ========================================
// INICIAR SESSÃO
// ========================================

function login() {

    const email = document
        .getElementById("email").value.trim();

    const password = document
        .getElementById("password").value;

    const user = getUsers().find(

        u => u.email === email &&
            u.password === password

    );

    if (!user) {

        alert("Email ou palavra-passe incorretos.");

        return;

    }

    saveSession(user.email);

    window.location.href = "Home.html";

}


// ========================================
// VERIFICAR SESSÃO
// ========================================

function isLoggedin() {

    const session = getSession();

    if (!session) {
        return false;
    }

    const oneHour = 60 * 60 * 1000;

    const userExiste = getUsers().some(
        u => u.email === session.email
    );

    const sessionExpired =
        !Number.isFinite(session.loginAt) ||
        Date.now() - session.loginAt >= oneHour;

    if (!userExiste || sessionExpired) {

        localStorage.removeItem("session");

        return false;

    }

    return true;

}


// ========================================
// TERMINAR SESSÃO
// ========================================

function TerminarSessão() {

    localStorage.removeItem("session");

    localStorage.removeItem("apartamentoEditar");

    window.location.href = "login.html";

}


// ========================================
// PROTEGER PÁGINAS PRIVADAS
// ========================================

(function protect() {

    const privatePages = [

        "home.html",

        "apps.html",

        "upddateprofile.html"

    ];

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    if (privatePages.includes(currentPage)) {

        if (!isLoggedin()) {

            alert(
                "Sessão inválida ou expirada. Inicia sessão novamente."
            );

            window.location.replace("login.html");

        }

    }

})();