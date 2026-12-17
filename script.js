const upload = document.querySelector("#image-upload");
const preview = document.querySelector("#preview");
const emptyState = document.querySelector("#empty-state");
const imageArea = document.querySelector("#image-area");
const rotateButton = document.querySelector("#rotate-button");
const resetButton = document.querySelector("#reset-button");
const downloadButton = document.querySelector("#download-button");
const sliders = [...document.querySelectorAll('input[type="range"]')];
let rotation = 0;

function enableEditor(enabled) {
  sliders.forEach((slider) => (slider.disabled = !enabled));
  [rotateButton, resetButton, downloadButton].forEach((button) => (button.disabled = !enabled));
}
function applyEdits() {
  const brightness = document.querySelector("#brightness").value;
  const contrast = document.querySelector("#contrast").value;
  const saturation = document.querySelector("#saturation").value;
  const blur = document.querySelector("#blur").value;
  preview.style.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) blur(${blur}px)`;
  preview.style.transform = `rotate(${rotation}deg)`;
  document.querySelector("#brightness-value").textContent = `${brightness}%`;
  document.querySelector("#contrast-value").textContent = `${contrast}%`;
  document.querySelector("#saturation-value").textContent = `${saturation}%`;
  document.querySelector("#blur-value").textContent = `${blur}px`;
}
upload.addEventListener("change", () => {
  const file = upload.files[0]; if (!file) return;
  preview.src = URL.createObjectURL(file);
  preview.onload = () => URL.revokeObjectURL(preview.src);
  emptyState.hidden = true; imageArea.hidden = false; enableEditor(true); rotation = 0;
  sliders.forEach((slider) => (slider.value = slider.id === "blur" ? 0 : 100)); applyEdits();
});
sliders.forEach((slider) => slider.addEventListener("input", applyEdits));
rotateButton.addEventListener("click", () => { rotation = (rotation + 90) % 360; applyEdits(); });
resetButton.addEventListener("click", () => { rotation = 0; sliders.forEach((slider) => (slider.value = slider.id === "blur" ? 0 : 100)); applyEdits(); });
downloadButton.addEventListener("click", () => {
  const canvas = document.createElement("canvas"); const rotated = rotation % 180 !== 0;
  canvas.width = rotated ? preview.naturalHeight : preview.naturalWidth; canvas.height = rotated ? preview.naturalWidth : preview.naturalHeight;
  const context = canvas.getContext("2d"); context.filter = preview.style.filter;
  context.translate(canvas.width / 2, canvas.height / 2); context.rotate((rotation * Math.PI) / 180);
  context.drawImage(preview, -preview.naturalWidth / 2, -preview.naturalHeight / 2);
  const link = document.createElement("a"); link.download = "edited-photo.png"; link.href = canvas.toDataURL("image/png"); link.click();
});
