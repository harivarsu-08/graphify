// Shared bits for the Lustig video (scene wrapper with 4 transitions, looks, helpers).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { clamp, lerp, V3 } from "../style/kit";

export const FPS = 30, LEAD = 6, TAIL = 8, WALK = 3.4;
export type Ctx = { t: number; f: number };
export type Trans = "ghost" | "zoom" | "flash" | "whip";

export const lustig: Look = { skin: "#f4d3b4", body: "#233a6b", outfit: "suit", tie: "#e0b43a", hair: "swept", hairColor: "#2a1b12", shoe: "#14141e" };
export const lustigHat: Look = { ...lustig, hat: "#1d1d28" };
export const poisson: Look = { skin: "#f6d2b0", body: "#6b4a2a", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#1a1410", glasses: true, shoe: "#2a1a12" };
export const crowd: Look[] = [
  { skin: "#fbe3c8", body: "#7a8f3a", outfit: "hoodie", hair: "short", hairColor: "#222", shoe: "#222" }, { skin: "#c98e62", body: "#a8552a", outfit: "shirt", hair: "bob", hairColor: "#1a1010" },
  { skin: "#fbe3c8", body: "#4a6a8a", outfit: "suit", tie: "#1d2f66", hair: "grey" }, { skin: "#8d5a3a", body: "#7c4dff", outfit: "hoodie", hair: "swept", hairColor: "#111", glasses: true },
  { skin: "#f6d6bd", body: "#6a5a4a", outfit: "suit", tie: "#ff3b3b", hair: "short", hairColor: "#3b2a1a" }, { skin: "#e0b48c", body: "#ff7a29", outfit: "shirt", hair: "bob", hairColor: "#5a3420" },
  { skin: "#fbe3c8", body: "#2f8cff", outfit: "blazer", shirt: "#fff", hair: "swept", hairColor: "#c47a2a" }, { skin: "#a86b45", body: "#ff4fa0", outfit: "hoodie", hair: "short", hairColor: "#111", glasses: true },
];

export const Scene: React.FC<{ start: number; end: number; first?: boolean; trans?: Trans; bg: string; children: (c: Ctx) => React.ReactNode }> = ({ start, end, first, trans = "ghost", bg, children }) => {
  const from = Math.round(start * FPS) - (first ? 0 : LEAD), dur = Math.round(end * FPS) - from + TAIL;
  return <Sequence from={from} durationInFrames={dur} layout="none"><Inner from={from} first={first} trans={trans} bg={bg} children={children} /></Sequence>;
};
const Inner: React.FC<{ from: number; first?: boolean; trans: Trans; bg: string; children: (c: Ctx) => React.ReactNode }> = ({ from, first, trans, bg, children }) => {
  const f = useCurrentFrame(), t = (f + from) / FPS;
  const k = first ? 1 : clamp(f / (LEAD + 2)), ke = Easing.out(Easing.cubic)(k);
  const sc = !first && trans === "zoom" ? lerp(1.35, 1, ke) : 1;
  const tx = !first && trans === "whip" ? (1 - ke) * 720 : 0, blur = !first && trans === "whip" ? (1 - ke) * 14 : 0;
  return (
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 220 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
export const yawTo = (cam: V3, p: V3) => Math.atan2(cam[0] - p[0], cam[2] - p[2]);
export const toWorld = (p: V3, loc: V3, cam: V3): V3 => { const y = yawTo(cam, p); return [p[0] + loc[0] * Math.cos(y) + loc[2] * Math.sin(y), p[1] + loc[1], p[2] - loc[0] * Math.sin(y) + loc[2] * Math.cos(y)]; };

/* little reusable dressing */
export const Bunting: React.FC<{ a: V3; b: V3; n?: number; sag?: number; colors?: string[] }> = ({ a, b, n = 9, sag = 0.5, colors = ["#e5233a", "#ffd23a", "#2f6bff", "#fff", "#2fd46a"] }) => (
  <>{Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n; return <Box key={i} p={[lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * sag - 0.15, lerp(a[2], b[2], u)]} s={[0.34, 0.36, 0.04]} rot={[0, 0, Math.PI / 4]} color={colors[i % colors.length]} line={2} />; })}</>
);
export const Awning: React.FC<{ p: V3; w: number; d?: number; c1?: string; c2?: string }> = ({ p, w, d = 3, c1 = "#d8272f", c2 = "#fff7e6" }) => (
  <group position={p} rotation={[0.35, 0, 0]}>{Array.from({ length: Math.round(w / 0.8) }, (_, i) => <Box key={i} p={[-w / 2 + 0.4 + i * 0.8, 0, 0]} s={[0.8, 0.08, d]} color={i % 2 ? c2 : c1} line={2} />)}</group>
);
export const RoundTable: React.FC<{ p: V3; top?: string; r?: number }> = ({ p, top = "#f4eadb", r = 0.95 }) => (
  <group position={p}><Cyl p={[0, 1.1, 0]} rt={r} h={0.1} color={top} line={3} /><Cyl p={[0, 0.55, 0]} rt={0.08} h={1.1} color="#2b3350" line={2} /><Cyl p={[0, 0.04, 0]} rt={0.4} h={0.08} color="#2b3350" line={2} /></group>
);
export const Cup: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}><Cyl p={[0, 0.1, 0]} rt={0.17} rb={0.12} h={0.2} color="#fff" line={2} /><Cyl p={[0, 0.0, 0]} rt={0.24} h={0.03} color="#fff" line={1} /></group>);
export const Tree: React.FC<{ p: V3; s?: number; c?: string }> = ({ p, s = 1, c = "#3fae5a" }) => (<group position={p} scale={s}><Cyl p={[0, 1.0, 0]} rt={0.16} rb={0.22} h={2} color="#6a4426" line={2} /><Ball p={[0, 2.7, 0]} r={1.2} color={c} /><Ball p={[0.6, 2.2, 0.2]} r={0.8} color={c} /></group>);
export const Cloud: React.FC<{ p: V3; s?: number; color?: string }> = ({ p, s = 1, color = "#fff6ee" }) => (<group position={p} scale={s}><Ball p={[0, 0, 0]} r={1.2} color={color} ink={0.03} s={[1.4, 0.8, 0.6]} /><Ball p={[1.2, -0.1, 0]} r={0.9} color={color} ink={0.03} s={[1.3, 0.8, 0.6]} /><Ball p={[-1.2, -0.15, 0]} r={0.8} color={color} ink={0.03} s={[1.3, 0.8, 0.6]} /></group>);
export const Poster: React.FC<{ p: V3; s?: [number, number]; text: string; sub?: string; bg?: string; fg?: string; rot?: V3 }> = ({ p, s = [1.4, 1.9], text, sub, bg = "#f2ead6", fg = "#c0261c", rot }) => (
  <CanvasPlane p={p} rot={rot} s={s} px={[210, Math.round(210 * s[1] / s[0])]} frame="#0b0d1a" draw={(c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = fg; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; text.split("|").forEach((ln, i, a) => c.fillText(ln, W / 2, H * 0.3 + (i - (a.length - 1) / 2) * 50)); if (sub) { c.fillStyle = "#222"; c.font = "800 26px Inter, Arial"; sub.split("|").forEach((ln, i) => c.fillText(ln, W / 2, H * 0.72 + i * 32)); } }} />
);
