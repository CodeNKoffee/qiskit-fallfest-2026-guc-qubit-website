"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { TokenStatus } from "./Token3D";

const Token3D = dynamic(() => import("./Token3D"), { ssr: false });

type Props = { digits?: string; status?: TokenStatus; className?: string };

/**
 * The 3D token, with a flat CSS stand-in for browsers without WebGL. The
 * digits and result are always present as real text elsewhere on the page,
 * so this is decoration: hidden from assistive tech.
 */
export default function TokenCanvas({ digits = "", status = "idle", className = "" }: Props) {
  const [mode, setMode] = useState<"pending" | "3d" | "flat">("pending");
  const [reduced, setReduced] = useState(false);
  const [dpr, setDpr] = useState<number | [number, number]>([1, 1.75]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const probe = document.createElement("canvas");
    const ok = !!(probe.getContext("webgl2") ?? probe.getContext("webgl"));
    const weak = window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 900;
    if (weak) setDpr(1);
    setMode(ok ? "3d" : "flat");
  }, []);

  const color = status === "found" ? "#18c37a" : status === "miss" ? "#ff5a4f" : "#6d4aff";

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      {mode === "3d" && <Token3D digits={digits} status={status} reduced={reduced} dpr={dpr} />}
      {mode !== "3d" && (
        <div className="flex h-full w-full items-center justify-center">
          <div
            className="flex aspect-square w-[62%] max-w-[18rem] flex-col items-center justify-center rounded-full text-white"
            style={{
              background: "radial-gradient(circle at 50% 35%, #26263e, #08080d)",
              boxShadow: `0 0 0 6px #d9dce4, 0 0 0 10px ${color}, 0 30px 60px -20px rgb(0 0 0 / 0.5)`,
            }}
          >
            <span className="font-mono text-[0.6rem] tracking-[0.4em] opacity-60">QUBIT</span>
            <span className="mt-2 font-mono text-3xl font-bold tracking-[0.2em]">
              {(digits || "").padEnd(4, "•")}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
