const c1 = document.getElementById("canvasAntiga");
const c2 = document.getElementById("canvasNova");
const ctx1 = c1.getContext("2d");
const ctx2 = c2.getContext("2d");

c1.width = c2.width = 420;
c1.height = c2.height = 300;

const distanciaInput = document.getElementById("distancia");
const valorDistancia = document.getElementById("valorDistancia");

let λ = 0.125;
let Pt = 1;
let α = 0.5;
let β = 0.003;

function calcAntiga(d) {
  return Pt * Math.pow(λ / (4 * Math.PI * d), 2);
}

function calcNova(d) {
  return calcAntiga(d) * (1 + α * Math.exp(-β * d));
}

function desenharOnda(ctx, potencia, corBase, tempo, estabilidade) {
  ctx.clearRect(0, 0, 420, 300);
  const centro = { x: 210, y: 150 };
  const numOndas = 5;

  for (let i = 0; i < numOndas; i++) {
    const raio = (i * 40 + (tempo * (estabilidade ? 1 : 2))) % 400;
    const intensidade = 1 - raio / 400;
    ctx.beginPath();
    ctx.arc(centro.x, centro.y, raio, 0, 2 * Math.PI);
    ctx.strokeStyle = `${corBase}${Math.floor(intensidade * 255).toString(16).padStart(2, '0')}`;
    ctx.lineWidth = estabilidade ? 3 : 2;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(centro.x, centro.y, 6, 0, 2 * Math.PI);
  ctx.fillStyle = corBase;
  ctx.fill();
}

let tempo = 0;
function animar() {
  tempo += 2;

  const d = Number(distanciaInput.value);
  const pAntiga = calcAntiga(d);
  const pNova = calcNova(d);

  desenharOnda(ctx1, pAntiga, "#ff4040", tempo, false);
  desenharOnda(ctx2, pNova, "#00ff88", tempo, true);

  requestAnimationFrame(animar);
}

distanciaInput.addEventListener("input", () => {
  valorDistancia.textContent = `${distanciaInput.value} m`;
});
valorDistancia.textContent = `${distanciaInput.value} m`;

animar();
