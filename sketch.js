// Declaración de variables

let diametro = 40
let borrarEnCadaFrame = true
let paletasColores = [
  ["#111827", "#2563EB", "#10B981", "#F59E0B", "#EF4444"],
  ["#0F172A", "#22D3EE", "#A78BFA", "#7dfbcdff", "#F472B6"],
  ["#1F2937", "#60A5FA", "#FBBF24", "#F87171", "#34D399"]
];
let indicePaleta = 0
let modoMultiplicar = false

let mic, amp, nivel = 0; // audio;

function setup() {
  const contenedor = document.getElementById("contenedor-p5");
  const lienzo = createCanvas(contenedor.clientWidth, 400);
  lienzo.parent("contenedor-p5");
  createCanvas(windowWidth, 400);
  noStroke();
  background(250);
  // Enlazar botones DOM
  document.getElementById("botonCambiarPaleta").addEventListener("click", cambiarPaleta);
  document.getElementById("botonLimpiar").addEventListener("click", limpiarLienzo);
  document.getElementById("botonGuardar").addEventListener("click", guardarPNG);
  document.getElementById("activarSonido").addEventListener("click", async()=>{
      await userStartAudio();
      mic = new p5.AudioIn();
      mic.start(() => {
      amp = new p5.Amplitude();
      amp.setInput(mic);
     });
    });
}

// AUDIO MÍNIMO (arranca al cargar y el navegador pedirá permiso)
mic = new p5.AudioIn();
mic.start(() => {
  amp = new p5.Amplitude();
  amp.setInput(mic);
});
 
function windowResized() {
  const contenedor = document.getElementById("contenedor-p5");
  resizeCanvas(contenedpr.windowWidth, 400);
  background(250);
}


function draw() {
  //1) recoger volumen (si no hay amp aún, 0)
nivel = amp ? amp.getLevel() : 0;
  // 2) convertir volumen → refuerzo visual (0...50 px)
let boost = map(nivel, 0, 0.3, 0, 50);
  if (borrarEnCadaFrame) background(245, 245, 245, 25);
  fill(paletasColores[indicePaleta][1] + "CC");
  circle(mouseX, mouseY, diametro);
  // donde pintáis el background con alpha en S04:
let velo = map(nivel, 0, 0.3, 25, 8);
if (borrarEnCadaFrame) background(245, 245, 245, velo);
  for (let i = 0; i < 8; i++) {
    let angulo = frameCount * 0.02 + i * TAU / 8;
    let radio = 60 + boost + 20 * sin(frameCount * 0.03 + i);
    let x = mouseX + cos(angulo) * radio;
    let y = mouseY + sin(angulo) * radio;
    fill(paletasColores[indicePaleta][(i % (paletasColores[indicePaleta].length - 1)) + 1] + "CC");
    circle(x, y, 18);
    circle(mouseX, mouseY, constrain(diametro + boost, 10, 180));
  }
}

function keyPressed() {
  if (key === 'B' || key === 'b') borrarEnCadaFrame = !borrarEnCadaFrame;
  if (key === 'M' || key === 'm') {
    modoMultiplicar = !modoMultiplicar;
    blendMode(modoMultiplicar ? MULTIPLY : BLEND);
  }
  if (key === 'S' || key === 's') guardarPNG(); // foto con tecla
}

function mouseWheel(e) {
  diametro = constrain(diametro + (e.deltaY > 0 ? -4 : 4), 10, 140);
}

function guardarPNG() {
  let f = new Date();
  let nombre =
    `poster-${f.getHours()}${f.getMinutes()}${f.getSeconds()}`;
  saveCanvas(nombre, 'png');
}


function cambiarPaleta() {
  indicePaleta = (indicePaleta + 1) % paletasColores.length;
}
function limpiarLienzo() { background(245); }
// guardarPNG() ya lo tenemos del ciclo anterior