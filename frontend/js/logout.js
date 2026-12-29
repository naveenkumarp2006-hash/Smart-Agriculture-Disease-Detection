
const API_URL = "https://smart-agriculture-backend-pavm.onrender.com";

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".logout-link").forEach(link => {
        link.addEventListener("click", async (event) => {
            event.preventDefault();

            try {
                const response = await fetch(`${API_URL}/logout`, {
                    method: "POST",
                    credentials: "include"
                });

                if (response.ok) {
                    window.location.href = "login.html";
                } else {
                    alert("Logout failed. Please try again.");
                }

            } catch (error) {
                console.error(error);
                alert("Unable to connect to the backend.");
            }
        });
    });
});
