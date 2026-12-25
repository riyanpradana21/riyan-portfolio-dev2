"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const STAGES = [
  { num: "01", label: "PLAN", sub: "Spec", color: "#38bdf8" },
  { num: "02", label: "DEVELOP", sub: "Git Push", color: "#60a5fa" },
  { num: "03", label: "BUILD", sub: "Dockerize", color: "#00c9ff" },
  { num: "04", label: "DEPLOY", sub: "Rollout", color: "#2563eb" },
  { num: "05", label: "MONITOR", sub: "Metrics", color: "#14b8a6" },
  { num: "06", label: "SECURE", sub: "WAF/SIEM", color: "#10b981" },
  { num: "07", label: "IMPROVE", sub: "Iterate", color: "#34d399" },
];

function makeSignTexture(num: string, label: string, sub: string, accent: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0b1322";
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, 244, 116);

    ctx.fillStyle = accent;
    ctx.font = "bold 24px monospace";
    ctx.textAlign = "center";
    ctx.fillText(num, 128, 38);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText(label, 128, 76);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "20px monospace";
    ctx.fillText(sub, 128, 106);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function CicdFactoryScene({ className = "" }: { className?: string }) {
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

    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 300;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 3.1, 12.2);
    camera.lookAt(0, 0.35, 0);

    // Balanced studio lighting
    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.0));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(5, 10, 8);
    scene.add(key);
    const cyan = new THREE.PointLight(0x00c9ff, 2.2, 26);
    cyan.position.set(-7, 4, 4);
    scene.add(cyan);
    const emerald = new THREE.PointLight(0x10b981, 2.2, 26);
    emerald.position.set(7, 3.5, 4);
    scene.add(emerald);

    const root = new THREE.Group();
    scene.add(root);

    // Conveyor frame & spinning rollers
    const beltLen = 14.2;
    const railMat = new THREE.MeshStandardMaterial({ color: 0x162238, metalness: 0.72, roughness: 0.3 });
    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(beltLen, 0.24, 0.14), railMat);
    frontRail.position.set(0, -0.58, 0.85);
    const backRail = new THREE.Mesh(new THREE.BoxGeometry(beltLen, 0.24, 0.14), railMat);
    backRail.position.set(0, -0.58, -0.85);
    root.add(frontRail, backRail);

    const beltSurface = new THREE.Mesh(
      new THREE.BoxGeometry(beltLen - 0.1, 0.12, 1.56),
      new THREE.MeshStandardMaterial({ color: 0x0b1322, roughness: 0.65, metalness: 0.3 })
    );
    beltSurface.position.y = -0.58;
    root.add(beltSurface);

    // Rollers underneath
    const rollers: THREE.Mesh[] = [];
    const rollerGeo = new THREE.CylinderGeometry(0.11, 0.11, 1.58, 16);
    const rollerMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.25 });
    for (let i = 0; i < 16; i++) {
      const r = new THREE.Mesh(rollerGeo, rollerMat);
      r.rotation.x = Math.PI / 2;
      r.position.set(-beltLen / 2 + 0.45 + (i * (beltLen - 0.9)) / 15, -0.68, 0);
      root.add(r);
      rollers.push(r);
    }

    // 7 Distinct Station Gates with real floating CI/CD signage + animated mechanisms
    const gateXs: number[] = [];
    const gateBeams: THREE.MeshBasicMaterial[] = [];
    const pressArms: THREE.Group[] = [];
    const scanRings: THREE.Mesh[] = [];
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.28 });
    const kraftAccent = new THREE.MeshStandardMaterial({ color: 0xc89b6e, roughness: 0.78, metalness: 0.08 });

    STAGES.forEach((st, i) => {
      const gx = -5.4 + i * 1.8;
      gateXs.push(gx);

      const gate = new THREE.Group();
      gate.position.set(gx, 0, 0);

      // Pillars
      const pGeo = new THREE.CylinderGeometry(0.08, 0.1, 2.05, 16);
      const pL = new THREE.Mesh(pGeo, darkMetal);
      pL.position.set(0, 0.3, 0.95);
      const pR = new THREE.Mesh(pGeo, darkMetal);
      pR.position.set(0, 0.3, -0.95);
      gate.add(pL, pR);

      // Top overhead gantry with subtle kraft/modular industrial housing
      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.26, 2.15), darkMetal);
      hood.position.set(0, 1.38, 0);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 1.9), kraftAccent);
      cap.position.set(0, 1.54, 0);
      gate.add(hood, cap);

      // Floating Label Sign facing camera
      const signTex = makeSignTexture(st.num, st.label, st.sub, st.color);
      const signMat = new THREE.MeshBasicMaterial({ map: signTex });
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.68), signMat);
      sign.position.set(0, 2.12, 0.3);
      gate.add(sign);

      // Subtle glowing laser beam under arch
      const beamMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(st.color),
        transparent: true,
        opacity: 0.18,
      });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.5, 1.48), beamMat);
      beam.position.set(0, 0.52, 0);
      gate.add(beam);
      gateBeams.push(beamMat);

      // Build station (index 2): animated hydraulic press arm that compacts code into container
      if (i === 2) {
        const arm = new THREE.Group();
        arm.position.set(0, 0.9, 0);
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 12), darkMetal);
        shaft.position.y = 0.25;
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.85), kraftAccent);
        head.position.y = -0.1;
        arm.add(shaft, head);
        gate.add(arm);
        pressArms.push(arm);
      }

      // Monitor / Secure stations (indices 4 & 5): rotating scan halo ring
      if (i === 4 || i === 5) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.58, 0.028, 12, 36),
          new THREE.MeshBasicMaterial({ color: i === 5 ? 0x10b981 : 0x00c9ff, transparent: true, opacity: 0.65 })
        );
        ring.position.set(0, 0.12, 0);
        ring.rotation.y = Math.PI / 2;
        gate.add(ring);
        scanRings.push(ring);
      }

      root.add(gate);
    });

    // Traveling Pipeline Artifacts that physically TRANSFORM as they move left -> right:
    //  u < 0.28 : raw wireframe code block (Plan/Develop)
    //  0.28..0.52 : assembled cardboard/kraft build package (Build)
    //  0.52..0.78 : sleek blue Docker container (Deploy/Monitor)
    //  u > 0.78 : glowing emerald verified production cube (Secure/Improve)
    const artifacts = [0, 0.33, 0.66].map((offset) => {
      const g = new THREE.Group();

      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.52, 0.42, 0.52)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8 })
      );
      const kraftBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.46, 0.58),
        new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.8 })
      );
      const containerBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.5, 0.62),
        new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.55, roughness: 0.28 })
      );
      const containerEdge = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.64, 0.52, 0.64)),
        new THREE.LineBasicMaterial({ color: 0x00c9ff })
      );
      containerBox.add(containerEdge);

      const prodBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.5, 0.62),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x065f46, emissiveIntensity: 0.55, metalness: 0.5, roughness: 0.25 })
      );

      g.add(wire, kraftBox, containerBox, prodBox);
      g.position.y = -0.22;
      root.add(g);

      return { group: g, offset, wire, kraftBox, containerBox, prodBox };
    });

    // Subtle mouse parallax
    let targetRotY = 0;
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetRotY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.22;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 1000;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        root.rotation.y += (targetRotY - root.rotation.y) * 0.05;

        // Smooth spinning rollers
        for (const r of rollers) r.rotation.y = -t * 3.0;

        // Rotate monitor/security rings
        scanRings.forEach((ring, idx) => {
          ring.rotation.x = t * (idx === 0 ? 1.8 : -2.1);
        });

        // Move & transform artifacts smoothly
        for (const a of artifacts) {
          const u = (a.offset + t * 0.085) % 1;
          const x = -6.5 + u * 13.0;
          a.group.position.x = x;

          // Gentle float bob on entry/exit
          a.group.position.y = -0.22 + Math.sin(t * 5 + a.offset * 12) * 0.015;

          // Physical stage morphing!
          a.wire.visible = u < 0.30;
          a.kraftBox.visible = u >= 0.30 && u < 0.54;
          a.containerBox.visible = u >= 0.54 && u < 0.78;
          a.prodBox.visible = u >= 0.78;

          if (a.wire.visible) {
            a.wire.rotation.y = t * 1.4;
          } else {
            a.group.rotation.y = 0;
          }

          // Subtle scale bounce when transitioning stages
          const nearTransition =
            Math.abs(u - 0.30) < 0.025 ||
            Math.abs(u - 0.54) < 0.025 ||
            Math.abs(u - 0.78) < 0.025;
          const sc = nearTransition ? 1.12 : 1.0;
          a.group.scale.lerp(new THREE.Vector3(sc, sc, sc), 0.18);
        }

        // Hydraulic Build press lowers when any artifact is near gate 2 (BUILD)
        const buildGx = gateXs[2];
        const buildActive = artifacts.some((a) => Math.abs(a.group.position.x - buildGx) < 0.55);
        pressArms.forEach((arm) => {
          const targetY = buildActive ? 0.25 : 0.92;
          arm.position.y += (targetY - arm.position.y) * 0.16;
        });

        // Laser scan beam lights up smoothly as artifact passes each gate
        gateXs.forEach((gx, i) => {
          const active = artifacts.some((a) => Math.abs(a.group.position.x - gx) < 0.65);
          gateBeams[i].opacity += ((active ? 0.52 : 0.12) - gateBeams[i].opacity) * 0.14;
        });
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      resizeObserver.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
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
      aria-label="Interactive 3D CI/CD assembly line showing Plan, Develop, Build, Deploy, Monitor, Secure, and Improve stages"
    />
  );
}
