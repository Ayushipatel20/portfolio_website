import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function ThreeSpaceBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !containerRef.current) return;
    const container = containerRef.current;

    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let renderer: THREE.WebGLRenderer;
    let frameId: number;

    try {
      let width = container.clientWidth || window.innerWidth;
      let height = container.clientHeight || window.innerHeight;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
      camera.position.set(0, 15, 35);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // Create Terrain Waving Grid Plane
      const planeWidth = 140;
      const planeHeight = 140;
      const widthSegments = 70;
      const heightSegments = 70;
      const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight, widthSegments, heightSegments);
      geometry.rotateX(-Math.PI / 2.2);

      const count = geometry.attributes.position.count;
      const originalZ = new Float32Array(count);
      const posAttribute = geometry.attributes.position;

      for (let i = 0; i < count; i++) {
        originalZ[i] = posAttribute.getZ(i);
      }

      const material = new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      });

      const plane = new THREE.Mesh(geometry, material);
      plane.position.y = -10;
      scene.add(plane);

      // Floating Nebula Star Particles
      const particlesCount = 800;
      const particleGeometry = new THREE.BufferGeometry();
      const particlePositions = new Float32Array(particlesCount * 3);
      const particleScales = new Float32Array(particlesCount);

      for (let i = 0; i < particlesCount * 3; i += 3) {
        particlePositions[i] = (Math.random() - 0.5) * 160;
        particlePositions[i + 1] = (Math.random() - 0.5) * 100;
        particlePositions[i + 2] = (Math.random() - 0.5) * 160;
        particleScales[i / 3] = Math.random() * 2;
      }

      particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

      const particleMaterial = new THREE.PointsMaterial({
        color: 0xc084fc,
        size: 0.8,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
      });

      const particles = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(particles);

      // Mouse Parallax
      let mouseX = 0;
      let mouseY = 0;
      let targetMouseX = 0;
      let targetMouseY = 0;

      const handleMouseMove = (e: MouseEvent) => {
        targetMouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        targetMouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      };

      window.addEventListener("mousemove", handleMouseMove);

      // Animation Loop
      let clock = new THREE.Clock();

      const animate = () => {
        frameId = requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        // Wave motion on grid
        const positions = geometry.attributes.position;
        for (let i = 0; i < count; i++) {
          const x = positions.getX(i);
          const y = positions.getY(i);
          const zWave = Math.sin(x * 0.15 + elapsedTime * 1.8) * 1.8 + Math.cos(y * 0.15 + elapsedTime * 1.5) * 1.8;
          positions.setZ(i, originalZ[i] + zWave);
        }
        geometry.attributes.position.needsUpdate = true;

        // Smooth mouse parallax
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        camera.position.x = mouseX * 8;
        camera.position.y = 15 - mouseY * 5;
        camera.lookAt(0, 0, 0);

        // Slow rotation of particle nebula
        particles.rotation.y = elapsedTime * 0.03;
        particles.rotation.x = elapsedTime * 0.015;

        renderer.render(scene, camera);
      };

      animate();

      // Handle Window Resize
      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver = new ResizeObserver(() => handleResize());
      resizeObserver.observe(container);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        resizeObserver.disconnect();
        cancelAnimationFrame(frameId);
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        geometry.dispose();
        material.dispose();
        particleGeometry.dispose();
        particleMaterial.dispose();
        renderer.dispose();
      };
    } catch (err) {
      console.warn("Three.js background initialization failed:", err);
    }
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-80 transition-opacity duration-1000"
    />
  );
}
