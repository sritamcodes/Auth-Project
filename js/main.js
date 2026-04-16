if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "index.html";
}

const user = JSON.parse(localStorage.getItem("user"));

document.getElementById("userInfo").textContent =
    `${user.name} • ${user.email}`;

function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}