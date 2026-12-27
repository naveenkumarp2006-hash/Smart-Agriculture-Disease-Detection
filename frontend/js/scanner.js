
const API_URL = "http://127.0.0.1:5000";

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const predictBtn = document.getElementById("predictBtn");

const resultArea = document.getElementById("result");

const openCameraBtn = document.getElementById("openCameraBtn");
const cameraSection = document.getElementById("cameraSection");
const cameraVideo = document.getElementById("cameraVideo");
const cameraCanvas = document.getElementById("cameraCanvas");
const captureBtn = document.getElementById("captureBtn");
const stopCameraBtn = document.getElementById("stopCameraBtn");
const cameraMessage = document.getElementById("cameraMessage");

let authenticated = false;
let selectedImageFile = null;
let cameraStream = null;
let previewURL = null;
let latestPrediction = null;


// Professional blue theme.
const blueButtonStyle = `
    background: linear-gradient(135deg, #1685c5, #08669f);
    color: white;
    border: none;
    border-radius: 9px;
    padding: 12px 22px;
    cursor: pointer;
    font-weight: 600;
`;

[openCameraBtn, captureBtn, stopCameraBtn].forEach(button => {
    if (button) {
        button.style.cssText += blueButtonStyle;
    }
});


// Escape HTML.
function escapeHTML(value) {
    const element = document.createElement("span");
    element.textContent = String(value ?? "");
    return element.innerHTML;
}


// Create a safe HTML list.
function createList(items) {
    if (!Array.isArray(items) || items.length === 0) {
        return "<li>No information available.</li>";
    }

    return items.map(item => `
        <li>${escapeHTML(item)}</li>
    `).join("");
}


// Format disease names.
function formatDiseaseName(name) {
    return String(name || "Unknown")
        .replace(/_/g, " ")
        .replace(/__+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}


// Validate image.
function validateImage(file) {
    if (!file) {
        alert("Please select or capture a plant leaf image.");
        return false;
    }

    if (!["image/jpeg", "image/png"].includes(file.type)) {
        alert("Please select a JPG or PNG image.");
        return false;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image size must not exceed 5 MB.");
        return false;
    }

    return true;
}


// Show image preview.
function showPreview(file) {
    if (previewURL) {
        URL.revokeObjectURL(previewURL);
    }

    previewURL = URL.createObjectURL(file);

    preview.src = previewURL;
    preview.style.display = "block";

    latestPrediction = null;

    if (resultArea) {
        resultArea.innerHTML = `
            <p><strong>Image selected successfully.</strong></p>
            <p>Click Analyze Plant to detect the disease.</p>
        `;
    }
}


// Stop camera.
function stopCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }

    if (cameraVideo) {
        cameraVideo.srcObject = null;
    }

    if (cameraSection) {
        cameraSection.style.display = "none";
    }

    if (cameraMessage) {
        cameraMessage.textContent = "Camera stopped.";
    }
}


// Open camera.
async function openCamera() {
    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

        alert("Camera requires localhost or HTTPS.");
        return;
    }

    try {
        stopCamera();

        cameraMessage.textContent = "Requesting camera permission...";

        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: { ideal: "environment" }
            },
            audio: false
        });

        cameraVideo.srcObject = cameraStream;
        cameraSection.style.display = "block";

        await cameraVideo.play();

        cameraMessage.textContent =
            "Camera ready. Position your plant leaf and capture a photo.";

    } catch (error) {
        console.error("Camera error:", error);

        alert("Unable to open camera. Please check browser permissions.");

        stopCamera();
    }
}


// Capture camera photo.
function capturePhoto() {
    if (!cameraStream || !cameraVideo.videoWidth) {
        alert("Please open the camera first.");
        return;
    }

    const context = cameraCanvas.getContext("2d");

    cameraCanvas.width = cameraVideo.videoWidth;
    cameraCanvas.height = cameraVideo.videoHeight;

    context.drawImage(
        cameraVideo,
        0,
        0,
        cameraCanvas.width,
        cameraCanvas.height
    );

    cameraCanvas.toBlob(blob => {
        if (!blob) {
            alert("Unable to capture image.");
            return;
        }

        const capturedFile = new File(
            [blob],
            `plant_capture_${Date.now()}.jpg`,
            { type: "image/jpeg" }
        );

        if (!validateImage(capturedFile)) return;

        selectedImageFile = capturedFile;
        imageInput.value = "";

        showPreview(capturedFile);

        cameraMessage.textContent = "Photo captured successfully!";

        stopCamera();

    }, "image/jpeg", 0.92);
}


// Select image.
imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];

    if (!file) return;

    if (!validateImage(file)) {
        imageInput.value = "";
        selectedImageFile = null;
        preview.style.display = "none";
        predictBtn.disabled = !authenticated;
        return;
    }

    selectedImageFile = file;

    showPreview(file);
});


// Camera events.
openCameraBtn.addEventListener("click", openCamera);
captureBtn.addEventListener("click", capturePhoto);
stopCameraBtn.addEventListener("click", stopCamera);


// Check login.
async function checkScannerAccess() {
    predictBtn.disabled = true;

    try {
        const response = await fetch(`${API_URL}/me`, {
            method: "GET",
            credentials: "include"
        });

        if (response.status === 401) {
            window.location.replace("login.html");
            return;
        }

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error("Unable to verify login.");
        }

        authenticated = true;
        predictBtn.disabled = false;

    } catch (error) {
        resultArea.textContent =
            "Unable to connect to the server. Please try again.";

        console.error(error);
    }
}


// Display prediction.
function displayPrediction(result) {
    if (!resultArea) return;

    latestPrediction = result;

    const disease = formatDiseaseName(result.predicted_disease);
    const status = result.status || "Unknown";
    const confidence = Number(result.confidence || 0);

    const symptoms = result.symptoms ||
        "No symptom information available.";

    const treatment = result.treatment || [];
    const prevention = result.prevention || [];
    const topPredictions = result.top_predictions || [];

    resultArea.innerHTML = `
        <div class="prediction-result">

            <h2>AI Prediction Result</h2>

            <div class="result-summary">
                <h3>${escapeHTML(disease)}</h3>

                <p>
                    <strong>Condition:</strong>
                    ${escapeHTML(status)}
                </p>

                <p>
                    <strong>Confidence:</strong>
                    ${confidence.toFixed(2)}%
                </p>

                <div style="
                    background:#e5e7eb;
                    border-radius:20px;
                    height:10px;
                    overflow:hidden;">

                    <div style="
                        width:${Math.min(100, Math.max(0, confidence))}%;
                        height:10px;
                        background:linear-gradient(135deg,#1685c5,#08669f);
                        border-radius:20px;">
                    </div>
                </div>
            </div>

            <div class="treatment-section">
                <h3>Symptoms</h3>
                <p>${escapeHTML(symptoms)}</p>
            </div>

            <div class="treatment-section">
                <h3>Recommended Treatment</h3>
                <ul>${createList(treatment)}</ul>
            </div>

            <div class="treatment-section">
                <h3>Prevention Methods</h3>
                <ul>${createList(prevention)}</ul>
            </div>

            <div class="treatment-section">
                <h3>Top 3 AI Predictions</h3>
                <ul>
                    ${topPredictions.map(item => `
                        <li>
                            ${escapeHTML(formatDiseaseName(item.disease))}
                            - ${Number(item.confidence || 0).toFixed(2)}%
                        </li>
                    `).join("")}
                </ul>
            </div>

            <button
                type="button"
                id="downloadReportBtn"
                style="${blueButtonStyle} margin-top:20px; width:100%;">
                📄 Download PDF Disease Report
            </button>

            <p class="result-note">
                Note: AI predictions are estimates. Confirm the condition
                before applying any treatment. Follow local agricultural
                recommendations and product label instructions.
            </p>

        </div>
    `;

    document.getElementById("downloadReportBtn")
        .addEventListener("click", downloadPDFReport);
}


// Convert image to Base64 for PDF report.
function getImageBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(
            new Error("Unable to load plant image.")
        );

        reader.readAsDataURL(file);
    });
}


// Generate printable PDF report.
async function downloadPDFReport() {
    if (!latestPrediction || !selectedImageFile) {
        alert("Please analyze a plant image first.");
        return;
    }

    // Open window immediately from the button click.
    const reportWindow = window.open("", "_blank");

    if (!reportWindow) {
        alert("Please allow pop-ups for this website and try again.");
        return;
    }

    reportWindow.document.write(`
        <html>
        <head>
            <title>Plant Disease Report</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 35px;
                    color: #263746;
                }

                h1 {
                    color: #08669f;
                    text-align: center;
                }

                h2 {
                    color: #08669f;
                    border-bottom: 1px solid #cfe5f5;
                    padding-bottom: 7px;
                    margin-top: 25px;
                }

                .header {
                    text-align: center;
                    border-bottom: 3px solid #1685c5;
                    padding-bottom: 18px;
                }

                .summary {
                    background: #eef7fd;
                    padding: 15px;
                    border-radius: 9px;
                    margin-top: 20px;
                }

                .plant-image {
                    display: block;
                    max-width: 350px;
                    max-height: 300px;
                    margin: 20px auto;
                    object-fit: contain;
                }

                li {
                    margin-bottom: 8px;
                }

                .note {
                    background: #fff8e8;
                    padding: 12px;
                    margin-top: 25px;
                    font-size: 12px;
                }

                .footer {
                    margin-top: 35px;
                    border-top: 1px solid #ddd;
                    padding-top: 12px;
                    text-align: center;
                    font-size: 11px;
                    color: #667788;
                }

                @media print {
                    body { padding: 10px; }
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>🌱 Smart Agriculture</h1>
                <p>AI-Based Plant Disease Detection Report</p>
            </div>
            <p><strong>Report Date:</strong> ${escapeHTML(new Date().toLocaleString())}</p>
            <div id="reportContent">Preparing your report...</div>
            <div class="footer">
                Smart Agriculture Disease Detection System
            </div>
        </body>
        </html>
    `);

    reportWindow.document.close();

    try {
        const imageData = await getImageBase64(selectedImageFile);

        const result = latestPrediction;

        const topPredictions = Array.isArray(result.top_predictions)
            ? result.top_predictions
            : [];

        const listHTML = items => {
            if (!Array.isArray(items) || items.length === 0) {
                return "<li>No information available.</li>";
            }

            return items.map(item =>
                `<li>${escapeHTML(item)}</li>`
            ).join("");
        };

        const topHTML = topPredictions.map(item => `
            <li>
                ${escapeHTML(formatDiseaseName(item.disease))}
                - ${Number(item.confidence || 0).toFixed(2)}%
            </li>
        `).join("");

        reportWindow.document.getElementById("reportContent").innerHTML = `
            <h2>Plant Leaf Image</h2>

            <img
                src="${imageData}"
                class="plant-image"
                alt="Analyzed plant leaf">

            <div class="summary">
                <h2>Disease Prediction</h2>
                <p><strong>Disease:</strong>
                    ${escapeHTML(formatDiseaseName(result.predicted_disease))}
                </p>
                <p><strong>Condition:</strong>
                    ${escapeHTML(result.status || "Unknown")}
                </p>
                <p><strong>Confidence:</strong>
                    ${Number(result.confidence || 0).toFixed(2)}%
                </p>
            </div>

            <h2>Symptoms</h2>
            <p>${escapeHTML(result.symptoms || "No information available.")}</p>

            <h2>Recommended Treatment</h2>
            <ul>${listHTML(result.treatment)}</ul>

            <h2>Prevention Methods</h2>
            <ul>${listHTML(result.prevention)}</ul>

            <h2>Top 3 AI Predictions</h2>
            <ul>${topHTML || "<li>No information available.</li>"}</ul>

            <div class="note">
                <strong>Important:</strong>
                AI predictions are estimates, not confirmed diagnoses.
                Seek appropriate agricultural advice before applying treatments.
            </div>

            <div class="no-print" style="margin-top:25px;text-align:center;">
                <button onclick="window.print()"
                    style="${blueButtonStyle}">
                    Print / Save as PDF
                </button>
            </div>
        `;

        reportWindow.focus();

    } catch (error) {
        console.error("PDF report error:", error);

        reportWindow.close();

        alert("Unable to generate the report. Please try again.");
    }
}


// Analyze plant image.
predictBtn.addEventListener("click", async function () {

    if (!authenticated) {
        alert("Please log in first.");
        window.location.href = "login.html";
        return;
    }

    if (!selectedImageFile) {
        alert("Please select or capture a plant leaf image first.");
        return;
    }

    if (!validateImage(selectedImageFile)) return;

    const formData = new FormData();
    formData.append("file", selectedImageFile);

    predictBtn.disabled = true;
    predictBtn.textContent = "Analyzing...";

    resultArea.textContent =
        "Analyzing your plant image. Please wait...";

    try {
        const response = await fetch(`${API_URL}/predict`, {
            method: "POST",
            credentials: "include",
            body: formData
        });

        const data = await response.json();

        if (response.status === 401) {
            window.location.replace("login.html");
            return;
        }

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Prediction failed.");
        }

        displayPrediction(data.result);

    } catch (error) {
        resultArea.textContent = error.message;
        console.error("Prediction error:", error);

    } finally {
        predictBtn.disabled = !authenticated;
        predictBtn.textContent = "🔍 Analyze Plant";
    }
});


// Stop camera when leaving the page.
window.addEventListener("pagehide", stopCamera);


// Initialize authentication.
checkScannerAccess();
