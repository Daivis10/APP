const form = document.getElementById('formCadastro');
const erroDiv = document.getElementById('erro');
const sucessoDiv = document.getElementById('sucesso');





function validarFormulario(users) {

    const erros = [];

    if (!users.primeiroNome || users.primeiroNome.length < 2) {
        erros.push("primeiro nome deve ter pelo menos 2 caracteres");
    }

    if (!users.ultimoNome || users.ultimoNome.length < 2) {
        erros.push("ultimo nome deve ter pelo menos 2 caracteres");
    }



    if (!users.email) {
        erros.push("Email é obrigatorio");

    }
    else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(users.email)) {
            erros.push("Email invalido");
        }
    }

    if (!users.dataNascimento) {
        erros.push("Data de nascimento é obrigatória");
    } else {
        const hoje = new Date();
        const nascimento = new Date(users.dataNascimento);
        let idade = hoje.getFullYear() - nascimento.getFullYear();
        const m = hoje.getMonth() - nascimento.getMonth();
        if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) {
            idade--;
        }
        if (idade < 18 || idade > 120) {
            erros.push("Idade deve estar entre 18 e 120 anos");
        }
    }

    if (!users.password) {
        erros.push("Senha é obrigatória");
    } else {
        const senha = users.password;
        if (senha.length < 6) erros.push("Senha deve ter pelo menos 6 caracteres");
        if (!/[a-zA-Z]/.test(senha)) erros.push("Senha deve conter pelo menos uma letra");
        if (!/[0-9]/.test(senha)) erros.push("Senha deve conter pelo menos um número");
        if (!/[^a-zA-Z0-9]/.test(senha)) erros.push("Senha deve conter pelo menos um carácter especial");
    }
    if (users.password !== users.confirmpassword){
        erros.push("A senha e a senha de confirmação estão diferentes")
    }

    if (!users.politica) {
        erros.push("Os termos devem ser aceitos");
    }

    return erros;
}



if (form) {

    form.addEventListener('submit', function (event) {

        event.preventDefault();
        erroDiv.innerHTML = '';
        sucessoDiv.innerHTML = '';

        const user = {
            primeiroNome: document.getElementById('primeiroNome').value.trim(),
            ultimoNome: document.getElementById('ultimoNome').value.trim(),
            email: document.getElementById('email').value.trim(),
            dataNascimento: document.getElementById('dataNascimento').value,
            password: document.getElementById('password').value,
            politica: document.getElementById('politica').checked,
            confirmpassword: document.getElementById('confirmpassword').value,
            
            
        };

        const erros = validarFormulario(user);

        if (erros.length > 0) {
            erroDiv.innerHTML = erros.join('<br>');
            return;
        }

        const users = getUsers();
        const emailExiste = users.some(u => u.email === user.email);

        if (emailExiste) {
            erroDiv.innerHTML = "Este email já está cadastrado.";
            return;
        }

        delete user.confirmpassword; 
        
        saveUser(user);
        sucessoDiv.textContent = "Cadastro realizado com sucesso!";
        form.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    });
}