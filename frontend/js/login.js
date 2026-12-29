
const API_URL = "https://smart-agriculture-backend-pavm.onrender.com";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Logging in...";

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            loginMessage.textContent = "Login successful!";
            loginMessage.style.color = "green";

            setTimeout(() => {
                window.location.href = "../index.html";
            }, 1000);
        } else {
            loginMessage.textContent = data.message || "Invalid email or password.";
            loginMessage.style.color = "red";
        }

    } catch (error) {
        loginMessage.textContent = "Unable to connect to the server.";
        loginMessage.style.color = "red";
        console.error(error);
    }
});
