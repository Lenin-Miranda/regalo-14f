# ❤️ Corazón Animado en Three.js

Una implementación modular de un corazón animado en 3D usando Three.js con partículas y líneas que se dibujan progresivamente.

## Instalación y ejecución

Necesitas Node.js 22.12+ y npm para Vite 7, además de un navegador con WebGL.

```bash
git clone https://github.com/Lenin-Miranda/regalo-14f.git
cd regalo-14f
npm install
npm run dev
```

Abre la URL que muestra Vite. `npm run build` genera `dist/` y
`npm run preview` permite revisar ese build. No hay scripts de lint o pruebas.

## 📁 Estructura del Proyecto

```
src/
├── main.js           # Punto de entrada principal
├── heart.js          # Geometría y lógica matemática del corazón
├── heartRenderer.js  # Renderizado y animación del corazón
├── config.js         # Configuraciones predefinidas y utilidades
└── style.css         # Estilos CSS
```

## 🔧 Módulos

### `heart.js`

- **`heartPoint(t)`**: Función matemática que define la forma del corazón
- **`HeartGeometry`**: Clase que genera los puntos del contorno y relleno
  - Genera puntos del contorno usando la función matemática
  - Crea puntos de relleno con densidad hacia el centro
  - Provee geometrías para Three.js (puntos y líneas)

### `heartRenderer.js`

- **`HeartRenderer`**: Clase principal que maneja la visualización
  - Crea y configura materiales y meshes
  - Maneja la animación por fases (puntos → línea)
  - Provee métodos para controlar colores, tamaño, opacidad
  - Sistema de easing suave para las transiciones

### `config.js`

- **`HeartPresets`**: Configuraciones predefinidas (classic, minimal, energetic, soft, galactic)
- **`ColorPalettes`**: Paletas de colores temáticas
- **`AnimationUtils`**: Utilidades para animaciones y números aleatorios
- **`ScenePresets`**: Configuraciones de escena (fondos, niebla)

### `main.js`

- Setup básico de Three.js (escena, cámara, renderer)
- Inicialización del corazón con preset clásico
- Loop de renderizado
- Controles interactivos con teclado y mouse

## 🎮 Controles Interactivos

- **Click**: Reiniciar animación
- **Espacio**: Cambiar colores aleatorios de la paleta actual
- **P**: Cambiar entre presets (classic → minimal → energetic → soft → galactic)
- **C**: Cambiar paleta de colores (romantic → neon → galaxy → sunset → ocean → forest)
- **R**: Reset al preset clásico
- **1-5**: Cambiar directamente a preset específico por número

## ⚙️ Configuraciones Disponibles

### Presets del Corazón

1. **Classic**: Configuración original con colores románticos
2. **Minimal**: Versión simplificada con menos partículas
3. **Energetic**: Versión vibrante con animación rápida
4. **Soft**: Colores suaves con animación lenta
5. **Galactic**: Colores espaciales con efecto cósmico

### Paletas de Colores

- **Romantic**: Tonos rosados y rojos
- **Neon**: Colores brillantes y vibrantes
- **Galaxy**: Tonos púrpuras y azules cósmicos
- **Sunset**: Colores cálidos de atardecer
- **Ocean**: Tonos azules y verdes del océano
- **Forest**: Verdes naturales y amarillos

## 🚀 Cómo Usar

### Uso Básico

```javascript
import { HeartRenderer } from "./heartRenderer.js";
import { HeartPresets } from "./config.js";

// Crear corazón con preset
const heart = new HeartRenderer(scene, HeartPresets.classic);
heart.startAnimation();

// En el loop de renderizado
heart.update(time);
```

### Configuración Personalizada

```javascript
const heart = new HeartRenderer(scene, {
  scale: 0.1,
  pointColor: 0xff0000,
  lineColor: 0xffffff,
  pointsDuration: 3.0,
  lineDuration: 2.0,
});
```

### Métodos Disponibles

```javascript
heart.startAnimation(); // Iniciar animación
heart.stopAnimation(); // Detener animación
heart.restartAnimation(); // Reiniciar desde el inicio
heart.setColors(0xff0000, 0xffffff); // Cambiar colores
heart.setPointSize(0.05); // Cambiar tamaño de puntos
heart.setOpacity(0.8, 0.9); // Cambiar opacidades
heart.dispose(); // Limpiar recursos
```

## 🎨 Personalización

### Crear Nuevo Preset

```javascript
const miPreset = {
  scale: 0.12,
  outlineCount: 2000,
  fillCount: 15000,
  pointColor: 0x00ff88,
  lineColor: 0xffffff,
  pointsDuration: 2.0,
  lineDuration: 1.5,
  scaleAnimation: true,
};

const heart = new HeartRenderer(scene, miPreset);
```

### Crear Nueva Paleta

```javascript
const miPaleta = [0xff6b9d, 0xffa8d2, 0xd1a3ff, 0xa8d2ff];
// Usar en controles de teclado o métodos de cambio de color
```

## 🔄 Flujo de Animación

1. **Fase 1**: Aparición progresiva de puntos (partículas)
   - Usa easing suave para transición natural
   - Densidad mayor en el centro del corazón
2. **Fase 2**: Dibujo del contorno (línea)

   - Comienza cuando los puntos van al 70%
   - Dibuja el perímetro del corazón progresivamente

3. **Animación Continua**: Escala pulsante opcional
   - Simula latido del corazón
   - Configurable en velocidad y amplitud

## 🎯 Ventajas de la Estructura Modular

1. **Separación de responsabilidades**: Cada archivo tiene un propósito específico
2. **Reutilización**: Los módulos se pueden usar en otros proyectos
3. **Configurabilidad**: Fácil personalización sin tocar código base
4. **Mantenibilidad**: Más fácil de debuggear y extender
5. **Escalabilidad**: Se pueden agregar nuevos efectos y configuraciones sin modificar el core

## 📈 Posibles Extensiones

- Múltiples corazones en la escena
- Partículas que siguen el cursor
- Efectos de sonido sincronizados
- Morphing entre diferentes formas
- Integración con controles de UI
- Exportación como GIF/video
- Físicas con gravedad y colisiones

## Comprobar cambios

Revisa los controles de teclado, el reinicio de la animación y el redimensionado de la ventana. Si no aparece el lienzo, comprueba que el navegador permita WebGL y revisa su consola. El proyecto no necesita API, base de datos ni variables de entorno.
