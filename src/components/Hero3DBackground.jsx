import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return;
    }

    let width = window.innerWidth || 1280;
    let height = window.innerHeight || 884;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 1000);
    camera.position.z = 30;

    const ambientLight = new THREE.AmbientLight('#ADC6FF', 0.45);
    scene.add(ambientLight);
    const keyLight = new THREE.PointLight('#4D8EFF', 2.2, 80);
    keyLight.position.set(14, 10, 18);
    scene.add(keyLight);
    const warmLight = new THREE.PointLight('#DF7412', 1.6, 70);
    warmLight.position.set(-10, 8, 12);
    scene.add(warmLight);

    // Dust particles
    const dustCount = 460;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    const cBlue = new THREE.Color('#4D8EFF');
    const cIce = new THREE.Color('#ADC6FF');
    const cAmber = new THREE.Color('#DF7412');

    for (let d = 0; d < dustCount; d++) {
      const d3 = d * 3;
      dustPositions[d3] = (Math.random() - 0.5) * 72;
      dustPositions[d3 + 1] = (Math.random() - 0.5) * 46;
      dustPositions[d3 + 2] = (Math.random() - 0.5) * 34 - 6;
      const p = Math.random();
      const col = p < 0.55 ? cBlue : p < 0.85 ? cIce : cAmber;
      dustColors[d3] = col.r;
      dustColors[d3 + 1] = col.g;
      dustColors[d3 + 2] = col.b;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Constellation nodes
    const nodeCount = 96;
    const nodePos = new Float32Array(nodeCount * 3);
    const nodeVel = [];
    for (let n = 0; n < nodeCount; n++) {
      const n3 = n * 3;
      nodePos[n3] = (Math.random() - 0.5) * 44;
      nodePos[n3 + 1] = (Math.random() - 0.5) * 26;
      nodePos[n3 + 2] = (Math.random() - 0.5) * 14 - 2;
      nodeVel.push({
        x: (Math.random() - 0.5) * 0.025,
        y: (Math.random() - 0.5) * 0.025,
        z: (Math.random() - 0.5) * 0.015,
      });
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
    const nodeMat = new THREE.PointsMaterial({
      color: '#ADC6FF',
      size: 0.28,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    scene.add(nodePoints);

    const maxLines = nodeCount * 10;
    const linePositions = new Float32Array(maxLines * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: '#4D8EFF',
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lineSegments);

    // Floating morphing core
    const shapeGroup = new THREE.Group();
    shapeGroup.position.set(11.2, 0.2, -3);
    shapeGroup.scale.set(0.64, 0.64, 0.64);

    const coreGeo = new THREE.IcosahedronGeometry(6.2, 2);
    const baseVerts = coreGeo.attributes.position.array.slice();
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: '#4D8EFF',
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const coreWire = new THREE.Mesh(coreGeo, coreWireMat);
    shapeGroup.add(coreWire);

    const innerGeo = new THREE.IcosahedronGeometry(4.4, 1);
    const innerMat = new THREE.MeshPhongMaterial({
      color: '#182F59',
      emissive: '#002E6A',
      specular: '#ADC6FF',
      shininess: 60,
      flatShading: true,
      transparent: true,
      opacity: 0.32,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    shapeGroup.add(innerCore);

    const ring1Geo = new THREE.TorusGeometry(8.2, 0.045, 12, 110);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: '#ADC6FF', transparent: true, opacity: 0.28 });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.5;
    ring1.rotation.y = Math.PI / 7;
    shapeGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(9.6, 0.035, 12, 110);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: '#DF7412', transparent: true, opacity: 0.22 });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -Math.PI / 5;
    shapeGroup.add(ring2);

    const satGeo = new THREE.SphereGeometry(0.24, 16, 16);
    const sat1 = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial({ color: '#4D8EFF' }));
    const sat2 = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial({ color: '#FFB786' }));
    ring1.add(sat1);
    ring2.add(sat2);

    scene.add(shapeGroup);

    let pulseStrength = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    const onPointerMove = (e) => {
      targetX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      targetY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };

    const onResize = () => {
      width = window.innerWidth || 1280;
      height = window.innerHeight || 884;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const onClick = () => {
      pulseStrength = 1.0;
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('resize', onResize);
    window.addEventListener('click', onClick);

    const clock = new THREE.Clock();
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;
      pulseStrength *= 0.94;

      const posAttr = coreGeo.attributes.position;
      const arr = posAttr.array;
      for (let v = 0; v < arr.length; v += 3) {
        const bx = baseVerts[v];
        const by = baseVerts[v + 1];
        const bz = baseVerts[v + 2];
        const wave =
          Math.sin(bx * 0.45 + elapsed * 1.6) *
          Math.cos(by * 0.45 + elapsed * 1.2) *
          (0.28 + pulseStrength * 0.65);
        const scale = 1 + wave * 0.12;
        arr[v] = bx * scale;
        arr[v + 1] = by * scale;
        arr[v + 2] = bz * scale;
      }
      posAttr.needsUpdate = true;

      coreWireMat.opacity = 0.22 + pulseStrength * 0.35;
      coreWire.rotation.y = elapsed * 0.12 + currentX * 0.3;
      coreWire.rotation.x = elapsed * 0.08 - currentY * 0.25;
      innerCore.rotation.y = -elapsed * 0.16;
      innerCore.rotation.z = elapsed * 0.1;

      ring1.rotation.z = elapsed * 0.18;
      ring2.rotation.z = -elapsed * 0.14;
      sat1.position.set(Math.cos(elapsed * 0.9) * 8.2, Math.sin(elapsed * 0.9) * 8.2, 0);
      sat2.position.set(Math.cos(-elapsed * 0.7) * 9.6, Math.sin(-elapsed * 0.7) * 9.6, 0);
      shapeGroup.position.y = 0.5 + Math.sin(elapsed * 0.85) * 0.4;

      const nArr = nodeGeo.attributes.position.array;
      for (let i = 0; i < nodeCount; i++) {
        const idx = i * 3;
        nArr[idx] += nodeVel[i].x * (1 + pulseStrength * 3);
        nArr[idx + 1] += nodeVel[i].y * (1 + pulseStrength * 3);
        nArr[idx + 2] += nodeVel[i].z * (1 + pulseStrength * 3);
        if (nArr[idx] > 22 || nArr[idx] < -22) nodeVel[i].x *= -1;
        if (nArr[idx + 1] > 13 || nArr[idx + 1] < -13) nodeVel[i].y *= -1;
        if (nArr[idx + 2] > 7 || nArr[idx + 2] < -9) nodeVel[i].z *= -1;
      }
      nodeGeo.attributes.position.needsUpdate = true;

      let lineIdx = 0;
      const thresholdSq = 46;
      for (let a = 0; a < nodeCount; a++) {
        const a3 = a * 3;
        for (let b = a + 1; b < nodeCount; b++) {
          if (lineIdx >= maxLines) break;
          const b3 = b * 3;
          const dx = nArr[a3] - nArr[b3];
          const dy = nArr[a3 + 1] - nArr[b3 + 1];
          const dz = nArr[a3 + 2] - nArr[b3 + 2];
          if (dx * dx + dy * dy + dz * dz < thresholdSq) {
            const l6 = lineIdx * 6;
            linePositions[l6] = nArr[a3];
            linePositions[l6 + 1] = nArr[a3 + 1];
            linePositions[l6 + 2] = nArr[a3 + 2];
            linePositions[l6 + 3] = nArr[b3];
            linePositions[l6 + 4] = nArr[b3 + 1];
            linePositions[l6 + 5] = nArr[b3 + 2];
            lineIdx++;
          }
        }
      }
      lineGeo.setDrawRange(0, lineIdx * 2);
      lineGeo.attributes.position.needsUpdate = true;

      dustPoints.rotation.y = elapsed * 0.025 + currentX * 0.1;
      dustPoints.rotation.x = elapsed * 0.012 - currentY * 0.06;

      camera.position.x = currentX * 1.4;
      camera.position.y = -currentY * 0.9;
      camera.position.z = 30;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('click', onClick);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="hero-3d-canvas"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
