import * as THREE from "three";
import { HeartGeometry } from "./heart.js";

/**
 * Función de easing suave
 */
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * Clase para renderizar y animar el corazón
 */
export class HeartRenderer {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.options = {
      pointColor: options.pointColor || 0xff4d6d,
      pointSize: options.pointSize || 0.02,
      lineColor: options.lineColor || 0xffffff,
      pointsDuration: options.pointsDuration || 2.5,
      lineDuration: options.lineDuration || 1.6,
      lineStartOffset: options.lineStartOffset || 0.7,
      scaleAnimation: options.scaleAnimation || true,
      scaleAmount: options.scaleAmount || 0.05,
      scaleSpeed: options.scaleSpeed || 2,
      ...options,
    };

    this.heartGeometry = new HeartGeometry(this.options);
    this.createMeshes();
    this.setupAnimation();
  }

  /**
   * Crear los meshes del corazón
   */
  createMeshes() {
    // Crear puntos (partículas)
    this.pointsGeometry = this.heartGeometry.createPointsGeometry();
    this.pointsMaterial = new THREE.PointsMaterial({
      color: this.options.pointColor,
      size: this.options.pointSize,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    this.pointsMesh = new THREE.Points(
      this.pointsGeometry,
      this.pointsMaterial,
    );
    this.scene.add(this.pointsMesh);

    // Crear línea de contorno
    this.lineGeometry = this.heartGeometry.createLineGeometry();
    this.lineMaterial = new THREE.LineBasicMaterial({
      color: this.options.lineColor,
      transparent: true,
      opacity: 0.9,
    });
    this.outlineLine = new THREE.Line(this.lineGeometry, this.lineMaterial);
    this.outlineLine.position.z = 0.2; // Un poco al frente
    this.scene.add(this.outlineLine);
  }

  /**
   * Configurar la animación
   */
  setupAnimation() {
    this.totalPoints = this.heartGeometry.getTotalPoints();
    this.totalLinePoints = this.heartGeometry.getTotalLinePoints();
    this.startTime = null;
    this.isAnimating = false;
    this.revealComplete = false; // Nueva propiedad para controlar cuándo termina la revelación
  }

  /**
   * Iniciar la animación
   */
  startAnimation() {
    this.isAnimating = true;
    this.startTime = null;
  }

  /**
   * Detener la animación
   */
  stopAnimation() {
    this.isAnimating = false;
  }

  /**
   * Reiniciar la animación
   */
  restartAnimation() {
    this.pointsGeometry.setDrawRange(0, 0);
    this.lineGeometry.setDrawRange(0, 0);
    this.revealComplete = false;
    this.startAnimation();
  }

  /**
   * Animación de explosión del corazón
   */
  explode(callback) {
    this.isExploding = true;
    this.explosionStartTime = null;
    this.explosionCallback = callback;

    // Guardar posiciones originales para la animación de explosión
    this.originalPositions = [];
    const positions = this.pointsGeometry.attributes.position;

    // Guardar posiciones actuales para la animación
    for (let i = 0; i < positions.count; i++) {
      this.originalPositions.push({
        x: positions.getX(i),
        y: positions.getY(i),
        z: positions.getZ(i),
      });
    }
  }

  /**
   * Resetear el corazón después de la explosión
   */
  resetAfterExplosion() {
    this.isExploding = false;

    // Recrear completamente la geometría del corazón
    this.pointsGeometry.dispose();
    this.lineGeometry.dispose();

    // Crear nueva geometría con posiciones frescas
    this.pointsGeometry = this.heartGeometry.createPointsGeometry();
    this.lineGeometry = this.heartGeometry.createLineGeometry();

    // Actualizar los meshes con la nueva geometría
    this.pointsMesh.geometry = this.pointsGeometry;
    this.outlineLine.geometry = this.lineGeometry;

    // Restaurar visibilidad y opacidades
    this.pointsMesh.visible = true;
    this.outlineLine.visible = true;
    this.pointsMaterial.opacity = 0.95;
    this.lineMaterial.opacity = 0.9;

    // Restaurar escala
    this.pointsMesh.scale.setScalar(1);
    this.outlineLine.scale.setScalar(1);

    // Reiniciar la animación
    this.revealComplete = false;
    this.startAnimation();
  }

  /**
   * Actualizar la animación (llamar en el loop de render)
   */
  update(time) {
    // Manejar explosión
    if (this.isExploding) {
      if (this.explosionStartTime === null) {
        this.explosionStartTime = time;
      }

      const explosionElapsed = (time - this.explosionStartTime) / 1000;
      const explosionDuration = 1.5;

      if (explosionElapsed < explosionDuration) {
        const progress = explosionElapsed / explosionDuration;
        const positions = this.pointsGeometry.attributes.position;

        // Animar cada partícula hacia afuera
        for (let i = 0; i < this.originalPositions.length; i++) {
          const original = this.originalPositions[i];
          const explosionForce = 3;
          const randomX = (Math.random() - 0.5) * explosionForce;
          const randomY = (Math.random() - 0.5) * explosionForce;
          const randomZ = (Math.random() - 0.5) * explosionForce;

          positions.setX(i, original.x + randomX * progress);
          positions.setY(i, original.y + randomY * progress);
          positions.setZ(i, original.z + randomZ * progress);
        }

        positions.needsUpdate = true;

        // Fade out
        this.pointsMaterial.opacity = 1 - progress;
        this.lineMaterial.opacity = 1 - progress;
      } else {
        // Explosión terminada
        this.isExploding = false;
        this.pointsMesh.visible = false;
        this.outlineLine.visible = false;

        if (this.explosionCallback) {
          this.explosionCallback();
        }
      }
      return;
    }

    if (!this.isAnimating && this.revealComplete) {
      // Solo hacer animación de escala si ya terminó la revelación
      if (this.options.scaleAnimation) {
        const elapsed = (time - this.startTime) / 1000;
        const scale =
          1 +
          this.options.scaleAmount *
            Math.sin(elapsed * this.options.scaleSpeed);
        this.pointsMesh.scale.setScalar(scale);
        this.outlineLine.scale.setScalar(scale);
      }
      return;
    }

    if (!this.isAnimating) return;

    if (this.startTime === null) {
      this.startTime = time;
    }

    const elapsed = (time - this.startTime) / 1000;

    // Fase 1: Animación de puntos
    const tPoints = Math.min(1, elapsed / this.options.pointsDuration);
    const ePoints = easeInOut(tPoints);
    const visiblePoints = Math.floor(ePoints * this.totalPoints);
    this.pointsGeometry.setDrawRange(0, visiblePoints);

    // Fase 2: Animación de línea
    let tLine = 0;
    if (tPoints > this.options.lineStartOffset) {
      const localTime =
        (tPoints - this.options.lineStartOffset) /
        (1 - this.options.lineStartOffset);
      tLine = Math.min(
        1,
        (elapsed - this.options.pointsDuration * this.options.lineStartOffset) /
          this.options.lineDuration,
      );
    }

    const eLine = easeInOut(tLine);
    const visibleLine = Math.max(0, Math.floor(eLine * this.totalLinePoints));
    this.lineGeometry.setDrawRange(0, visibleLine);

    // Animación de escala durante toda la animación
    if (this.options.scaleAnimation) {
      const scale =
        1 +
        this.options.scaleAmount * Math.sin(elapsed * this.options.scaleSpeed);
      this.pointsMesh.scale.setScalar(scale);
      this.outlineLine.scale.setScalar(scale);
    }

    // Marcar como revelación completa pero continuar con escala
    if (tPoints >= 1 && tLine >= 1) {
      this.isAnimating = false;
      this.revealComplete = true;
    }
  }

  /**
   * Cambiar colores del corazón
   */
  setColors(pointColor, lineColor) {
    if (pointColor !== undefined) {
      this.pointsMaterial.color.setHex(pointColor);
    }
    if (lineColor !== undefined) {
      this.lineMaterial.color.setHex(lineColor);
    }
  }

  /**
   * Cambiar el tamaño de los puntos
   */
  setPointSize(size) {
    this.pointsMaterial.size = size;
  }

  /**
   * Cambiar la opacidad
   */
  setOpacity(pointOpacity, lineOpacity) {
    if (pointOpacity !== undefined) {
      this.pointsMaterial.opacity = pointOpacity;
    }
    if (lineOpacity !== undefined) {
      this.lineMaterial.opacity = lineOpacity;
    }
  }

  /**
   * Limpiar recursos
   */
  dispose() {
    this.scene.remove(this.pointsMesh);
    this.scene.remove(this.outlineLine);
    this.pointsGeometry.dispose();
    this.pointsMaterial.dispose();
    this.lineGeometry.dispose();
    this.lineMaterial.dispose();
  }
}
