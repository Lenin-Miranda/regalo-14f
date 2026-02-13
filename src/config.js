/**
 * Configuraciones predefinidas para diferentes estilos de corazón
 */

export const HeartPresets = {
  // Corazón clásico (configuración original)
  classic: {
    scale: 0.08,
    outlineCount: 1200,
    fillCount: 8000,
    fillPower: 1.7,
    pointColor: 0xff4d6d,
    lineColor: 0xffffff,
    pointSize: 0.02,
    pointsDuration: 2.5,
    lineDuration: 1.6,
    lineStartOffset: 0.7,
    scaleAnimation: true,
    scaleAmount: 0.05,
    scaleSpeed: 2,
  },

  // Corazón minimalista
  minimal: {
    scale: 0.06,
    outlineCount: 800,
    fillCount: 3000,
    fillPower: 1.5,
    pointColor: 0xff6b8a,
    lineColor: 0xe0e0e0,
    pointSize: 0.015,
    pointsDuration: 3.0,
    lineDuration: 2.0,
    lineStartOffset: 0.8,
    scaleAnimation: false,
  },

  // Corazón energético
  energetic: {
    scale: 0.1,
    outlineCount: 1500,
    fillCount: 12000,
    fillPower: 2.0,
    pointColor: 0xff1744,
    lineColor: 0xffc107,
    pointSize: 0.025,
    pointsDuration: 1.5,
    lineDuration: 1.0,
    lineStartOffset: 0.5,
    scaleAnimation: true,
    scaleAmount: 0.08,
    scaleSpeed: 4,
  },

  // Corazón suave
  soft: {
    scale: 0.07,
    outlineCount: 1000,
    fillCount: 6000,
    fillPower: 1.3,
    pointColor: 0xffc1cc,
    lineColor: 0xf8bbd9,
    pointSize: 0.018,
    pointsDuration: 4.0,
    lineDuration: 2.5,
    lineStartOffset: 0.6,
    scaleAnimation: true,
    scaleAmount: 0.03,
    scaleSpeed: 1,
  },

  // Corazón galáctico
  galactic: {
    scale: 0.09,
    outlineCount: 1400,
    fillCount: 10000,
    fillPower: 1.8,
    pointColor: 0x9c27b0,
    lineColor: 0x03dac6,
    pointSize: 0.022,
    pointsDuration: 2.0,
    lineDuration: 1.8,
    lineStartOffset: 0.7,
    scaleAnimation: true,
    scaleAmount: 0.06,
    scaleSpeed: 1.5,
  },
};

/**
 * Paletas de colores predefinidas
 */
export const ColorPalettes = {
  romantic: [0xff4d6d, 0xffc1cc, 0xff6b8a],
  neon: [0xff1744, 0xe91e63, 0x9c27b0, 0x673ab7],
  galaxy: [0x9c27b0, 0x3f51b5, 0x03dac6, 0x00bcd4],
  sunset: [0xff5722, 0xff9800, 0xffc107, 0xffeb3b],
  ocean: [0x03dac6, 0x00bcd4, 0x2196f3, 0x3f51b5],
  forest: [0x4caf50, 0x8bc34a, 0xcddc39, 0xffeb3b],
};

/**
 * Utilidades para animaciones
 */
export const AnimationUtils = {
  /**
   * Función de easing personalizable
   */
  easing: {
    linear: (t) => t,
    easeIn: (t) => t * t,
    easeOut: (t) => 1 - (1 - t) * (1 - t),
    easeInOut: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
    bounce: (t) => {
      const n1 = 7.5625;
      const d1 = 2.75;
      if (t < 1 / d1) {
        return n1 * t * t;
      } else if (t < 2 / d1) {
        return n1 * (t -= 1.5 / d1) * t + 0.75;
      } else if (t < 2.5 / d1) {
        return n1 * (t -= 2.25 / d1) * t + 0.9375;
      } else {
        return n1 * (t -= 2.625 / d1) * t + 0.984375;
      }
    },
  },

  /**
   * Generar números aleatorios con diferentes distribuciones
   */
  random: {
    uniform: (min, max) => min + Math.random() * (max - min),
    gaussian: (mean = 0, std = 1) => {
      const u = 1 - Math.random();
      const v = Math.random();
      const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
      return z * std + mean;
    },
    exponential: (lambda = 1) => -Math.log(1 - Math.random()) / lambda,
  },
};

/**
 * Configuraciones de escena predefinidas
 */
export const ScenePresets = {
  romantic: {
    background: 0x0a0510,
    fog: { color: 0x1a1425, near: 5, far: 15 },
  },

  space: {
    background: 0x000511,
    fog: { color: 0x000322, near: 8, far: 20 },
  },

  sunset: {
    background: 0x1a0f0a,
    fog: { color: 0x2d1b1a, near: 6, far: 18 },
  },

  ocean: {
    background: 0x0a1520,
    fog: { color: 0x1a2530, near: 4, far: 12 },
  },
};
