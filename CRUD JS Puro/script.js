const form = document.getElementById("form");
const userTable = document.getElementById("userTable");

let users = JSON.parse(localStorage.getItem("users")) || [];

// Salvar no localStorage
function saveToStorage() {
  localStorage.setItem("users", JSON.stringify(users));
}

function renderTable() {
  userTable.innerHTML = "";

  users.forEach((user, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>
        <button class="edit" onclick="editUser(${index})">Editar</button>
        <button class="delete" onclick="deleteUser(${index})">Excluir</button>
      </td>
    `;

    userTable.appendChild(row);
  });
}

// Criar ou atualizar
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = document.getElementById("userId").value;
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (id) {
    users[id] = { name, email };
  } else {
    users.push({ name, email });
  }

  saveToStorage();
  renderTable();
  form.reset();
});

// Editar
function editUser(index) {
  const user = users[index];

  document.getElementById("userId").value = index;
  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;
}

// Deletar
function deleteUser(index) {
  if (confirm("Tem certeza que deseja excluir?")) {
    users.splice(index, 1);
    saveToStorage();
    renderTable();
  }
}

// Inicializar
renderTable();