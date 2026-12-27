import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroAuraCanvasProps {
  paused: boolean;
}

/**
 * Ambient Three.js celestial aura floating over the Yadadri dusk hero:
 * - Rotating golden geometric Sudarshana/Mandala wire rings
 * - Rising glowing diya embers & sacred gold dust particles
 * - Gentle mouse-driven depth parallax
 */
export const HeroAuraCanvas: React.FC<HeroAuraCanvasProps> = ({ paused }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 11;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Golden Sacred Mandala / Sudarshana Rings
    const ringGroup = new THREE.Group();
    ringGroup.position.set(2.4, 0.2, -1.5);
    scene.add(ringGroup);

    const goldMat = new THREE.MeshBasicMaterial({
      color: 0xe5b84b,
      transparent: true,
      opacity: 0.22,
      wireframe: false,
    });

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.025, 16, 96), goldMat);
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.02, 16, 72),
      new THREE.MeshBasicMaterial({ color: 0xf3ce68, transparent: true, opacity: 0.28 })
    );
    ringGroup.add(outerRing, innerRing);

    // Sacred petal spokes
    const spokeGroup = new THREE.Group();
    const spokeGeo = new THREE.BoxGeometry(0.03, 0.65, 0.02);
    const spokeMat = new THREE.MeshBasicMaterial({ color: 0xf3ce68, transparent: true, opacity: 0.24 });
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(spokeGeo, spokeMat);
      const angle = (i / 16) * Math.PI * 2;
      m.position.set(Math.cos(angle) * 3.2, Math.sin(angle) * 3.2, 0);
      m.rotation.z = angle + Math.PI / 2;
      spokeGroup.add(m);
    }
    ringGroup.add(spokeGroup);

    // Outer tilted celestial orbit
    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.8, 0.014, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0xff8983, transparent: true, opacity: 0.14 })
    );
    orbitRing.rotation.x = Math.PI * 0.38;
    ringGroup.add(orbitRing);

    // Glowing floating diya embers / sacred stardust
    const particleCount = 190;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);
    const goldColor = new THREE.Color('#f3ce68');
    const warmColor = new THREE.Color('#ff8983');
    const paleColor = new THREE.Color('#fff4cc');

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.004 + Math.random() * 0.012;
      const pick = Math.random();
      const c = pick < 0.6 ? goldColor : pick < 0.85 ? paleColor : warmColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Soft radial golden bokeh texture so embers glow like temple diya sparks
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const sCtx = spriteCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 246, 200, 1)');
      grad.addColorStop(0.28, 'rgba(243, 206, 104, 0.85)');
      grad.addColorStop(0.6, 'rgba(229, 184, 75, 0.25)');
      grad.addColorStop(1, 'rgba(229, 184, 75, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 64, 64);
    }
    const spriteTex = new THREE.CanvasTexture(spriteCanvas);

    const pMat = new THREE.PointsMaterial({
      size: 0.34,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let elapsed = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const dt = clock.getDelta();
      if (!pausedRef.current && !prefersReduced) {
        elapsed += dt;
        ringGroup.rotation.z = elapsed * 0.09;
        spokeGroup.rotation.z = -elapsed * 0.16;
        orbitRing.rotation.y = elapsed * 0.12;
        ringGroup.position.x = 2.4 + (mouseX * 0.65 - (ringGroup.position.x - 2.4)) * 0.04;
        ringGroup.position.y = 0.2 + (-mouseY * 0.35 - (ringGroup.position.y - 0.2)) * 0.04;

        const attr = pGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = attr.getY(i) + speeds[i];
          if (y > 5.8) y = -5.8;
          attr.setY(i, y);
        }
        attr.needsUpdate = true;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', onMove);
      pGeo.dispose();
      pMat.dispose();
      spriteTex.dispose();
      goldMat.dispose();
      spokeGeo.dispose();
      spokeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 pointer-events-none z-[2]" aria-hidden="true" />;
};
