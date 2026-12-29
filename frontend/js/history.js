
const API_URL = "https://smart-agriculture-backend-pavm.onrender.com";

async function loadHistory() {
    const tableBody = document.querySelector("tbody");
    const totalRecords = document.getElementById("totalRecords");

    if (!tableBody) {
        console.error("History table body not found.");
        return;
    }

    tableBody.innerHTML = `
        <tr>
            <td colspan="5">Loading your prediction history...</td>
        </tr>
    `;

    try {
        const response = await fetch(`${API_URL}/history`, {
            method: "GET",
            credentials: "include"
        });

        const data = await response.json();

        if (response.status === 401) {
            window.location.href = "login.html";
            return;
        }

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to load history.");
        }

        if (totalRecords) {
            totalRecords.textContent = data.total_records;
        }

        if (data.history.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5">No prediction records found.</td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = "";

        data.history.forEach(record => {
            const row = document.createElement("tr");

            const values = [
                record.id,
                record.image_name,
                record.predicted_disease,
                `${record.confidence}%`,
                record.prediction_date
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="5">${error.message}</td>
            </tr>
        `;
        console.error(error);
    }
}

loadHistory();
