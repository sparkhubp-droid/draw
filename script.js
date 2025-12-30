const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const upload = document.getElementById("upload");
let img = new Image();

upload.addEventListener("change", function () {
  const reader = new FileReader();
  reader.onload = e => img.src = e.target.result;
  reader.readAsDataURL(upload.files[0]);
});

img.onload = function () {
  canvas.width = 600;
  canvas.height = 600;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
};

function generateDots() {
  const dots = document.getElementById("dotsCount").value;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  ctx.filter = "grayscale(100%)";
  ctx.drawImage(canvas, 0, 0);

  ctx.fillStyle = "black";
  ctx.font = "10px Arial";

  for (let i = 1; i <= dots; i++) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;

    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(i, x + 3, y + 3);
  }
}

function savePNG() {
  const link = document.createElement("a");
  link.download = "connect-the-dots.png";
  link.href = canvas.toDataURL();
  link.click();
}

function savePDF() {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();
  pdf.addImage(canvas.toDataURL(), "PNG", 10, 10, 180, 180);
  pdf.save("connect-the-dots.pdf");
}
