// Extra reusable props v9 (Salad Oil video): storage tanks with cutaway, dipstick rod, pipes, valve, phone, balloon, bars.
import React from "react";
import * as THREE from "three";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3, clamp } from "./kit";
import { Glow } from "./props";

/* storage tank, base at p. cut=true -> back half shell + front cross-section showing water / oil layers.
   water, oil: fill heights as fraction of H (oil sits on top of water). gleam: shine on the oil surface. */
export const Tank: React.FC<{ p: V3; r?: number; H?: number; cut?: boolean; water?: number; oil?: number; color?: string; band?: string; label?: string; t?: number; ladder?: boolean; blob?: number }> = ({ p, r = 3, H = 7, cut, water = 0, oil = 0.9, color = "#eef2f6", band = "#e5233a", label, t = 0, ladder = true, blob = 0 }) => (
  <group position={p}>
    {!cut ? <Cyl p={[0, H / 2, 0]} rt={r} h={H} color={color} line={4} /> : <>
      <mesh position={[0, H / 2, 0]}><cylinderGeometry args={[r, r, H, 40, 1, true, Math.PI / 2, Math.PI]} /><meshToonMaterial color="#8a96a8" side={THREE.DoubleSide} /></mesh>
      <CanvasPlane p={[0, H / 2, 0.01]} s={[r * 2, H]} px={[Math.round(r * 80), Math.round(H * 80)]} draw={(c, W, Hh) => {
        const wy = Hh * (1 - water), oy = Hh * (1 - water - oil);
        c.fillStyle = "#1c2240"; c.fillRect(0, 0, W, Hh);
        if (water > 0) { const g = c.createLinearGradient(0, wy, 0, Hh); g.addColorStop(0, "#3a7ae8"); g.addColorStop(1, "#1a3aa8"); c.fillStyle = g; c.fillRect(0, wy, W, Hh - wy);
          c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 3; for (let i = 0; i < 14; i++) { const bx = ((i * 97) % W), by = Hh - ((t * 60 + i * 53) % Math.max(1, Hh - wy)); if (by > wy + 6) { c.beginPath(); c.arc(bx, by, 5 + (i % 3) * 3, 0, 7); c.stroke(); } }
          c.fillStyle = "rgba(255,255,255,.9)"; c.font = `900 ${Math.round(W * 0.14)}px Inter, Arial`; c.textAlign = "center"; c.textBaseline = "middle"; if (Hh - wy > W * 0.25) c.fillText("WATER", W / 2, (wy + Hh) / 2); }
        if (oil > 0) { c.fillStyle = "#ffcc22"; c.fillRect(0, oy, W, wy - oy); c.fillStyle = "rgba(255,255,255,.5)"; c.fillRect(0, oy, W, 4); if (wy - oy > 40) { c.fillStyle = "#7a4a00"; c.font = `900 ${Math.round(Math.min(W * 0.12, (wy - oy) * 0.6))}px Inter, Arial`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("OIL", W / 2, (oy + wy) / 2); } }
        if (blob > 0) { c.fillStyle = "#ffcc22"; c.globalAlpha = blob; c.fillRect(0, oy - 60, W, 60); c.globalAlpha = 1; }
        c.strokeStyle = INK; c.lineWidth = 10; c.strokeRect(5, 5, W - 10, Hh - 10);
      }} />
      <Box p={[0, H / 2, 0]} s={[0.12, H, 0.12]} color={INK} line={0} />
    </>}
    {!cut ? <Cyl p={[0, H * 0.78, 0]} rt={r + 0.03} h={0.5} color={band} line={2} /> : null}
    <mesh position={[0, H + 0.4, 0]}><coneGeometry args={[r + 0.1, 0.8, 40, 1, cut]} /><meshToonMaterial color={color} side={THREE.DoubleSide} /></mesh>
    <Cyl p={[0.6, H + 0.75, 0]} rt={0.35} h={0.4} color="#8a96a8" line={2} />
    {Array.from({ length: 14 }, (_, i) => <Cyl key={i} p={[Math.cos(i / 14 * Math.PI * 2) * (r - 0.2), H + 1.1, Math.sin(i / 14 * Math.PI * 2) * (r - 0.2)]} rt={0.03} h={0.8} color="#c9d0d8" line={1} />)}
    {ladder ? <group position={[r + 0.12, 0, 0.6]}>{[-0.3, 0.3].map((z) => <Box key={z} p={[0, H / 2, z]} s={[0.07, H, 0.07]} color="#5a6470" line={1} />)}{Array.from({ length: Math.floor(H / 0.6) }, (_, i) => <Box key={i} p={[0, 0.5 + i * 0.6, 0]} s={[0.05, 0.05, 0.6]} color="#5a6470" line={1} />)}</group> : null}
    {label && !cut ? <CanvasPlane p={[0, H * 0.45, r + 0.02]} s={[r * 1.2, r * 0.5]} px={[300, 125]} draw={(c, W, Hh) => { c.clearRect(0, 0, W, Hh); c.fillStyle = INK; c.font = "900 72px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, W / 2, Hh / 2 + 4); }} /> : null}
  </group>
);
/* dipstick rod: length L, top at p; wet 0..1 = fraction of the lower end coated with oil */
export const Rod: React.FC<{ p: V3; L?: number; wet?: number; rot?: V3 }> = ({ p, L = 4, wet = 0, rot }) => (
  <group position={p} rotation={rot}><Box p={[0, -L / 2, 0]} s={[0.07, L, 0.07]} color="#c9d0d8" line={1} />{wet > 0 ? <Box p={[0, -L + (L * 0.12 * wet) / 2, 0]} s={[0.1, L * 0.12 * wet, 0.1]} color="#ffcc22" line={1} /> : null}<Box p={[0, 0.05, 0]} s={[0.3, 0.08, 0.08]} color="#e5233a" line={1} /></group>
);
export const Pipe: React.FC<{ a: V3; b: V3; r?: number; color?: string }> = ({ a, b, r = 0.22, color = "#8a96a8" }) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  return <Cyl p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} rt={r} h={L} color={color} line={2} rot={[e.x, e.y, e.z]} />;
};
export const Valve: React.FC<{ p: V3; spin?: number; rot?: V3 }> = ({ p, spin = 0, rot }) => (<group position={p} rotation={rot}><mesh rotation={[0, 0, spin]}><torusGeometry args={[0.4, 0.06, 8, 24]} /><meshToonMaterial color="#e5233a" /></mesh>{[0, 1].map((i) => <Box key={i} p={[0, 0, 0]} s={[0.8, 0.06, 0.06]} rot={[0, 0, spin + i * Math.PI / 2]} color="#e5233a" line={1} />)}<Cyl p={[0, 0, -0.2]} rt={0.1} h={0.4} color="#5a6470" line={1} rot={[Math.PI / 2, 0, 0]} /></group>);
export const Barrel: React.FC<{ p: V3; color?: string; label?: string; rot?: V3 }> = ({ p, color = "#2f7a3a", label = "OIL", rot }) => (<group position={p} rotation={rot}><Cyl p={[0, 0.6, 0]} rt={0.45} h={1.2} color={color} line={3} />{[0.25, 0.95].map((y) => <Cyl key={y} p={[0, y, 0]} rt={0.47} h={0.06} color="#1b1b2a" line={1} />)}<CanvasPlane p={[0, 0.6, 0.46]} s={[0.6, 0.3]} px={[120, 60]} draw={(c, W, H) => { c.fillStyle = "#ffcc22"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, W / 2, H / 2 + 2); }} /></group>);
export const Phone: React.FC<{ p: V3; ring?: number; f?: number; color?: string }> = ({ p, ring = 0, f = 0, color = "#1b1b2a" }) => { const j = ring > 0 ? Math.sin(f * 2.4) * 0.06 * ring : 0; return (<group position={[p[0], p[1] + Math.abs(j), p[2]]} rotation={[0, 0, j * 2]}><Box p={[0, 0.12, 0]} s={[0.7, 0.24, 0.5]} color={color} line={2} /><Box p={[0, 0.32 + Math.abs(j) * 2, 0]} s={[0.8, 0.12, 0.2]} color={color} line={2} /><Ball p={[0.15, 0.25, 0.22]} r={0.08} color="#d8d8e0" ink={0.02} />{ring > 0 ? <Glow p={[0, 0.4, 0.2]} r={0.9} color="rgba(255,60,60,1)" o={0.5 * ring} /> : null}</group>); };
export const Balloon: React.FC<{ p: V3; size?: number; label?: string; pop?: number }> = ({ p, size = 1, label = "THE LIE", pop = 0 }) => pop >= 1 ? null : (
  <group position={p} scale={size * (1 + pop * 0.4)}><Ball p={[0, 0, 0]} r={1} s={[1, 1.15, 1]} color="#e5233a" ink={0.05} /><Cyl p={[0, -1.2, 0]} rt={0.12} rb={0.02} h={0.2} color="#c01a2e" line={1} /><CanvasPlane p={[0, 0.05, 1.02]} s={[1.4, 0.45]} px={[280, 90]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, W / 2, H / 2 + 3); }} /><Ball p={[-0.35, 0.45, 0.8]} r={0.15} color="#ff9aa8" ink={0} /></group>
);
export const Bars: React.FC<{ p: V3; w?: number; h?: number; slide?: number }> = ({ p, w = 4, h = 4.4, slide = 1 }) => (
  <group position={p}><Box p={[0, h, 0]} s={[w + 0.4, 0.2, 0.2]} color="#3a3a4a" line={2} /><Box p={[0, 0.05, 0]} s={[w + 0.4, 0.1, 0.2]} color="#3a3a4a" line={2} />
    <group position={[(1 - slide) * -w, 0, 0.1]}>{Array.from({ length: 9 }, (_, i) => <Cyl key={i} p={[-w / 2 + 0.2 + i * (w - 0.4) / 8, h / 2, 0]} rt={0.06} h={h} color="#6a6a7a" line={1} />)}<Box p={[0, h * 0.55, 0]} s={[w, 0.12, 0.12]} color="#5a5a6a" line={1} /></group></group>
);
void clamp;
