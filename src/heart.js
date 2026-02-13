import * as THREE from "three";

/* =========================
   GEOMETRÍA Y DATOS DEL CORAZÓN
========================= */

/**
 * Función matemática del corazón
 * Devuelve un punto (x,y) para un parámetro t
 */
export function heartPoint(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);
  return { x, y };
}

/**
 * Función helper para números aleatorios
 */
const rand = (a, b) => a + Math.random() * (b - a);

/**
 * Clase para manejar la geometría del corazón
 */
export class HeartGeometry {
  constructor(options = {}) {
    this.scale = options.scale || 0.08;
    this.outlineCount = options.outlineCount || 1200;
    this.fillCount = options.fillCount || 8000;
    this.fillPower = options.fillPower || 1.7; // densidad hacia el centro
    this.noiseAmount = options.noiseAmount || 0.03;
    this.depthRange = options.depthRange || 0.15;

    this.generatePoints();
  }

  /**
   * Genera todos los puntos del corazón
   */
  generatePoints() {
    // Generar puntos del contorno
    this.outlinePoints = [];
    for (let i = 0; i < this.outlineCount; i++) {
      const t = (i / this.outlineCount) * Math.PI * 2;
      const p = heartPoint(t);
      this.outlinePoints.push(
        new THREE.Vector3(p.x * this.scale, p.y * this.scale, 0),
      );
    }

    // Generar puntos de relleno
    this.fillPoints = [];
    for (let i = 0; i < this.fillCount; i++) {
      const t = rand(0, Math.PI * 2);
      const p = heartPoint(t);

      // Empujar hacia adentro con densidad hacia el centro
      const r = Math.pow(Math.random(), this.fillPower);
      const x =
        p.x * this.scale * r + rand(-this.noiseAmount, this.noiseAmount);
      const y =
        p.y * this.scale * r + rand(-this.noiseAmount, this.noiseAmount);
      const z = rand(-this.depthRange, this.depthRange);

      this.fillPoints.push(new THREE.Vector3(x, y, z));
    }

    // Combinar todos los puntos
    this.allPoints = [...this.fillPoints, ...this.outlinePoints];
  }

  /**
   * Crear la geometría de puntos para Three.js
   */
  createPointsGeometry() {
    const geometry = new THREE.BufferGeometry().setFromPoints(this.allPoints);
    geometry.setDrawRange(0, 0); // Empezar sin mostrar puntos
    return geometry;
  }

  /**
   * Crear la geometría de línea para el contorno
   */
  createLineGeometry() {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      ...this.outlinePoints,
      this.outlinePoints[0], // Cerrar el contorno
    ]);
    geometry.setDrawRange(0, 0); // Empezar sin mostrar línea
    return geometry;
  }

  /**
   * Getters para acceso a los datos
   */
  getTotalPoints() {
    return this.allPoints.length;
  }

  getTotalLinePoints() {
    return this.outlinePoints.length + 1;
  }
}
