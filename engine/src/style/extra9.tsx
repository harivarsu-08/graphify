// Extra props v13 (Dam Short): concrete wall (grid, pipes, cracks, leaks), heat block cross-section, thermometer, headline paper.
import React from "react";
import { Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3, clamp } from "./kit";

const CR: [number, number][][] = [
  [[0.5, 0], [0.46, 0.15], [0.54, 0.3], [0.47, 0.5], [0.55, 0.7], [0.5, 0.9], [0.52, 1]],
  [[0.46, 0.15], [0.3, 0.22], [0.22, 0.4]], [[0.54, 0.3], [0.7, 0.38], [0.8, 0.55]], [[0.47, 0.5], [0.35, 0.62], [0.3, 0.8]],
];
export const DamWall: React.FC<{ p: V3; rot?: V3; w?: number; h?: number; grid?: [number, number]; pipes?: number; crack?: number; leak?: number; heat?: number; tint?: string; f?: number }> = ({ p, rot, w = 4, h = 3.6, grid, pipes = 0, crack = 0, leak = 0, heat = 0, tint = "#b7bcc6", f = 0 }) => (
  <CanvasPlane p={p} rot={rot} s={[w, h]} px={[Math.round(w * 110), Math.round(h * 110)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = tint; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(0,0,0,.05)"; for (let i = 0; i < 60; i++) c.fillRect((i * 97) % W, (i * 53) % H, 14, 6);
    if (grid) { c.strokeStyle = "#7a808c"; c.lineWidth = 4; for (let i = 1; i < grid[0]; i++) { c.beginPath(); c.moveTo(W * i / grid[0], 0); c.lineTo(W * i / grid[0], H); c.stroke(); } for (let j = 1; j < grid[1]; j++) { c.beginPath(); c.moveTo(0, H * j / grid[1]); c.lineTo(W, H * j / grid[1]); c.stroke(); } }
    if (pipes > 0) { const rows = grid ? grid[1] : 4; c.strokeStyle = "#2f9be0"; c.lineWidth = 7; c.lineJoin = "round"; for (let r = 0; r < rows; r++) { const k = clamp(pipes * rows - r); if (k <= 0) continue; const y0 = H * (r + 0.3) / rows, y1 = H * (r + 0.7) / rows; c.beginPath(); const N = 10; for (let i = 0; i <= Math.floor(N * k); i++) { const x = 16 + (W - 32) * i / N, y = i % 2 ? y1 : y0; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } }
    if (heat > 0) { c.fillStyle = `rgba(255,70,30,${0.6 * heat})`; c.fillRect(0, 0, W, H); }
    if (crack > 0) { c.strokeStyle = INK; c.lineWidth = 8; c.lineCap = "round"; const tot = CR.length; CR.forEach((pl, i) => { const k = clamp(crack * tot * 0.9 - i * 0.5 * 0.9 * (i ? 1 : 0) - (i ? 0 : 0)); const kk = i === 0 ? clamp(crack * 2) : clamp(crack * 2 - 0.6 - i * 0.2); if (kk <= 0) return; const n = pl.length - 1; c.beginPath(); for (let s = 0; s <= n * kk; s++) { const a = pl[Math.min(s, n)], t2 = s > n * kk - 1 && s > 0 ? (n * kk - (s - 1)) : 1; if (s === 0) c.moveTo(a[0] * W, a[1] * H); else { const b = pl[s - 1]; c.lineTo(b[0] * W + (a[0] - b[0]) * W * Math.min(1, t2), b[1] * H + (a[1] - b[1]) * H * Math.min(1, t2)); } } c.stroke(); void k; }); }
    if (leak > 0) { c.fillStyle = "#3ab0ff"; for (const [x, y] of [[0.46, 0.15], [0.54, 0.3], [0.47, 0.5], [0.55, 0.7]]) { const L = (H - y * H) * leak * 0.9; c.fillRect(x * W - 6, y * H, 12, L); c.beginPath(); c.arc(x * W, y * H + L, 9, 0, 7); c.fill(); } void f; }
  }} />
);
/* square concrete cross-section: hot 0..1 grows a red core inside a cool-blue shell; expand 0..1 grows the core box outward with arrows; crack 0..1 radial cracks */
export const HeatBlock: React.FC<{ p: V3; s?: number; hot?: number; expand?: number; crack?: number; rot?: V3 }> = ({ p, s = 3.4, hot = 0, expand = 0, crack = 0, rot }) => (
  <CanvasPlane p={p} rot={rot} s={[s, s]} px={[Math.round(s * 110), Math.round(s * 110)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#6ab4ee"; c.fillRect(0, 0, W, H); c.strokeStyle = "#2a6aa8"; c.lineWidth = 14; c.strokeRect(7, 7, W - 14, H - 14);
    if (hot > 0) { const g = c.createRadialGradient(W / 2, H / 2, 4, W / 2, H / 2, W * 0.62 * hot); g.addColorStop(0, "#fff1a0"); g.addColorStop(0.35, "#ff9a2a"); g.addColorStop(0.75, "#ff3b2a"); g.addColorStop(1, "rgba(255,59,42,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    if (expand > 0) { const q = W * (0.34 + 0.18 * expand); c.fillStyle = "rgba(255,70,40,.85)"; c.strokeStyle = "#7a1010"; c.lineWidth = 6; c.fillRect(W / 2 - q / 2, H / 2 - q / 2, q, q); c.strokeRect(W / 2 - q / 2, H / 2 - q / 2, q, q);
      c.strokeStyle = "#fff"; c.fillStyle = "#fff"; c.lineWidth = 8; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = q / 2 + 12, b = q / 2 + 12 + 34 * expand; c.beginPath(); c.moveTo(W / 2 + dx * a, H / 2 + dy * a); c.lineTo(W / 2 + dx * b, H / 2 + dy * b); c.stroke(); c.beginPath(); c.arc(W / 2 + dx * b, H / 2 + dy * b, 8, 0, 7); c.fill(); } }
    if (crack > 0) { c.strokeStyle = INK; c.lineWidth = 8; c.lineCap = "round"; c.lineJoin = "round"; const dirs = [0.3, 1.2, 2.2, 3.3, 4.2, 5.3]; dirs.forEach((a, i) => { c.beginPath(); c.moveTo(W / 2, H / 2); const L = W * 0.7 * clamp(crack * 1.4 - i * 0.05); for (let s = 1; s <= 6; s++) { const d = (L * s) / 6, j = (s % 2 ? 1 : -1) * 14; c.lineTo(W / 2 + Math.cos(a) * d + Math.sin(a) * j, H / 2 + Math.sin(a) * d - Math.cos(a) * j); } c.stroke(); }); }
  }} />
);
export const Thermo: React.FC<{ p: V3; level?: number; h?: number }> = ({ p, level = 0, h = 3.4 }) => (
  <group position={p}>
    <Cyl p={[0, h / 2 + 0.3, 0]} rt={0.24} h={h} color="#f4f4f4" line={3} />
    <Ball p={[0, 0.3, 0]} r={0.42} color="#e5233a" ink={0.05} />
    <Cyl p={[0, 0.3 + (h * 0.9 * level) / 2 + 0.05, 0.02]} rt={0.12} h={Math.max(0.05, h * 0.9 * level)} color="#e5233a" line={0} />
    {[0.2, 0.4, 0.6, 0.8].map((k) => <Cyl key={k} p={[0.3, 0.5 + h * 0.9 * k, 0]} rt={0.02} h={0.22} color="#222" line={0} rot={[0, 0, Math.PI / 2]} />)}
  </group>
);
export const Headline: React.FC<{ p: V3; rot?: V3; w?: number; h?: number; head: string; sub?: string }> = ({ p, rot, w = 2.2, h = 2.7, head, sub = "" }) => (
  <CanvasPlane p={p} rot={rot} s={[w, h]} px={[Math.round(w * 150), Math.round(h * 150)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#f2ead6"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 36px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("DAILY NEWS", W / 2, 34); c.fillRect(12, 62, W - 24, 5);
    let fs = 84; c.font = `900 ${fs}px Inter, Arial`; while (c.measureText(head).width > W * 0.9 && fs > 20) { fs -= 4; c.font = `900 ${fs}px Inter, Arial`; } c.fillText(head, W / 2, 130);
    c.fillStyle = "#c0261c"; c.font = "800 26px Inter, Arial"; c.fillText(sub, W / 2, 190);
    c.fillStyle = "#777"; for (let y = 230; y < H - 20; y += 16) c.fillRect(18 + (y % 3) * 4, y, W - 36 - (y % 5) * 16, 6);
    c.fillStyle = "#cfd6e0"; c.fillRect(W * 0.12, H * 0.5, W * 0.76, H * 0.22); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(W * 0.12, H * 0.5, W * 0.76, H * 0.22);
  }} />
);

/* A whole dam in a gorge: rock cliffs both sides, thick concrete wall (textured face), crest, reservoir behind, river below.
   built 0..1 raises the wall; lake shows the reservoir; crack/leak/grid/pipes forward to the face texture. */
import { Box } from "./toon";
export const Dam3D: React.FC<{ p: V3; w?: number; h?: number; built?: number; lake?: boolean; crack?: number; leak?: number; grid?: [number, number]; pipes?: number; tint?: string; s?: number }> = ({ p, w = 4.2, h = 3.4, built = 1, lake = true, crack = 0, leak = 0, grid = [6, 4], pipes = 0, tint = "#b7bcc6", s = 1 }) => {
  const hb = Math.max(0.02, h * built), th = 1.5;
  return (
    <group position={p} scale={s}>
      <Box p={[-w / 2 - 1.3, 2.4, -0.4]} s={[2.6, 4.8, 4.4]} color="#8a6a4a" line={3} /><Box p={[-w / 2 - 1.5, 4.9, -0.6]} s={[2.0, 0.8, 3.6]} color="#6a8a4a" line={2} />
      <Box p={[w / 2 + 1.3, 2.4, -0.4]} s={[2.6, 4.8, 4.4]} color="#8a6a4a" line={3} /><Box p={[w / 2 + 1.5, 4.9, -0.6]} s={[2.0, 0.8, 3.6]} color="#6a8a4a" line={2} />
      {lake ? <><Box p={[0, (h + 1.0) / 2, -th / 2 - 2.8]} s={[w + 0.2, h + 1.0, 5.6]} color="#3a9ae0" line={2} /><Box p={[0, h + 1.02, -th / 2 - 2.8]} s={[w + 0.1, 0.06, 5.5]} color="#8fd0ff" line={0} />{[0.3, 0.6].map((k) => <Box key={k} p={[0, h + 0.1 + k, -th / 2 + 0.02]} s={[w * 0.8, 0.06, 0.04]} color="#8fd0ff" line={0} />)}</> : null}
      <Box p={[0, hb / 2, 0]} s={[w, hb, th]} color={tint} line={3} />
      <Box p={[0, hb + 0.06, 0]} s={[w + 0.1, 0.14, th + 0.1]} color="#8a909c" line={2} />
      <DamWall p={[0, hb / 2, th / 2 + 0.02]} w={w} h={hb} grid={grid} pipes={pipes} crack={crack} leak={leak} tint={tint} />
      {leak > 0 ? <Box p={[0, 0.03, th / 2 + 1.6]} s={[w * 0.9, 0.05, 3.2]} color="#3ab0ff" line={1} /> : <Box p={[0, 0.03, th / 2 + 1.8]} s={[w * 0.5, 0.05, 3.6]} color="#3a9ae0" line={1} />}
    </group>
  );
};
