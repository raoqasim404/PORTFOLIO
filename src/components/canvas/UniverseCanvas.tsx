'use client';

import React, { useRef, useState, useMemo, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import Image from "next/image";
import { soundManager } from "@/hooks/useAudioManager";
import { getAllProjects, UNIVERSE_REPOS, type Project } from "@/lib/projects";
import {
  X,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ArrowUpRight,
  Move,
  ZoomIn,
  MousePointerClick,
  Github,
} from "lucide-react";

interface UniverseNode {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  category: string;
  x: number;
  y: number;
  z: number;
  color: string;
  project?: Project;
  repoUrl?: string;
  image?: string;
}

const CREAM = "#F3EEE5";

// 1. Starfield ---------------------------------------------------------------
function StarField({
  count = 550,
  size = 0.06,
  opacity = 0.75,
  speed = 0.015,
  color = "#ffffff",
}: {
  count?: number;
  size?: number;
  opacity?: number;
  speed?: number;
  color?: string;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = -5 + (Math.random() - 0.5) * 30;
    }
    return pos;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.z += delta * speed;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={size} color={color} transparent opacity={opacity} sizeAttenuation depthWrite={false} />
    </points>
  );
}

// 1b. Constellation links between worlds ------------------------------------
function ConstellationLines({ nodes }: { nodes: UniverseNode[] }) {
  const positions = useMemo(() => {
    const pts: number[] = [];
    const sorted = [...nodes].sort((a, b) => a.x - b.x);
    for (let i = 0; i < sorted.length - 1; i += 1) {
      const a = sorted[i];
      const b = sorted[i + 1];
      if (Math.abs(a.y - b.y) < 3.4) pts.push(a.x, a.y, a.z - 0.4, b.x, b.y, b.z - 0.4);
    }
    const satL = nodes.find((n) => n.id === "ai-agents");
    const satR = nodes.find((n) => n.id === "creative-3d");
    const mid = nodes[1] ?? nodes[0];
    if (satL && mid) pts.push(satL.x, satL.y, satL.z - 0.4, mid.x, mid.y, mid.z - 0.4);
    if (satR && mid) pts.push(satR.x, satR.y, satR.z - 0.4, mid.x, mid.y, mid.z - 0.4);
    return new Float32Array(pts);
  }, [nodes]);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#F3EEE5" transparent opacity={0.14} depthWrite={false} />
    </lineSegments>
  );
}

// 1c. Occasional shooting star ------------------------------------------------
function ShootingStars() {
  const ref = useRef<THREE.Mesh>(null);
  const state = useRef({
    next: 2.5,
    t0: -1,
    from: new THREE.Vector2(),
    to: new THREE.Vector2(),
  });

  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 16;
    const g = c.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, "rgba(255,255,255,0)");
    grad.addColorStop(0.72, "rgba(255,214,178,0.5)");
    grad.addColorStop(1, "rgba(255,255,255,1)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 16);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const now = clock.getElapsedTime();
    const s = state.current;
    const mat = mesh.material as THREE.MeshBasicMaterial;
    if (s.t0 < 0) {
      mat.opacity = 0;
      if (now > s.next) {
        s.t0 = now;
        const fromLeft = Math.random() > 0.5;
        s.from.set(fromLeft ? -9 + Math.random() * 5 : 9 - Math.random() * 5, 4.2 + Math.random() * 1.6);
        s.to.set(fromLeft ? s.from.x + 6.5 : s.from.x - 6.5, s.from.y - 3.1);
        mesh.rotation.z = Math.atan2(s.to.y - s.from.y, s.to.x - s.from.x);
        mesh.position.set(s.from.x, s.from.y, -2);
      }
      return;
    }
    const prog = (now - s.t0) / 0.9;
    if (prog >= 1) {
      s.t0 = -1;
      s.next = now + 3.5 + Math.random() * 5;
      mat.opacity = 0;
      return;
    }
    mesh.position.set(
      THREE.MathUtils.lerp(s.from.x, s.to.x, prog),
      THREE.MathUtils.lerp(s.from.y, s.to.y, prog),
      -2
    );
    mat.opacity = Math.sin(prog * Math.PI) * 0.9;
  });

  return (
    <mesh ref={ref} position={[0, 20, -2]}>
      <planeGeometry args={[2.6, 0.07]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// 2. Interactive 3D spatial card (with real project thumbnail art) ----------
function SpatialCard({
  node,
  isFocused,
  isHovered,
  onSelect,
  onHover,
}: {
  node: UniverseNode;
  isFocused: boolean;
  isHovered: boolean;
  onSelect: (node: UniverseNode) => void;
  onHover: (node: UniverseNode | null) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const canvasTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 400;
    const ctx = canvas.getContext("2d")!;
    const W = 640;
    const H = 400;
    const imgH = node.project || node.image ? 200 : 0;

    const wrap = (text: string, maxChars: number, maxLines: number) => {
      const words = text.split(/\s+/);
      const lines: string[] = [];
      let line = "";
      for (const word of words) {
        if ((line + " " + word).trim().length > maxChars && line) {
          lines.push(line);
          line = word;
          if (lines.length >= maxLines) break;
        } else {
          line = (line + " " + word).trim();
        }
      }
      if (line && lines.length < maxLines) lines.push(line);
      return lines;
    };

    const draw = (img: HTMLImageElement | null) => {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#1B1712");
      grad.addColorStop(0.55, "#100E0C");
      grad.addColorStop(1, "#0A0908");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      if (img && img.naturalWidth) {
        // cover-fit the project shot into the top band
        const scale = Math.max(W / img.naturalWidth, imgH / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, imgH);
        ctx.clip();
        ctx.drawImage(img, (W - dw) / 2, (imgH - dh) / 2, dw, dh);
        ctx.restore();
        const fade = ctx.createLinearGradient(0, imgH - 70, 0, imgH + 26);
        fade.addColorStop(0, "rgba(16,14,12,0)");
        fade.addColorStop(1, "rgba(16,14,12,1)");
        ctx.fillStyle = fade;
        ctx.fillRect(0, imgH - 70, W, 96);
      } else {
        // satellite art: concentric orbit doodle in the node colour
        ctx.strokeStyle = node.color;
        ctx.globalAlpha = 0.5;
        for (let r = 26; r <= 78; r += 26) {
          ctx.beginPath();
          ctx.arc(W - 92, 96, r, 0, Math.PI * 2);
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(W - 92, 96, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // frame + accent spine
      ctx.strokeStyle = "rgba(243,238,229,0.22)";
      ctx.lineWidth = 2;
      ctx.strokeRect(9, 9, W - 18, H - 18);
      ctx.fillStyle = node.color;
      ctx.fillRect(9, 9, 5, H - 18);

      const textX = 36;
      const tagY = imgH + 42;
      // category tag
      ctx.font = "700 17px monospace";
      const tag = `[ ${node.category.toUpperCase()} ]`;
      const tagW = ctx.measureText(tag).width + 22;
      ctx.fillStyle = node.color;
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      ctx.roundRect(textX, tagY - 22, tagW, 32, 8);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = node.color;
      ctx.fillText(tag, textX + 11, tagY + 1);

      // title
      ctx.fillStyle = CREAM;
      ctx.font = "700 36px Georgia, 'Times New Roman', serif";
      const titleLines = wrap(node.title, 26, 2);
      titleLines.forEach((l, i) => ctx.fillText(l, textX, tagY + 52 + i * 42));

      // subtitle
      ctx.fillStyle = "#B0A89B";
      ctx.font = "18px sans-serif";
      const sub = wrap(node.subtitle, 46, 2);
      sub.forEach((l, i) => ctx.fillText(l, textX, tagY + 108 + i * 25 + (titleLines.length - 1) * 40));

      // footer telemetry
      const footY = H - 36;
      ctx.fillStyle = "rgba(255,77,46,0.85)";
      ctx.fillRect(textX, footY - 16, 34, 3);
      ctx.fillStyle = "#8A8274";
      ctx.font = "15px monospace";
      ctx.fillText(
        `POS ${node.x.toFixed(1)}, ${node.y.toFixed(1)}  ·  VERIFIED`,
        textX,
        footY + 4,
      );
      ctx.fillStyle = node.color;
      ctx.font = "700 17px monospace";
      const idxText = String(node.index).padStart(2, "0");
      const idxW = ctx.measureText(idxText).width;
      ctx.fillText(idxText, W - 36 - idxW, footY + 4);
    };

    draw(null);
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;

    const imgSrc = node.image ?? node.project?.hoverImage;
    if (imgSrc) {
      const im = new window.Image(); // DOM Image (next/image owns the bare name)
      im.onload = () => {
        draw(im);
        tex.needsUpdate = true;
      };
      im.src = imgSrc;
    }
    return tex;
  }, [node]);

  useEffect(() => () => {
    canvasTexture.dispose();
  }, [canvasTexture]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetScale = isFocused ? 1.18 : isHovered ? 0.98 : 0.86;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), delta * 8);
    meshRef.current.position.z = THREE.MathUtils.lerp(
      meshRef.current.position.z,
      isFocused ? 0.7 : isHovered ? 0.25 : node.z,
      delta * 6,
    );
  });

  return (
    <mesh
      ref={meshRef}
      position={[node.x, node.y, node.z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(node);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "";
      }}
    >
      <planeGeometry args={[2.2, 1.38]} />
      <meshBasicMaterial map={canvasTexture} transparent opacity={isFocused ? 1 : isHovered ? 0.92 : 0.62} />
    </mesh>
  );
}

// 3. Pulsing halo ring around the focused world ------------------------------
function FocusRing({ node }: { node: UniverseNode }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.55 + Math.sin(t * 3) * 0.25;
    const s = 1 + Math.sin(t * 3) * 0.03;
    ref.current.scale.set(1.62 * s, 1.06 * s, 1);
    ref.current.rotation.z = Math.sin(t * 0.4) * 0.02;
  });
  return (
    <mesh ref={ref} position={[node.x, node.y, 0.78]}>
      <ringGeometry args={[0.96, 1, 64]} />
      <meshBasicMaterial color={node.color} transparent opacity={0.7} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}

// 4. Inertial camera — drag pan, wheel zoom, focus travel, idle drift --------
function InertialCamera({ focusedNode }: { focusedNode: UniverseNode | null }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 7.5));
  const isDragging = useRef(false);
  const prevPointer = useRef({ x: 0, y: 0 });
  const idleSince = useRef(performance.now());
  const focusedRef = useRef<UniverseNode | null>(focusedNode);
  focusedRef.current = focusedNode;

  useEffect(() => {
    idleSince.current = performance.now();
    // Narrow screens get a wider home framing so edge worlds stay in view.
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const homeZ = aspect < 0.75 ? 11.5 : aspect < 1.15 ? 9.5 : 7.5;
    if (focusedNode) {
      targetPos.current.set(focusedNode.x, focusedNode.y, 4.2);
    } else {
      // Reset View must actually fly home — not just clear the panel.
      targetPos.current.set(0, 0, homeZ);
    }
  }, [focusedNode]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest?.("button, a, [data-no-pan]")) return;
      isDragging.current = true;
      idleSince.current = performance.now();
      prevPointer.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      idleSince.current = performance.now();
      const dx = (e.clientX - prevPointer.current.x) * 0.003;
      const dy = (e.clientY - prevPointer.current.y) * 0.003;
      prevPointer.current = { x: e.clientX, y: e.clientY };
      targetPos.current.x = THREE.MathUtils.clamp(targetPos.current.x - dx * (targetPos.current.z * 0.35), -6.5, 6.5);
      targetPos.current.y = THREE.MathUtils.clamp(targetPos.current.y + dy * (targetPos.current.z * 0.35), -3.8, 3.8);
    };
    const onPointerUp = () => {
      isDragging.current = false;
      idleSince.current = performance.now();
    };
    const onWheel = (e: WheelEvent) => {
      if ((e.target as HTMLElement)?.closest?.("[data-no-pan]")) return;
      idleSince.current = performance.now();
      targetPos.current.z = THREE.MathUtils.clamp(targetPos.current.z + e.deltaY * 0.003, 2.5, 12);
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  useFrame((_, delta) => {
    camera.position.lerp(targetPos.current, delta * 4.5);
    // gentle idle drift so the cosmos breathes when untouched
    if (!focusedRef.current && !isDragging.current && performance.now() - idleSince.current > 3500) {
      const t = performance.now() / 1000;
      camera.position.x += Math.sin(t * 0.4) * 0.06;
      camera.position.y += Math.cos(t * 0.32) * 0.04;
    }
  });

  return null;
}

// 5. The universe shell --------------------------------------------------------
interface UniverseCanvasProps {
  onClose: () => void;
  onOpenProject?: (project: Project) => void;
}

export function UniverseCanvas({ onClose, onOpenProject }: UniverseCanvasProps) {
  const [focusedNode, setFocusedNode] = useState<UniverseNode | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const universeNodes: UniverseNode[] = useMemo(() => {
    const palette = ["#FF4D2E", "#E9C46A", "#F3EEE5", "#FF7A5C", "#C5A059"];
    const featured: UniverseNode[] = getAllProjects().map((proj, idx) => ({
      id: proj.slug,
      index: idx + 1,
      title: proj.title,
      subtitle: proj.description,
      category: proj.type,
      x: 0,
      y: 0,
      z: 0,
      color: palette[idx % palette.length],
      project: proj,
    }));
    const extras: UniverseNode[] = UNIVERSE_REPOS.map((repo, i) => {
      const idx = featured.length + i;
      return {
        id: repo.slug,
        index: idx + 1,
        title: repo.title,
        subtitle: repo.description,
        category: repo.category,
        x: 0,
        y: 0,
        z: 0,
        color: palette[idx % palette.length],
        repoUrl: repo.repoUrl,
        image: repo.image,
      };
    });
    // Compact 4-column grid so all twelve worlds frame beautifully at home.
    const worlds = [...featured, ...extras];
    const COLS = 4;
    const rows = Math.ceil(worlds.length / COLS);
    worlds.forEach((node, i) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      node.index = i + 1;
      node.x = (col - (COLS - 1) / 2) * 2.65;
      node.y = ((rows - 1) / 2 - row) * 1.95;
      node.z = 0;
    });
    const list: UniverseNode[] = [...worlds];

    list.push({
      id: "ai-agents",
      index: list.length + 1,
      title: "AI & Agents",
      subtitle: "LLM apps, APIs & smart automation",
      category: "Focus",
      x: -5.6,
      y: 2.7,
      z: -1.5,
      color: "#FF4D2E",
    });
    list.push({
      id: "creative-3d",
      index: list.length + 1,
      title: "Creative 3D",
      subtitle: "Three.js, WebGL & motion design",
      category: "Creative 3D",
      x: 5.6,
      y: 2.7,
      z: -1.5,
      color: "#E9C46A",
    });
    return list;
  }, []);

  const worldCount = universeNodes.filter((n) => n.id !== "ai-agents" && n.id !== "creative-3d").length;

  const handleSelectNode = useCallback((node: UniverseNode) => {
    setFocusedNode(node);
    soundManager.playFocus(0.4);
  }, []);

  const cycleNode = useCallback(
    (dir: 1 | -1) => {
      const idx = focusedNode ? universeNodes.findIndex((n) => n.id === focusedNode.id) : -1;
      const next = universeNodes[(idx + dir + universeNodes.length) % universeNodes.length];
      handleSelectNode(next);
    },
    [focusedNode, universeNodes, handleSelectNode],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        soundManager.playFocus(0.25);
        onClose();
        return;
      }
      if (e.key === "ArrowRight") cycleNode(1);
      if (e.key === "ArrowLeft") cycleNode(-1);
      if (e.key.toLowerCase() === "r") setFocusedNode(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cycleNode, onClose]);

  const resetView = () => {
    setFocusedNode(null);
    soundManager.playFocus(0.25);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="3D universe"
      className="animate-universe-in fixed inset-0 z-[9995] overflow-hidden bg-[#0B0A09] text-white select-none"
    >
      {/* 3D canvas */}
      <div className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing">
        <Canvas
          camera={{ position: [0, 0, 7.5], fov: 50 }}
          gl={{ alpha: false, antialias: true }}
          onCreated={() => setReady(true)}
          onPointerMissed={() => setFocusedNode(null)}
        >
          <color attach="background" args={["#0B0A09"]} />
          <StarField count={550} />
          <StarField count={220} size={0.1} opacity={0.45} speed={-0.008} color="#FFD9C4" />
          <ConstellationLines nodes={universeNodes} />
          <ShootingStars />
          {universeNodes.map((node) => (
            <SpatialCard
              key={node.id}
              node={node}
              isFocused={focusedNode?.id === node.id}
              isHovered={hoveredId === node.id}
              onSelect={handleSelectNode}
              onHover={(n) => setHoveredId(n?.id ?? null)}
            />
          ))}
          {focusedNode && <FocusRing node={focusedNode} />}
          <InertialCamera focusedNode={focusedNode} />
        </Canvas>
      </div>

      {/* cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 52%, rgba(5,4,3,0.62) 100%), linear-gradient(to bottom, rgba(5,4,3,0.55), transparent 18%, transparent 82%, rgba(5,4,3,0.5))",
        }}
      />

      {/* loading veil */}
      <div
        aria-hidden={ready}
        className="pointer-events-none absolute inset-0 z-30 grid place-items-center bg-[#0B0A09] transition-opacity duration-700"
        style={{ opacity: ready ? 0 : 1 }}
      >
        <div className="flex flex-col items-center gap-4">
          <Sparkles className="h-6 w-6 animate-pulse text-accent" aria-hidden="true" />
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-cream/80">Entering the universe</p>
          <div className="h-px w-56 overflow-hidden bg-white/10">
            <div className="animate-universe-load h-full w-full origin-left bg-accent" />
          </div>
        </div>
      </div>

      {/* header */}
      <div
        data-no-pan
        className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between gap-4 px-5 py-5 md:px-10"
      >
        <div className="pointer-events-auto flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-ink shadow-[0_10px_28px_-8px_rgba(255,77,46,0.8)]">
            <Sparkles className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-bold tracking-[0.14em] text-cream">
              RAO QASIM
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.32em] text-warm-light">
              Spatial Universe — /universe
            </span>
          </span>
        </div>

        <div className="pointer-events-auto hidden items-center gap-2 lg:flex" aria-hidden="true">
          {[
            { icon: Move, label: "Drag to pan" },
            { icon: ZoomIn, label: "Scroll to zoom" },
            { icon: MousePointerClick, label: "Click a world" },
          ].map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cream/75 backdrop-blur-md"
            >
              <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-3 sm:gap-4">
          <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-warm-light md:flex">
            <kbd className="rounded-md border border-white/20 bg-white/5 px-2 py-1 text-cream">ESC</kbd>
            to exit
          </span>
          <button
            type="button"
            onClick={() => {
              soundManager.playFocus(0.3);
              onClose();
            }}
            aria-label="Exit 3D universe"
            data-cursor-label="EXIT"
            className="relative z-50 flex cursor-pointer items-center gap-2 rounded-full bg-accent px-4 py-2.5 font-mono text-xs font-bold tracking-[0.18em] text-ink shadow-[0_12px_35px_-8px_rgba(255,77,46,0.75)] transition-all duration-300 hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-cream sm:px-5"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>EXIT COSMOS</span>
          </button>
        </div>
      </div>

      {/* footer telemetry + node dots */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex items-end justify-between px-5 py-5 md:px-10">
        <p className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-warm-light sm:block">
          {String(worldCount).padStart(2, "0")} worlds · 02 satellites · deep field
        </p>
        <div data-no-pan className="pointer-events-auto mx-auto flex items-center gap-2" role="tablist" aria-label="Universe worlds">
          {universeNodes.map((node) => (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={focusedNode?.id === node.id}
              aria-label={`Focus ${node.title}`}
              title={node.title}
              onClick={() => handleSelectNode(node)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                focusedNode?.id === node.id ? "w-7 bg-accent" : "w-2 bg-cream/35 hover:bg-cream/80"
              }`}
            />
          ))}
        </div>
        <p className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-warm-light lg:block">
          Drag · Scroll · Click · ← → travel
        </p>
      </div>

      {/* focused-world detail panel */}
      {focusedNode && (
        <div
          data-no-pan
          className="animate-universe-panel absolute bottom-16 left-1/2 z-40 w-11/12 max-w-2xl rounded-3xl border border-white/12 bg-[#141210]/90 p-5 shadow-[0_35px_80px_-25px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6 md:bottom-20"
        >
          <button
            type="button"
            onClick={resetView}
            aria-label="Close details and reset view"
            className="absolute right-4 top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/12 text-cream/70 transition-colors hover:border-accent/60 hover:text-accent"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="flex flex-col gap-5 sm:flex-row">
            {focusedNode.project || focusedNode.image ? (
              <div className="relative hidden h-32 w-44 shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:block">
                <Image
                  src={focusedNode.project ? focusedNode.project.hoverImage : focusedNode.image!}
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover"
                />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1" style={{ background: focusedNode.color }} />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="hidden h-32 w-44 shrink-0 place-items-center rounded-2xl border border-white/10 sm:grid"
                style={{ background: `radial-gradient(120% 120% at 30% 20%, ${focusedNode.color}33, transparent 60%)` }}
              >
                <Sparkles className="h-8 w-8" style={{ color: focusedNode.color }} />
              </div>
            )}

            <div className="min-w-0 flex-1 pr-6">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-ink"
                  style={{ background: focusedNode.color }}
                >
                  {focusedNode.category}
                </span>
                <span className="font-mono text-[10px] tracking-[0.24em] text-warm-light">
                  WORLD {String(focusedNode.index).padStart(2, "0")} / {String(universeNodes.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold leading-tight text-cream">{focusedNode.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-light/85">{focusedNode.subtitle}</p>

              {focusedNode.project && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {focusedNode.project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {focusedNode.project && onOpenProject && (
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playFocus(0.35);
                      onClose();
                      onOpenProject(focusedNode.project!);
                    }}
                    className="flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[0_10px_30px_-10px_rgba(255,77,46,0.8)] transition-colors hover:bg-cream"
                  >
                    Open case study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                {!focusedNode.project && focusedNode.repoUrl && (
                  <a
                    href={focusedNode.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playFocus(0.35)}
                    className="flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[0_10px_30px_-10px_rgba(255,77,46,0.8)] transition-colors hover:bg-cream"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    View repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={resetView}
                  className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cream transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset view
                </button>
                <span className="ml-auto flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cycleNode(-1)}
                    aria-label="Previous world"
                    className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/15 text-cream transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleNode(1)}
                    aria-label="Next world"
                    className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/15 text-cream transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
