import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D Mystery Hotel Keycard & Brass Monolith Vault.
 * Features:
 * - Physically-based brushed obsidian-emerald slab with chamfered gold bezel
 * - Custom canvas-generated embossed metallic texture (front: Masked Vault, back: Revealed 5-Star)
 * - Orbital champagne gold halo rings & subtle floating dust particles
 * - Smooth mouse-responsive parallax tilt + gentle auto-float
 * - Graceful CSS fallback when WebGL is unavailable or user prefers reduced motion
 */
function createCardTexture(side = 'front') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Deep obsidian emerald metallic base
  const bg = ctx.createLinearGradient(0, 0, 1024, 640);
  if (side === 'front') {
    bg.addColorStop(0, '#0D1E18');
    bg.addColorStop(0.5, '#142B23');
    bg.addColorStop(1, '#091410');
  } else {
    bg.addColorStop(0, '#183329');
    bg.addColorStop(0.5, '#204235');
    bg.addColorStop(1, '#0D1E18');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle brushed metal micro-lines
  ctx.strokeStyle = 'rgba(229, 207, 160, 0.045)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 640; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Champagne gold architectural frame
  ctx.strokeStyle = '#B8864B';
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, 952, 568);
  ctx.strokeStyle = 'rgba(229, 207, 160, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(52, 52, 920, 536);

  // Embossed EMV-style gold chip
  const chip = ctx.createLinearGradient(96, 220, 210, 305);
  chip.addColorStop(0, '#E5CFA0');
  chip.addColorStop(0.5, '#9E703B');
  chip.addColorStop(1, '#F0DFB7');
  ctx.fillStyle = chip;
  ctx.beginPath();
  ctx.roundRect(96, 220, 118, 86, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 37, 31, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(135, 220); ctx.lineTo(135, 306);
  ctx.moveTo(175, 220); ctx.lineTo(175, 306);
  ctx.moveTo(96, 263); ctx.lineTo(214, 263);
  ctx.stroke();

  // Brand monogram
  ctx.fillStyle = '#E5CFA0';
  ctx.font = '700 42px Georgia, serif';
  ctx.fillText('MYSTERYSTAY', 96, 134);

  ctx.fillStyle = 'rgba(229, 207, 160, 0.72)';
  ctx.font = '600 18px sans-serif';
  ctx.fillText(side === 'front' ? 'PRIVÉ  •  MASKED VAULT KEY' : 'CONFIRMED  •  UNMASKED ACCESS', 96, 170);

  if (side === 'front') {
    // Minimal star seal + vault wording
    ctx.fillStyle = '#F5F1E8';
    ctx.font = '600 50px Georgia, serif';
    ctx.fillText('★★★★★', 96, 430);
    ctx.fillStyle = 'rgba(245, 241, 232, 0.85)';
    ctx.font = '500 24px sans-serif';
    ctx.fillText('Identity Masked Until Booking Lock', 96, 480);
    ctx.fillStyle = '#B8864B';
    ctx.font = '700 24px monospace';
    ctx.fillText('UP TO 55% OFF  •  VERIFIED PARTNER', 96, 540);
  } else {
    ctx.fillStyle = '#E5CFA0';
    ctx.font = '700 44px Georgia, serif';
    ctx.fillText('RESERVATION UNLOCKED', 96, 430);
    ctx.fillStyle = 'rgba(245, 241, 232, 0.88)';
    ctx.font = '500 24px sans-serif';
    ctx.fillText('Pessimistic Lock • Instant Confirmation', 96, 480);
    ctx.fillStyle = '#34D399';
    ctx.font = '700 22px monospace';
    ctx.fillText('RATE PARITY PROTECTED  •  QR PASS READY', 96, 540);
  }

  // Corner geometric crest
  ctx.strokeStyle = 'rgba(229, 207, 160, 0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(880, 140, 44, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#E5CFA0';
  ctx.font = '700 42px Georgia, serif';
  ctx.fillText('M', 860, 154);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const LuxuryKeyCard3D = ({ className = '' }) => {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 340;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 7.6);

    // Studio three-point lighting + warm champagne rim light
    const ambient = new THREE.AmbientLight('#FFF6E5', 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFE8BC', 2.4);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#67C99B', 1.2);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight('#E5CFA0', 2.8, 18);
    accentPoint.position.set(-2.5, 2.5, 4);
    scene.add(accentPoint);

    const group = new THREE.Group();
    scene.add(group);

    // Main brushed-gold beveled card body
    const frontTex = createCardTexture('front');
    const backTex = createCardTexture('back');
    const edgeMat = new THREE.MeshStandardMaterial({
      color: '#B8864B',
      metalness: 0.92,
      roughness: 0.22
    });
    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      metalness: 0.55,
      roughness: 0.28
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      metalness: 0.55,
      roughness: 0.28
    });

    const cardGeo = new THREE.BoxGeometry(4.2, 2.62, 0.11);
    const card = new THREE.Mesh(cardGeo, [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]);
    group.add(card);

    // Floating orbital champagne ring
    const ringGeo = new THREE.TorusGeometry(2.75, 0.018, 16, 120);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#E5CFA0',
      metalness: 0.95,
      roughness: 0.18,
      transparent: true,
      opacity: 0.65
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.44;
    ring.rotation.y = 0.25;
    group.add(ring);

    const ring2Geo = new THREE.TorusGeometry(3.15, 0.01, 12, 120);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: '#67C99B',
      metalness: 0.8,
      roughness: 0.3,
      transparent: true,
      opacity: 0.38
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.38;
    ring2.rotation.z = 0.35;
    group.add(ring2);

    // Subtle floating gold dust particles
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5.0 - 0.5;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: '#E5CFA0',
      size: 0.055,
      transparent: true,
      opacity: 0.72
    });
    const particles = new THREE.Points(partGeo, partMat);
    scene.add(particles);

    // Mouse parallax target
    let targetX = 0;
    let targetY = 0;
    let flipped = false;
    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetY = nx * 0.55;
      targetX = ny * 0.35;
    };
    const onLeave = () => { targetX = 0; targetY = 0; };
    const onClick = () => { flipped = !flipped; };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);
    container.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      const flipAngle = flipped ? Math.PI : 0;
      if (!prefersReduced) {
        group.position.y = Math.sin(t * 1.1) * 0.12;
        ring.rotation.z = t * 0.22;
        ring2.rotation.z = -t * 0.14;
        particles.rotation.y = t * 0.04;
      }
      group.rotation.y += (flipAngle + targetY + (prefersReduced ? 0 : Math.sin(t * 0.55) * 0.18) - group.rotation.y) * 0.08;
      group.rotation.x += (targetX + (prefersReduced ? 0 : Math.cos(t * 0.45) * 0.06) - group.rotation.x) * 0.08;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('click', onClick);
      frontTex.dispose();
      backTex.dispose();
      cardGeo.dispose();
      ringGeo.dispose();
      ring2Geo.dispose();
      partGeo.dispose();
      edgeMat.dispose();
      frontMat.dispose();
      backMat.dispose();
      ringMat.dispose();
      ring2Mat.dispose();
      partMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="w-[320px] h-[200px] rounded-2xl bg-gradient-to-br from-[#0D1E18] via-[#142B23] to-[#091410] border border-[#B8864B]/60 p-6 text-[#E5CFA0] shadow-2xl flex flex-col justify-between">
          <div className="font-editorial text-2xl tracking-wide">MYSTERYSTAY</div>
          <div>
            <div className="text-xl tracking-widest">★★★★★</div>
            <div className="text-xs text-white/75 mt-1">Identity Masked Until Booking Lock</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative select-none ${className}`}>
      <div
        ref={mountRef}
        className="w-full h-[300px] sm:h-[360px] cursor-pointer"
        title="Move pointer to tilt • Click to flip & reveal"
        aria-label="Interactive 3D MysteryStay Vault Keycard"
      />
      <div className="text-center text-[11px] uppercase tracking-[0.2em] text-[#E5CFA0]/80 -mt-3 pointer-events-none">
        Move to tilt &middot; Click key to unlock preview
      </div>
    </div>
  );
};

export default LuxuryKeyCard3D;
