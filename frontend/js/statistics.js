
const API_URL = "http://127.0.0.1:5000";

async function loadStatistics() {
    setText("statsMessage", "Loading statistics...");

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
            throw new Error(data.message || "Unable to load statistics.");
        }

        const records = Array.isArray(data.history) ? data.history : [];

        const total = records.length;

        const healthy = records.filter(record =>
            String(record.predicted_disease || "")
                .toLowerCase()
                .includes("healthy")
        ).length;

        const diseased = total - healthy;

        const healthyPercent = total > 0
            ? (healthy / total) * 100
            : 0;

        const diseasedPercent = total > 0
            ? (diseased / total) * 100
            : 0;

        const counts = {};

        records.forEach(record => {
            const disease = record.predicted_disease || "Unknown";

            counts[disease] = (counts[disease] || 0) + 1;
        });

        let mostDetected = "No data";

        if (total > 0) {
            mostDetected = Object.keys(counts).reduce((a, b) =>
                counts[a] >= counts[b] ? a : b
            );
        }

        setText("totalPredictions", total);
        setText("healthyPredictions", healthy);
        setText("diseasePredictions", diseased);
        setText("mostDetected", formatDiseaseName(mostDetected));

        setText(
            "healthyPercentage",
            `${healthyPercent.toFixed(1)}%`
        );

        setText(
            "diseasedPercentage",
            `${diseasedPercent.toFixed(1)}%`
        );

        updateHealthChart(healthyPercent, diseasedPercent);

        updateDiseaseChart(counts, total);

        setText(
            "statsMessage",
            `Statistics updated successfully. Total records: ${total}`
        );

    } catch (error) {
        setText("statsMessage", error.message);
        console.error("Statistics error:", error);
    }
}


function updateHealthChart(healthyPercent, diseasedPercent) {
    const healthyBar = document.getElementById("healthyBar");
    const diseasedBar = document.getElementById("diseasedBar");

    if (healthyBar) {
        healthyBar.style.width = `${healthyPercent}%`;
    }

    if (diseasedBar) {
        diseasedBar.style.width = `${diseasedPercent}%`;
    }
}


function updateDiseaseChart(counts, total) {
    const chart = document.getElementById("diseaseChart");

    if (!chart) return;

    chart.innerHTML = "";

    if (total === 0) {
        chart.innerHTML = `
            <p class="empty-chart">
                No prediction data available yet.
                Scan a plant to see statistics here.
            </p>
        `;
        return;
    }

    const sortedDiseases = Object.entries(counts)
        .sort((a, b) => b[1] - a[1]);

    sortedDiseases.forEach(([disease, count]) => {

        const percentage = (count / total) * 100;

        const item = document.createElement("div");
        item.style.marginBottom = "18px";

        const label = document.createElement("div");

        label.style.display = "flex";
        label.style.justifyContent = "space-between";
        label.style.alignItems = "center";
        label.style.gap = "10px";
        label.style.marginBottom = "7px";
        label.style.fontSize = "13px";
        label.style.color = "#334155";

        const diseaseName = document.createElement("span");
        diseaseName.textContent = formatDiseaseName(disease);

        const countText = document.createElement("strong");
        countText.textContent =
            `${count} (${percentage.toFixed(1)}%)`;

        label.appendChild(diseaseName);
        label.appendChild(countText);

        const bar = document.createElement("div");

        bar.style.background = "#e8eef5";
        bar.style.height = "12px";
        bar.style.borderRadius = "10px";
        bar.style.overflow = "hidden";

        const fill = document.createElement("div");

        fill.style.width = `${percentage}%`;
        fill.style.height = "100%";
        fill.style.background =
            "linear-gradient(90deg, #93c5fd, #2563eb)";
        fill.style.borderRadius = "10px";
        fill.style.transition = "width 0.5s ease";

        bar.appendChild(fill);

        item.appendChild(label);
        item.appendChild(bar);

        chart.appendChild(item);
    });
}


function formatDiseaseName(name) {
    if (!name || name === "No data") {
        return name || "Unknown";
    }

    return name
        .replace(/___/g, " - ")
        .replace(/__/g, " ")
        .replace(/_/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}


function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}


// Refresh button
const refreshButton = document.getElementById("refreshStatsBtn");

if (refreshButton) {
    refreshButton.addEventListener("click", loadStatistics);
}


// Load statistics when page opens
loadStatistics();
