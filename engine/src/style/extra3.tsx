// Extra reusable props v6 (Cassie Chadwick video). Logged in rules/ACTION-LIBRARY.md.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3, clamp } from "./kit";
import { Glow } from "./props";

/* horse-drawn carriage: body faces +x, step at the door (local x=0,z=+1.05). wheel spin = distance / r */
export const Carriage: React.FC<{ p: V3; rotY?: number; spin?: number; color?: string; horse?: boolean; door?: number }> = ({ p, rotY = 0, spin = 0, color = "#2a1a3a", horse = true, door = 0 }) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <Box p={[0, 1.9, 0]} s={[3.0, 1.9, 2.0]} color={color} line={4} /><Box p={[0, 2.95, 0]} s={[3.3, 0.2, 2.2]} color="#1b1b2a" line={3} />
    <Box p={[-0.8, 2.15, 1.01]} s={[0.9, 0.8, 0.02]} color="#ffe6a0" line={2} /><Glow p={[-0.8, 2.15, 1.2]} r={0.9} color="rgba(255,220,140,1)" o={0.4} />
    <group position={[0.35, 1.0, 1.0]} rotation={[0, door * 1.6, 0]}><Box p={[0.45, 0.85, 0]} s={[0.9, 1.7, 0.08]} color={color} line={3} /><Box p={[0.8, 0.85, 0.06]} s={[0.08, 0.14, 0.06]} color="#d8b24a" line={1} /></group>
    <Box p={[0.8, 0.55, 1.25]} s={[0.9, 0.12, 0.5]} color="#5a3a1a" line={2} />
    <Box p={[0.8, 0.3, 1.05]} s={[0.06, 0.5, 0.06]} color="#2b2b3a" line={1} />
    {[[-1.0, 1.05], [1.0, 1.05], [-1.0, -1.05], [1.0, -1.05]].map(([x, z], i) => (
      <group key={i} position={[x, 0.75, z]} rotation={[0, 0, -spin]}><Cyl p={[0, 0, 0]} rt={0.75} h={0.12} color="#d8b24a" line={3} rot={[Math.PI / 2, 0, 0]} />
        {[0, 1, 2, 3].map((k) => <Box key={k} p={[0, 0, z > 0 ? 0.07 : -0.07]} s={[1.3, 0.07, 0.03]} rot={[0, 0, k * 0.785]} color="#5a3a1a" line={1} />)}</group>
    ))}
    <Box p={[2.0, 1.6, 0]} s={[1.2, 0.12, 1.6]} color="#5a3a1a" line={2} /><Box p={[2.3, 2.1, 0]} s={[0.5, 0.9, 1.2]} color="#3a2a1a" line={2} />
    {horse ? <group position={[4.2, 0, 0]}>
      <Box p={[0, 1.9, 0]} s={[2.2, 1.0, 0.9]} color="#7a4a2a" line={3} /><Box p={[1.25, 2.6, 0]} s={[0.5, 1.2, 0.6]} color="#7a4a2a" line={3} rot={[0, 0, -0.4]} />
      <Box p={[1.65, 3.05, 0]} s={[0.9, 0.45, 0.5]} color="#7a4a2a" line={3} /><Box p={[1.2, 3.1, 0]} s={[0.2, 0.8, 0.12]} color="#2a1a10" line={2} rot={[0, 0, -0.4]} />
      <Ball p={[1.75, 3.15, 0.26]} r={0.06} color={INK} ink={0} /><Box p={[-1.15, 2.0, 0]} s={[0.15, 0.8, 0.15]} color="#2a1a10" line={2} rot={[0, 0, 0.5]} />
      {[[-0.8, 0.3], [0.8, 0.3], [-0.8, -0.3], [0.8, -0.3]].map(([x, z], i) => <Box key={i} p={[x, 0.7, z]} s={[0.2, 1.4, 0.2]} color="#6a3a1a" line={2} />)}
      <Box p={[-1.0, 1.9, 0.5]} s={[3.2, 0.06, 0.06]} color="#2a1a10" line={1} />
    </group> : null}
  </group>
);
/* money bag with $ */
export const MoneyBag: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot }) => (
  <group position={p} scale={s} rotation={rot}><Ball p={[0, 0.42, 0]} r={0.42} s={[1, 1.05, 1]} color="#c9a46a" ink={0.05} /><Cyl p={[0, 0.88, 0]} rt={0.14} rb={0.2} h={0.18} color="#a8844a" line={2} /><Box p={[0, 0.98, 0]} s={[0.32, 0.06, 0.06]} color="#5a3a1a" line={1} />
    <CanvasPlane p={[0, 0.42, 0.43]} s={[0.4, 0.4]} px={[80, 80]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#2f7a3a"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 4); }} /></group>
);
/* framed portrait with a drawn face (bearded tycoon or lady) */
export const Portrait: React.FC<{ p: V3; s?: [number, number]; who: "tycoon" | "lady" | "q"; rot?: V3; label?: string }> = ({ p, s = [1.4, 1.8], who, rot, label }) => (
  <CanvasPlane p={p} rot={rot} s={s} px={[Math.round(s[0] * 120), Math.round(s[1] * 120)]} frame="#d8b24a" draw={(c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, who === "tycoon" ? "#3a2a5a" : "#5a2a4a"); g.addColorStop(1, "#1a1020"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#d8b24a"; c.lineWidth = 10; c.strokeRect(5, 5, W - 10, H - 10);
    const cx = W / 2, cy = H * 0.42, r = W * 0.24; c.lineWidth = 5; c.strokeStyle = INK;
    c.fillStyle = who === "tycoon" ? "#1b1b2a" : "#7a2a8a"; c.beginPath(); c.ellipse(cx, H * 0.86, W * 0.36, H * 0.2, 0, Math.PI, 0); c.fill(); c.stroke();
    if (who === "q") { c.fillStyle = "#fff"; c.font = `900 ${W * 0.6}px Inter, Arial`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", cx, cy); return; }
    c.fillStyle = who === "tycoon" ? "#e8b48a" : "#f4d3b4"; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.stroke();
    if (who === "tycoon") { c.fillStyle = "#dcdce6"; c.beginPath(); c.ellipse(cx, cy + r * 0.45, r * 0.8, r * 0.62, 0, 0, Math.PI); c.fill(); c.stroke(); c.fillStyle = "#c8c8d4"; c.beginPath(); c.arc(cx, cy - r * 0.15, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(cx + r * 0.7, cy - r * 0.45); c.lineTo(cx - r * 0.7, cy - r * 0.45); c.closePath(); c.fill(); c.stroke(); }
    else { c.fillStyle = "#5a3420"; c.beginPath(); c.arc(cx, cy - r * 0.25, r * 1.08, Math.PI, 0); c.fill(); c.stroke(); c.fillStyle = "#e5233a"; c.beginPath(); c.arc(cx, cy + r * 0.45, r * 0.16, 0, Math.PI); c.fill(); }
    c.fillStyle = INK; c.beginPath(); c.arc(cx - r * 0.38, cy - r * 0.05, r * 0.12, 0, 7); c.arc(cx + r * 0.38, cy - r * 0.05, r * 0.12, 0, 7); c.fill();
    if (label) { c.fillStyle = "#d8b24a"; c.fillRect(W * 0.18, H - 44, W * 0.64, 30); c.fillStyle = INK; c.font = `900 ${Math.round(W * 0.09)}px Inter, Arial`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, cx, H - 28); }
  }} />
);
/* house of cards made of promissory notes; wob = wobble amplitude, fall 0..1 collapses it */
export const CardTower: React.FC<{ p: V3; t: number; wob?: number; fall?: number; s?: number }> = ({ p, t, wob = 0, fall = 0, s = 1 }) => {
  const rows = 4, cards: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) { const n = rows - r; for (let i = 0; i < n; i++) { for (const side of [-1, 1]) {
    const x = (i - (n - 1) / 2) * 0.7 + side * 0.17, y = 0.42 + r * 0.78, k = r * 10 + i * 2 + (side > 0 ? 1 : 0);
    const f = clamp(fall * 1.6 - (rows - r) * 0.12), dx = Math.sin(k * 2.1) * 1.6 * f, dy = -y * f + 0.04, spinZ = side * 0.35 + f * (Math.sin(k) * 2.2) + Math.sin(t * 9 + k) * 0.03 * wob;
    cards.push(<group key={k} position={[x + dx, y + dy, Math.cos(k * 1.3) * 0.9 * f]} rotation={[f * 1.2 * Math.sin(k), 0, spinZ]}><Box p={[0, 0, 0]} s={[0.5, 0.82, 0.02]} color="#f3ead2" line={2} /><Box p={[0, 0.2, 0.012]} s={[0.36, 0.08, 0.005]} color="#2f7a3a" line={0} /></group>);
  } } }
  return <group position={p} scale={s}>{cards}</group>;
};
/* golden pipe organ (pipes light up with k 0..1) */
export const Organ: React.FC<{ p: V3; k?: number; f?: number }> = ({ p, k = 0, f = 0 }) => (
  <group position={p}>
    <Box p={[0, 0.8, 0]} s={[4.4, 1.6, 1.4]} color="#7a4a1a" line={4} /><Box p={[0, 1.62, 0.55]} s={[3.4, 0.08, 0.5]} color="#f6f0e0" line={2} />
    {Array.from({ length: 11 }, (_, i) => { const x = -2.0 + i * 0.4, h = 2.4 + (5 - Math.abs(i - 5)) * 0.55; return <Cyl key={i} p={[x, 1.6 + h / 2, -0.3]} rt={0.16} h={h} color={k > (i % 6) / 6 ? "#ffd23a" : "#c99a1a"} line={2} />; })}
    <Glow p={[0, 4, 0]} r={4} color="rgba(255,215,90,1)" o={0.5 * k + 0.1 * Math.sin(f * 0.3) * k} />
  </group>
);
/* white thought cloud */
export const ThoughtCloud: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>{[[0, 0, 1.3], [1.3, -0.2, 1.0], [-1.3, -0.2, 1.0], [0.7, 0.8, 0.9], [-0.7, 0.8, 0.9]].map(([x, y, r], i) => <Ball key={i} p={[x, y, -0.4]} r={r} color="#fffaf0" ink={0.06} s={[1, 0.85, 0.35]} />)}
    <Ball p={[-1.4, -1.5, -0.4]} r={0.3} color="#fffaf0" ink={0.04} /><Ball p={[-1.8, -2.1, -0.4]} r={0.18} color="#fffaf0" ink={0.04} /></group>
);
export const Sparkle: React.FC<{ p: V3; f: number; i?: number; o?: number }> = ({ p, f, i = 0, o = 1 }) => { const k = 0.5 + 0.5 * Math.sin(f * 0.5 + i * 1.7); return <Glow p={p} r={0.25 + 0.35 * k} color="rgba(220,245,255,1)" o={o * k} />; };
