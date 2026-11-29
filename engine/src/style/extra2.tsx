// Extra reusable props v5 (Lustig video). Logged in rules/ACTION-LIBRARY.md.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3, lerp } from "./kit";
import { Glow } from "./props";
import { Extrude } from "./extra";

/* Newspaper sheet: fold 0 = open broadsheet, 1 = folded in half (scaleY halves, thickness grows). */
export const Newspaper: React.FC<{ p: V3; rot?: V3; w?: number; h?: number; fold?: number; head?: string; sub?: string; back?: boolean }> = ({ p, rot, w = 1.6, h = 2.0, fold = 0, head = "LE JOURNAL", sub = "", back }) => {
  const hh = h * lerp(1, 0.5, fold);
  return (<group position={p} rotation={rot}>
    <Box p={[0, 0, 0]} s={[w, hh, 0.04 + fold * 0.05]} color="#f2ead6" line={3} />
    <CanvasPlane p={[0, 0, 0.03 + fold * 0.026]} s={[w * 0.94, hh * 0.94]} px={[320, Math.round(320 * hh / w)]} draw={(c, W, H) => {
      c.fillStyle = "#f2ead6"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 46px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
      const k = fold > 0.5 ? 0.5 : 1; c.fillText("LE MATIN", W / 2, 34); c.fillRect(10, 62, W - 20, 5);
      c.font = "900 38px Inter, Arial"; const lines = head.split("|"); lines.forEach((ln, i) => c.fillText(ln, W / 2, 110 + i * 44));
      c.fillStyle = "#555"; for (let y = 110 + lines.length * 44 + 14; y < H - 16; y += 14) c.fillRect(14 + (y % 3) * 4, y, W - 28 - (y % 5) * 14, 5);
      if (sub) { c.fillStyle = "#c0261c"; c.font = "800 28px Inter, Arial"; c.fillText(sub, W / 2, H - 28 * k); }
    }} />
    {back ? null : null}
  </group>);
};

/* Eiffel tower (outlined extrusions + canvas lattice). rust 0..1 grows orange blotches. Height H, base-halfwidth = 0.26*H. */
export const Eiffel: React.FC<{ p: V3; H?: number; rust?: number; iron?: string; t?: number }> = ({ p, H = 10, rust = 0, iron = "#5a4636", t = 0 }) => {
  const k = H / 10; const sc = (pts: [number, number][]) => pts.map(([x, y]) => [x * k, y * k] as [number, number]);
  const L: [number, number][] = [[-2.6, 0], [-1.75, 0], [-0.95, 2.0], [-0.75, 3.6], [-1.4, 3.6]];
  const R: [number, number][] = L.map(([x, y]) => [-x, y]).reverse() as [number, number][];
  const U: [number, number][] = [[-1.3, 3.85], [1.3, 3.85], [0.8, 6.5], [0.4, 8.4], [0.07, 10], [-0.07, 10], [-0.4, 8.4], [-0.8, 6.5]];
  const polys = [L, R, U];
  return (<group position={p}>
    <Extrude pts={sc(L)} depth={1.1 * k} color={iron} line={3} /><Extrude pts={sc(R)} depth={1.1 * k} color={iron} line={3} /><Extrude pts={sc(U)} depth={0.9 * k} color={iron} line={3} />
    <Box p={[0, 3.72 * k, 0]} s={[3.1 * k, 0.28 * k, 1.3 * k]} color="#7a6048" line={3} /><Box p={[0, 6.55 * k, 0]} s={[1.9 * k, 0.24 * k, 1.1 * k]} color="#7a6048" line={3} /><Box p={[0, 10.15 * k, 0]} s={[0.1 * k, 0.4 * k, 0.1 * k]} color="#7a6048" line={2} />
    <CanvasPlane p={[0, 5 * k, 0.6 * k]} s={[6 * k, 10.4 * k]} px={[360, 624]} draw={(c, W, H2) => {
      c.clearRect(0, 0, W, H2); const X = (x: number) => W / 2 + x * (W / 6), Y = (y: number) => H2 - y * (H2 / 10.4);
      c.save(); c.beginPath(); for (const pl of polys) { pl.forEach(([x, y], i) => (i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)))); c.closePath(); } c.clip();
      c.strokeStyle = "#241a12"; c.lineWidth = 3; for (let y = 0; y < 10; y += 0.55) { c.beginPath(); c.moveTo(X(-3), Y(y)); c.lineTo(X(3), Y(y + 0.55)); c.moveTo(X(3), Y(y)); c.lineTo(X(-3), Y(y + 0.55)); c.stroke(); }
      const n = Math.floor(rust * 46); for (let i = 0; i < n; i++) { const a = ((i * 7919) % 1000) / 1000, b = ((i * 104729) % 1000) / 1000, y = 0.2 + a * 9.4, hw = 2.6 * (1 - y / 10) + 0.2; c.fillStyle = i % 3 ? "#c4601c" : "#8f3a16"; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.ellipse(X((b - 0.5) * 2 * hw), Y(y), 5 + (i % 3) * 2, 11 + (i % 4) * 5, 0.12, 0, 7); c.fill(); c.stroke(); }
      c.restore(); void t;
    }} />
  </group>);
};

/* forged letter: stamp 0..1 = red FORGED stamp slams on */
export const Letter: React.FC<{ p: V3; rot?: V3; s?: number; stamp?: number; seal?: boolean; head?: string; stampText?: string; stampColor?: string; headColor?: string }> = ({ p, rot, s = 1, stamp = 0, seal = true, head = "MINISTERE DES POSTES", stampText = "FORGED", stampColor = "#e5233a", headColor = "#1a3a8a" }) => (
  <CanvasPlane p={p} rot={rot} s={[0.62 * s, 0.8 * s]} px={[186, 240]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = headColor; c.fillRect(0, 0, W, 34); c.fillStyle = "#fff"; c.font = "900 17px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(head, W / 2, 18);
    c.fillStyle = "#777"; for (let y = 54; y < H - 70; y += 15) c.fillRect(18, y, W - 36 - (y % 4) * 14, 5);
    if (seal) { c.fillStyle = "#c9a227"; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(W - 44, H - 40, 22, 0, 7); c.fill(); c.stroke(); }
    if (stamp > 0) { c.save(); c.translate(W / 2, H * 0.55); c.rotate(-0.28); const q = 1.5 - 0.5 * stamp; c.scale(q, q); c.globalAlpha = Math.min(1, stamp * 2); c.strokeStyle = stampColor; c.lineWidth = 7; c.strokeRect(-82, -26, 164, 52); c.fillStyle = stampColor; c.font = "900 34px Inter, Arial"; c.fillText(stampText, 0, 2); c.restore(); }
  }} />
);

export const Suitcase: React.FC<{ p: V3; rot?: V3; s?: number; open?: number; color?: string; cash?: boolean }> = ({ p, rot, s = 1, open = 0, color = "#8a4a1c", cash }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0.22, 0]} s={[1.0, 0.44, 0.34]} color={color} line={3} />
    {cash ? <Box p={[0, 0.46, 0]} s={[0.9, 0.06, 0.28]} color="#4fbf6a" line={2} /> : null}
    <group position={[0, 0.44, -0.17]} rotation={[-open * 1.9, 0, 0]}><Box p={[0, 0.0, 0.17]} s={[1.0, 0.1, 0.34]} color={color} line={3} /><Box p={[0.28, 0.0, 0.34]} s={[0.1, 0.06, 0.03]} color="#ffc23a" line={1} /></group>
    {[-0.3, 0.3].map((x) => <Box key={x} p={[x, 0.22, 0.18]} s={[0.06, 0.46, 0.03]} color="#2b1a0c" line={1} />)}
    <Box p={[0, 0.5, 0.17]} s={[0.34, 0.04, 0.04]} color="#2b1a0c" line={1} /><Box p={[0.5, 0.2, 0]} s={[0.03, 0.12, 0.1]} color="#ffc23a" line={1} />
  </group>
);
export const CashStack: React.FC<{ p: V3; rot?: V3; s?: number; n?: number }> = ({ p, rot, s = 1, n = 1 }) => (
  <group position={p} rotation={rot} scale={s}>{Array.from({ length: n }, (_, i) => <React.Fragment key={i}><Box p={[0, 0.07 + i * 0.15, 0]} s={[0.62, 0.14, 0.32]} color="#58c47a" line={2} /><Box p={[0, 0.07 + i * 0.15, 0]} s={[0.12, 0.15, 0.33]} color="#fff3c0" line={1} /></React.Fragment>)}</group>
);
export const Envelope: React.FC<{ p: V3; rot?: V3; s?: number; bulge?: boolean }> = ({ p, rot, s = 1, bulge }) => (
  <group position={p} rotation={rot} scale={s}><Box p={[0, 0.03, 0]} s={[0.56, bulge ? 0.1 : 0.05, 0.34]} color="#f3e6c4" line={2} />
    <CanvasPlane p={[0, bulge ? 0.056 : 0.032, 0]} rot={[-Math.PI / 2, 0, 0]} s={[0.54, 0.32]} px={[162, 96]} draw={(c, W, H) => { c.fillStyle = "#f3e6c4"; c.fillRect(0, 0, W, H); c.strokeStyle = "#8a6a3a"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(W / 2, H * 0.55); c.lineTo(W, 0); c.stroke(); c.fillStyle = "#e5233a"; c.beginPath(); c.arc(W / 2, H * 0.55, 9, 0, 7); c.fill(); }} /></group>
);
export const Bulb: React.FC<{ p: V3; s?: number; on?: number }> = ({ p, s = 1, on = 1 }) => (
  <group position={p} scale={s}><Ball p={[0, 0, 0]} r={0.32} color={on > 0.5 ? "#fff6a0" : "#dfe8f0"} ink={0.04} /><Cyl p={[0, -0.36, 0]} rt={0.14} h={0.16} color="#9aa0b8" line={2} />{on > 0 ? <Glow p={[0, 0, 0.1]} r={1.4} color="rgba(255,240,120,1)" o={0.7 * on} /> : null}</group>
);
export const Paddle: React.FC<{ p: V3; n: number; color?: string; s?: number; glow?: boolean }> = ({ p, n, color = "#f2efe6", s = 1, glow }) => (
  <group position={p} scale={s}><Cyl p={[0, -0.35, 0]} rt={0.04} h={0.7} color="#5a3a1a" line={2} />
    <CanvasPlane p={[0, 0.2, 0.03]} s={[0.66, 0.5]} px={[132, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = color; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 70px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(n), W / 2, H / 2 + 4); }} />
    {glow ? <Glow p={[0, 0.2, 0.2]} r={1.1} color="rgba(255,225,90,1)" o={0.7} /> : null}</group>
);
export const Brick: React.FC<{ p: V3; rot?: V3; s?: number; label?: boolean }> = ({ p, rot, s = 1, label }) => (
  <group position={p} rotation={rot} scale={s}><Box p={[0, 0, 0]} s={[0.62, 0.3, 0.34]} color="#c2542d" line={2} />
    {label ? <CanvasPlane p={[0, 0, 0.175]} s={[0.56, 0.24]} px={[112, 48]} draw={(c, W, H) => { c.fillStyle = "#c2542d"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffe3d0"; c.font = "900 24px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SHAME", W / 2, H / 2 + 2); }} /> : null}</group>
);
export const Table: React.FC<{ p: V3; w?: number; d?: number; h?: number; top?: string; leg?: string }> = ({ p, w = 3, d = 1.5, h = 1.0, top = "#7a4a2a", leg = "#4a2a14" }) => (
  <group position={p}><Box p={[0, h - 0.08, 0]} s={[w, 0.16, d]} color={top} line={3} />{[-1, 1].map((x) => [-1, 1].map((z) => <Box key={x + "," + z} p={[x * (w / 2 - 0.14), (h - 0.16) / 2, z * (d / 2 - 0.14)]} s={[0.16, h - 0.16, 0.16]} color={leg} line={2} />))}</group>
);
export const Chandelier: React.FC<{ p: V3; s?: number; o?: number }> = ({ p, s = 1, o = 0.7 }) => (
  <group position={p} scale={s}><Cyl p={[0, 1.2, 0]} rt={0.025} h={2.4} color="#2b3350" line={1} /><Cyl p={[0, 0, 0]} rt={0.5} rb={0.15} h={0.3} color="#d8b24a" line={2} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.047; return <React.Fragment key={i}><Box p={[Math.sin(a) * 0.62, 0.05, Math.cos(a) * 0.62]} s={[0.05, 0.05, 0.05]} color="#d8b24a" line={1} /><Ball p={[Math.sin(a) * 0.62, 0.22, Math.cos(a) * 0.62]} r={0.09} color="#fff3b0" ink={0.02} /></React.Fragment>; })}
    <Glow p={[0, 0.1, 0]} r={2.4} color="rgba(255,226,150,1)" o={o} /></group>
);
export const Flag: React.FC<{ p: V3; s?: number; t?: number; rot?: V3 }> = ({ p, s = 1, t = 0, rot }) => (
  <group position={p} rotation={rot} scale={s}><Cyl p={[0, 0, 0]} rt={0.04} h={2.4} color="#d8b24a" line={2} /><Ball p={[0, 1.25, 0]} r={0.08} color="#d8b24a" ink={0.02} />
    <CanvasPlane p={[0.5, 0.7, 0]} s={[0.9, 0.6]} px={[180, 120]} frame={INK} draw={(c, W, H) => { const w = W / 3; c.fillStyle = "#1b3fa8"; c.fillRect(0, 0, w, H); c.fillStyle = "#fff"; c.fillRect(w, 0, w, H); c.fillStyle = "#e5233a"; c.fillRect(2 * w, 0, w, H); c.fillStyle = "rgba(0,0,0,.12)"; const o = Math.sin(t * 3) * 5; c.fillRect(W / 2 + o, 0, 10, H); }} /></group>
);
export const Bell: React.FC<{ p: V3; press?: number }> = ({ p, press = 0 }) => (
  <group position={p}><Cyl p={[0, 0.03, 0]} rt={0.3} h={0.06} color="#d8b24a" line={2} /><Ball p={[0, 0.06, 0]} r={0.22} s={[1, 0.8, 1]} color="#ffd34a" ink={0.04} /><Cyl p={[0, 0.28 - press * 0.06, 0]} rt={0.04} h={0.1} color="#b8861a" line={1} /></group>
);
/* wall with a rectangular window hole (the world behind is visible through it) */
export const WallHole: React.FC<{ p: V3; W: number; H: number; hole: { x: number; y: number; w: number; h: number }; color: string; trim?: string; z?: number }> = ({ p, W, H, hole, color, trim = "#d8b24a" }) => {
  const x0 = hole.x - hole.w / 2, x1 = hole.x + hole.w / 2, y0 = hole.y - hole.h / 2, y1 = hole.y + hole.h / 2, T = 0.3;
  return (<group position={p}>
    <Box p={[(-W / 2 + x0) / 2, H / 2, 0]} s={[x0 + W / 2, H, T]} color={color} line={3} /><Box p={[(x1 + W / 2) / 2, H / 2, 0]} s={[W / 2 - x1, H, T]} color={color} line={3} />
    <Box p={[hole.x, y0 / 2, 0]} s={[hole.w, y0, T]} color={color} line={3} /><Box p={[hole.x, (y1 + H) / 2, 0]} s={[hole.w, H - y1, T]} color={color} line={3} />
    <Box p={[hole.x, y0 - 0.06, 0.1]} s={[hole.w + 0.4, 0.14, 0.4]} color={trim} line={2} />
  </group>);
};
export const Torch: React.FC<{ p: V3; f: number }> = ({ p, f }) => (<group position={p}><Cyl p={[0, 0, 0]} rt={0.05} h={0.9} color="#5a3a1a" line={2} /><Ball p={[0, 0.5, 0]} r={0.16 + Math.sin(f * 0.8) * 0.02} color="#ff8a1c" ink={0.03} /><Glow p={[0, 0.55, 0.1]} r={1.0} color="rgba(255,150,40,1)" o={0.6} /></group>);
export const ProtestSign: React.FC<{ p: V3; text: string; color?: string; s?: number }> = ({ p, text, color = "#fffaf0", s = 1 }) => (
  <group position={p} scale={s}><Cyl p={[0, -0.5, 0]} rt={0.04} h={1.2} color="#5a3a1a" line={2} />
    <CanvasPlane p={[0, 0.3, 0.03]} s={[1.0, 0.7]} px={[200, 140]} frame={INK} draw={(c, W, H) => { c.fillStyle = color; c.fillRect(0, 0, W, H); c.fillStyle = "#e5233a"; c.font = "900 58px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, W / 2, H / 2 + 3); }} /></group>
);
