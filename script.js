const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const upload = document.getElementById("upload");
let img = new Image();

upload.addEventListener("change", () => {
  const reader = new FileReader();
  reader.onload = e => img.src = e.target.result;
  reader.readAsDataURL(upload.files[0]);
});

img.onload = () => {
  canvas.width = 700;
  canvas.height = 700;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
};
function makeSketch() {
  ctx.filter = "grayscale(100%) contrast(180%)";
  ctx.drawImage(canvas, 0, 0);

  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = 0.4;
  ctx.drawImage(canvas, 0, 0);

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}
function makeDots() {
  const dots = document.getElementById("dotCount").value;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "black";
  ctx.font = "10px Arial";

  for (let i = 1; i <= dots; i++) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;

    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillText(i, x + 4, y + 4);
  }
}
function downloadPNG() {
  const link = document.createElement("a");
  link.download = "dot-diagram.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();
  pdf.addImage(canvas.toDataURL(), "PNG", 10, 10, 190, 190);
  pdf.save("dot-diagram.pdf");
}
