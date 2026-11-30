"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

export type TokenStatus = "idle" | "checking" | "found" | "miss";

type Props = {
  /** Digits typed so far; empty shows the resting face. */
  digits: string;
  status: TokenStatus;
  /** No auto-spin when the visitor prefers reduced motion. */
  reduced: boolean;
  dpr: number | [number, number];
};

const R = 1.55; // coin radius
const T = 0.3; // coin thickness
const TAU = Math.PI * 2;
const STATUS_COLOR: Record<TokenStatus, string> = {
  idle: "#6d4aff",
  checking: "#6d4aff",
  found: "#18c37a",
  miss: "#ff5a4f",
};

/** The coin's screen: dark face, digits, status colour. Drawn to a canvas. */
function drawFace(c: HTMLCanvasElement, digits: string, status: TokenStatus) {
  const g = c.getContext("2d");
  if (!g) return;
  const s = c.width;
  g.clearRect(0, 0, s, s);
  const bg = g.createRadialGradient(s / 2, s * 0.38, 10, s / 2, s / 2, s / 2);
  bg.addColorStop(0, "#222238");
  bg.addColorStop(1, "#08080d");
  g.fillStyle = bg;
  g.beginPath();
  g.arc(s / 2, s / 2, s / 2, 0, TAU);
  g.fill();

  g.strokeStyle = "rgba(255,255,255,0.16)";
  g.lineWidth = 3;
  g.beginPath();
  g.arc(s / 2, s / 2, s / 2 - 18, 0, TAU);
  g.stroke();

  g.textAlign = "center";
  g.fillStyle = "rgba(255,255,255,0.6)";
  g.font = "600 26px ui-monospace, Menlo, Consolas, monospace";
  g.fillText("Q  U  B  I  T", s / 2, s * 0.25);

  g.fillStyle = status === "found" ? "#3ddc97" : status === "miss" ? "#ff7b72" : "#ffffff";
  g.font = "700 96px ui-monospace, Menlo, Consolas, monospace";
  const shown = (digits || "").padEnd(4, "•").split("").join(" ");
  g.fillText(shown, s / 2, s * 0.6);

  g.fillStyle = "rgba(255,255,255,0.45)";
  g.font = "500 24px ui-monospace, Menlo, Consolas, monospace";
  g.fillText("GUC  ·  EST. 2023", s / 2, s * 0.78);
}

function Coin({ digits, status, reduced }: Omit<Props, "dpr">) {
  const group = useRef<THREE.Group>(null);
  const ringMat = useRef<THREE.MeshStandardMaterial>(null);
  const spin = useRef(0);
  const prev = useRef<TokenStatus>("idle");
  const missAt = useRef(-10);
  const target = useMemo(() => new THREE.Color(STATUS_COLOR.idle), []);

  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);

  useEffect(() => {
    drawFace(tex.image as HTMLCanvasElement, digits, status);
    tex.needsUpdate = true;
  }, [tex, digits, status]);

  // Bevelled disc, turned on a lathe so the rim catches light like real metal.
  const body = useMemo(() => {
    const b = 0.07;
    const pts = [
      [0, -T / 2],
      [R - b, -T / 2],
      [R, -T / 2 + b],
      [R, T / 2 - b],
      [R - b, T / 2],
      [0, T / 2],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 96);
  }, []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    if (status !== prev.current) {
      if (status === "miss") missAt.current = t;
      prev.current = status;
    }

    if (status === "checking") spin.current += dt * 9;
    else if (status === "found" || status === "miss") {
      const home = Math.round(spin.current / TAU) * TAU;
      spin.current += (home - spin.current) * Math.min(1, dt * 5);
    } else if (!reduced) spin.current += dt * 0.55;

    const px = state.pointer.x;
    const py = state.pointer.y;
    g.rotation.y = spin.current + px * 0.28;
    g.rotation.x = -py * 0.2;
    const since = t - missAt.current;
    g.rotation.z = status === "miss" ? Math.sin(since * 42) * 0.09 * Math.exp(-since * 3.2) : 0;
    g.position.y = reduced ? 0 : Math.sin(t * 1.1) * 0.05;

    if (ringMat.current) {
      target.set(STATUS_COLOR[status]);
      ringMat.current.color.lerp(target, Math.min(1, dt * 8));
      ringMat.current.emissive.copy(ringMat.current.color);
    }
  });

  return (
    <group ref={group}>
      {/* coin body, faces along +/- Z */}
      <mesh geometry={body} rotation={[Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial color="#d9dce4" metalness={1} roughness={0.24} clearcoat={0.4} clearcoatRoughness={0.3} />
      </mesh>

      {/* front: the screen */}
      <mesh position={[0, 0, T / 2 + 0.004]}>
        <circleGeometry args={[R * 0.9, 96]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, T / 2 + 0.012]}>
        <torusGeometry args={[R * 0.92, 0.026, 20, 120]} />
        <meshStandardMaterial ref={ringMat} color="#6d4aff" emissive="#6d4aff" emissiveIntensity={0.9} metalness={0.5} roughness={0.3} />
      </mesh>

      {/* back: a Bloch sphere */}
      <group position={[0, 0, -(T / 2 + 0.01)]} rotation={[0, Math.PI, 0]} scale={[1, 1, 0.16]}>
        {[[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]].map((rot, i) => (
          <mesh key={i} rotation={rot as [number, number, number]}>
            <torusGeometry args={[0.7, 0.014, 12, 96]} />
            <meshStandardMaterial color={i === 0 ? "#ffffff" : "#8d7bff"} metalness={0.9} roughness={0.25} />
          </mesh>
        ))}
        <mesh rotation={[0, 0, -Math.PI / 4]} position={[0.25, 0.25, 0]}>
          <cylinderGeometry args={[0.014, 0.014, 0.71, 12]} />
          <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.5, 0.5, 0]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshStandardMaterial color="#6d4aff" emissive="#6d4aff" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </group>
  );
}

export default function Token3D({ digits, status, reduced, dpr }: Props) {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 5.6], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.35} />
      {/* Procedural studio lighting: no HDR download needed. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={5} position={[0, 4, 5]} scale={[9, 3, 1]} />
        <Lightformer form="rect" intensity={3} position={[-5, 1, 3]} scale={[2, 7, 1]} color="#c9c0ff" />
        <Lightformer form="rect" intensity={2.5} position={[5, -1, 2]} scale={[2, 6, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2} position={[0, -3, 4]} scale={4} color="#8d7bff" />
      </Environment>
      <Coin digits={digits} status={status} reduced={reduced} />
    </Canvas>
  );
}
