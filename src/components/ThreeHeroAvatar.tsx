import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeHeroAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export const ThreeHeroAvatar: React.FC<ThreeHeroAvatarProps> = ({ size = 'md', interactive = true }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 200;
    const height = container.clientHeight || 200;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();

    // Head Sphere with cybernetic cyan/blue glow
    const headGeo = new THREE.SphereGeometry(0.52, 32, 32);
    const headMat = new THREE.MeshPhongMaterial({
      color: 0x00d2ff,
      emissive: 0x004455,
      specular: 0xffffff,
      shininess: 90,
    });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 1.15;
    group.add(head);

    // Visor (Glowing Neon Purple / Magenta)
    const visorGeo = new THREE.CylinderGeometry(0.53, 0.53, 0.22, 32);
    const visorMat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      transparent: true,
      opacity: 0.9,
    });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.rotation.x = Math.PI / 2;
    visor.position.set(0, 1.2, 0.12);
    group.add(visor);

    // Torso Armor (Deep Indigo / Space Navy with metallic edges)
    const torsoGeo = new THREE.CylinderGeometry(0.42, 0.65, 1.25, 32);
    const torsoMat = new THREE.MeshPhongMaterial({
      color: 0x1e1b4b,
      emissive: 0x0f172a,
      specular: 0x818cf8,
      shininess: 70,
    });
    const torso = new THREE.Mesh(torsoGeo, torsoMat);
    group.add(torso);

    // Shoulder Pauldrons
    const shoulderGeo = new THREE.SphereGeometry(0.32, 16, 16);
    const shoulderMat = new THREE.MeshPhongMaterial({ color: 0x312e81, specular: 0x38bdf8 });
    const leftShoulder = new THREE.Mesh(shoulderGeo, shoulderMat);
    leftShoulder.position.set(-0.68, 0.5, 0);
    group.add(leftShoulder);

    const rightShoulder = new THREE.Mesh(shoulderGeo, shoulderMat);
    rightShoulder.position.set(0.68, 0.5, 0);
    group.add(rightShoulder);

    // Floating Holographic Rings
    const ringGeo1 = new THREE.TorusGeometry(0.95, 0.025, 16, 80);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xffd700,
      transparent: true,
      opacity: 0.7,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.2;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.15, 0.015, 16, 80);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x4cd7f6,
      transparent: true,
      opacity: 0.5,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 3;
    group.add(ring2);

    scene.add(group);

    // Lights
    const pointLight = new THREE.PointLight(0xddb7ff, 2, 100);
    pointLight.position.set(4, 5, 5);
    scene.add(pointLight);

    const cyanLight = new THREE.PointLight(0x4cd7f6, 2.5, 100);
    cyanLight.position.set(-4, 2, 4);
    scene.add(cyanLight);

    const ambLight = new THREE.AmbientLight(0x312e81, 1.2);
    scene.add(ambLight);

    camera.position.set(0, 0.4, 3.8);

    let mouseX = 0;
    let mouseY = 0;
    let targetRotationY = 0;
    let targetRotationX = 0;

    const handlePointerMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x * 2;
      mouseY = y * 2;
    };

    window.addEventListener('mousemove', handlePointerMove);

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const time = Date.now() * 0.002;
      targetRotationY = mouseX * 0.7;
      targetRotationX = -mouseY * 0.4;

      group.rotation.y += (targetRotationY - group.rotation.y) * 0.08;
      group.rotation.x += (targetRotationX - group.rotation.x) * 0.08;

      group.rotation.y += 0.005; // gentle idle spin

      ring1.rotation.z += 0.02;
      ring1.position.y = Math.sin(time) * 0.08;

      ring2.rotation.z -= 0.015;
      ring2.position.y = Math.cos(time) * 0.06;

      group.position.y = Math.sin(time * 0.8) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [interactive]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full relative cursor-grab active:cursor-grabbing ${
        size === 'lg' ? 'min-h-[260px]' : size === 'sm' ? 'min-h-[120px]' : 'min-h-[190px]'
      }`}
    />
  );
};
