// Extra reusable props v11 (forger Short): painting (progressive reveal, FAKE stamp, plaque), easel, gavel, hourglass, trail map, text slabs.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3, clamp, lerp } from "./kit";
import { Glow } from "./props";

/* framed Dutch-interior painting. progress 0..1 reveals it top->bottom with a brush-tip glow; fake 0..1 slams a red FAKE stamp; plaque text below. */
export const Painting: React.FC<{ p: V3; rot?: V3; w?: number; h?: number; progress?: number; fake?: number; plaque?: string; glow?: number; frame?: string }> = ({ p, rot, w = 1.6, h = 2.0, progress = 1, fake = 0, plaque, glow = 0, frame = "#d8b24a" }) => (
  <group position={p} rotation={rot}>
    <Box p={[0, 0, -0.04]} s={[w + 0.3, h + 0.3, 0.1]} color={frame} line={3} />
    <CanvasPlane p={[0, 0, 0.02]} s={[w, h]} px={[Math.round(w * 160), Math.round(h * 160)]} draw={(c, W, H) => {
      c.fillStyle = "#e8dcc0"; c.fillRect(0, 0, W, H);
      const vis = H * clamp(progress); c.save(); c.beginPath(); c.rect(0, 0, W, vis); c.clip();
      c.fillStyle = "#c9ab6a"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#f6edc8"; c.fillRect(W * 0.06, H * 0.08, W * 0.3, H * 0.5); c.strokeStyle = "#6a4a1a"; c.lineWidth = 5; c.strokeRect(W * 0.06, H * 0.08, W * 0.3, H * 0.5); c.beginPath(); c.moveTo(W * 0.21, H * 0.08); c.lineTo(W * 0.21, H * 0.58); c.moveTo(W * 0.06, H * 0.33); c.lineTo(W * 0.36, H * 0.33); c.stroke();
      c.fillStyle = "#a8281c"; c.fillRect(W * 0.05, H * 0.68, W * 0.9, H * 0.14); c.fillStyle = "#6a4a1a"; c.fillRect(W * 0.05, H * 0.8, W * 0.9, H * 0.2);
      c.fillStyle = "#2f5fb8"; c.beginPath(); c.ellipse(W * 0.6, H * 0.6, W * 0.2, H * 0.2, 0, 0, 7); c.fill();
      c.fillStyle = "#f2c230"; c.beginPath(); c.ellipse(W * 0.6, H * 0.5, W * 0.14, H * 0.09, 0, 0, 7); c.fill();
      c.fillStyle = "#f1d0b0"; c.beginPath(); c.arc(W * 0.6, H * 0.32, W * 0.11, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
      c.fillStyle = "#f2f2f2"; c.beginPath(); c.arc(W * 0.6, H * 0.25, W * 0.1, Math.PI, 0); c.fill();
      c.fillStyle = INK; c.beginPath(); c.arc(W * 0.56, H * 0.33, 4, 0, 7); c.arc(W * 0.64, H * 0.33, 4, 0, 7); c.fill();
      c.restore();
      if (progress > 0 && progress < 1) { c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 6; c.beginPath(); c.moveTo(0, vis); c.lineTo(W, vis); c.stroke(); }
      if (fake > 0) { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.35); const q = 1.7 - 0.7 * fake; c.scale(q, q); c.globalAlpha = Math.min(1, fake * 2); c.strokeStyle = "#e5233a"; c.lineWidth = 12; c.strokeRect(-W * 0.4, -H * 0.12, W * 0.8, H * 0.24); c.fillStyle = "#e5233a"; c.font = `900 ${Math.round(W * 0.3)}px Inter, Arial`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("FAKE", 0, 4); c.restore(); }
    }} />
    {plaque ? <CanvasPlane p={[0, -h / 2 - 0.42, 0.04]} s={[w * 0.85, 0.34]} px={[300, 64]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#d8b24a"; c.fillRect(0, 0, W, H); c.fillStyle = INK; let fs = 40; c.font = `900 ${fs}px Georgia, serif`; while (c.measureText(plaque).width > W - 24 && fs > 12) { fs -= 2; c.font = `900 ${fs}px Georgia, serif`; } c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(plaque, W / 2, H / 2 + 2); }} /> : null}
    {glow > 0 ? <Glow p={[0, 0, 0.3]} r={w * 1.5} color="rgba(255,225,120,1)" o={0.55 * glow} /> : null}
  </group>
);
export const Easel: React.FC<{ p: V3; h?: number }> = ({ p, h = 3.4 }) => (
  <group position={p}>
    {[[-0.9, -0.3], [0.9, -0.3], [0, 0.5]].map(([x, z], i) => <Cyl key={i} p={[x * 0.5, h / 2, z * 0.5]} rt={0.05} h={h} color="#8a5a2a" line={2} rot={[z * 0.18, 0, -x * 0.12]} />)}
    <Box p={[0, h * 0.34, 0.12]} s={[1.9, 0.08, 0.12]} color="#8a5a2a" line={2} />
  </group>
);
export const Gavel: React.FC<{ p: V3; hit?: number; s?: number }> = ({ p, hit = 0, s = 1 }) => (
  <group position={p} scale={s}><Cyl p={[0, 0.04, 0]} rt={0.4} h={0.08} color="#5a3a1a" line={2} /><group position={[-0.5, 0.2, 0]} rotation={[0, 0, -0.9 + hit * 0.9]}><Cyl p={[0.5, 0, 0]} rt={0.05} h={1.0} color="#8a5a2a" line={2} rot={[0, 0, Math.PI / 2]} /><Box p={[1.05, 0, 0]} s={[0.26, 0.4, 0.3]} color="#6a3a1a" line={2} /></group></group>
);
export const Hourglass: React.FC<{ p: V3; s?: number; sand?: number; f?: number }> = ({ p, s = 1, sand = 0.5, f = 0 }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0, 0]} rt={0.7} h={0.14} color="#8a5a2a" line={3} /><Cyl p={[0, 2.4, 0]} rt={0.7} h={0.14} color="#8a5a2a" line={3} />
    <mesh position={[0, 0.85, 0]}><cylinderGeometry args={[0.04, 0.55, 1.5, 24]} /><meshToonMaterial color="#cfe8f0" transparent opacity={0.55} /></mesh>
    <mesh position={[0, 1.55, 0]}><cylinderGeometry args={[0.55, 0.04, 1.5, 24]} /><meshToonMaterial color="#cfe8f0" transparent opacity={0.55} /></mesh>
    <mesh position={[0, 0.3 + 0.3 * (1 - sand), 0]}><coneGeometry args={[0.46 * (1 - sand * 0.6), 0.6 * (1 - sand * 0.3), 20]} /><meshToonMaterial color="#f2c230" /></mesh>
    <Box p={[0, 1.2, 0]} s={[0.05, 0.6 + Math.sin(f) * 0.0, 0.05]} color="#f2c230" line={0} />
    <mesh position={[0, 1.78 + 0.35 * (1 - sand), 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.46 * sand + 0.05, 0.5 * sand + 0.05, 20]} /><meshToonMaterial color="#f2c230" /></mesh>
    {[-0.55, 0.55].map((x) => <Cyl key={x} p={[x, 1.2, 0]} rt={0.05} h={2.4} color="#8a5a2a" line={2} />)}
  </group>
);
/* stylised map plane for the investigation trail (lon/lat free): two blobs + dashed trail drawn by progress */
export const TrailMap: React.FC<{ p: V3; rot?: V3; s?: [number, number]; progress?: number; pin?: number; labelA?: string; labelB?: string }> = ({ p, rot, s = [6, 4], progress = 0, pin = 0, labelA = "GERMANY", labelB = "NETHERLANDS" }) => (
  <CanvasPlane p={p} rot={rot} s={s} px={[Math.round(s[0] * 110), Math.round(s[1] * 110)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#d8c9a0"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(90,60,20,.18)"; c.lineWidth = 2; for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo(W * i / 12, 0); c.lineTo(W * i / 12, H); c.stroke(); c.beginPath(); c.moveTo(0, H * i / 8); c.lineTo(W, H * i / 8); c.stroke(); }
    const blob = (pts: [number, number][], col: string) => { c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x * W, y * H) : c.moveTo(x * W, y * H))); c.closePath(); c.fill(); c.stroke(); };
    blob([[0.5, 0.15], [0.9, 0.2], [0.92, 0.7], [0.55, 0.85], [0.45, 0.45]], "#9ab08a"); blob([[0.08, 0.2], [0.34, 0.16], [0.36, 0.5], [0.12, 0.56]], "#e8a070");
    c.fillStyle = INK; c.font = `900 ${Math.round(H * 0.07)}px Inter, Arial`; c.textAlign = "center"; c.fillText(labelA, W * 0.72, H * 0.52); c.fillText(labelB, W * 0.22, H * 0.4);
    const A = [0.72, 0.6], B = [0.22, 0.34]; c.strokeStyle = "#e5233a"; c.lineWidth = 8; c.setLineDash([22, 16]); c.beginPath(); c.moveTo(A[0] * W, A[1] * H); const N = 30; for (let i = 1; i <= Math.floor(N * progress); i++) { const u = i / N; c.lineTo(lerp(A[0], B[0], u) * W, (lerp(A[1], B[1], u) - Math.sin(u * Math.PI) * 0.18) * H); } c.stroke(); c.setLineDash([]);
    c.fillStyle = "#2f6bd0"; c.beginPath(); c.arc(A[0] * W, A[1] * H, 14, 0, 7); c.fill(); c.stroke();
    if (pin > 0) { c.save(); c.translate(B[0] * W, B[1] * H); c.scale(pin, pin); c.fillStyle = "#e5233a"; c.beginPath(); c.arc(0, -26, 22, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-10, -10); c.lineTo(0, 14); c.lineTo(10, -10); c.fill(); c.restore(); }
  }} />
);
export const Slab: React.FC<{ p: V3; s?: [number, number]; text: string; bg?: string; fg?: string; rot?: V3; size?: number }> = ({ p, s = [3, 0.8], text, bg = "#e5233a", fg = "#ffffff", rot, size = 60 }) => (
  <CanvasPlane p={p} rot={rot} s={s} px={[Math.round(s[0] * 120), Math.round(s[1] * 120)]} frame={INK} draw={(c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = fg; let fs = size; c.font = `900 ${fs}px Inter, Arial`; const lines = text.split("|"); while (fs > 12 && Math.max(...lines.map((l) => c.measureText(l).width)) > W * 0.92) { fs -= 2; c.font = `900 ${fs}px Inter, Arial`; } c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((ln, i, a) => c.fillText(ln, W / 2, H / 2 + (i - (a.length - 1) / 2) * fs * 1.05 + 3)); }} />
);
export const Candle: React.FC<{ p: V3; flame?: number; f?: number }> = ({ p, flame = 1, f = 0 }) => (
  <group position={p}><Cyl p={[0, 0.3, 0]} rt={0.12} h={0.6} color="#f6f0e0" line={2} />{flame > 0 ? <><Ball p={[0, 0.75 + Math.sin(f * 0.8) * 0.02, 0]} r={0.1 * flame} color="#ffb02a" ink={0.02} s={[0.8, 1.4, 0.8]} /><Glow p={[0, 0.8, 0.1]} r={1.6} color="rgba(255,190,80,1)" o={0.55 * flame} /></> : null}</group>
);
