import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeSpaceBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Create scene, camera, renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0c, 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 15, 45);
    camera.lookAt(0, 5, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Add ambient and point light for dynamic reflections
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const glowLight = new THREE.PointLight(0x8b5cf6, 4, 100);
    glowLight.position.set(0, 20, 10);
    scene.add(glowLight);

    // 1. Digital Wireframe Grid Terrain
    const gridWidth = 140;
    const gridDepth = 140;
    const gridSegments = 45;
    const gridGeo = new THREE.PlaneGeometry(gridWidth, gridDepth, gridSegments, gridSegments);
    gridGeo.rotateX(-Math.PI / 2); // Lay flat

    // Modify grid vertices to create a wavy terrain initially
    const posAttr = gridGeo.attributes.position;
    const initialY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      // Create hills towards the edges, flat in the center
      const distFromCenter = Math.sqrt(x * x + z * z);
      const heightVal = Math.sin(x * 0.1) * Math.cos(z * 0.1) * (distFromCenter * 0.08);
      posAttr.setY(i, heightVal);
      initialY[i] = heightVal;
    }
    gridGeo.computeVertexNormals();

    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1, // Indigo
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.set(0, -5, -20);
    scene.add(gridMesh);

    // 2. Star Constellation Particles
    const starCount = 350;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    const starSpeeds = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      // Spawn in a sphere or cylinder configuration around the grid
      const theta = Math.random() * Math.PI * 2;
      const radius = 30 + Math.random() * 80;
      starPos[i * 3] = Math.cos(theta) * radius;
      starPos[i * 3 + 1] = (Math.random() - 0.2) * 50; // height
      starPos[i * 3 + 2] = Math.sin(theta) * radius - 10;
      starSpeeds[i] = 0.02 + Math.random() * 0.06;
    }

    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));

    // Glow dot texture for particles
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.3, "rgba(167, 139, 250, 0.8)"); // Soft purple glow
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const starMat = new THREE.PointsMaterial({
      size: 0.8,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.7,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Handle scroll offsets
    let currentScroll = 0;
    let targetScroll = 0;

    const handleScroll = () => {
      targetScroll = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Handle mouse movement for interactive parallax sway
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      targetMouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle resizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width || container.clientWidth || window.innerWidth;
        height = entry.contentRect.height || container.clientHeight || window.innerHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let clock = new THREE.Clock();
    let frameId: number;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Waving grid terrain animation
      const gridPos = gridMesh.geometry.attributes.position;
      for (let i = 0; i < gridPos.count; i++) {
        const x = gridPos.getX(i);
        const z = gridPos.getZ(i);
        const dist = Math.sqrt(x * x + z * z);
        const wave = Math.sin(x * 0.08 + elapsedTime * 0.8) * Math.cos(z * 0.08 + elapsedTime * 0.8) * (dist * 0.06);
        gridPos.setY(i, initialY[i] + wave);
      }
      gridMesh.geometry.attributes.position.needsUpdate = true;

      // Slow orbital rotate of stars
      stars.rotation.y = elapsedTime * 0.015;

      // Drift particle positions slightly
      const starPosAttr = stars.geometry.attributes.position;
      for (let i = 0; i < starCount; i++) {
        starPosAttr.setY(i, starPosAttr.getY(i) + Math.sin(elapsedTime + i) * 0.005);
      }
      stars.geometry.attributes.position.needsUpdate = true;

      // Smooth interpolation for mouse parallax and scroll position
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      // Adjust camera positioning on scroll and mouse position
      camera.position.x = mouseX * 6;
      camera.position.y = 15 - mouseY * 4 - (currentScroll * 0.012);
      camera.position.z = 45 - (currentScroll * 0.018);

      // Keep looking ahead
      camera.lookAt(0, 5 - (currentScroll * 0.012), -20);

      renderer.render(scene, camera);
    };

    animate();

    // Clean up resources on unmount
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      gridGeo.dispose();
      gridMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#070709]"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
