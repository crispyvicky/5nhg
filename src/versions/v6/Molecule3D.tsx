'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { elementColor, type Structure } from './structures';

type Built = {
  group: THREE.Group;
  atoms: THREE.InstancedMesh;
  bonds: THREE.InstancedMesh;
  atomData: { pos: THREE.Vector3; r: number; delay: number }[];
  bondData: { pos: THREE.Vector3; quat: THREE.Quaternion; len: number; r: number; delay: number }[];
  born: number;
  dying?: number;
};

const Y = new THREE.Vector3(0, 1, 0);
const radius: Record<string, number> = { S: 1.25, Cl: 1.25, F: 0.9 };
const backOut = (x: number) => {
  const c = 1.6;
  return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
};

/**
 * Ball-and-stick model of a real catalog molecule. Atoms assemble outward from
 * the centre when the structure changes; drag to turn it. Renders only while
 * on screen, and skips the assembly and spin with reduced motion.
 */
export default function Molecule3D({ structure, className }: { structure: Structure; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const show = useRef<((s: Structure) => void) | null>(null);
  const initial = useRef(structure);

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
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 14);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color('#F1F5F9');
    const panel = (color: string, k: number, pos: [number, number, number], size: [number, number]) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(...size),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide })
      );
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    panel('#FFFFFF', 4, [0, 6, 2], [10, 4]);
    panel('#FF5A1F', 3, [6, 0, -2], [3, 8]);
    panel('#FFFFFF', 2, [-6, 1, 3], [3, 6]);
    scene.environment = pmrem.fromScene(env, 0.02).texture;

    scene.add(new THREE.AmbientLight('#ffffff', 0.35));
    const key = new THREE.DirectionalLight('#ffffff', 1.6);
    key.position.set(-4, 6, 6);
    scene.add(key);
    const rim = new THREE.PointLight('#FF5A1F', 30, 30);
    rim.position.set(5, -1, -4);
    scene.add(rim);

    const rig = new THREE.Group();
    rig.rotation.set(0.35, 0, 0);
    scene.add(rig);

    const sphere = new THREE.IcosahedronGeometry(1, 3);
    const rod = new THREE.CylinderGeometry(1, 1, 1, 14, 1);
    const atomMat = new THREE.MeshPhysicalMaterial({ roughness: 0.2, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.06 });
    const bondMat = new THREE.MeshPhysicalMaterial({ roughness: 0.35, metalness: 0.1, clearcoat: 0.5 });

    const live: Built[] = [];
    const clock = new THREE.Clock();
    const m4 = new THREE.Matrix4();
    const zero = new THREE.Vector3(0.0001, 0.0001, 0.0001);
    const s3 = new THREE.Vector3();
    const q0 = new THREE.Quaternion();

    const build = (s: Structure): Built => {
      const maxR = Math.max(...s.atoms.map(([, x, y, z]) => Math.hypot(x, y, z)), 1);
      const k = Math.min(0.8, 4 / maxR);
      const pts = s.atoms.map(([, x, y, z]) => new THREE.Vector3(x * k, y * k, z * k));
      const span = Math.max(...pts.map((p) => p.length()), 0.001);

      const atomData = s.atoms.map(([e], i) => ({
        pos: pts[i],
        r: 0.36 * k * (radius[e] ?? 1),
        delay: (pts[i].length() / span) * 0.7,
      }));
      const atoms = new THREE.InstancedMesh(sphere, atomMat, s.atoms.length);
      s.atoms.forEach(([e], i) => atoms.setColorAt(i, new THREE.Color(elementColor[e] ?? '#94A3B8')));

      const bondData: Built['bondData'] = [];
      const bondColors: THREE.Color[] = [];
      const br = 0.11 * k;
      for (const [a, b, order] of s.bonds) {
        const pa = pts[a];
        const pb = pts[b];
        const dir = pb.clone().sub(pa);
        const len = dir.length();
        dir.normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(Y, dir);
        const n = order >= 2 && order <= 3 ? order : 1;
        const nb = s.bonds.find(([u, v]) => (u === a && v !== b) || (v === a && u !== b) || (u === b && v !== a) || (v === b && u !== a));
        const ref = nb ? pts[nb[0] === a || nb[0] === b ? nb[1] : nb[0]].clone().sub(pa) : new THREE.Vector3(0, 0, 1);
        let perp = ref.sub(dir.clone().multiplyScalar(ref.dot(dir)));
        if (perp.lengthSq() < 1e-4) perp = new THREE.Vector3().crossVectors(dir, Y);
        perp.normalize();
        const gap = br * 2.3;
        const r = n === 1 ? br : br * 0.62;
        const delay = Math.max(atomData[a].delay, atomData[b].delay) + 0.15;
        for (let j = 0; j < n; j++) {
          const off = perp.clone().multiplyScalar((j - (n - 1) / 2) * gap);
          const mid = pa.clone().add(pb).multiplyScalar(0.5).add(off);
          bondData.push({ pos: pa.clone().add(mid).multiplyScalar(0.5).add(off.clone().multiplyScalar(0.5)), quat, len: len / 2, r, delay });
          bondColors.push(new THREE.Color(elementColor[s.atoms[a][0]] ?? '#94A3B8'));
          bondData.push({ pos: pb.clone().add(mid).multiplyScalar(0.5).add(off.clone().multiplyScalar(0.5)), quat, len: len / 2, r, delay });
          bondColors.push(new THREE.Color(elementColor[s.atoms[b][0]] ?? '#94A3B8'));
        }
      }
      const bonds = new THREE.InstancedMesh(rod, bondMat, Math.max(bondData.length, 1));
      bondColors.forEach((c, i) => bonds.setColorAt(i, c));

      const group = new THREE.Group();
      group.add(atoms, bonds);
      rig.add(group);
      return { group, atoms, bonds, atomData, bondData, born: clock.elapsedTime };
    };

    const pose = (b: Built, now: number) => {
      const t = still ? 10 : now - b.born;
      b.atomData.forEach((a, i) => {
        const p = Math.min(Math.max((t - a.delay) / 0.55, 0), 1);
        const sc = p <= 0 ? zero : s3.setScalar(a.r * backOut(p));
        m4.compose(a.pos, q0, sc);
        b.atoms.setMatrixAt(i, m4);
      });
      b.bondData.forEach((d, i) => {
        const p = Math.min(Math.max((t - d.delay) / 0.45, 0), 1);
        const e = 1 - (1 - p) ** 3;
        m4.compose(d.pos, d.quat, p <= 0 ? zero : s3.set(d.r, d.len * e, d.r));
        b.bonds.setMatrixAt(i, m4);
      });
      b.atoms.instanceMatrix.needsUpdate = true;
      b.bonds.instanceMatrix.needsUpdate = true;
      if (b.dying !== undefined) {
        const p = Math.min((now - b.dying) / 0.4, 1);
        b.group.scale.setScalar(1 - p * p);
        b.group.rotation.y += 0.06;
      }
    };

    const drop = (b: Built) => {
      rig.remove(b.group);
      b.atoms.dispose();
      b.bonds.dispose();
      live.splice(live.indexOf(b), 1);
    };

    show.current = (s) => {
      const now = clock.elapsedTime;
      for (const b of [...live]) {
        if (still) drop(b);
        else if (b.dying === undefined) b.dying = now;
      }
      const next = build(s);
      if (!still) next.born = now + (live.length > 0 ? 0.25 : 0);
      live.push(next);
      if (still) frame();
    };

    const size = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w / h < 0.9 ? 16.5 : 14;
      camera.updateProjectionMatrix();
    };
    size();
    const ro = new ResizeObserver(() => {
      size();
      frame();
    });
    ro.observe(el);

    const drag = { on: false, x: 0, y: 0, vx: 0, vy: 0 };
    const down = (e: PointerEvent) => {
      drag.on = true;
      drag.x = e.clientX;
      drag.y = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag.on) return;
      drag.vx = (e.clientX - drag.x) * 0.008;
      drag.vy = (e.clientY - drag.y) * 0.008;
      drag.x = e.clientX;
      drag.y = e.clientY;
      rig.rotation.y += drag.vx;
      rig.rotation.x = THREE.MathUtils.clamp(rig.rotation.x + drag.vy, -1.2, 1.2);
      if (still) frame();
    };
    const up = () => {
      drag.on = false;
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    function frame() {
      const now = clock.getElapsedTime();
      for (const b of [...live]) {
        pose(b, now);
        if (b.dying !== undefined && now - b.dying > 0.4) drop(b);
      }
      renderer.render(scene, camera);
    }

    let raf = 0;
    let last = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = clock.getElapsedTime();
      const dt = Math.min(now - last, 0.05);
      last = now;
      if (!drag.on) {
        rig.rotation.y += dt * 0.28 + drag.vx;
        rig.rotation.x = THREE.MathUtils.clamp(rig.rotation.x + drag.vy, -1.2, 1.2);
        drag.vx *= 0.92;
        drag.vy *= 0.92;
      }
      frame();
    };

    const io = new IntersectionObserver(([entry]) => {
      if (still) return;
      if (entry.isIntersecting && !raf) {
        last = clock.getElapsedTime();
        tick();
      } else if (!entry.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(el);

    show.current(initial.current);
    frame();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      for (const b of [...live]) drop(b);
      show.current = null;
      sphere.dispose();
      rod.dispose();
      atomMat.dispose();
      bondMat.dispose();
      env.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        (mesh.material as THREE.Material | undefined)?.dispose();
      });
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    if (structure !== initial.current) show.current?.(structure);
  }, [structure]);

  return <div ref={host} className={className} aria-hidden="true" />;
}
