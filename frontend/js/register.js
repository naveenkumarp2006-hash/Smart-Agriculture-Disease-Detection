const API_URL = "https://smart-agriculture-backend-pavm.onrender.com";

const registerForm = document.getElementById("registerForm");
const message = document.getElementById("registerMessage");

// Find the Create Account button without depending on its type attribute.
const registerBtn = registerForm.querySelector("button");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!username || !email || !password || !confirmPassword) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        message.style.color = "red";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        message.style.color = "red";
        return;
    }

    registerBtn.disabled = true;
    message.textContent = "Creating your account...";
    message.style.color = "#0284c7";

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Registration failed.");
        }

        message.textContent =
            "Registration successful! Redirecting to login...";
        message.style.color = "green";

        registerForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);

    } catch (error) {
        console.error("Registration error:", error);

        message.textContent =
            error.message || "Unable to connect to the server.";
        message.style.color = "red";

    } finally {
        registerBtn.disabled = false;
    }
});