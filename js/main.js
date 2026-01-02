const loadUsersBtn = document.getElementById("loadUsersBtn");
const usersContainer = document.getElementById("users");
const statusDiv = document.getElementById("status");


async function loadUsers() {
  statusDiv.textContent = "Cargando usuarios...";
  usersContainer.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    renderUsers(users);
    statusDiv.textContent = "";
  } catch (error) {
    statusDiv.textContent = "Error al cargar los usuarios";
  }
}

function renderUsers(users) {
  users.forEach(user => {
    const userCard = document.createElement("div");
    userCard.classList.add("user-card");

    userCard.innerHTML = `
      <h3>${user.name}</h3>
      <p>Email: ${user.email}</p>
      <p>Ciudad: ${user.address.city}</p>
    `;

    usersContainer.appendChild(userCard);
  });
}

loadUsersBtn.addEventListener("click", loadUsers);
