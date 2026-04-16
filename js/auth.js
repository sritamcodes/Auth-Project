function signup() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const error = document.getElementById("signupError");

    error.textContent = "";

    if (!name || !email || !password || !confirmPassword) {
        error.textContent = "All fields are required";
        return;
    }

    if (!email.includes("@")) {
        error.textContent = "Invalid email";
        return;
    }

    if (password.length < 6) {
        error.textContent = "Minimum 6 characters required";
        return;
    }

    if (password !== confirmPassword) {
        error.textContent = "Passwords do not match";
        return;
    }

    const existing = JSON.parse(localStorage.getItem("user"));

    if (existing && existing.email === email) {
        error.textContent = "Email already exists";
        return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email, password }));

    window.location.href = "index.html";
}

function login() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const error = document.getElementById("loginError");

    error.textContent = "";

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.email !== email || user.password !== password) {
        error.textContent = "Invalid credentials";
        return;
    }

    localStorage.setItem("isLoggedIn", "true");

    window.location.href = "home.html";
}