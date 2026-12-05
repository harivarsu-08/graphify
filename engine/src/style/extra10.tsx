// Extra props v14 (Dam v2): detailed dam in a canyon, dam cross-section (heat/stress/pipes), speech bubbles, big numbers, calendar, tall thermometer.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3, clamp } from "./kit";
import { Glow } from "./props";
import { DamWall } from "./extra9";

export const Bubble: React.FC<{ p: V3; w?: number; h?: number; text: string; tail?: "l" | "r"; bg?: string }> = ({ p, w = 2.2, h = 0.9, text, tail = "l", bg = "#ffffff" }) => (
  <CanvasPlane p={p} s={[w, h]} px={[Math.round(w * 140), Math.round(h * 140)]} draw={(c, W, H) => {
    const r = 26, bh = H * 0.78; c.fillStyle = bg; c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(r, 4); c.arcTo(W - 4, 4, W - 4, bh, r); c.arcTo(W - 4, bh, 4, bh, r); c.arcTo(4, bh, 4, 4, r); c.arcTo(4, 4, W - 4, 4, r); c.closePath(); c.fill(); c.stroke();
    const tx = tail === "l" ? W * 0.22 : W * 0.78; c.beginPath(); c.moveTo(tx - 16, bh - 2); c.lineTo(tx + (tail === "l" ? -10 : 10), H - 4); c.lineTo(tx + 16, bh - 2); c.fillStyle = bg; c.fill(); c.stroke(); c.fillRect(tx - 14, bh - 8, 28, 12);
    let fs = 54; c.font = `900 ${fs}px Inter, Arial`; while (c.measureText(text).width > W * 0.88 && fs > 16) { fs -= 2; c.font = `900 ${fs}px Inter, Arial`; } c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, W / 2, bh / 2 + 4);
  }} />
);
export const BigNum: React.FC<{ p: V3; w?: number; h?: number; text: string; color?: string; rot?: V3 }> = ({ p, w = 3.6, h = 1.5, text, color = "#ff9a2a", rot }) => (
  <CanvasPlane p={p} rot={rot} s={[w, h]} px={[Math.round(w * 140), Math.round(h * 140)]} draw={(c, W, H) => {
    let fs = 220; c.font = `900 ${fs}px Inter, Arial`; while (c.measureText(text).width > W * 0.94 && fs > 20) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
    c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = fs * 0.16; c.strokeStyle = INK; c.strokeText(text, W / 2, H / 2 + 6); c.fillStyle = color; c.fillText(text, W / 2, H / 2 + 6);
  }} />
);
export const CalFlip: React.FC<{ p: V3; day: number; label?: string; s?: number }> = ({ p, day, label = "DAY", s = 1 }) => (
  <CanvasPlane p={p} s={[1.5 * s, 1.7 * s]} px={[210, 240]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, 62); c.fillStyle = "#fff"; c.font = "900 40px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, W / 2, 34);
    c.fillStyle = INK; c.font = "900 130px Inter, Arial"; c.fillText(String(day), W / 2, 150); c.fillStyle = "#888"; c.beginPath(); c.arc(40, 70, 7, 0, 7); c.arc(W - 40, 70, 7, 0, 7); c.fill();
  }} />
);
/* tall thermometer with scale and live readout. level 0..1 maps to t0..t1 degrees C */
export const ThermoBig: React.FC<{ p: V3; level: number; t0?: number; t1?: number; h?: number }> = ({ p, level, t0 = 20, t1 = 80, h = 3.6 }) => (
  <CanvasPlane p={p} s={[1.5, h]} px={[210, Math.round(h * 140)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#f4f7fb"; c.fillRect(0, 0, W, H); const tx = W * 0.42, top = 78, bot = H - 70;
    c.fillStyle = "#e0e6ee"; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(tx - 20, top, 40, bot - top, 20); c.fill(); c.stroke();
    const y = bot - (bot - top - 16) * clamp(level); c.fillStyle = "#e5233a"; c.fillRect(tx - 11, y, 22, bot - y + 10); c.beginPath(); c.arc(tx, bot + 8, 34, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = INK; c.font = "800 22px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle"; for (let i = 0; i <= 5; i++) { const yy = bot - (bot - top - 16) * i / 5; c.beginPath(); c.moveTo(tx + 24, yy); c.lineTo(tx + 42, yy); c.stroke(); c.fillText(String(Math.round(t0 + (t1 - t0) * i / 5)), tx + 46, yy); }
    c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.fillStyle = "#e5233a"; c.fillText(`${Math.round(t0 + (t1 - t0) * clamp(level))}°C`, W / 2, 40);
  }} />
);
/* dam cross-section (profile): lake upstream on the left, ground below. hot grows the core, trap draws blocked arrows, expand grows the core box, crack radial cracks, pipes serpentine cooling pipes. */
export const DamSection: React.FC<{ p: V3; w?: number; h?: number; hot?: number; trap?: number; expand?: number; crack?: number; pipes?: number; coreTxt?: string; surfTxt?: string }> = ({ p, w = 4.2, h = 3.7, hot = 0, trap = 0, expand = 0, crack = 0, pipes = 0, coreTxt, surfTxt }) => (
  <CanvasPlane p={p} s={[w, h]} px={[Math.round(w * 110), Math.round(h * 110)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#cfeaff"; c.fillRect(0, 0, W, H); c.fillStyle = "#3a9ae0"; c.fillRect(0, H * 0.14, W * 0.4, H * 0.7); c.fillStyle = "#8a6a4a"; c.fillRect(0, H * 0.84, W, H * 0.16);
    const poly = [[W * 0.4, H * 0.84], [W * 0.5, H * 0.1], [W * 0.68, H * 0.1], [W * 0.88, H * 0.84]];
    const path = () => { c.beginPath(); poly.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
    c.save(); path(); c.clip(); c.fillStyle = "#6ab4ee"; c.fillRect(0, 0, W, H);
    if (hot > 0) { const g = c.createRadialGradient(W * 0.64, H * 0.55, 4, W * 0.64, H * 0.55, W * 0.4 * hot); g.addColorStop(0, "#fff1a0"); g.addColorStop(0.35, "#ff9a2a"); g.addColorStop(0.75, "#ff3b2a"); g.addColorStop(1, "rgba(255,59,42,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    if (expand > 0) { const q = W * (0.16 + 0.07 * expand); c.fillStyle = "rgba(255,70,40,.85)"; c.strokeStyle = "#7a1010"; c.lineWidth = 5; c.fillRect(W * 0.64 - q / 2, H * 0.55 - q / 2, q, q); c.strokeRect(W * 0.64 - q / 2, H * 0.55 - q / 2, q, q); }
    if (crack > 0) { c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = "round"; c.lineJoin = "round"; [0.2, 1.1, 2.1, 3.2, 4.3, 5.4].forEach((a, i) => { c.beginPath(); c.moveTo(W * 0.64, H * 0.55); const L = W * 0.4 * clamp(crack * 1.4 - i * 0.05); for (let s = 1; s <= 6; s++) { const d = (L * s) / 6, j = (s % 2 ? 1 : -1) * 10; c.lineTo(W * 0.64 + Math.cos(a) * d + Math.sin(a) * j, H * 0.55 + Math.sin(a) * d - Math.cos(a) * j); } c.stroke(); }); }
    if (pipes > 0) { c.strokeStyle = "#1f7ad0"; c.lineWidth = 6; c.lineJoin = "round"; const rows = 7; for (let r = 0; r < rows; r++) { const k = clamp(pipes * rows - r); if (k <= 0) continue; const y = H * (0.18 + 0.64 * (r + 0.5) / rows), x0 = W * 0.44 + (W * 0.04) * (r / rows) * 4, x1 = W * 0.84 - (W * 0.2) * (1 - (r + 0.5) / rows) * 1; c.beginPath(); const N = 8; for (let i = 0; i <= Math.floor(N * k); i++) { const x = x0 + (x1 - x0) * i / N, yy = y + (i % 2 ? 9 : -9); i ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); } }
    c.restore(); path(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
    if (trap > 0) { c.strokeStyle = "#fff"; c.fillStyle = "#e5233a"; c.lineWidth = 7; for (const [dx, dy] of [[1, 0], [-0.7, -0.7], [0.2, 1], [-0.9, 0.5]]) { const x0 = W * 0.64 + dx * W * 0.1, y0 = H * 0.55 + dy * H * 0.13, x1 = x0 + dx * 22 * trap, y1 = y0 + dy * 22 * trap; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("✖", x1 + dx * 14, y1 + dy * 14); } }
    c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.lineWidth = 7; c.strokeStyle = INK;
    if (coreTxt) { c.strokeText(coreTxt, W * 0.64, H * 0.55); c.fillStyle = "#fff"; c.fillText(coreTxt, W * 0.64, H * 0.55); }
    if (surfTxt) { c.font = "900 26px Inter, Arial"; c.strokeText(surfTxt, W * 0.7, H * 0.2); c.fillStyle = "#1f4a8a"; c.fillText(surfTxt, W * 0.7, H * 0.2); }
  }} />
);
export const Crane: React.FC<{ p: V3; s?: number; load?: number; f?: number }> = ({ p, s = 1, load = 0, f = 0 }) => (
  <group position={p} scale={s}>
    <Box p={[0, 3, 0]} s={[0.35, 6, 0.35]} color="#e0a020" line={3} /><Box p={[1.4, 5.9, 0]} s={[4.2, 0.3, 0.3]} color="#e0a020" line={3} /><Box p={[-0.9, 6.1, 0]} s={[1.2, 0.5, 0.5]} color="#555" line={2} />
    <Cyl p={[2.6, 4.8 - load * 0.6, 0]} rt={0.02} h={1.9 + load * 1.2} color="#222" line={0} />
    <Box p={[2.6, 3.7 - load * 0.9 + Math.sin(f * 0.1) * 0.03, 0]} s={[0.8, 0.8, 0.8]} color="#8a8f98" line={3} />
  </group>
);
/* detailed dam: layered canyon walls, thick wall with gates, crest road + lamps, intake towers, lake, river; jets spray from crack points when leak>0 */
export const Dam3D2: React.FC<{ p: V3; w?: number; h?: number; built?: number; lake?: boolean; crack?: number; leak?: number; grid?: [number, number]; pipes?: number; tint?: string; s?: number; f?: number; gates?: boolean; cliffs?: boolean }> = ({ p, w = 4.4, h = 3.6, built = 1, lake = true, crack = 0, leak = 0, grid = [7, 4], pipes = 0, tint = "#b7bcc6", s = 1, f = 0, gates = true, cliffs = true }) => {
  const hb = Math.max(0.02, h * built), th = 1.6, lay = ["#9a5a30", "#b86f3c", "#c88a50", "#a86a3a", "#d8a060"];
  return (
    <group position={p} scale={s}>
      {cliffs ? [-1, 1].map((sd) => <group key={sd} position={[sd * (w / 2 + 1.5), 0, -0.4]}>
        {lay.map((c, i) => <Box key={i} p={[sd * i * 0.18, 0.55 + i * 1.0, 0]} s={[3.0 - i * 0.32, 1.0, 4.6 - i * 0.2]} color={c} line={3} />)}
        <Box p={[sd * 0.9, 5.45, 0]} s={[1.5, 0.35, 3.6]} color="#6a8a4a" line={2} />
      </group>) : null}
      {lake ? <><Box p={[0, (h + 0.9) / 2, -th / 2 - 3.0]} s={[w + 0.2, h + 0.9, 6]} color="#3a9ae0" line={2} /><Box p={[0, h + 0.92, -th / 2 - 3.0]} s={[w + 0.1, 0.06, 5.9]} color="#8fd0ff" line={0} />{[0.25, 0.55].map((k) => <Box key={k} p={[0, h + 0.1 + k, -th / 2 + 0.02]} s={[w * 0.8, 0.06, 0.04]} color="#8fd0ff" line={0} />)}</> : null}
      <Box p={[0, hb / 2, 0]} s={[w, hb, th]} color={tint} line={3} />
      <Box p={[0, hb + 0.05, 0]} s={[w + 0.1, 0.12, th + 0.1]} color="#4a4f58" line={2} />
      {built > 0.95 && gates ? <>
        {[-1.2, 0, 1.2].map((x) => <group key={x}><Box p={[x, h * 0.78, th / 2 + 0.03]} s={[0.7, 0.8, 0.06]} color="#2a2f38" line={2} />{leak <= 0 && lake ? <Box p={[x, h * 0.78 - 0.9, th / 2 + 0.2]} s={[0.18, 1.8, 0.1]} color="#8fd0ff" line={0} /> : null}</group>)}
        {[-1.9, 1.9].map((x) => <Cyl key={x} p={[x, h + 0.7, -0.2]} rt={0.28} h={1.4} color="#d8dde4" line={3} />)}
        {[-1.8, -0.6, 0.6, 1.8].map((x) => <group key={x}><Cyl p={[x, h + 0.55, th / 2 - 0.1]} rt={0.03} h={0.9} color="#222" line={0} /><Ball p={[x, h + 1.05, th / 2 - 0.1]} r={0.1} color="#ffe27a" ink={0} /></group>)}
      </> : null}
      <DamWall p={[0, hb / 2, th / 2 + 0.02]} w={w} h={hb} grid={grid} pipes={pipes} crack={crack} leak={leak} tint={tint} />
      {leak > 0 ? Array.from({ length: 10 }, (_, i) => { const u = ((f * 0.07 + i * 0.37) % 1); const x0 = [-0.45, 0.35, -0.2, 0.5][i % 4] * w * 0.12; return <Ball key={i} p={[x0 + (i % 4) * 0.12 - 0.2, h * (0.7 - 0.1 * (i % 4)) - u * u * 2.6, th / 2 + 0.2 + u * 1.2]} r={0.1} color="#8fd0ff" ink={0} />; }) : null}
      {leak > 0 ? <Box p={[0, 0.03, th / 2 + 1.7]} s={[w * 0.9, 0.05, 3.4]} color="#3ab0ff" line={1} /> : <Box p={[0, 0.03, th / 2 + 1.9]} s={[w * 0.5, 0.05, 3.8]} color="#3a9ae0" line={1} />}
      {void [Glow]}
    </group>
  );
};
