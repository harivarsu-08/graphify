// Extra v15: painted-style 2D backdrops (procedural, brush-stroke textured) that sit behind the 3D toon props and characters.
// Any layer can be replaced by a generated image: put it in engine/public/bg/<name>.png and add <name> to BG_IMAGES.
import React from "react";
import * as THREE from "three";
import { continueRender, delayRender, staticFile } from "remotion";
import { CanvasPlane } from "./toon";
import { V3 } from "./kit";
import { Glow } from "./props";

export const BG_IMAGES: string[] = [];
const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const strokes = (c: CanvasRenderingContext2D, W: number, H: number, seed: number, n: number, cols: string[], len = 40, a = 0.07) => { const r = rng(seed); for (let i = 0; i < n; i++) { c.strokeStyle = cols[Math.floor(r() * cols.length)]; c.globalAlpha = a * (0.5 + r()); c.lineWidth = 2 + r() * 6; const x = r() * W, y = r() * H, an = (r() - 0.5) * 0.9; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(an) * len * (0.5 + r()), y + Math.sin(an) * len * 0.4); c.stroke(); } c.globalAlpha = 1; };

const Img: React.FC<{ name: string; p: V3; s: [number, number]; rot?: V3 }> = ({ name, p, s, rot }) => {
  const [tex, setTex] = React.useState<THREE.Texture | null>(null);
  React.useEffect(() => { const h = delayRender("bg " + name); new THREE.TextureLoader().load(staticFile(`bg/${name}.png`), (t) => { t.colorSpace = THREE.SRGBColorSpace; setTex(t); continueRender(h); }, undefined, () => continueRender(h)); }, [name]);
  return tex ? <mesh position={p} rotation={rot}><planeGeometry args={[s[0], s[1]]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh> : null;
};

export const PaintSky: React.FC<{ p?: V3; s?: [number, number]; mood?: "day" | "storm" | "dusk" }> = ({ p = [0, 14, -30], s = [110, 64], mood = "day" }) => {
  if (BG_IMAGES.includes("sky")) return <Img name="sky" p={p} s={s} />;
  const cols = mood === "storm" ? ["#4a5a72", "#8a98ac", "#c8d0da"] : mood === "dusk" ? ["#3a4a8a", "#e8845a", "#ffd9a0"] : ["#1c82e8", "#62baff", "#e6f5ff"];
  return <CanvasPlane p={p} s={s} px={[1024, 600]} draw={(c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cols[0]); g.addColorStop(0.65, cols[1]); g.addColorStop(1, cols[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const r = rng(11); const sg = c.createRadialGradient(W * 0.75, H * 0.3, 10, W * 0.75, H * 0.3, W * 0.35); sg.addColorStop(0, "rgba(255,248,210,.6)"); sg.addColorStop(1, "rgba(255,248,210,0)"); c.fillStyle = sg; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 11; k++) { const cx = r() * W, cy = H * (0.12 + r() * 0.5), sc = 0.7 + r() * 1.1; for (let j = 0; j < 9; j++) { const ex = cx + (j - 4) * 34 * sc + (r() - 0.5) * 20, ey = cy + (r() - 0.5) * 18 * sc, rx = (40 + r() * 36) * sc, ry = (22 + r() * 16) * sc; c.fillStyle = mood === "storm" ? "rgba(150,160,175,.85)" : "rgba(255,255,255,.88)"; c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, 0, 7); c.fill(); c.fillStyle = mood === "storm" ? "rgba(90,100,118,.5)" : "rgba(190,210,232,.45)"; c.beginPath(); c.ellipse(ex, ey + ry * 0.5, rx * 0.9, ry * 0.5, 0, 0, 7); c.fill(); } }
  }} />;
};
export const PaintHills: React.FC<{ p?: V3; s?: [number, number]; seed?: number }> = ({ p = [0, 6.5, -22], s = [90, 16], seed = 3 }) => {
  if (BG_IMAGES.includes("hills")) return <Img name="hills" p={p} s={s} />;
  return <CanvasPlane p={p} s={s} px={[1400, 250]} draw={(c, W, H) => {
    const layers: [string, number, number, number][] = [["#9ab4d0", 0.35, 0.32, 1], ["#7a9ec0", 0.55, 0.3, 2], ["#5a8a6a", 0.72, 0.26, 3]];
    layers.forEach(([col, base, amp, sd]) => { const r = rng(seed * 10 + sd); c.fillStyle = col; c.beginPath(); c.moveTo(0, H); let y = H * base; for (let x = 0; x <= W; x += 20) { y += (r() - 0.5) * 34 * amp * 3; y = Math.min(H * (base + amp), Math.max(H * (base - amp), y)); c.lineTo(x, y); } c.lineTo(W, H); c.closePath(); c.fill();
      const hz = c.createLinearGradient(0, H * 0.3, 0, H); hz.addColorStop(0, "rgba(255,255,255,.0)"); hz.addColorStop(1, "rgba(220,235,250,.28)"); c.fillStyle = hz; c.fillRect(0, 0, W, H); });
  }} />;
};
export const PaintRock: React.FC<{ p: V3; s?: [number, number]; rot?: V3; flip?: boolean; seed?: number }> = ({ p, s = [4, 7], rot, flip, seed = 1 }) => (
  <CanvasPlane p={p} rot={rot} s={s} px={[Math.round(s[0] * 100), Math.round(s[1] * 100)]} draw={(c, W, H) => {
    const r = rng(seed * 7); c.save(); if (flip) { c.translate(W, 0); c.scale(-1, 1); }
    c.beginPath(); c.moveTo(0, H); c.lineTo(0, H * 0.02); let y = H * 0.02; for (let x = 0; x <= W; x += 18) { y = H * 0.02 + (x / W) * H * 0.2 + (r() - 0.5) * 24; c.lineTo(x, y); } c.lineTo(W, H); c.closePath(); c.clip();
    const cols = ["#9a5a30", "#b86f3c", "#c88a50", "#a86a3a", "#d8a060", "#8a4a28"]; let yy = 0; while (yy < H) { const hh = 26 + r() * 54; c.fillStyle = cols[Math.floor(r() * cols.length)]; c.fillRect(0, yy, W, hh); yy += hh; }
    strokes(c, W, H, seed + 40, 1100, ["#6a3a1c", "#e8b878", "#b86f3c", "#7a4020"], 50, 0.14);
    c.strokeStyle = "rgba(60,30,12,.55)"; c.lineWidth = 3; for (let i = 0; i < 14; i++) { let x = r() * W, yv = r() * H * 0.6; c.beginPath(); c.moveTo(x, yv); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 24; yv += 20 + r() * 30; c.lineTo(x, yv); } c.stroke(); }
    const sh = c.createLinearGradient(0, 0, W, 0); sh.addColorStop(0, "rgba(40,16,6,.0)"); sh.addColorStop(1, "rgba(40,16,6,.38)"); c.fillStyle = sh; c.fillRect(0, 0, W, H); c.restore();
    c.strokeStyle = "#0b0d1a"; c.lineWidth = 6; c.beginPath(); c.moveTo(flip ? W : 0, H); c.lineTo(flip ? W : 0, H * 0.02); c.stroke();
  }} />
);
export const PaintGround: React.FC<{ p?: V3; s?: [number, number]; mood?: "grass" | "dirt" }> = ({ p = [0, 0, -10], s = [60, 44], mood = "grass" }) => {
  if (BG_IMAGES.includes("ground")) return <Img name="ground" p={p} s={s} rot={[-Math.PI / 2, 0, 0]} />;
  return <CanvasPlane p={p} rot={[-Math.PI / 2, 0, 0]} s={s} px={[1024, 768]} draw={(c, W, H) => {
    const base = mood === "grass" ? ["#5da23e", "#6fb44a", "#4a8a34", "#82c25a"] : ["#b89a6a", "#c8aa7a", "#a88a5a"]; c.fillStyle = base[0]; c.fillRect(0, 0, W, H);
    const r = rng(9); for (let i = 0; i < 1400; i++) { c.fillStyle = base[Math.floor(r() * base.length)]; c.globalAlpha = 0.5; const x = r() * W, y = r() * H; c.beginPath(); c.ellipse(x, y, 10 + r() * 26, 4 + r() * 8, (r() - 0.5) * 0.6, 0, 7); c.fill(); } c.globalAlpha = 1;
    strokes(c, W, H, 21, 1500, ["#2f6a22", "#a6dc78", "#4a8a34"], 26, 0.2);
    for (let i = 0; i < 90; i++) { c.fillStyle = ["#ffe27a", "#ffffff", "#ff9ab0"][i % 3]; c.beginPath(); c.arc(r() * W, r() * H, 2 + r() * 2, 0, 7); c.fill(); }
  }} />;
};
/* the whole painted outdoor environment: sky, hazy hills, canyon walls flanking the dam gap, painted ground */
export const PaintEnv: React.FC<{ gap?: number; mood?: "day" | "storm"; z?: number }> = ({ gap = 2.4, mood = "day", z = -6 }) => (
  <>
    <PaintSky mood={mood} /><PaintHills />
    <PaintGround />
    <PaintRock p={[-(gap + 2.3), 3.6, z + 0.4]} s={[4.6, 7.4]} rot={[0, 0.55, 0]} seed={1} />
    <PaintRock p={[gap + 2.3, 3.6, z + 0.4]} s={[4.6, 7.4]} rot={[0, -0.55, 0]} flip seed={2} />
    <PaintRock p={[-(gap + 6.2), 4.2, z - 2.2]} s={[5.4, 8.6]} rot={[0, 0.35, 0]} seed={3} />
    <PaintRock p={[gap + 6.2, 4.2, z - 2.2]} s={[5.4, 8.6]} rot={[0, -0.35, 0]} flip seed={4} />
    <Glow p={[6, 9, -24]} r={6} color="rgba(255,250,200,1)" o={0.12} />
  </>
);
