// Extra props v12 (Bernhard Short): banknote with highlight rings, magnifier, crate, plane, printing press.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3 } from "./kit";
import { Glow } from "./props";

/* British-style banknote. hl: 1 paper edge, 2 ink (title text), 3 watermark, 4 serial. stamp: big red/green label slammed on top (stampK 0..1). */
export const Note: React.FC<{ p: V3; rot?: V3; w?: number; h?: number; hl?: number; stamp?: string; stampK?: number; stampColor?: string; tint?: string; glow?: number }> = ({ p, rot, w = 2.4, h = 1.3, hl = 0, stamp, stampK = 0, stampColor = "#e5233a", tint = "#cfe8c8", glow = 0 }) => (
  <group position={p} rotation={rot}>
    <CanvasPlane p={[0, 0, 0]} s={[w, h]} px={[Math.round(w * 200), Math.round(h * 200)]} frame={INK} draw={(c, W, H) => {
      c.fillStyle = tint; c.fillRect(0, 0, W, H); c.strokeStyle = "#2f6a4a"; c.lineWidth = 6; c.strokeRect(10, 10, W - 20, H - 20); c.lineWidth = 2; c.strokeRect(20, 20, W - 40, H - 40);
      c.fillStyle = "#2f6a4a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${Math.round(H * 0.1)}px Georgia, serif`; c.fillText("BANK OF ENGLAND", W * 0.5, H * 0.17);
      c.font = `900 ${Math.round(H * 0.13)}px Georgia, serif`; c.fillText("FIVE POUNDS", W * 0.52, H * 0.5);
      c.font = `900 ${Math.round(H * 0.2)}px Georgia, serif`; c.fillText("£5", W * 0.1, H * 0.84); c.fillText("£5", W * 0.9, H * 0.84);
      c.fillStyle = "#e6d9a0"; c.beginPath(); c.arc(W * 0.15, H * 0.5, H * 0.16, 0, 7); c.fill(); c.strokeStyle = "#2f6a4a"; c.lineWidth = 3; c.stroke();
      c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.ellipse(W * 0.84, H * 0.5, W * 0.08, H * 0.18, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(47,106,74,.5)"; c.lineWidth = 2; c.stroke();
      c.fillStyle = "#b0261c"; c.font = `800 ${Math.round(H * 0.11)}px Inter, Arial`; c.fillText("A12 345678", W * 0.5, H * 0.84);
      c.strokeStyle = "#ffd23a"; c.lineWidth = 9;
      if (hl === 1) c.strokeRect(3, 3, W - 6, H - 6);
      if (hl === 2) c.strokeRect(W * 0.26, H * 0.4, W * 0.52, H * 0.2);
      if (hl === 3) { c.beginPath(); c.ellipse(W * 0.84, H * 0.5, W * 0.095, H * 0.205, 0, 0, 7); c.stroke(); }
      if (hl === 4) c.strokeRect(W * 0.3, H * 0.74, W * 0.4, H * 0.19);
      if (stamp && stampK > 0) { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.22); const q = 1.7 - 0.7 * stampK; c.scale(q, q); c.globalAlpha = Math.min(1, stampK * 2); c.strokeStyle = stampColor; c.lineWidth = 12; const tw = Math.min(Math.round(H * 0.34), Math.round(W * 0.78 / (stamp.length * 0.66))); c.font = `900 ${tw}px Inter, Arial`; const m = c.measureText(stamp).width / 2 + 16; c.strokeRect(-m, -tw * 0.62, m * 2, tw * 1.24); c.fillStyle = stampColor; c.fillText(stamp, 0, 4); c.restore(); }
    }} />
    {glow > 0 ? <Glow p={[0, 0, 0.3]} r={w * 1.1} color="rgba(255,235,140,1)" o={0.5 * glow} /> : null}
  </group>
);
export const Mag: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot }) => (
  <group position={p} rotation={rot} scale={s}>
    <mesh><torusGeometry args={[0.5, 0.07, 10, 28]} /><meshToonMaterial color="#8a5a2a" /></mesh>
    <mesh position={[0, 0, -0.01]}><circleGeometry args={[0.5, 24]} /><meshToonMaterial color="#d8f0ff" transparent opacity={0.4} /></mesh>
    <Cyl p={[0.5, -0.5, 0]} rt={0.06} h={0.7} color="#5a3a1a" line={2} rot={[0, 0, 0.78]} />
  </group>
);
export const Crate: React.FC<{ p: V3; s?: number; rot?: V3; label?: string; color?: string }> = ({ p, s = 1, rot, label = "£", color = "#9a6a34" }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0.4, 0]} s={[0.9, 0.8, 0.8]} color={color} line={3} />
    <Box p={[0, 0.4, 0.41]} s={[0.9, 0.12, 0.02]} color="#5a3a1a" line={1} /><Box p={[0, 0.4, 0.41]} s={[0.12, 0.8, 0.02]} color="#5a3a1a" line={1} />
    <CanvasPlane p={[0, 0.42, 0.43]} s={[0.5, 0.36]} px={[100, 72]} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#b0261c"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, W / 2, H / 2 + 3); }} />
  </group>
);
export const Plane: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot }) => (
  <group position={p} rotation={rot} scale={s}>
    <Cyl p={[0, 0, 0]} rt={0.28} h={2.4} color="#4a5a6a" line={3} rot={[0, 0, Math.PI / 2]} />
    <Box p={[0.1, 0, 0]} s={[0.7, 0.06, 2.8]} color="#5a6a7a" line={3} />
    <Box p={[-1.0, 0.25, 0]} s={[0.4, 0.5, 0.06]} color="#5a6a7a" line={2} /><Box p={[-1.0, 0.1, 0]} s={[0.4, 0.06, 1.1]} color="#5a6a7a" line={2} />
    <Cyl p={[1.3, 0, 0]} rt={0.08} h={0.06} color="#ddd" line={1} rot={[0, 0, Math.PI / 2]} />
  </group>
);
export const Press: React.FC<{ p: V3; s?: number; k?: number }> = ({ p, s = 1, k = 0 }) => (
  <group position={p} scale={s}>
    <Box p={[0, 0.5, 0]} s={[2.2, 1.0, 1.2]} color="#3a4a5a" line={3} /><Box p={[0, 1.2, 0]} s={[1.8, 0.4, 1.0]} color="#5a6a7a" line={3} />
    <Cyl p={[0, 1.55, 0]} rt={0.3} h={1.5} color="#8a96a8" line={2} rot={[0, 0, Math.PI / 2]} />
    <Box p={[0, 1.02 + 0.3 * Math.abs(Math.sin(k)), 0.62]} s={[1.0, 0.04, 0.5]} color="#cfe8c8" line={2} />
    <Ball p={[1.3, 0.4, 0.4]} r={0.2} color="#e5233a" ink={0.02} />
  </group>
);
