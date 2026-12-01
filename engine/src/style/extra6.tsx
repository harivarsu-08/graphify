// Extra reusable props v10 (Petrov video): bunker console, alarm beacon, big map screen, red phone, missile, silo, satellite, radar.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3, clamp, lerp } from "./kit";
import { Glow } from "./props";

export const Beacon: React.FC<{ p: V3; t: number; on?: number }> = ({ p, t, on = 1 }) => (
  <group position={p}><Cyl p={[0, 0, 0]} rt={0.28} rb={0.32} h={0.4} color="#2a2a3a" line={2} /><Cyl p={[0, 0.35, 0]} rt={0.24} h={0.35} color={on > 0 ? "#ff2b3b" : "#5a1a1a"} line={2} />
    {on > 0 ? <><Glow p={[0, 0.4, 0.2]} r={1.4} color="rgba(255,30,30,1)" o={(0.4 + 0.5 * Math.abs(Math.sin(t * 6))) * on} /><group rotation={[0, t * 6, 0]} position={[0, 0.4, 0]}><Box p={[0.9, 0, 0]} s={[1.8, 0.05, 0.4]} color="#ff6a6a" line={0} /></group></> : null}</group>
);
/* operator console: desk with small screens; blink buttons */
export const Console: React.FC<{ p: V3; w?: number; t: number; color?: string; screen?: string; rot?: V3 }> = ({ p, w = 3, t, color = "#3a5a5a", screen = "#0a2a1a", rot }) => (
  <group position={p} rotation={rot}>
    <Box p={[0, 0.55, 0]} s={[w, 1.1, 1.2]} color={color} line={3} /><Box p={[0, 1.2, -0.1]} s={[w, 0.3, 1.0]} rot={[-0.4, 0, 0]} color={color} line={2} />
    {Array.from({ length: Math.round(w * 3) }, (_, i) => <Ball key={i} p={[-w / 2 + 0.2 + i * 0.32, 1.28, 0.25]} r={0.06} color={Math.sin(t * 4 + i * 1.7) > 0.2 ? ["#ff3b3b", "#2fe86a", "#ffd23a"][i % 3] : "#2a2a3a"} ink={0.01} />)}
    <Box p={[0, 1.95, -0.45]} s={[w * 0.8, 1.0, 0.2]} color="#1b1b2a" line={2} /><Box p={[0, 1.95, -0.34]} s={[w * 0.72, 0.84, 0.02]} color={screen} line={1} />
  </group>
);
/* big wall map: world map with an arc from the USA to the USSR, n missile dots, flash text */
export const MapScreen: React.FC<{ p: V3; s: [number, number]; t: number; n?: number; flash?: string; red?: number; label?: string }> = ({ p, s, t, n = 0, flash, red = 0, label = "SATELLITE: OKO" }) => (
  <CanvasPlane p={p} s={s} px={[Math.round(s[0] * 110), Math.round(s[1] * 110)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = red > 0 ? `rgb(${Math.round(30 + 60 * red)},10,16)` : "#06141c"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(80,220,240,.18)"; c.lineWidth = 2; for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(W * i / 10, 0); c.lineTo(W * i / 10, H); c.stroke(); c.beginPath(); c.moveTo(0, H * i / 10); c.lineTo(W, H * i / 10); c.stroke(); }
    c.fillStyle = "#1f6a5a"; c.strokeStyle = "#5affd0"; c.lineWidth = 3;
    const blob = (pts: [number, number][]) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x * W, y * H) : c.moveTo(x * W, y * H))); c.closePath(); c.fill(); c.stroke(); };
    blob([[0.04, 0.2], [0.3, 0.16], [0.34, 0.36], [0.26, 0.56], [0.14, 0.5], [0.05, 0.36]]); blob([[0.46, 0.12], [0.95, 0.1], [0.97, 0.32], [0.82, 0.48], [0.6, 0.45], [0.5, 0.3]]);
    const A = [0.2, 0.36], B = [0.68, 0.26];
    for (let k = 0; k < n; k++) { const u = clamp(((t * 0.25) + k * 0.12) % 1), x = lerp(A[0], B[0], u) * W, y = (lerp(A[1], B[1], u) - Math.sin(u * Math.PI) * 0.22) * H;
      c.strokeStyle = "rgba(255,60,60,.6)"; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(A[0] * W, A[1] * H); c.quadraticCurveTo((A[0] + B[0]) / 2 * W, (A[1] - 0.4) * H, B[0] * W, B[1] * H); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#ff3b3b"; c.beginPath(); c.arc(x + k * 6, y + k * 5, 9, 0, 7); c.fill(); }
    c.fillStyle = "#5affd0"; c.font = `800 ${Math.round(H * 0.06)}px Inter, Arial`; c.textAlign = "left"; c.fillText(label, 16, H * 0.08);
    c.fillStyle = n > 0 ? "#ff3b3b" : "#5affd0"; c.font = `900 ${Math.round(H * 0.09)}px Inter, Arial`; c.fillText(`MISSILES: ${n}`, 16, H * 0.95);
    if (flash) { c.fillStyle = "#ff2b3b"; c.fillRect(W * 0.18, H * 0.58, W * 0.64, H * 0.24); c.fillStyle = "#fff"; c.font = `900 ${Math.round(H * 0.18)}px Inter, Arial`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(flash, W / 2, H * 0.71); }
  }} />
);
export const RedPhone: React.FC<{ p: V3; lift?: number; glow?: number; f?: number }> = ({ p, lift = 0, glow = 0, f = 0 }) => (
  <group position={p}><Box p={[0, 0.15, 0]} s={[0.8, 0.3, 0.6]} color="#c0161e" line={3} /><Cyl p={[0, 0.28, 0.12]} rt={0.16} h={0.04} color="#f2f2f2" line={1} rot={[Math.PI / 2 - 0.3, 0, 0]} />
    <group position={[0, 0.42 + lift * 0.9, -0.05]} rotation={[0, 0, Math.sin(f * 2) * 0.05 * glow]}><Box p={[0, 0, 0]} s={[0.95, 0.14, 0.2]} color="#c0161e" line={2} />{[-0.4, 0.4].map((x) => <Box key={x} p={[x, -0.08, 0]} s={[0.22, 0.12, 0.24]} color="#c0161e" line={1} />)}</group>
    {glow > 0 ? <Glow p={[0, 0.4, 0.2]} r={1.2} color="rgba(255,60,60,1)" o={0.5 * glow} /> : null}</group>
);
export const Missile: React.FC<{ p: V3; rot?: V3; s?: number; flame?: number; color?: string }> = ({ p, rot, s = 1, flame = 0, color = "#e8eef2" }) => (
  <group position={p} rotation={rot} scale={s}>
    <Cyl p={[0, 0, 0]} rt={0.3} h={3.0} color={color} line={3} /><mesh position={[0, 1.9, 0]}><coneGeometry args={[0.3, 0.8, 20]} /><meshToonMaterial color="#c0161e" /></mesh>
    <Cyl p={[0, 0.6, 0]} rt={0.31} h={0.2} color="#c0161e" line={1} />
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[Math.sin(i * Math.PI / 2) * 0.38, -1.3, Math.cos(i * Math.PI / 2) * 0.38]} s={[0.06, 0.6, 0.4]} rot={[0, i * Math.PI / 2, 0]} color="#5a6470" line={1} />)}
    {flame > 0 ? <><mesh position={[0, -1.9, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.28, 1.2 * flame, 16]} /><meshBasicMaterial color="#ffb02a" /></mesh><Glow p={[0, -2.0, 0]} r={1.4} color="rgba(255,170,50,1)" o={0.7 * flame} /></> : null}
  </group>
);
export const Satellite: React.FC<{ p: V3; rot?: V3; s?: number }> = ({ p, rot, s = 1 }) => (
  <group position={p} rotation={rot} scale={s}><Box p={[0, 0, 0]} s={[0.9, 0.9, 1.4]} color="#d8b24a" line={3} />
    {[-1, 1].map((k) => <group key={k}><Box p={[k * 1.6, 0, 0]} s={[2.2, 0.05, 0.9]} color="#2f4cb0" line={2} />{[0, 1, 2].map((j) => <Box key={j} p={[k * (0.8 + j * 0.7), 0.03, 0]} s={[0.04, 0.02, 0.9]} color="#a8c0ff" line={0} />)}</group>)}
    <Cyl p={[0, 0, 0.9]} rt={0.25} rb={0.15} h={0.4} color="#5a6470" line={2} rot={[Math.PI / 2, 0, 0]} /><Ball p={[0, 0, 1.15]} r={0.12} color="#5affd0" ink={0.02} /></group>
);
export const Radar: React.FC<{ p: V3; t: number; r?: number; blips?: number; rot?: V3 }> = ({ p, t, r = 1, blips = 0, rot }) => (
  <CanvasPlane p={p} rot={rot} s={[r * 2, r * 2]} px={[240, 240]} draw={(c, W, H) => {
    c.clearRect(0, 0, W, H); c.save(); c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 4, 0, 7); c.clip(); c.fillStyle = "#031a0c"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(60,255,120,.35)"; c.lineWidth = 2; for (let k = 1; k < 4; k++) { c.beginPath(); c.arc(W / 2, H / 2, k * W / 8, 0, 7); c.stroke(); }
    const a = t * 2.4; const g = c.createConicGradient ? c.createConicGradient(a - 0.8, W / 2, H / 2) : null; if (g) { g.addColorStop(0, "rgba(60,255,120,0)"); g.addColorStop(0.12, "rgba(60,255,120,.55)"); g.addColorStop(0.13, "rgba(60,255,120,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    c.strokeStyle = "#3cff78"; c.lineWidth = 3; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 + Math.cos(a) * W / 2, H / 2 + Math.sin(a) * H / 2); c.stroke();
    for (let i = 0; i < blips; i++) { c.fillStyle = "#ff3b3b"; c.beginPath(); c.arc(W * (0.3 + i * 0.1), H * 0.35, 6, 0, 7); c.fill(); }
    c.restore(); c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 4, 0, 7); c.stroke();
  }} />
);
