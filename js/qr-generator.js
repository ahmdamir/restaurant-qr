
const restaurantIdInput = document.getElementById("restaurant-id");

const generateButton = document.getElementById("generate-btn");

const downloadButton = document.getElementById("download-btn");

const qrContainer = document.getElementById("qr-container");

const generatedUrl = document.getElementById("generated-url");

let currentQRCode = null;


// Generate QR Code
function generateQRCode() {

    const restaurantId = restaurantIdInput.value.trim();

    if (!restaurantId) {
        alert("Please enter a Restaurant ID");
        return;
    }

    // Allow only safe ID characters
    if (!/^[a-zA-Z0-9-]+$/.test(restaurantId)) {
        alert("Use only English letters, numbers and hyphens.");
        return;
    }

    // Build restaurant URL
    const restaurantURL = new URL(
         "https://ahmdamir.github.io/restaurant-qr/"
        
    );

    restaurantURL.searchParams.set("id", restaurantId);

    // Clear previous QR
    qrContainer.replaceChildren();

    downloadButton.style.display = "none";

    // Generate QR
    currentQRCode = new QRCode(qrContainer, {
        text: restaurantURL.href,

        width: 250,
        height: 250,

        colorDark: "#332116",
        colorLight: "#ffffff",

        correctLevel: QRCode.CorrectLevel.H
    });

    generatedUrl.textContent = restaurantURL.href;

    downloadButton.style.display = "block";

}


// Download QR as PNG
function downloadQRCode() {

    const canvas = qrContainer.querySelector("canvas");

    const image = qrContainer.querySelector("img");

    let imageURL;

    if (canvas) {
        imageURL = canvas.toDataURL("image/png");
    } else if (image) {
        imageURL = image.src;
    } else {
        alert("Generate a QR Code first.");
        return;
    }

    const restaurantId = restaurantIdInput.value.trim();

    const downloadLink = document.createElement("a");

    downloadLink.href = imageURL;

    downloadLink.download = `${restaurantId}-QR.png`;

    downloadLink.click();

}


// Events
generateButton.addEventListener("click", generateQRCode);

downloadButton.addEventListener("click", downloadQRCode);


// Generate initial QR
generateQRCode();
