// ========================================
// UTILIZADORES
// ========================================

function getUsers() {

    const data = JSON.parse(localStorage.getItem("users"));

    return Array.isArray(data) ? data : [];

}


function saveUser(user) {

    const users = getUsers();

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

}


// ATUALIZAR UTILIZADOR

function updateUser(updatedUser, oldEmail = updatedUser.email) {

    const users = getUsers();

    const index = users.findIndex(u => u.email === oldEmail);

    if (index === -1) {
        return false;
    }

    const emailExiste = users.some(
        (u, i) => i !== index && u.email === updatedUser.email
    );

    if (emailExiste) {
        return false;
    }

    users[index] = {
        ...users[index],
        ...updatedUser
    };

    // ATUALIZAR APARTAMENTOS E FAVORITOS
    // CASO O EMAIL TENHA SIDO ALTERADO

    if (oldEmail !== updatedUser.email) {

        const apps = getApps().map(app => {

            return {
                ...app,

                ownerEmail: app.ownerEmail === oldEmail
                    ? updatedUser.email
                    : app.ownerEmail,

                likes: (app.likes || []).map(likeEmail =>
                    likeEmail === oldEmail
                        ? updatedUser.email
                        : likeEmail
                )
            };

        });

        saveApps(apps);

    }

    localStorage.setItem("users", JSON.stringify(users));

    return true;

}


// ELIMINAR UTILIZADOR E OS SEUS DADOS

function deleteUser(email) {

    const users = getUsers();

    const userExiste = users.some(u => u.email === email);

    if (!userExiste) {
        return false;
    }

    const updatedUsers = users.filter(
        u => u.email !== email
    );

    const updatedApps = getApps()

        // ELIMINAR APARTAMENTOS PUBLICADOS

        .filter(app => app.ownerEmail !== email)

        // REMOVER LIKES DOS OUTROS APARTAMENTOS

        .map(app => ({

            ...app,

            likes: (app.likes || []).filter(
                likeEmail => likeEmail !== email
            )

        }));

    saveApps(updatedApps);

    localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
    );

    return true;

}


// ========================================
// APARTAMENTOS
// ========================================

function getApps() {

    const data = JSON.parse(
        localStorage.getItem("apartamentos")
    );

    return Array.isArray(data) ? data : [];

}


function saveApps(apps) {

    localStorage.setItem(
        "apartamentos",
        JSON.stringify(apps)
    );

}


// ========================================
// SESSÃO
// ========================================

function getSession() {

    return JSON.parse(
        localStorage.getItem("session")
    );

}


function saveSession(email = getSession()?.email) {

    if (!email) {
        return false;
    }

    localStorage.setItem(
        "session",

        JSON.stringify({
            email,
            loginAt: Date.now()
        })
    );

    return true;

}