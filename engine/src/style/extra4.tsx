// Extra reusable props v7 (Demara video): ship deck, stretcher, surgery, press, scale. Logged in rules/ACTION-LIBRARY.md.
import React from "react";
import * as THREE from "three";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3, lerp, clamp } from "./kit";
import { Glow } from "./props";

/* animated sea surface (canvas waves) at height y */
export const Sea: React.FC<{ y?: number; t: number; color?: string; w?: number; d?: number; z?: number }> = ({ y = -2, t, color = "#2f5f8a", w = 200, d = 160, z = -40 }) => (
  <CanvasPlane p={[0, y, z]} rot={[-Math.PI / 2, 0, 0]} s={[w, d]} px={[1024, 820]} draw={(c, W, H) => {
    c.fillStyle = color; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 3;
    for (let r = 0; r < 40; r++) { const yy = (r / 40) * H, off = (t * 30 + r * 37) % 80; c.beginPath(); for (let x = -80 + off; x < W; x += 80) { c.moveTo(x, yy); c.quadraticCurveTo(x + 20, yy - 6, x + 40, yy); } c.stroke(); }
  }} />
);
export const Buoy: React.FC<{ p: V3; rot?: V3; r?: number }> = ({ p, rot = [0, 0, 0], r = 0.45 }) => (
  <group position={p} rotation={rot}>
    <mesh><torusGeometry args={[r, r * 0.28, 10, 28]} /><meshToonMaterial color="#ff5a3a" /></mesh>
    {[0, 1, 2, 3].map((i) => <mesh key={i} rotation={[0, 0, i * Math.PI / 2 + 0.4]}><torusGeometry args={[r, r * 0.29, 6, 6, 0.4]} /><meshToonMaterial color="#ffffff" /></mesh>)}
    <mesh><torusGeometry args={[r, r * 0.3, 10, 28]} /><meshBasicMaterial color={INK} side={THREE.BackSide} /></mesh>
  </group>
);
/* stretcher along local x; occupant blanket + head with bandage at +x end */
export const Stretcher: React.FC<{ p: V3; rotY?: number; empty?: boolean; blanket?: string }> = ({ p, rotY = 0, empty, blanket = "#5a7a4a" }) => (
  <group position={p} rotation={[0, rotY, 0]}>
    {[-0.34, 0.34].map((z) => <Cyl key={z} p={[0, 0, z]} rt={0.04} h={3.0} color="#8a6a3a" line={2} rot={[0, 0, Math.PI / 2]} />)}
    <Box p={[0, 0.02, 0]} s={[2.2, 0.04, 0.66]} color="#d8d0b0" line={2} />
    {!empty ? <><Box p={[-0.15, 0.17, 0]} s={[1.6, 0.28, 0.6]} color={blanket} line={3} /><Ball p={[0.85, 0.22, 0]} r={0.24} color="#f1d0b0" ink={0.04} /><Box p={[0.85, 0.36, 0]} s={[0.36, 0.1, 0.46]} color="#ffffff" line={2} /><Ball p={[0.92, 0.3, 0.1]} r={0.04} color="#e5233a" ink={0} /></> : null}
  </group>
);
/* open book; flip 0..n pages turning */
export const Book: React.FC<{ p: V3; rot?: V3; s?: number; flip?: number; title?: string; open?: number }> = ({ p, rot, s = 1, flip = 0, title = "SURGERY", open = 1 }) => {
  const page = (k: number) => clamp(flip - k);
  return (<group position={p} rotation={rot} scale={s}>
    <group rotation={[0, 0, 0]}><Box p={[-0.42, 0, 0]} s={[0.84, 0.05, 1.1]} color="#7a1632" line={2} /><Box p={[-0.42, 0.05, 0]} s={[0.8, 0.06, 1.04]} color="#fffaf0" line={1} /></group>
    <group rotation={[0, 0, -(1 - open) * Math.PI]}><Box p={[0.42, 0, 0]} s={[0.84, 0.05, 1.1]} color="#7a1632" line={2} /><Box p={[0.42, 0.05, 0]} s={[0.8, 0.06, 1.04]} color="#fffaf0" line={1} />
      {open < 0.5 ? <CanvasPlane p={[0.42, -0.03, 0]} rot={[Math.PI / 2, 0, 0]} s={[0.8, 1.04]} px={[160, 208]} draw={(c, W, H) => { c.fillStyle = "#7a1632"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 24px Georgia, serif"; c.textAlign = "center"; c.fillText(title, W / 2, H / 2); }} /> : null}</group>
    {open > 0.9 ? <CanvasPlane p={[-0.42, 0.085, 0]} rot={[-Math.PI / 2, 0, 0]} s={[0.76, 1.0]} px={[152, 200]} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.strokeStyle = "#c0261c"; c.lineWidth = 3; c.beginPath(); c.ellipse(W / 2, 64, 34, 44, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(W / 2 - 20, 60); c.lineTo(W / 2 + 20, 70); c.stroke(); c.fillStyle = "#888"; for (let y = 124; y < H - 10; y += 12) c.fillRect(14, y, W - 28, 4); }} /> : null}
    {open > 0.9 ? <CanvasPlane p={[0.42, 0.085, 0]} rot={[-Math.PI / 2, 0, 0]} s={[0.76, 1.0]} px={[152, 200]} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#888"; for (let y = 16; y < H - 10; y += 12) c.fillRect(14, y, W - 28 - (y % 3) * 10, 4); }} /> : null}
    {[0, 1, 2, 3, 4].map((k) => { const a = page(k); return a > 0 && a < 1 ? <group key={k} rotation={[0, 0, a * Math.PI]}><Box p={[0.4, 0.1, 0]} s={[0.78, 0.01, 1.0]} color="#fffaf0" line={1} /></group> : null; })}
  </group>);
};
/* operating table with patient under a sheet */
export const OpTable: React.FC<{ p: V3; rotY?: number }> = ({ p, rotY = 0 }) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <Box p={[0, 1.25, 0]} s={[3.0, 0.2, 1.1]} color="#cfd8e0" line={3} /><Cyl p={[0, 0.6, 0]} rt={0.18} h={1.2} color="#8a96a4" line={2} /><Box p={[0, 0.05, 0]} s={[1.4, 0.1, 0.8]} color="#6a7684" line={2} />
    <Box p={[-0.2, 1.55, 0]} s={[2.2, 0.4, 0.9]} color="#7fc8b0" line={3} /><Ball p={[1.15, 1.55, 0]} r={0.28} color="#f1d0b0" ink={0.04} /><Box p={[1.15, 1.72, 0]} s={[0.4, 0.12, 0.5]} color="#7fc8b0" line={2} />
  </group>
);
export const OpLamp: React.FC<{ p: V3; on?: number }> = ({ p, on = 1 }) => (
  <group position={p}><Cyl p={[0, 1.2, 0]} rt={0.06} h={2.4} color="#8a96a4" line={2} /><Cyl p={[0, 0, 0]} rt={0.6} rb={1.0} h={0.4} color="#e8eef2" line={3} />
    {[-0.45, 0, 0.45].map((x) => <Ball key={x} p={[x, -0.2, 0]} r={0.18} color="#fffbe0" ink={0.02} />)}<Glow p={[0, -0.6, 0]} r={2.4} color="rgba(255,255,230,1)" o={0.7 * on} /></group>
);
/* heart monitor: line canvas; beat at t; flat when ok=false */
export const Monitor2: React.FC<{ p: V3; t: number; bpm?: number; ok?: boolean; rot?: V3 }> = ({ p, t, bpm = 80, ok = true, rot }) => (
  <group position={p} rotation={rot}><Box p={[0, 0, 0]} s={[1.4, 1.0, 0.5]} color="#3a4654" line={3} /><Cyl p={[0, -1.2, 0]} rt={0.05} h={1.4} color="#8a96a4" line={2} />
    <CanvasPlane p={[0, 0.02, 0.26]} s={[1.2, 0.8]} px={[240, 160]} draw={(c, W, H) => { c.fillStyle = "#061410"; c.fillRect(0, 0, W, H); c.strokeStyle = ok ? "#2fe86a" : "#ff3b3b"; c.lineWidth = 4; c.beginPath(); for (let x = 0; x < W; x += 2) { const ph = ((x / W) * 3 + t * bpm / 60) % 1, y = !ok ? H / 2 : ph > 0.45 && ph < 0.5 ? H * 0.15 : ph > 0.5 && ph < 0.55 ? H * 0.8 : H / 2; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.fillStyle = ok ? "#2fe86a" : "#ff3b3b"; c.font = "900 30px Inter, Arial"; c.fillText(ok ? String(bpm) : "--", 8, 32); }} /></group>
);
export const Scalpel: React.FC<{ p: V3; rot?: V3 }> = ({ p, rot }) => (<group position={p} rotation={rot}><Box p={[0, 0, 0]} s={[0.05, 0.36, 0.04]} color="#c9d3e0" line={1} /><Box p={[0, 0.24, 0]} s={[0.03, 0.14, 0.02]} color="#f2f6ff" line={1} /></group>);
export const Mortarboard: React.FC<{ p: V3; rot?: V3; s?: number }> = ({ p, rot, s = 1 }) => (<group position={p} rotation={rot} scale={s}><Cyl p={[0, 0, 0]} rt={0.36} h={0.22} color="#1b1b2a" line={2} /><Box p={[0, 0.13, 0]} s={[0.95, 0.05, 0.95]} rot={[0, 0.785, 0]} color="#1b1b2a" line={2} /><Box p={[0.3, 0.0, 0.2]} s={[0.04, 0.3, 0.04]} color="#ffd23a" line={1} /></group>);
/* balance scale: tip >0 lowers the left pan */
export const Scale: React.FC<{ p: V3; tip: number; left?: string; right?: string }> = ({ p, tip, left = "CONFIDENCE", right = "PROOF" }) => {
  const a = tip * 0.35, L = 2.2;
  const pan = (side: number, label: string, col: string) => { const y = 5.0 - side * Math.sin(a) * L; return <group key={side} position={[side * Math.cos(a) * L, y, 0]}>
    <Cyl p={[0, -0.9, 0]} rt={0.02} h={1.8} color="#8a6a1a" line={1} /><Cyl p={[0, -1.85, 0]} rt={1.0} rb={0.75} h={0.18} color="#d8b24a" line={3} />
    <CanvasPlane p={[0, -1.25, 0.05]} s={[1.9, 0.5]} px={[380, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 54px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, W / 2, H / 2 + 3); }} /></group>; };
  return (<group position={p}>
    <Cyl p={[0, 2.5, 0]} rt={0.18} rb={0.3} h={5.0} color="#d8b24a" line={3} /><Cyl p={[0, 0.1, 0]} rt={1.0} h={0.2} color="#8a6a1a" line={3} /><Ball p={[0, 5.15, 0]} r={0.28} color="#ffd23a" />
    <group position={[0, 5.0, 0]} rotation={[0, 0, -a]}><Box p={[0, 0, 0]} s={[L * 2 + 0.3, 0.16, 0.16]} color="#d8b24a" line={3} /></group>
    {pan(-1, left, "#2f6bff")}{pan(1, right, "#e5233a")}
  </group>);
};
export const Medal: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (<group position={p} scale={s}><Box p={[0, 0.18, 0]} s={[0.16, 0.3, 0.02]} color="#e5233a" line={1} /><Cyl p={[0, -0.05, 0]} rt={0.13} h={0.04} color="#ffd23a" line={2} rot={[Math.PI / 2, 0, 0]} /></group>);
void lerp;
