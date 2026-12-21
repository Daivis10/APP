

function addApartamento() {
    const cityInput = document.getElementById("city");
    const streetnameInput = document.getElementById("streetName");
    const streetnumberInput = document.getElementById("streetNumber");
    const areainput = document.getElementById("areaSize");
    const acInput = document.getElementById("hasAC");
    const categoriaInput = document.getElementById("fcategori");
    const yearInput = document.getElementById("yearBuilt");
    const preçoInput = document.getElementById("rentPrice");
    const dataAvInput = document.getElementById("dataAvailable");
    const comervInput = document.getElementById("Comercio");
    const contactInput = document.getElementById("Telefone");



    const session = getSession();
    if (!session || !session.email) {
        alert("Precisa estar logado para adicionar um apartamento.");
        return;
    }

    

    const city = cityInput.value;
    const streetName = streetnameInput.value;
    const streetNumber = streetnumberInput.value;
    const areaSize = areainput.value;
    const hasAC = acInput.checked;
    const categori = categoriaInput.value;
    const year = yearInput.value;
    const preco = preçoInput.value;
    const data = dataAvInput.value;
    const comercio = comervInput.value;
    const Telefone = contactInput.value;

    if (!city || !streetName || !streetNumber || !areaSize ||
        !categori || !year || !preco || !data || !comercio || !Telefone) {

        alert("⚠️ Preencha todos os campos antes de adicionar o apartamento!");
        return;
    }

    const room = getApps();

    const apartamentoEditar = JSON.parse(
        localStorage.getItem("apartamentoEditar")
    );

    if (apartamentoEditar) {

        // editar apartamento existente
        const index = room.findIndex(
            a => a.id === apartamentoEditar.id
        );

        if (index === -1) {
             alert("Apartamento não encontrado.");
        }

        room[index] = {
                ...room[index],

                city,
                streetName,
                streetNumber,
                areaSize,
                hasAC,
                categori,
                year,
                preco,
                data,
                comercio,
                Telefone
            };

        localStorage.removeItem("apartamentoEditar");

        alert("Apartamento atualizado com sucesso");

    } else {

        // adicionar novo
        room.push({
            id: Date.now(),
            city,
            streetName,
            streetNumber,
            areaSize,
            hasAC,
            categori,
            year,
            preco,
            data,
            comercio,
            likes: [],
            ownerEmail: session.email,
            Telefone
        });

        alert("Apartamento adicionado com sucesso!");
    }

    saveApps(room);
    show(room);

    // Limpar formulário depois de guardar
    document.getElementById("flatForm").reset();

    // Repor título e botão
    document.getElementById("formTitle").textContent =
        "Adicionar Apartamento";

    document.getElementById("btnAdicionar").textContent =
        "Adicionar";

    // Esconder formulário
    document.getElementById("menu").hidden = true;


    cityInput.value = "";
    streetnameInput.value = "";
    streetnumberInput.value = "";
    areainput.value = "";
    acInput.checked = false;
    categoriaInput.value = "";
    yearInput.value = "";
    preçoInput.value = "";
    dataAvInput.value = "";
    comervInput.value = "";
    contactInput.value = "";


}

function show(rooms) {
    const Suites = document.getElementById("showApps");
    if (!Suites) return;

    Suites.innerHTML = `
    <div class="container-aparts"></div>
    `;
    const container = Suites.querySelector(".container-aparts");

    const session = getSession();
    const user = session?.email;



    let html = "";

    rooms.forEach(a => {


        const liked = user && a.likes.includes(user);



        html += `
          

          <div class="card apart" data-id="${a.id}">

  <!-- IMAGE -->
  <div class="image">
    <img src="fonts/quarto.png" alt="quarto">

    <span class="badge">
      ❄ ${a.hasAC ? "COM AC" : "SEM AC"}
    </span>
  </div>

  <!-- CONTENT -->
  <div class="content">

    <h2>${a.city}</h2>
    <h3>${a.categori} ${a.areaSize}m²</h3>

    <button class="editar" onclick="editarApartamenro(${a.id})"><img src="fonts/Editar.png" alt="Editar" width="20" height="20"></button>

    <p class="price">${a.preco}€</p>

    <p class="location">
      📍 ${a.streetName}, ${a.streetNumber}
    </p>

    <!-- INFO GRID -->
    <div class="info">
      <div>🏠 ${a.comercio}</div>
      <div>📅 ${a.year}</div>
      <div>📆 ${a.data}</div>
      <div>📞 ${a.Telefone}</div>
    </div>

    <!-- ACTIONS -->
    <div class="actions">

      <button class="like" onclick="likeApartamento(${a.id})">
        ${liked ? "❤️" : "🤍"} ${a.likes.length}
      </button>

      ${user && a.ownerEmail === user
                ? `<button class="remove" onclick="remover(${a.id})">❌</button>`
                : ""
            }

    </div>

  </div>
</div>
`;
    });

    container.innerHTML = html;


}
function editarApartamenro(id) {

    const session = getSession();

    if (!session) {
        alert("Precisa estar autenticado.");
        return;
    }

    const user = session.email;

    const rooms = getApps();

    const apartamento = rooms.find(a => a.id === id);

    if (!apartamento) {
        alert("Apartamento não encontrado.");
        return;
    }

    if (apartamento.ownerEmail !== user) {
        alert("Só o dono pode editar.");
        return;
    }

    // guardar apartamento para edição
    localStorage.setItem(
        "apartamentoEditar",
        JSON.stringify(apartamento)
    );

    // ir para home
    window.location.href = "home.html";
}
document.addEventListener("DOMContentLoaded", () => {

    const apartamento = JSON.parse(
        localStorage.getItem("apartamentoEditar")
    );

    if (!apartamento) {
        return;
    }

    // mostrar menu/form
    document.getElementById("menu")?.removeAttribute("hidden");

    // preencher inputs
    document.getElementById("city").value = apartamento.city;
    document.getElementById("streetName").value = apartamento.streetName;
    document.getElementById("streetNumber").value = apartamento.streetNumber;
    document.getElementById("areaSize").value = apartamento.areaSize;
    document.getElementById("hasAC").checked = apartamento.hasAC;
    document.getElementById("fcategori").value = apartamento.categori;
    document.getElementById("Comercio").value = apartamento.comercio;
    document.getElementById("yearBuilt").value = apartamento.year;
    document.getElementById("rentPrice").value = apartamento.preco;
    document.getElementById("dataAvailable").value = apartamento.data;
    document.getElementById("Telefone").value = apartamento.Telefone;

    document.getElementById("formTitle").textContent = "Editar Apartamento";
    document.getElementById("btnAdicionar").textContent = "Guardar Alterações";

});




function remover(id) {
    const session = getSession();
    if (!session) {
        alert("Precisa estar autenticado.");
        return;
    }

    const user = session.email;

    const rooms = getApps();
    const apartamento = rooms.find(a => a.id === id);

    if (!apartamento) {
        alert("Apartamento não encontrado.");
        return;
    }


    if (apartamento.ownerEmail !== user) {
        alert("Só o utilizador que publicou este apartamento pode eliminá-lo.");
        return;
    }

    if (!confirm("Tem a certeza que quer eliminar este apartamento definitivamente?")) {
        return;
    }

    const updatedRooms = rooms.filter(a => a.id !== id);
    saveApps(updatedRooms);

    const filtrados = aplicarFiltros(updatedRooms);
    show(filtrados);
}

function likeApartamento(id) {
    const session = getSession();
    if (!session) return;

    const user = session.email;

    const aps = getApps();
    const ap = aps.find(a => a.id === id);
    if (!ap) return;



    ap.likes = ap.likes.includes(user)
        ? ap.likes.filter(u => u !== user)
        : [...ap.likes, user];

    saveApps(aps);

    const filtrados = aplicarFiltros(aps);
    show(filtrados);
}

function aplicarFiltros(rooms) {
    let filtrados = [...rooms];

    const zona = document.getElementById("fzona").value;
    const categoria = document.getElementById("categoria").value;
    const preco = document.getElementById("fpreco").value;
    const comercio = document.getElementById("Tcomercio").value;

    if (zona)
        filtrados = filtrados.filter(a =>
            a.city.toLowerCase().includes(zona.toLowerCase())
        );

    if (categoria)
        filtrados = filtrados.filter(a =>
            a.categori === categoria
        );

    if (preco)
        filtrados = filtrados.filter(a =>
            Number(a.preco) <= Number(preco)
        );

    if (comercio)
        filtrados = filtrados.filter(a =>
            a.comercio === comercio
        );

    return filtrados;
}


function filtrar() {
    const rooms = getApps();
    const filtrados = aplicarFiltros(rooms);
    show(filtrados);
}
function limparFiltros() {

    document.getElementById("fzona").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("fpreco").value = "";
    document.getElementById("Tcomercio").value = "";

    const rooms = getApps();
    show(rooms);
}

if (document.getElementById("showApps")) {
    show(getApps());
}

function mostrarTabelaMeusLikes(criterio = "") {
    const session = getSession();


    if (!session) {
        alert("Precisa estar autenticado para ver os seus likes.");
        return;
    }

    const user = session.email;

    const rooms = getApps();
    const meusLikes = rooms.filter(a => a.likes.includes(user));

    if (criterio) {
        ordenarLikes(meusLikes, criterio);
    }

    const container = document.getElementById("tabelaLikes");

    if (meusLikes.length === 0) {
        container.innerHTML = "<p>Ainda não deu like a nenhum apartamento.</p>";
        return;
    }

    let html = `
        <table border="1">
            <thead>
                <tr>
                    <th onclick="ordemCidadeAsc = !ordemCidadeAsc; mostrarTabelaMeusLikes('cidade')" style="cursor:pointer">Cidade🔽</th>
                    <th onclick="ordemCategoriaAsc = !ordemCategoriaAsc; mostrarTabelaMeusLikes('categoria')" style="cursor:pointer">Categoria🔽</th>
                    <th>Morada</th>
                    <th onclick="ordemPrecoAsc = !ordemPrecoAsc; mostrarTabelaMeusLikes('preco')" style="cursor:pointer">Preço🔽</th>
                    <th>Likes</th>
                </tr>
            </thead>
            <tbody>
    `;

    meusLikes.forEach(a => {
        html += `
            <tr>
                <td>${a.city}</td>
                <td>${a.categori}</td>
                <td>${a.streetName}, ${a.streetNumber}</td>
                <td>${a.preco}€</td>
                <td>${a.likes.length}</td>
            </tr>
         `;
    });

    html += `
            </tbody>
        </table>
    `;

    container.innerHTML = html;
}
document.addEventListener("DOMContentLoaded", function () {
    const session = JSON.parse(localStorage.getItem("session"));
    if (!session) return;

    const email = session.email;

    const users = getUsers();
    const user = users.find(u => u.email === email);

    if (user) {

        ShowuserNome(user);
    }
});

let ordemCidadeAsc = true;
let ordemPrecoAsc = true;
let ordemCategoriaAsc = true;

function ordenarLikes(lista, criterio) {
    return lista.sort((a, b) => {

        if (criterio === "cidade") {
            return ordemCidadeAsc
                ? a.city.localeCompare(b.city)
                : b.city.localeCompare(a.city);
        }

        if (criterio === "categoria") {
            return ordemCategoriaAsc
                ? a.categori.localeCompare(b.categori)
                : b.categori.localeCompare(a.categori);
        }

        if (criterio === "preco") {
            return ordemPrecoAsc
                ? a.preco - b.preco
                : b.preco - a.preco;
        }

        return 0;
    });
}


function ShowuserNome(user) {
    const getName = document.getElementById("userName");
    if (!getName) return;

    getName.innerHTML = `

    <div class="feelt">
    <h3>Holla<h3>
    <p>${user.primeiroNome} ${user.ultimoNome}</p>

    </div>

    `
}



const btn = document.getElementById('showMyDiv');
const div = document.getElementById('menu');
btn?.addEventListener('click', () => div.toggleAttribute('hidden'));