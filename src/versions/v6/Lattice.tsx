'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Crystalline lattice: a face-centred cubic cell of glassy atoms and hairline
 * bonds around a refracting core lit in solar orange. Renders only while on
 * screen; with reduced motion it draws a single still frame.
 */
export default function Lattice({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 13);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#F8FAFC');
    const glow = (color: string, intensity: number, pos: [number, number, number]) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(1.4, 16, 16),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity) })
      );
      m.position.set(...pos);
      envScene.add(m);
    };
    glow('#FF5A1F', 6, [4, 2, 3]);
    glow('#FFB547', 4, [-4, -3, 2]);
    glow('#FFFFFF', 3, [0, 5, -4]);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;

    scene.add(new THREE.AmbientLight('#ffffff', 0.6));
    const key = new THREE.PointLight('#FF5A1F', 40, 30);
    key.position.set(3, 2, 4);
    scene.add(key);
    const amber = new THREE.PointLight('#FFB547', 18, 30);
    amber.position.set(-4, -2, 3);
    scene.add(amber);

    const rig = new THREE.Group();
    scene.add(rig);

    const a = 1.6;
    const pts: THREE.Vector3[] = [];
    const seen = new Set<string>();
    const add = (x: number, y: number, z: number) => {
      const k = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (seen.has(k)) return;
      seen.add(k);
      pts.push(new THREE.Vector3(x, y, z));
    };
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        for (let k = -1; k <= 1; k++) {
          add(i * a, j * a, k * a);
          if (i < 1 && j < 1) add((i + 0.5) * a, (j + 0.5) * a, k * a);
          if (i < 1 && k < 1) add((i + 0.5) * a, j * a, (k + 0.5) * a);
          if (j < 1 && k < 1) add(i * a, (j + 0.5) * a, (k + 0.5) * a);
        }

    const atomGeo = new THREE.IcosahedronGeometry(0.17, 2);
    const atomMat = new THREE.MeshPhysicalMaterial({
      color: '#E2E8F0',
      metalness: 0.1,
      roughness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    });
    const atoms = new THREE.InstancedMesh(atomGeo, atomMat, pts.length);
    const m4 = new THREE.Matrix4();
    const accent = new THREE.Color('#FF5A1F');
    const base = new THREE.Color('#E2E8F0');
    pts.forEach((p, i) => {
      const corner = Math.abs(p.x) === a && Math.abs(p.y) === a && Math.abs(p.z) === a;
      m4.makeScale(corner ? 1.35 : 1, corner ? 1.35 : 1, corner ? 1.35 : 1).setPosition(p);
      atoms.setMatrixAt(i, m4);
      atoms.setColorAt(i, corner && p.y > 0 ? accent : base);
    });
    rig.add(atoms);

    const bond = a / Math.SQRT2 + 0.01;
    const seg: number[] = [];
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        if (pts[i].distanceTo(pts[j]) <= bond) seg.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
    const bondGeo = new THREE.BufferGeometry();
    bondGeo.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
    const bondMat = new THREE.LineBasicMaterial({ color: '#0B0F17', transparent: true, opacity: 0.16 });
    rig.add(new THREE.LineSegments(bondGeo, bondMat));

    const coreGeo = new THREE.OctahedronGeometry(1.15, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: '#FFFFFF',
      metalness: 0,
      roughness: 0.04,
      transmission: 1,
      thickness: 1.6,
      ior: 1.62,
      iridescence: 0.35,
      attenuationColor: new THREE.Color('#FF7A3D'),
      attenuationDistance: 2.2,
      clearcoat: 1,
      flatShading: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    rig.add(core);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: '#FF5A1F', transparent: true, opacity: 0.55 })
    );
    core.add(edges);

    rig.rotation.set(0.45, 0.6, 0);

    const size = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w / h < 0.9 ? 15.5 : 13;
      camera.updateProjectionMatrix();
    };
    size();
    const ro = new ResizeObserver(() => {
      size();
      if (still) renderer.render(scene, camera);
    });
    ro.observe(el);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let visible = false;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      rig.rotation.y += dt * 0.12;
      rig.rotation.x += (0.45 + pointer.y * 0.18 - rig.rotation.x) * 0.04;
      rig.rotation.z += (pointer.x * -0.08 - rig.rotation.z) * 0.04;
      core.rotation.y -= dt * 0.35;
      core.rotation.x += dt * 0.12;
      renderer.render(scene, camera);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (still) return;
      if (visible && !raf) {
        clock.getDelta();
        tick();
      } else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(el);
    renderer.render(scene, camera);
    el.dataset.ready = 'true';

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className={className} aria-hidden="true" />;
}
