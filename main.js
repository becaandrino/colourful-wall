import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color("#ffddee");

// câmera principal
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(18, 18, 18);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#game"),
  antialias: true,
});

renderer.setSize(window.innerWidth, window.innerHeight);

// movimentação da câmera
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// chão do cenário
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 80),
  new THREE.MeshBasicMaterial({
    color: "#8fd694",
  })
);

ground.rotation.x = -Math.PI / 2;

scene.add(ground);


// cores das flores
const flowerColors = [
  "#fff5f7",
  "#f8c8dc",
  "#ff69b4",
  "#ff1493",
];


// flor simples
function createFlower(x, z) {

  const group = new THREE.Group();

  // caule
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.5),
    new THREE.MeshBasicMaterial({
      color: "#3caa3c",
    })
  );

  stem.position.y = 0.25;

  group.add(stem);

  // pétalas
  for (let i = 0; i < 5; i++) {

    const petal = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 8, 8),
      new THREE.MeshBasicMaterial({
        color:
          flowerColors[
            Math.floor(Math.random() * flowerColors.length)
          ],
      })
    );

    const angle = (i / 5) * Math.PI * 2;

    petal.position.x = Math.cos(angle) * 0.1;
    petal.position.y = 0.5;
    petal.position.z = Math.sin(angle) * 0.1;

    group.add(petal);
  }

  group.position.set(x, 0, z);

  scene.add(group);
}


// espalha várias flores pelo mapa
for (let i = 0; i < 500; i++) {

  const x = (Math.random() - 0.5) * 70;
  const z = (Math.random() - 0.5) * 70;

  createFlower(x, z);
}


// altura máxima das pilhas
const MAX_HEIGHT = 7;


// cada botão possui uma paleta diferente
const palettes = [

  ["#fff5f7", "#f8c8dc", "#ff69b4", "#ff1493"],

  ["#eef7ff", "#aed6f1", "#5dade2", "#21618c"],

  ["#f0fff4", "#abebc6", "#58d68d", "#1e8449"],

  ["#f5eef8", "#d2b4de", "#bb8fce", "#7d3c98"],

];


// sistema que controla as paredes
const stacks = [

  // esquerda
  {
    row: 0,
    progress: 0,
    x: -6,
    z: -6,
    dirX: 0,
    dirZ: 1,
  },

  // topo
  {
    row: 0,
    progress: 0,
    x: -6,
    z: 6,
    dirX: 1,
    dirZ: 0,
  },

  // direita
  {
    row: 0,
    progress: 0,
    x: 6,
    z: 6,
    dirX: 0,
    dirZ: -1,
  },

  // baixo
  {
    row: 0,
    progress: 0,
    x: 6,
    z: -6,
    dirX: -1,
    dirZ: 0,
  },

];


// cria um cubo e adiciona na pilha correspondente
function createCube(stackIndex) {

  const stack = stacks[stackIndex];

  const colors = palettes[stackIndex];

  const cube = new THREE.Mesh(
    new THREE.BoxGeometry(),
    new THREE.MeshBasicMaterial({
      color:
        colors[Math.floor(Math.random() * colors.length)],
    })
  );

  // posicionamento horizontal
  cube.position.x =
    stack.x + stack.progress * stack.dirX;

  cube.position.z =
    stack.z + stack.progress * stack.dirZ;

  // altura atual da pilha
  cube.position.y = stack.row + 0.5;

  scene.add(cube);

  stack.row++;

  // quando a coluna enche, começa outra
  if (stack.row >= MAX_HEIGHT) {

    stack.row = 0;

    stack.progress++;
  }
}


// ===== BOTÕES =====

const button1 = document.createElement("button");
button1.innerText = "Rosa";

const button2 = document.createElement("button");
button2.innerText = "Azul";

const button3 = document.createElement("button");
button3.innerText = "Verde";

const button4 = document.createElement("button");
button4.innerText = "Roxo";


// posições na tela
button1.style.position = "absolute";
button1.style.top = "20px";
button1.style.left = "20px";

button2.style.position = "absolute";
button2.style.top = "20px";
button2.style.right = "20px";

button3.style.position = "absolute";
button3.style.bottom = "20px";
button3.style.left = "20px";

button4.style.position = "absolute";
button4.style.bottom = "20px";
button4.style.right = "20px";


// configs visuais
const buttons = [

  {
    el: button1,
    color: "#ff69b4",
  },

  {
    el: button2,
    color: "#5dade2",
  },

  {
    el: button3,
    color: "#58d68d",
  },

  {
    el: button4,
    color: "#bb8fce",
  },

];

buttons.forEach((btn) => {

  btn.el.style.padding = "12px 18px";
  btn.el.style.fontSize = "16px";
  btn.el.style.border = "none";
  btn.el.style.borderRadius = "12px";
  btn.el.style.cursor = "pointer";
  btn.el.style.color = "white";
  btn.el.style.background = btn.color;

  document.body.appendChild(btn.el);
});


// clique dos botões
button1.onclick = () => createCube(0);
button2.onclick = () => createCube(1);
button3.onclick = () => createCube(2);
button4.onclick = () => createCube(3);


// loop principal
function animate() {

  requestAnimationFrame(animate);

  controls.update();

  renderer.render(scene, camera);
}

animate();


// responsividade básica
window.addEventListener("resize", () => {

  camera.aspect =
    window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

});