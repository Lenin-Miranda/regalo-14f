import * as THREE from "three";
import { HeartRenderer } from "./heartRenderer.js";
import { HeartPresets, ColorPalettes, ScenePresets } from "./config.js";
import "./style.css";

/* =========================
   SETUP BÁSICO DE THREE.JS
========================= */
const scene = new THREE.Scene();
scene.background = new THREE.Color(ScenePresets.romantic.background);

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  200,
);
camera.position.set(0, 0, 8);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.style.margin = "0";
document.body.appendChild(renderer.domElement);

/* =========================
   CREAR MODAL DE VALENTINE
========================= */
const createValentineModal = () => {
  const modalHTML = `
    <div id="valentine-modal" class="valentine-modal hidden">
      <div class="modal-content">
        <div class="heart-icon">💖</div>
        <h2>¿Quieres ser mi Valentine?</h2>
        <p>Mi corazón late por ti... 💕</p>
        <div class="modal-buttons">
          <button id="yes-btn" class="btn-yes">¡Sí! 💕</button>
          <button id="no-btn" class="btn-no">No 💔</button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
};

createValentineModal();

/* =========================
   VARIABLES DEL MODAL
========================= */
let noClickCount = 0;
let originalNoButtonSize = 1;

// Mensajes que cambian cada vez que dice "No"
const noMessages = [
  {
    title: "¿Quieres ser mi Valentine?",
    subtitle: "Mi corazón late por ti mi amor... 💕",
  },
  {
    title: "¿Estás segura?",
    subtitle: "Como asi que no... 🥺",
  },
  {
    title: "¿En serio preciosa?",
    subtitle: "Yo se que le queres dar que si... 😏",
  },
  {
    title: "¿De verdad mi reina?",
    subtitle: "Entonces no queres... 🥺",
  },
  {
    title: "AMOOOOOOR",
    subtitle: "Algo que me dice que no queres... 😅",
  },
  {
    title: "😾",
    subtitle: "Nojao",
  },
  {
    title: "Ya esta es la ultima ahora si 😾",
    subtitle: "No se Yo",
  },
  {
    title: "Ya Deci que siiiiii",
    subtitle: "😾",
  },
  {
    title: "Vamos a tener una seria conversacion despues",
    subtitle: "😾",
  },
];

/* =========================
   CREAR EL CORAZÓN
   Usando configuraciones predefinidas
========================= */
const heartRenderer = new HeartRenderer(scene, HeartPresets.classic);

// Iniciar la animación
heartRenderer.startAnimation();

/* =========================
   LOOP DE RENDERIZADO
========================= */
function animate(time) {
  requestAnimationFrame(animate);

  // Actualizar la animación del corazón
  heartRenderer.update(time);

  // Renderizar la escena
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);

/* =========================
   MANEJO DE RESIZE
========================= */
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* =========================
   FUNCIONALIDADES ADICIONALES
   Puedes usar estas funciones para controlar el corazón
========================= */

/* =========================
   FUNCIONALIDADES ADICIONALES
   Controles interactivos del corazón
========================= */

// Variables para controlar el preset actual
let currentPreset = "classic";
const presetNames = Object.keys(HeartPresets);
let currentColorPalette = "romantic";
const paletteNames = Object.keys(ColorPalettes);

// Función para mostrar el modal
const showValentineModal = () => {
  const modal = document.getElementById("valentine-modal");
  modal.classList.remove("hidden");
};

// Función para ocultar el modal
const hideValentineModal = () => {
  const modal = document.getElementById("valentine-modal");
  modal.classList.add("hidden");
};

// Event listener unificado para toda la página usando event delegation
document.addEventListener("click", (e) => {
  // Si es el botón "Sí"
  if (e.target.matches("#yes-btn") || e.target.closest("#yes-btn")) {
    e.stopPropagation();
    e.preventDefault();

    // Respuesta "Sí" - mostrar mensaje final
    const modal = document.getElementById("valentine-modal");
    const modalContent = modal.querySelector(".modal-content");

    modalContent.innerHTML = `
      <div class="heart-icon" style="font-size: 5rem; animation: heartBeat 0.5s infinite;">💕</div>
      <h2 style="color: #fff; font-size: 2.5rem; margin-bottom: 20px;">¡Sabía que ibas a decir que sí!</h2>
      <p style="color: #fff; font-size: 1.3rem; margin-bottom: 30px;">¡Te Amo Mi Amor! ✨</p>
      <div style="font-size: 1.1rem; color: #fff; opacity: 0.9;">💖 Gracias por hacerme tan feliz mi princesa 💖</div>
    `;

    // Ocultar modal después de 3 segundos
    setTimeout(() => {
      hideValentineModal();
      heartRenderer.resetAfterExplosion();
    }, 3000);
    return;
  }
  // Si es el botón "No"
  else if (e.target.matches("#no-btn") || e.target.closest("#no-btn")) {
    e.stopPropagation();
    e.preventDefault();

    // Respuesta "No" - hacer botón más pequeño y cambiar mensaje
    noClickCount++;

    const modal = document.getElementById("valentine-modal");
    const title = modal.querySelector("h2");
    const subtitle = modal.querySelector("p");
    const noBtn = modal.querySelector("#no-btn");

    // Cambiar mensaje según el número de clics
    const messageIndex = Math.min(noClickCount, noMessages.length - 1);
    title.textContent = noMessages[messageIndex].title;
    subtitle.textContent = noMessages[messageIndex].subtitle;

    // Hacer el botón más pequeño cada vez hasta que desaparezca
    const newScale = Math.max(0.05, 1 - noClickCount * 0.12);
    const newFontSize = Math.max(0.4, 1.1 - noClickCount * 0.08);

    noBtn.style.transform = `scale(${newScale})`;
    noBtn.style.fontSize = `${newFontSize}rem`;

    // Agregar efecto de vibración cuando el botón se hace muy pequeño
    if (noClickCount >= 4) {
      noBtn.style.setProperty("--current-scale", newScale);
      noBtn.style.animation = "shake 0.5s";
      setTimeout(() => {
        noBtn.style.animation = "";
        noBtn.style.transform = `scale(${newScale})`;
      }, 500);
    }

    // Hacer el botón cada vez más transparente
    if (noClickCount >= 5) {
      const opacity = Math.max(0.1, 1 - (noClickCount - 4) * 0.15);
      noBtn.style.opacity = opacity;
    }

    // Después de muchos clics, mostrar mensaje especial
    if (noClickCount >= 10) {
      title.textContent = "Bueno supongo que ya le diste si";
      subtitle.textContent = "😾";

      setTimeout(() => {
        // Simular click en "Sí"
        const yesBtn = modal.querySelector("#yes-btn");
        if (yesBtn) {
          yesBtn.click();
        }
      }, 5000);
    }
    return;
  }
  // Si el click es fuera del modal y no en los botones
  else if (!e.target.closest(".valentine-modal")) {
    // Solo activar corazón si el modal no está visible
    const modal = document.getElementById("valentine-modal");
    const isModalVisible = !modal.classList.contains("hidden");

    if (
      !isModalVisible &&
      !heartRenderer.isExploding &&
      heartRenderer.revealComplete
    ) {
      heartRenderer.explode(() => {
        showValentineModal();
      });
    }
  }
});

// Controles con teclado
document.addEventListener("keydown", (e) => {
  switch (e.key.toLowerCase()) {
    case " ": // Barra espaciadora - cambiar colores aleatorios
      const colors = ColorPalettes[currentColorPalette];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      heartRenderer.setColors(randomColor, 0xffffff);
      break;

    case "p": // Cambiar preset
      const currentIndex = presetNames.indexOf(currentPreset);
      const nextIndex = (currentIndex + 1) % presetNames.length;
      currentPreset = presetNames[nextIndex];

      // Recrear el corazón con el nuevo preset
      heartRenderer.dispose();
      const newHeart = new HeartRenderer(scene, HeartPresets[currentPreset]);
      Object.assign(heartRenderer, newHeart);
      heartRenderer.startAnimation();
      console.log(`Preset cambiado a: ${currentPreset}`);
      break;

    case "c": // Cambiar paleta de colores
      const paletteIndex = paletteNames.indexOf(currentColorPalette);
      const nextPaletteIndex = (paletteIndex + 1) % paletteNames.length;
      currentColorPalette = paletteNames[nextPaletteIndex];
      console.log(`Paleta cambiada a: ${currentColorPalette}`);
      break;

    case "r": // Reset al preset clásico
      currentPreset = "classic";
      heartRenderer.dispose();
      const classicHeart = new HeartRenderer(scene, HeartPresets.classic);
      Object.assign(heartRenderer, classicHeart);
      heartRenderer.startAnimation();
      console.log("Reset a preset clásico");
      break;

    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
      // Cambiar a preset específico por número
      const presetIndex = parseInt(e.key) - 1;
      if (presetIndex < presetNames.length) {
        currentPreset = presetNames[presetIndex];
        heartRenderer.dispose();
        const specificHeart = new HeartRenderer(
          scene,
          HeartPresets[currentPreset],
        );
        Object.assign(heartRenderer, specificHeart);
        heartRenderer.startAnimation();
        console.log(`Preset cambiado a: ${currentPreset}`);
      }
      break;
  }
});
