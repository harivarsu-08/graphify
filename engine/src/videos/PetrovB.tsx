// PETROV v10 — part B: scenes 8-14 (the wait, the what-if, the date, the sunlight, the reprimand, the lesson)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, INK } from "../style/toon";
import { Person, Lights, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Shelf, Frame, Lamp, Rug, Dust } from "../style/props";
import { Cam, Key, Stars, Globe } from "../style/extra";
import { Table, Flag } from "../style/extra2";
import { Pipe } from "../style/extra5";
import { Satellite, MapScreen } from "../style/extra6";
import { Ctx } from "./LustigShared";
import { petrov, officer, Bunker, Desk } from "./PetrovA";

const E = Easing, io = E.inOut(E.sin);

/* ============ S8 29.3 – 30.55  "He decides to wait." ============ */
const K8: Key[] = [
  { t: 29.2, pos: [0.4, 2.8, 5.2], look: [0.0, 2.2, -1.6], fov: 48 },
  { t: 30.7, pos: [0.3, 2.7, 4.6], look: [0.0, 2.2, -1.6], fov: 46 },
];
export const S8 = ({ t, f }: Ctx) => {
  const back = seg(t, 29.35, 29.7, io), fold = seg(t, 29.9, 30.2, io);
  return (<>
    <Cam t={t} keys={K8} />
    <Bunker t={t} f={f} n={5} />
    <Person p={[0, 0.45, -1.8]} h={3.6} look={petrov} f={f} shadow={false} pose={{ mood: "deadpan", nerv: lerp(0.7, 0.1, back), sweat: 1 - fold, lookX: 0, armR: back < 1 ? [lerp(0.3, 0.18, back), lerp(0.52, 0.4, back)] : undefined, armRK: 1 - back, arms: fold > 0 ? "chest" : undefined, armK: fold, squash: 0.03 * fold }} />
    <Desk f={f} glow={1 - fold} />
  </>);
};

/* ============ S9 30.55 – 33.3  "Now imagine he reaches for the phone instead." (what-if, dream tint) ============ */
const K9: Key[] = [
  { t: 30.45, pos: [1.6, 2.6, 5.6], look: [0.2, 2.2, -1.6], fov: 52 },
  { t: 33.4, pos: [0.6, 2.8, 4.6], look: [0.2, 2.6, -1.6], fov: 46 },
];
export const S9 = ({ t, f }: Ctx) => {
  const lift = seg(t, 31.72, 32.2, io), ear = seg(t, 32.2, 32.6, io);
  return (<>
    <Cam t={t} keys={K9} />
    <Bunker t={t} f={f} n={5} dream />
    <Person p={[0, 0.45, -1.8]} h={3.6} look={petrov} f={f} shadow={false} pose={{ mood: lift > 0 ? "gulp" : "worry", nerv: 0.5, armR: [lerp(0.3, 0.14, ear), lerp(0.48, 0.74, ear)], armRK: seg(t, 31.4, 31.72), lookX: 0.4 }} />
    <Desk f={f} lift={lift * (1 - ear)} glow={1} />
    {ear > 0 ? <group position={[0.55, lerp(2.4, 3.15, ear), -1.4]}><Box p={[0, 0, 0]} s={[0.95, 0.14, 0.2]} rot={[0, 0, 1.2 * ear]} color="#c0161e" line={2} /></group> : null}
  </>);
};

/* ---------- globe with two cities; missile dots fly great-circle-ish arcs ---------- */
const G: V3 = [0, 0, -4], R = 4;
const norm = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
const WASH = norm([-0.62, 0.38, 0.68]), MOSC = norm([0.58, 0.52, 0.62]);
const arcPt = (a: V3, b: V3, u: number): V3 => { const m = norm([lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]), hgt = R + 0.15 + Math.sin(u * Math.PI) * 2.6; return [G[0] + m[0] * hgt, G[1] + m[1] * hgt, G[2] + m[2] * hgt]; };
const City: React.FC<{ d: V3; label: string; col: string }> = ({ d, label, col }) => { const p: V3 = [G[0] + d[0] * (R + 0.1), G[1] + d[1] * (R + 0.1), G[2] + d[2] * (R + 0.1)]; return <><Ball p={p} r={0.18} color={col} ink={0.03} /><CanvasPlane p={[p[0], p[1] + 0.7, p[2] + 0.2]} s={[2.4, 0.5]} px={[480, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 56px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, W / 2, H / 2 + 3); }} /></>; };
const Salvo: React.FC<{ a: V3; b: V3; t0: number; t: number; col: string }> = ({ a, b, t0, t, col }) => (<>{[0, 1, 2].map((k) => { const u = clamp((t - t0 - k * 0.18) / 1.6); if (u <= 0) return null; return <React.Fragment key={k}>{[0, 0.04, 0.08, 0.12, 0.16].map((d, j) => { const q = Math.max(0, u - d); return <Ball key={j} p={arcPt(a, b, q)} r={0.16 - j * 0.025} color={j ? "#ffd27a" : col} ink={0} />; })}<Glow p={arcPt(a, b, u)} r={0.8} color="rgba(255,120,60,1)" o={0.8} /></React.Fragment>; })}</>);
const Space: React.FC<{ t: number; red?: number; shake?: number }> = ({ t, red = 0, shake = 0 }) => (<>
  <Lights warm="#ffe0c0" />
  <Stars p={[0, 0, -60]} s={[200, 200]} t={t} top="#03041a" bottom="#120a40" n={260} />
  <Glow p={[-16, 10, -40]} r={16} color="rgba(255,190,90,1)" o={0.6} />
  <group position={[Math.sin(t * 40) * 0.06 * shake, Math.cos(t * 37) * 0.06 * shake, 0]}><Globe p={G} r={R} rotY={-0.4} tilt={0.1} /></group>
  <Glow p={[G[0], G[1], G[2] + 3]} r={R * 1.7} color={red > 0 ? "rgba(255,40,40,1)" : "rgba(90,170,255,1)"} o={0.25 + 0.3 * red} />
</>);

/* ============ S10 33.3 – 35.95  "Moscow fires back. Washington answers." ============ */
const K10: Key[] = [
  { t: 33.2, pos: [3.0, 3.6, 9.4], look: [1.4, 2.6, -4], fov: 56 },
  { t: 36.1, pos: [-1.6, 3.4, 10.6], look: [-0.4, 2.4, -4], fov: 58 },
];
export const S10 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K10} />
  <Space t={t} red={seg(t, 34.4, 35.9) * 0.6} />
  <City d={MOSC} label="MOSCOW" col="#c0161e" /><City d={WASH} label="WASHINGTON" col="#2f4cb0" />
  <Salvo a={MOSC} b={WASH} t0={33.46} t={t} col="#ff3b3b" />
  <Salvo a={WASH} b={MOSC} t0={35.0} t={t} col="#5aa0ff" />
  <CanvasPlane p={[0, 7.6, -4]} s={[4.4, 0.8]} px={[440, 80]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "rgba(200,170,255,.95)"; c.font = "900 54px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("WHAT IF...", W / 2, H / 2 + 3); }} />
</>);

/* ============ S11 35.95 – 42.15  "The date is September 26, 1983, and the world nearly ends over a mistake." ============ */
const K11: Key[] = [
  { t: 35.85, pos: [-1.0, 2.6, 10.6], look: [-1.6, 3.0, -1.0], fov: 56 },
  { t: 39.0, pos: [0.0, 2.2, 11.2], look: [0.0, 1.6, -4.0], fov: 58 },
  { t: 42.3, pos: [0.0, 1.6, 9.4], look: [0.0, 1.0, -4.0], fov: 56 },
];
export const S11 = ({ t, f }: Ctx) => {
  const cal = seg(t, 36.5, 36.8, E.out(E.back(2))) * (1 - seg(t, 38.9, 39.3, io)), red = seg(t, 39.66, 40.8), stamp = seg(t, 41.48, 41.7, E.out(E.cubic));
  const day = t < 37.45 ? "--" : "26", month = t < 36.95 ? "1983" : t < 38.19 ? "SEP" : "SEP 1983";
  return (<>
    <Cam t={t} keys={K11} />
    <Space t={t} red={red} shake={red * (1 - stamp)} />
    {cal > 0.01 ? <group position={[-1.6, 3.0, 1.2]} scale={cal}><Calendar p={[0, 0, 0]} month={month} day={day} s={2.6} /></group> : null}
    {stamp > 0 ? <group position={[0, 1.0, 1.6]} rotation={[0, 0, -0.18]} scale={2 - stamp}><CanvasPlane p={[0, 0, 0]} s={[5.2, 1.3]} px={[520, 130]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.globalAlpha = stamp; c.strokeStyle = "#ff2b3b"; c.lineWidth = 12; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = "#ff2b3b"; c.font = "900 80px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("A MISTAKE", W / 2, H / 2 + 4); }} /></group> : null}
    {void f}
  </>);
};

/* ============ S12 42.15 – 45.2  "The alarm was only sunlight bouncing off high clouds." ============ */
const K12: Key[] = [
  { t: 42.05, pos: [-0.6, 3.0, 11.6], look: [0.0, 3.2, -4.0], fov: 60 },
  { t: 45.3, pos: [0.6, 3.0, 10.8], look: [0.4, 3.2, -4.0], fov: 60 },
];
export const S12 = ({ t, f }: Ctx) => {
  const b1 = seg(t, 43.17, 43.6, E.out(E.quad)), b2 = seg(t, 43.71, 44.1, E.out(E.quad)), tag = seg(t, 44.52, 44.8, E.out(E.back(3)));
  const SUN: V3 = [-3.4, 7.6, -8], CL: V3 = [-0.4, -0.9, -3.0], SAT: V3 = [3.0, 5.0, -4.0];
  const mid = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  return (<>
    <Cam t={t} keys={K12} />
    <Lights warm="#fff0d0" />
    <Stars p={[0, 0, -60]} s={[200, 200]} t={t} top="#03041a" bottom="#120a40" n={220} />
    <mesh position={[0, -32, -6]}><sphereGeometry args={[30, 64, 32]} /><meshToonMaterial color="#2f6bd0" /></mesh>
    <Glow p={[0, -1.6, -4]} r={14} color="rgba(120,200,255,1)" o={0.25} />
    {Array.from({ length: 9 }, (_, i) => <Ball key={i} p={[-6 + i * 1.5, -1.4 + Math.sin(i) * 0.15, -3.4 - (i % 3) * 0.6]} r={0.9} s={[1.4, 0.5, 0.8]} color="#ffffff" ink={0.03} />)}
    <Ball p={SUN} r={2.0} color="#fff2a0" ink={0} /><Glow p={SUN} r={7} color="rgba(255,220,120,1)" o={0.85} />
    <Satellite p={SAT} rot={[0.2, -0.6, 0.1]} s={1.4} />
    {b1 > 0 ? <><Pipe a={SUN} b={mid(SUN, CL, b1)} r={0.08} color="#fff6a0" /><Glow p={mid(SUN, CL, b1)} r={0.9} color="rgba(255,240,150,1)" o={0.8} /></> : null}
    {b2 > 0 ? <><Pipe a={CL} b={mid(CL, SAT, b2)} r={0.08} color="#fff6a0" /><Glow p={mid(CL, SAT, b2)} r={0.9} color="rgba(255,240,150,1)" o={0.8} /><Glow p={CL} r={1.6} color="rgba(255,255,220,1)" o={0.9 * Math.exp(-(t - 43.71) * 3)} /></> : null}
    <group position={[SAT[0] - 1.6, SAT[1] + 1.9, SAT[2] + 0.4]} scale={tag + 0.001}><CanvasPlane p={[0, 0, 0]} s={[3.6, 0.9]} px={[540, 135]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#c0161e"; c.font = "900 40px Inter, Arial"; c.textAlign = "center"; c.fillText("\"MISSILES\" =", W / 2, 52); c.fillStyle = "#2f4cb0"; c.fillText("SUN ON CLOUDS", W / 2, 106); }} /></group>
    {void f}
  </>);
};

/* ============ S13 45.2 – 48.1  "Petrov was even reprimanded for sloppy paperwork." ============ */
const K13: Key[] = [
  { t: 45.1, pos: [1.6, 2.6, 7.6], look: [0.2, 1.9, -2.0], fov: 54 },
  { t: 48.2, pos: [0.6, 2.6, 6.8], look: [0.0, 1.9, -2.0], fov: 50 },
];
export const S13 = ({ t, f }: Ctx) => {
  const wag = t > 45.8 && t < 47.9 ? Math.sin(f * 0.9) * 0.05 : 0, stamp = seg(t, 46.06, 46.25, E.out(E.cubic)), note = seg(t, 47.38, 47.6, E.out(E.back(3)));
  return (<>
    <Cam t={t} keys={K13} />
    <Lights warm="#ffe0b0" />
    <Floor kind="plank" a="#6a4a2a" b="#5e4224" unit={1.2} w={30} d={24} />
    <WallDoor z={-7} W={30} kind="plain" a="#4a5a32" b="#44542e" base="#1a2010" />
    <SideWall x={-8} kind="plain" a="#4a5a32" b="#44542e" /><SideWall x={8} kind="plain" a="#4a5a32" b="#44542e" />
    <CanvasPlane p={[-3.2, 4.2, -6.75]} s={[2.0, 1.3]} px={[200, 130]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#c0161e"; c.fillRect(0, 0, W, H); c.strokeStyle = "#ffd23a"; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3 : 7; c.lineTo(34 + Math.cos(a) * r, 18 + Math.sin(a) * r); } c.closePath(); c.stroke(); c.lineWidth = 5; c.beginPath(); c.arc(34, 44, 13, Math.PI * 0.15, Math.PI * 1.25); c.stroke(); c.beginPath(); c.moveTo(24, 36); c.lineTo(46, 58); c.stroke(); c.beginPath(); c.moveTo(20, 40); c.lineTo(28, 32); c.stroke(); }} /><Shelf p={[5.6, 0, -6.4]} w={2.4} rows={4} seed={6} wood="#2a1a0a" /><Frame p={[0, 5.0, -6.8]} s={[1.6, 1.2]} art={4} /><Lamp p={[-6, 0, -5.6]} h={3.2} /><Rug p={[0, 0, -1.4]} s={[8, 5]} a="#7a1632" b="#d8b24a" />
    <Person p={[0.8, 0.45, -3.6]} h={3.6} look={officer(0)} f={f} shadow={false} pose={{ mood: "angry", lookX: -0.8, flip: true, armR: [0.34 + wag, 0.62], armRK: seg(t, 45.6, 45.8) }} />
    <Table p={[0.8, 0, -2.6]} w={3.6} d={1.4} h={1.8} top="#5a3a1a" leg="#3a2210" /><Box p={[0.8, 0.95, -2.6]} s={[3.4, 0.9, 1.2]} color="#4a2a14" line={2} />
    <CanvasPlane p={[0.8, 1.84, -2.3]} rot={[-Math.PI / 2 + 0.3, 0, 0]} s={[1.6, 1.0]} px={[320, 200]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.strokeStyle = "#555"; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(20, 30 + i * 18); for (let x = 20; x < W - 20; x += 14) c.lineTo(x, 30 + i * 18 + Math.sin(x * 0.3 + i) * 5); c.stroke(); } c.fillStyle = "#3a2a6a"; c.beginPath(); c.arc(220, 120, 22, 0, 7); c.fill();
      if (stamp > 0) { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.25); c.globalAlpha = stamp; c.strokeStyle = "#ff2b3b"; c.lineWidth = 8; c.strokeRect(-130, -30, 260, 60); c.fillStyle = "#ff2b3b"; c.font = "900 40px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("REPRIMAND", 0, 2); c.restore(); } }} />
    <Person p={[-1.0, 0, -0.6]} h={3.6} look={petrov} f={f + 6} pose={{ mood: t < 47.3 ? "worry" : "gulp", lookX: 0.8, hunch: 0.5, nerv: 0.3, sweat: 1, arms: "hold", armK: 0.6 }} />
    <group position={[-0.6, 4.2, -0.4]} scale={note + 0.001}><CanvasPlane p={[0, 0, 0]} s={[3.0, 0.6]} px={[600, 120]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#ffd23a"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 50px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SLOPPY PAPERWORK", W / 2, H / 2 + 3); }} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* ============ S14 48.1 – 51.95  "History turned on one man trusting his doubt over his machine." (standing on the world) ============ */
const K14: Key[] = [
  { t: 48.0, pos: [0.8, 6.0, 4.6], look: [0.0, 5.6, -4.0], fov: 50 },
  { t: 50.3, pos: [0.4, 5.4, 7.6], look: [0.0, 5.0, -4.0], fov: 56 },
  { t: 52.1, pos: [0.0, 5.0, 10.4], look: [0.0, 4.2, -4.0], fov: 58 },
];
export const S14 = ({ t, f }: Ctx) => {
  const q = seg(t, 50.55, 50.85, E.out(E.back(3))), off = seg(t, 51.2, 51.5);
  const top: V3 = [G[0], G[1] + R, G[2] + 0.2];
  return (<>
    <Cam t={t} keys={K14} />
    <Space t={t} />
    <Glow p={[8, -1, -12]} r={14} color="rgba(255,170,90,1)" o={0.5} />
    <Person p={top} sy={top[1]} h={3.0} look={{ ...petrov, hat: undefined }} f={f} pose={{ mood: "smile", arms: "chest", armK: 0.9, lookX: 0, squash: 0.03 }} />
    <group position={[top[0], top[1] + 3.6, top[2] + 0.2]} scale={q + 0.001}><CanvasPlane p={[0, 0, 0]} s={[1.2, 1.2]} px={[120, 120]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fffaf0"; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(W / 2, H / 2, 52, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#2f6bd0"; c.font = "900 80px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", W / 2, H / 2 + 5); }} /><Glow p={[0, 0, 0.1]} r={1.4} color="rgba(120,200,255,1)" o={0.6} /></group>
    <group position={[-3.8, 6.4, -3.0]} rotation={[0, 0.35, 0]}><Box p={[0, 0, -0.1]} s={[3.6, 2.2, 0.3]} color="#1b1b2a" line={3} /><MapScreen p={[0, 0, 0.06]} s={[3.3, 1.9]} t={t} n={off > 0.5 ? 0 : 5} flash={off > 0.5 ? undefined : "LAUNCH"} red={1 - off} label={off > 0.5 ? "FALSE ALARM" : "OKO"} /></group>
    {void [Ball, Cyl, io]}
  </>);
};
