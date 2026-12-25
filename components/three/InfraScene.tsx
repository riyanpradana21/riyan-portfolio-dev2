"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface RackRef {
  group: THREE.Group;
  leds: { mat: THREE.MeshBasicMaterial; phase: number; baseHex: number }[];
  beaconMat: THREE.MeshBasicMaterial;
  successFlash: number;
}

export default function InfraScene({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 400;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0.3, 2.35, 9.6);
    camera.lookAt(0, 0.15, 0);

    // Soft studio + cyber lighting
    scene.add(new THREE.HemisphereLight(0xcbe8ff, 0x0f172a, 0.9));
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.0);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x10b981, 2.0, 22);
    fillLight.position.set(-5, 3, 5);
    scene.add(fillLight);

    const warmDeskLight = new THREE.PointLight(0x00c9ff, 1.8, 12);
    warmDeskLight.position.set(0, 0.4, 3.2);
    scene.add(warmDeskLight);

    const master = new THREE.Group();
    scene.add(master);

    // Smooth glossy floor disc + subtle grid ring
    const floorGeo = new THREE.CylinderGeometry(4.6, 4.9, 0.12, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b1324,
      metalness: 0.45,
      roughness: 0.55,
      transparent: true,
      opacity: 0.85,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -1.6;
    master.add(floor);

    const floorRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.58, 0.025, 16, 96),
      new THREE.MeshBasicMaterial({ color: 0x00c9ff, transparent: true, opacity: 0.35 })
    );
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.y = -1.53;
    master.add(floorRing);

    // Helper: Build a detailed Server Rack
    const buildRack = (x: number, z: number, rotY: number, heightScale = 1): RackRef => {
      const group = new THREE.Group();
      group.position.set(x, -1.54, z);
      group.rotation.y = rotY;

      const h = 3.0 * heightScale;
      const bodyGeo = new THREE.BoxGeometry(1.38, h, 1.05);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x0f1a2e,
        metalness: 0.72,
        roughness: 0.28,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = h / 2;
      group.add(body);

      // Subtle wireframe edge frame
      const edgeLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(bodyGeo),
        new THREE.LineBasicMaterial({ color: 0x00c9ff, transparent: true, opacity: 0.28 })
      );
      edgeLine.position.y = h / 2;
      group.add(edgeLine);

      // Vertical front cyan accent rails
      const railGeo = new THREE.BoxGeometry(0.035, h - 0.14, 0.04);
      const railMat = new THREE.MeshBasicMaterial({ color: 0x00c9ff, transparent: true, opacity: 0.45 });
      const leftRail = new THREE.Mesh(railGeo, railMat);
      leftRail.position.set(-0.63, h / 2, 0.52);
      const rightRail = new THREE.Mesh(railGeo, railMat);
      rightRail.position.set(0.63, h / 2, 0.52);
      group.add(leftRail, rightRail);

      // Top deployment status beacon bar
      const beaconMat = new THREE.MeshBasicMaterial({ color: 0x00c9ff });
      const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.07, 0.12), beaconMat);
      beacon.position.set(0, h + 0.04, 0.42);
      group.add(beacon);

      // 5 server blades with vents & LEDs
      const leds: RackRef["leds"] = [];
      const bladeGeo = new THREE.BoxGeometry(1.16, 0.36, 0.06);
      const bladeMat = new THREE.MeshStandardMaterial({
        color: 0x16243d,
        metalness: 0.65,
        roughness: 0.32,
      });
      const slotGeo = new THREE.BoxGeometry(0.62, 0.05, 0.07);
      const slotMat = new THREE.MeshBasicMaterial({ color: 0x070d18 });
      const ledGeo = new THREE.SphereGeometry(0.036, 10, 10);

      for (let i = 0; i < 5; i++) {
        const by = 0.42 + i * (h - 0.8) / 4.2;
        const blade = new THREE.Mesh(bladeGeo, bladeMat);
        blade.position.set(0, by, 0.52);
        group.add(blade);

        const slot1 = new THREE.Mesh(slotGeo, slotMat);
        slot1.position.set(-0.18, by + 0.06, 0.53);
        const slot2 = new THREE.Mesh(slotGeo, slotMat);
        slot2.position.set(-0.18, by - 0.06, 0.53);
        group.add(slot1, slot2);

        const baseHex = i % 2 === 0 ? 0x00c9ff : 0x3b82f6;
        const l1Mat = new THREE.MeshBasicMaterial({ color: baseHex });
        const l1 = new THREE.Mesh(ledGeo, l1Mat);
        l1.position.set(0.42, by, 0.56);
        group.add(l1);
        leds.push({ mat: l1Mat, phase: i * 1.1 + x, baseHex });

        const l2Mat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
        const l2 = new THREE.Mesh(ledGeo, l2Mat);
        l2.position.set(0.3, by, 0.56);
        group.add(l2);
        leds.push({ mat: l2Mat, phase: i * 0.7 + 1.8, baseHex: 0x10b981 });
      }

      master.add(group);
      return { group, leds, beaconMat, successFlash: 0 };
    };

    // 3 Server Racks in a clean semi-circular cluster
    const racks: RackRef[] = [
      buildRack(-2.15, -1.25, 0.36, 0.94),
      buildRack(0, -1.95, 0, 1.06),
      buildRack(2.15, -1.25, -0.36, 0.94),
    ];

    // Stylized Engineer sitting at Desk with Laptop
    const devGroup = new THREE.Group();
    devGroup.position.set(0, -1.54, 1.95);
    master.add(devGroup);

    // Desk
    const deskTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.08, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.3 })
    );
    deskTop.position.set(0, 0.88, -0.15);
    devGroup.add(deskTop);

    const legGeo = new THREE.BoxGeometry(0.06, 0.88, 0.06);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
    [
      [-0.95, -0.52],
      [0.95, -0.52],
      [-0.95, 0.22],
      [0.95, 0.22],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(lx, 0.44, lz);
      devGroup.add(leg);
    });

    // Laptop on desk (angled slightly toward camera/servers)
    const laptopBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.035, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.25 })
    );
    laptopBase.position.set(0, 0.94, -0.1);
    devGroup.add(laptopBase);

    const laptopLid = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.48, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.25 })
    );
    laptopLid.position.set(0, 1.17, -0.35);
    laptopLid.rotation.x = -0.2;
    devGroup.add(laptopLid);

    const screenMat = new THREE.MeshBasicMaterial({ color: 0x00c9ff });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.4), screenMat);
    screen.position.set(0, 1.17, -0.33);
    screen.rotation.x = -0.2;
    devGroup.add(screen);

    // Subtle Chair
    const chairSeat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: 0x162238, roughness: 0.6 })
    );
    chairSeat.position.set(0, 0.52, 0.58);
    devGroup.add(chairSeat);

    const chairPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.52, 12),
      legMat
    );
    chairPost.position.set(0, 0.26, 0.58);
    devGroup.add(chairPost);

    const chairBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.65, 0.07),
      new THREE.MeshStandardMaterial({ color: 0x162238, roughness: 0.6 })
    );
    chairBack.position.set(0, 0.88, 0.88);
    devGroup.add(chairBack);

    // Engineer Character (clean stylized low-poly silhouette)
    const char = new THREE.Group();
    char.position.set(0, 0.56, 0.58);
    devGroup.add(char);

    const hoodieMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.65 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.7 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });

    // Torso
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.36, 8, 16), hoodieMat);
    torso.position.set(0, 0.38, 0);
    torso.rotation.x = 0.14;
    char.add(torso);

    // Head + hair + headset glow
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 20), skinMat);
    head.position.set(0, 0.88, -0.04);
    char.add(head);

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.21, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hairMat
    );
    hair.position.set(0, 0.91, -0.02);
    char.add(hair);

    // Arms reaching to laptop
    const armGeo = new THREE.CapsuleGeometry(0.065, 0.34, 6, 10);
    const leftArm = new THREE.Mesh(armGeo, hoodieMat);
    leftArm.position.set(-0.24, 0.44, -0.22);
    leftArm.rotation.x = 1.08;
    leftArm.rotation.z = -0.25;
    const rightArm = new THREE.Mesh(armGeo, hoodieMat);
    rightArm.position.set(0.24, 0.44, -0.22);
    rightArm.rotation.x = 1.08;
    rightArm.rotation.z = 0.25;
    char.add(leftArm, rightArm);

    // Curved fiber-optic deployment paths from laptop -> 3 racks
    const origin = new THREE.Vector3(0, -0.34, 1.58);
    const targets = [
      new THREE.Vector3(-2.15, 0.5, -0.78),
      new THREE.Vector3(0, 0.72, -1.42),
      new THREE.Vector3(2.15, 0.5, -0.78),
    ];

    const curves = targets.map((end, i) => {
      const mid = new THREE.Vector3(
        (origin.x + end.x) * 0.5,
        i === 1 ? 1.55 : 1.15,
        (origin.z + end.z) * 0.5
      );
      const curve = new THREE.CatmullRomCurve3([origin, mid, end]);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 36, 0.014, 8, false),
        new THREE.MeshBasicMaterial({
          color: 0x00c9ff,
          transparent: true,
          opacity: 0.22,
        })
      );
      master.add(tube);
      return curve;
    });

    // Animated Deployment Pulses traveling from laptop into racks
    const pulses = curves.map((curve, i) => {
      const pulseMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 14, 14),
        new THREE.MeshBasicMaterial({ color: 0x00c9ff })
      );
      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.35 })
      );
      pulseMesh.add(halo);
      master.add(pulseMesh);
      return {
        mesh: pulseMesh,
        curve,
        progress: i * 0.33,
        speed: 0.34 + i * 0.03,
        rackIndex: i,
      };
    });

    // Subtle ambient particles
    const pCount = 55;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 3.2 + Math.random() * 2.2;
      const a = Math.random() * Math.PI * 2;
      pPositions[i * 3] = Math.cos(a) * r;
      pPositions[i * 3 + 1] = -0.8 + Math.random() * 3.8;
      pPositions[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.045, transparent: true, opacity: 0.55 })
    );
    master.add(particles);

    // Mouse parallax
    let targetRotY = -0.18;
    let targetRotX = 0.08;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = -0.18 + nx * 0.55;
      targetRotX = 0.08 + ny * 0.22;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    let prevTime = 0;

    const animate = () => {
      const t = clock.getElapsedTime();
      const dt = Math.min(t - prevTime, 0.05);
      prevTime = t;

      if (!prefersReduced) {
        master.rotation.y += (targetRotY + Math.sin(t * 0.3) * 0.1 - master.rotation.y) * 0.05;
        master.rotation.x += (targetRotX - master.rotation.x) * 0.05;
        particles.rotation.y = t * 0.04;

        // Subtle head bob & laptop screen pulse
        head.position.y = 0.88 + Math.sin(t * 2.2) * 0.012;
        screenMat.color.setHex(Math.sin(t * 3.5) > 0 ? 0x00c9ff : 0x38bdf8);

        // Move deployment pulses along fiber curves
        for (const p of pulses) {
          p.progress += dt * p.speed;
          if (p.progress >= 1) {
            p.progress = 0;
            // Trigger deployment success green flash on target rack!
            racks[p.rackIndex].successFlash = 1.0;
          }
          const pos = p.curve.getPointAt(p.progress);
          p.mesh.position.copy(pos);
          const scale = 0.9 + Math.sin(t * 10 + p.rackIndex) * 0.2;
          p.mesh.scale.setScalar(scale);
        }

        // Update rack LEDs & deployment success blink
        for (const r of racks) {
          if (r.successFlash > 0) {
            r.successFlash = Math.max(0, r.successFlash - dt * 1.45);
            const blinkOn = r.successFlash > 0.2 && Math.sin(r.successFlash * 28) > -0.2;
            r.beaconMat.color.setHex(blinkOn ? 0x10b981 : 0x00c9ff);
            for (const l of r.leds) {
              l.mat.color.setHex(blinkOn ? 0x10b981 : l.baseHex);
            }
          } else {
            r.beaconMat.color.setHex(0x00c9ff);
            for (const l of r.leds) {
              const pulse = Math.sin(t * 3.4 + l.phase);
              l.mat.color.setHex(pulse > -0.35 ? l.baseHex : 0x1e293b);
            }
          }
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        }
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full select-none ${className}`}
      aria-label="Interactive 3D cluster with 3 server racks, engineer at laptop, and live deployment light pulses"
    />
  );
}
