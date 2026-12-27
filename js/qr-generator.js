
const restaurantIdInput = document.getElementById("restaurant-id");
const generateButton = document.getElementById("generate-btn");
const downloadButton = document.getElementById("download-btn");
const qrContainer = document.getElementById("qr-container");
const generatedUrl = document.getElementById("generated-url");

function generateQRCode() {
    const restaurantId = restaurantIdInput.value.trim();

    if (!restaurantId) {
        alert("Please enter a Restaurant ID");
        return;
    }

    if (!/^[a-zA-Z0-9-]+$/.test(restaurantId)) {
        alert("Use only English letters, numbers and hyphens.");
        return;
    }

    const restaurantURL = new URL(
        "https://ahmdamir.github.io/restaurant-qr/"
    );

    restaurantURL.searchParams.set("id", restaurantId);

    qrContainer.replaceChildren();
    downloadButton.style.display = "none";

    new QRCode(qrContainer, {
        text: restaurantURL.href,
        width: 400,
        height: 400,
        colorDark: "#332116",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    generatedUrl.textContent = restaurantURL.href;
    downloadButton.style.display = "block";
}

function downloadQRCode() {
    const qrCanvas = qrContainer.querySelector("canvas");

    if (!qrCanvas) {
        alert("Generate a QR Code first.");
        return;
    }

    // Add a white Quiet Zone around the QR Code.
    const padding = 40;
    const outputCanvas = document.createElement("canvas");
    const outputSize = qrCanvas.width + (padding * 2);

    outputCanvas.width = outputSize;
    outputCanvas.height = outputSize;

    const context = outputCanvas.getContext("2d");

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, outputSize, outputSize);

    context.drawImage(qrCanvas, padding, padding);

    const downloadLink = document.createElement("a");
    downloadLink.href = outputCanvas.toDataURL("image/png");
    downloadLink.download =
        `${restaurantIdInput.value.trim()}-QR.png`;

    downloadLink.click();
}

generateButton.addEventListener("click", generateQRCode);
downloadButton.addEventListener("click", downloadQRCode);

generateQRCode();
