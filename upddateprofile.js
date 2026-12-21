// ========================================
// ELEMENTOS DO DOM
// ========================================

const form = document.getElementById("formUpdate");

const erroDiv = document.getElementById("erro");

const sucessoDiv = document.getElementById("sucesso");

const editSection = document.querySelector(".divUpdateprofile");

const deleteModal = document.getElementById("deleteModal");

const formDelete = document.getElementById("formDelete");

const deleteError = document.getElementById("deleteError");


// ========================================
// OBTER UTILIZADOR ATUAL
// ========================================

function getCurrentUser() {

    if (!isLoggedin()) {
        return null;
    }

    const session = getSession();

    return getUsers().find(
        u => u.email === session.email
    ) || null;

}


// ========================================
// INICIALIZAR PÁGINA
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const user = getCurrentUser();

    if (!user) {

        TerminarSessão();

        return;

    }

    ShowProfile(user);

});


// ========================================
// MOSTRAR PERFIL
// ========================================

function ShowProfile(user) {

    const profile = document.getElementById("Profile");

    if (!profile) return;

    const dataFormatada = new Date(
        user.dataNascimento + "T00:00:00"
    ).toLocaleDateString("pt-PT");

    const iniciais = (
        (user.primeiroNome?.[0] || "") +
        (user.ultimoNome?.[0] || "")
    ).toUpperCase();


    profile.innerHTML = `

        <div class="profile-layout">

            <div class="profile-summary">

                <div class="profile-avatar"
                    id="profileAvatar">
                </div>

                <h2 id="profileName"></h2>

                <p>Conta pessoal</p>

            </div>


            <div class="profile-details">

                <div class="section-heading">

                    <h2>Informações pessoais</h2>

                    <p>Consulta os dados da tua conta.</p>

                </div>


                <div class="details-grid">

                    <div class="detail-item">

                        <span>Primeiro nome</span>

                        <p id="profileFirstName"></p>

                    </div>

                    <div class="detail-item">

                        <span>Último nome</span>

                        <p id="profileLastName"></p>

                    </div>

                    <div class="detail-item">

                        <span>Endereço de email</span>

                        <p id="profileEmail"></p>

                    </div>

                    <div class="detail-item">

                        <span>Data de nascimento</span>

                        <p id="profileBirthDate"></p>

                    </div>

                </div>


                <div class="profile-actions">

                    <button type="button"
                        id="editarBtn"
                        class="btn-primary">

                        Editar perfil

                    </button>

                </div>

            </div>

        </div>

    `;


    document.getElementById("profileAvatar").textContent =
        iniciais;

    document.getElementById("profileName").textContent =
        `${user.primeiroNome} ${user.ultimoNome}`;

    document.getElementById("profileFirstName").textContent =
        user.primeiroNome;

    document.getElementById("profileLastName").textContent =
        user.ultimoNome;

    document.getElementById("profileEmail").textContent =
        user.email;

    document.getElementById("profileBirthDate").textContent =
        dataFormatada;


    document.getElementById("editarBtn")
        .addEventListener("click", abrirEdicao);

}


// ========================================
// ABRIR FORMULÁRIO DE EDIÇÃO
// ========================================

function abrirEdicao() {

    const user = getCurrentUser();

    if (!user) {

        TerminarSessão();

        return;

    }

    form.reset();

    erroDiv.textContent = "";

    sucessoDiv.textContent = "";

    document.getElementById("primeiroNome").value =
        user.primeiroNome || "";

    document.getElementById("ultimoNome").value =
        user.ultimoNome || "";

    document.getElementById("email").value =
        user.email || "";

    document.getElementById("dataNascimento").value =
        user.dataNascimento || "";


    // AS PALAVRAS-PASSE NÃO SÃO PREENCHIDAS

    document.getElementById("password").value = "";

    document.getElementById("confirmpassword").value = "";

    document.getElementById("currentPassword").value = "";


    editSection.hidden = false;

    editSection.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// ========================================
// CANCELAR EDIÇÃO
// ========================================

document.getElementById("cancelarEdicao")
    .addEventListener("click", () => {

        form.reset();

        erroDiv.textContent = "";

        sucessoDiv.textContent = "";

        editSection.hidden = true;

    });


// ========================================
// ATUALIZAR PERFIL
// ========================================

form.addEventListener("submit", function (event) {

    event.preventDefault();

    erroDiv.textContent = "";

    sucessoDiv.textContent = "";


    const user = getCurrentUser();

    if (!user) {

        TerminarSessão();

        return;

    }


    const primeiroNome = document
        .getElementById("primeiroNome").value.trim();

    const ultimoNome = document
        .getElementById("ultimoNome").value.trim();

    const email = document
        .getElementById("email").value.trim();

    const dataNascimento = document
        .getElementById("dataNascimento").value;

    const password = document
        .getElementById("password").value;

    const confirmpassword = document
        .getElementById("confirmpassword").value;

    const currentPassword = document
        .getElementById("currentPassword").value;


    const erros = [];


    // VALIDAR NOME

    if (primeiroNome.length < 2) {

        erros.push(
            "O primeiro nome deve ter pelo menos 2 caracteres."
        );

    }

    if (ultimoNome.length < 2) {

        erros.push(
            "O último nome deve ter pelo menos 2 caracteres."
        );

    }


    // VALIDAR EMAIL

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

        erros.push("Endereço de email inválido.");

    }

    const emailExiste = getUsers().some(

        u => u.email === email &&
            u.email !== user.email

    );

    if (emailExiste) {

        erros.push("Este email já está registado.");

    }


    // VALIDAR DATA DE NASCIMENTO

    if (!dataNascimento) {

        erros.push("A data de nascimento é obrigatória.");

    } else {

        const hoje = new Date();

        const nascimento = new Date(
            dataNascimento + "T00:00:00"
        );

        let idade =
            hoje.getFullYear() - nascimento.getFullYear();

        const mes =
            hoje.getMonth() - nascimento.getMonth();

        if (

            mes < 0 ||

            (mes === 0 &&
                hoje.getDate() < nascimento.getDate())

        ) {

            idade--;

        }

        if (!Number.isFinite(idade) ||
            idade < 18 || idade > 120) {

            erros.push(
                "A idade deve estar entre 18 e 120 anos."
            );

        }

    }


    // VALIDAR NOVA PALAVRA-PASSE
    // APENAS SE O UTILIZADOR PRETENDER ALTERAR

    if (password || confirmpassword) {

        if (password.length < 6) {

            erros.push(
                "A palavra-passe deve ter pelo menos 6 caracteres."
            );

        }

        if (!/[a-zA-Z]/.test(password)) {

            erros.push(
                "A palavra-passe deve conter uma letra."
            );

        }

        if (!/[0-9]/.test(password)) {

            erros.push(
                "A palavra-passe deve conter um número."
            );

        }

        if (!/[^a-zA-Z0-9]/.test(password)) {

            erros.push(
                "A palavra-passe deve conter um carácter especial."
            );

        }

        if (password !== confirmpassword) {

            erros.push("As palavras-passe são diferentes.");

        }

    }


    // CONFIRMAR PALAVRA-PASSE ATUAL

    if (currentPassword !== user.password) {

        erros.push("A palavra-passe atual está incorreta.");

    }


    // MOSTRAR ERROS

    if (erros.length > 0) {

        erroDiv.textContent = erros.join("\n");

        return;

    }


    // PREPARAR DADOS ATUALIZADOS

    const updatedUser = {

        ...user,

        primeiroNome,

        ultimoNome,

        email,

        dataNascimento,

        password: password || user.password

    };


    // ATUALIZAR UTILIZADOR

    const atualizado = updateUser(

        updatedUser,

        user.email

    );

    if (!atualizado) {

        erroDiv.textContent =
            "Não foi possível atualizar o perfil.";

        return;

    }


    // ATUALIZAR SESSÃO

    saveSession(email);


    // ATUALIZAR PERFIL NO ECRÃ

    ShowProfile(updatedUser);


    sucessoDiv.textContent =
        "Perfil atualizado com sucesso!";


    // LIMPAR PALAVRAS-PASSE

    document.getElementById("password").value = "";

    document.getElementById("confirmpassword").value = "";

    document.getElementById("currentPassword").value = "";

});


// ========================================
// ABRIR MODAL ELIMINAR CONTA
// ========================================

document.getElementById("abrirEliminarConta")
    .addEventListener("click", () => {

        const user = getCurrentUser();

        if (!user) {

            TerminarSessão();

            return;

        }

        formDelete.reset();

        deleteError.textContent = "";

        deleteModal.showModal();

    });


// ========================================
// CANCELAR ELIMINAÇÃO
// ========================================

document.getElementById("cancelarEliminar")
    .addEventListener("click", () => {

        deleteModal.close();

    });


deleteModal.addEventListener("close", () => {

    formDelete.reset();

    deleteError.textContent = "";

});


// ========================================
// ELIMINAR CONTA DEFINITIVAMENTE
// ========================================

formDelete.addEventListener("submit", function (event) {

    event.preventDefault();

    deleteError.textContent = "";


    const user = getCurrentUser();

    if (!user) {

        TerminarSessão();

        return;

    }


    const password = document
        .getElementById("deletePassword").value;


    // VERIFICAR PALAVRA-PASSE

    if (password !== user.password) {

        deleteError.textContent =
            "A palavra-passe está incorreta.";

        return;

    }


    // ELIMINAR A CONTA DO UTILIZADOR ATUAL

    const eliminado = deleteUser(user.email);

    if (!eliminado) {

        deleteError.textContent =
            "Não foi possível eliminar a conta.";

        return;

    }


    deleteModal.close();


    alert("A tua conta foi eliminada com sucesso.");


    // TERMINAR SESSÃO E VOLTAR AO LOGIN

    TerminarSessão();

});