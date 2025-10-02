// --- Element Selectors ---
const qrText = document.getElementById("qr-text");
const sizes = document.getElementById("sizes");
const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

// New selectors for UI control
const qrCodeContainer = document.querySelector(".qr-code-container");
const qrBody = document.querySelector(".qr-body");
const placeholderText = document.querySelector(".placeholder-text");

let size = sizes.value;

// --- Event Listeners ---
generateBtn.addEventListener("click", (e) => {
  e.preventDefault();
  handleGeneration();
});

sizes.addEventListener("change", (e) => {
  size = e.target.value;
  // Optional: Regenerate QR on size change if text is present
  if (qrText.value.length > 0) {
    handleGeneration();
  }
});

downloadBtn.addEventListener("click", () => {
  // This logic correctly handles downloading from either an <img> or <canvas>
  let img = qrBody.querySelector("img");
  let canvas = qrBody.querySelector("canvas");

  if (img) {
    downloadBtn.setAttribute("href", img.getAttribute("src"));
  } else if (canvas) {
    downloadBtn.setAttribute("href", canvas.toDataURL());
  }
});

// --- Functions ---
/**
 * Checks if the input is empty before generating the QR code.
 */
function handleGeneration() {
  if (qrText.value.length > 0) {
    generateQRCode();
  } else {
    alert("Please enter text or a URL to generate your QR code.");
  }
}

/**
 * Generates the QR code and updates the UI.
 */
function generateQRCode() {
  // Clear previous QR code and reset UI states
  qrBody.innerHTML = "";
  qrCodeContainer.classList.remove("active");
  placeholderText.style.display = "block";
  downloadBtn.classList.add("hidden");

  // Generate new QR Code
  new QRCode(qrBody, {
    text: qrText.value,
    height: size,
    width: size,
    colorLight: "#fff",
    colorDark: "#000",
  });

  // Use a short delay to ensure the QR code (img/canvas) is rendered in the DOM
  setTimeout(() => {
    const qrImage = qrBody.querySelector("img");

    if (qrImage) {
      // Update UI for the new QR Code
      qrCodeContainer.classList.add("active");
      placeholderText.style.display = "none";
      downloadBtn.classList.remove("hidden");

      // Trigger fade-in animation
      qrImage.classList.add("loaded");
    }
  }, 50); // 50ms delay is usually sufficient
}
