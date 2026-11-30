// DEMARA v7 — part A: scenes 1-8 (the destroyer, the fake surgeon, the textbook)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Door, seg, lerp, clamp, V3 } from "../style/kit";
import { Look } from "../style/puppet";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, Lamp, Rug, Dust, WindowCity } from "../style/props";
import { Cam, Key, camAt, FaceGroup, hand, Stars, SpotCone, HangLamp, Curtain } from "../style/extra";
import { Letter, Table, WallHole, Suitcase } from "../style/extra2";
import { Portrait } from "../style/extra3";
import { Sea, Buoy, Stretcher, Book, Monitor2 } from "../style/extra4";
import { Ctx, WALK, crowd, Cloud } from "./LustigShared";

const E = Easing, io = E.inOut(E.sin);
export const demCoat: Look = { skin: "#f4d3b4", body: "#f4f4f4", outfit: "blazer", shirt: "#bfe0ff", hair: "swept", hairColor: "#2a1b12", badge: "#e5233a", shoe: "#1b1b2a" };
export const demNavy: Look = { skin: "#f4d3b4", body: "#1d2a5a", outfit: "suit", tie: "#111", hair: "swept", hairColor: "#2a1b12", hat: "#f2f2f2", shoe: "#0b0d1a" };
export const demCivil: Look = { skin: "#f4d3b4", body: "#6a5a4a", outfit: "suit", tie: "#7a1632", hair: "swept", hairColor: "#2a1b12", hat: "#3a2a1a", shoe: "#2a1a12" };
export const cyr: Look = { skin: "#f1d0b0", body: "#4a5a3a", outfit: "blazer", shirt: "#ffffff", hair: "grey", hairColor: "#b8b8c4", glasses: true, shoe: "#2a1a12" };
export const sailor = (i: number): Look => ({ ...crowd[i % 8], outfit: "shirt", body: i % 2 ? "#24306a" : "#1d2a5a", hat: "#f2f2f2", glasses: false });

/* ---------- destroyer deck (shared) ---------- */
export const Deck: React.FC<{ t: number; f: number; door?: number; roll?: boolean }> = ({ t, f, door = 0, roll = true }) => (<>
  <Lights warm="#ffd8b0" />
  <Stars p={[0, 30, -90]} s={[260, 90]} t={t} top="#141650" bottom="#ff9a5a" n={30} />
  <Glow p={[-40, 6, -88]} r={22} color="rgba(255,150,70,1)" o={0.8} /><Ball p={[-40, 5, -92]} r={6} color="#ffd27a" ink={0} />
  <Cloud p={[-30, 22, -80]} s={5} color="#ffb8a0" /><Cloud p={[24, 26, -84]} s={6} color="#f0a0b8" /><Cloud p={[2, 18, -76]} s={4} color="#ffd0b0" />
  <Box p={[-60, 1.5, -95]} s={[40, 6, 4]} color="#3a2a5a" line={2} /><Box p={[50, 2.5, -95]} s={[30, 8, 4]} color="#2a2050" line={2} />
  <Sea y={-3} t={t} />
  <group rotation={[0, 0, roll ? Math.sin(t * 0.7) * 0.012 : 0]}>
    <Surface p={[0, 0, 0]} s={[34, 12]} rot={[-Math.PI / 2, 0, 0]} kind="plank" a="#b07444" b="#a26a3c" unit={1.1} />
    <Box p={[0, -1.6, 0]} s={[34, 3.2, 12.2]} color="#2a3a6a" line={4} /><Box p={[0, 0.02, 5.6]} s={[34, 0.04, 0.3]} color="#e5233a" line={1} />
    {/* railing along the front edge and the far side */}
    {Array.from({ length: 18 }, (_, i) => <Cyl key={i} p={[-16 + i * 1.9, 0.55, 5.9]} rt={0.05} h={1.1} color="#c9d0d8" line={1} />)}
    <Box p={[0, 1.1, 5.9]} s={[34, 0.07, 0.07]} color="#c9d0d8" line={1} /><Box p={[0, 0.6, 5.9]} s={[34, 0.05, 0.05]} color="#c9d0d8" line={1} />
    {/* superstructure with a real hatch at x=-3 */}
    <Box p={[-7.0, 3.0, -4.2]} s={[6.6, 6.0, 0.4]} color="#6f86c0" line={4} /><Box p={[1.6, 3.0, -4.2]} s={[6.8, 6.0, 0.4]} color="#6f86c0" line={4} /><Box p={[-3.0, 5.15, -4.2]} s={[1.4, 1.7, 0.4]} color="#6f86c0" line={4} /><Box p={[-3.0, 0.25, -3.98]} s={[15.4, 0.5, 0.05]} color="#e5233a" line={2} />
    <Box p={[-3.0, 2.2, -5.6]} s={[1.6, 4.4, 0.2]} color="#3a4654" line={2} />
    <Door p={[-3.0, 0, -4.0]} w={1.4} h={4.3} color="#e5233a" open={door} />
    <Box p={[-2.2, 8.0, -5.0]} s={[7, 4, 3.4]} color="#8aa0d4" line={4} />
    {[-4.6, -3.0, -1.4, 0.2].map((x) => <React.Fragment key={x}><Box p={[x, 8.6, -3.25]} s={[1.0, 0.7, 0.05]} color="#ffd88a" line={2} /><Glow p={[x, 8.6, -3.0]} r={0.9} color="rgba(255,210,130,1)" o={0.45} /></React.Fragment>)}
    <Cyl p={[-2.2, 13.5, -5]} rt={0.15} h={7} color="#7e8894" line={2} /><Box p={[-2.2, 15.6, -5]} s={[3.2, 0.14, 0.14]} color="#7e8894" line={2} />
    <Box p={[-2.2, 16.4, -5]} s={[1.6, 0.6, 0.12]} rot={[0, f * 0.05, 0]} color="#c9d0d8" line={2} />
    <CanvasPlane p={[-1.1, 15.0, -5]} s={[1.4, 0.9]} px={[140, 90]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = "#e5233a"; c.fillRect(W / 2 - 12, 10, 24, H - 20); c.fillRect(W / 2 - 34, H / 2 - 12, 68, 24); }} />
    <Cyl p={[3.4, 9.2, -5.6]} rt={1.0} rb={1.2} h={4.4} color="#2a2f4a" line={3} /><Cyl p={[3.4, 10.4, -5.6]} rt={1.02} h={0.5} color="#e5233a" line={2} /><Box p={[3.4, 11.5, -5.6]} s={[2.2, 0.4, 2.2]} color="#2a2a3a" line={2} />
    <CanvasPlane p={[1.6, 4.4, -3.98]} s={[4.2, 0.8]} px={[420, 80]} draw={(c, W, H) => { c.fillStyle = "#6f86c0"; c.fillRect(0, 0, W, H); c.fillStyle = "#f2f4f8"; c.font = "900 46px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("HMCS CAYUGA  218", W / 2, H / 2 + 2); }} />
    <Buoy p={[-5.4, 2.6, -3.95]} /><Buoy p={[4.0, 2.6, -3.95]} />
    {/* gun turret, crates, rope */}
    <group position={[9.5, 0, -1.5]}><Box p={[0, 1.1, 0]} s={[3.2, 2.2, 3.0]} color="#5a72b0" line={4} /><Cyl p={[0, 2.4, 0]} rt={1.3} h={0.5} color="#4a62a0" line={3} />{[-0.4, 0.4].map((z) => <Cyl key={z} p={[2.8, 1.5, z]} rt={0.14} h={3.4} color="#5a6470" line={2} rot={[0, 0, Math.PI / 2]} />)}</group>
    <Box p={[-11.5, 0.6, -2.5]} s={[1.6, 1.2, 1.2]} color="#7a6a3a" line={3} /><Box p={[-11.3, 1.6, -2.5]} s={[1.2, 0.8, 1.0]} color="#8a7a4a" line={3} />
    <Cyl p={[6.0, 0.15, 3.6]} rt={0.7} h={0.3} color="#c9a46a" line={2} /><Cyl p={[6.0, 0.35, 3.6]} rt={0.5} h={0.12} color="#b8935a" line={2} />
    <Cyl p={[-8.0, 0.4, 4.6]} rt={0.25} h={0.8} color="#3a3a4a" line={2} /><Cyl p={[8.0, 0.4, 4.6]} rt={0.25} h={0.8} color="#3a3a4a" line={2} />
  </group>
  <Dust t={t} n={16} area={[9, 6, 5]} color="rgba(230,240,255,.85)" />
</>);

/* ============ S1 0 – 5.4  "Korea, 1951. Wounded men are carried onto the deck of a Canadian destroyer," ============ */
const K1: Key[] = [
  { t: 0, pos: [16, 13, 24], look: [-2, 2, -2], fov: 50 },
  { t: 2.2, pos: [7, 5, 14], look: [-3, 1.6, 0], fov: 54 },
  { t: 5.6, pos: [0.8, 2.4, 10.0], look: [-1.8, 1.4, 1.6], fov: 56 },
];
const TEAM = (k: number, t: number) => { const t0 = 2.0 + k * 0.35, x = lerp(-10.2 - k * 3.6, -1.0 - k * 4.2, seg(t, t0, 5.3, E.out(E.sin))); return { x, d: x - (-10.2 - k * 3.6), mv: t > t0 && t < 5.3 }; };
export const Team: React.FC<{ x: number; z: number; f: number; k: number; d: number; mv: boolean; rest?: number; blanket?: string }> = ({ x, z, f, k, d, mv, rest = 0, blanket }) => {
  const h = 3.2, hy = lerp(0.42, 0.1, rest), sy = 0.42 * h * (1 - rest) + 0.18 * rest;
  return (<>
    <Person p={[x - 2.1, 0, z]} h={h} look={sailor(k * 2)} f={f + k * 5} pose={{ mood: "worry", walk: mv ? d * WALK : undefined, speed: mv ? 0.7 : 0, armR: [0.25, hy], armRK: 1, hunch: 0.25 + 0.4 * rest, nerv: 0.2, lookX: 0.6 }} />
    <Person p={[x + 2.1, 0, z]} h={h} look={sailor(k * 2 + 1)} f={f + k * 5 + 3} pose={{ mood: "worry", walk: mv ? d * WALK : undefined, speed: mv ? 0.7 : 0, armL: [-0.25, hy], armLK: 1, hunch: 0.25 + 0.4 * rest, nerv: 0.2, lookX: 0.6 }} />
    <Stretcher p={[x, sy + (mv ? Math.abs(Math.sin(d * WALK)) * 0.04 : 0), z]} blanket={blanket} />
  </>);
};
export const S1 = ({ t, f }: Ctx) => {
  const a = TEAM(0, t), b = TEAM(1, t);
  return (<>
    <Cam t={t} keys={K1} />
    <Deck t={t} f={f} />
    <Team x={a.x} z={1.6} f={f} k={0} d={a.d} mv={a.mv} />
    <Team x={b.x} z={3.4} f={f} k={1} d={b.d} mv={b.mv} blanket="#6a5a3a" />
    <CanvasPlane p={[-12.5, 2.0, 0.6]} rot={[0, 0.5, 0]} s={[2.2, 1.0]} px={[220, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#e8e0c8"; c.fillRect(0, 0, W, H); c.fillStyle = "#1b1b2a"; c.font = "900 38px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("KOREA", W / 2, 34); c.fillStyle = "#c0261c"; c.fillText("1951", W / 2, 76); }} />
  </>);
};

/* ============ S2 5.4 – 7.7  "and the ship's surgeon rushes to meet them." ============ */
const K2: Key[] = [
  { t: 5.3, pos: [1.6, 2.3, 8.4], look: [-2.6, 1.7, -2.6], fov: 54 },
  { t: 7.8, pos: [0.4, 2.3, 7.6], look: [-1.6, 1.6, 0.2], fov: 50 },
];
export const S2 = ({ t, f }: Ctx) => {
  const door = seg(t, 5.45, 5.7, E.out(E.back(1.6))), k = seg(t, 5.65, 7.3, E.out(E.quad)), x = lerp(-3.0, -1.6, k), z = lerp(-4.6, 0.0, k), mv = t > 5.65 && t < 7.3;
  return (<>
    <Cam t={t} keys={K2} />
    <Deck t={t} f={f} door={door} />
    <Team x={-1.0} z={1.6} f={f} k={0} d={0} mv={false} rest={seg(t, 5.4, 6.0)} />
    <Team x={-5.2} z={3.4} f={f} k={1} d={0} mv={false} rest={seg(t, 5.6, 6.2)} blanket="#6a5a3a" />
    <Person p={[x, 0, z]} h={3.6} look={demCoat} f={f} pose={{ mood: t < 7.0 ? "worry" : "deadpan", walk: mv ? Math.hypot(1.4, 4.6) * k * WALK * 1.1 : undefined, speed: mv ? 1 : 0, tilt: mv ? 0.1 : 0, lookX: 0.3, nerv: 0.2, arms: mv ? "hold" : undefined, armK: 0.6 }} />
  </>);
};

/* ============ S3 7.7 – 10.9  "He has never operated on anyone in his life." (push-in, spotlight) ============ */
const K3: Key[] = [
  { t: 7.6, pos: [-0.8, 2.3, 7.4], look: [-1.6, 1.7, 0.0], fov: 48 },
  { t: 10.9, pos: [-1.2, 2.3, 5.6], look: [-1.6, 1.8, 0.0], fov: 42 },
];
export const S3 = ({ t, f }: Ctx) => {
  const dim = seg(t, 7.8, 8.6), clip = seg(t, 9.4, 9.7, E.out(E.back(2)));
  const P: V3 = [-1.6, 0, 0.0], h = 3.6;
  return (<>
    <Cam t={t} keys={K3} fovKick={[8.56]} />
    <Deck t={t} f={f} door={1} />
    <Team x={2.0} z={2.6} f={f} k={0} d={0} mv={false} rest={1} />
    <Box p={[-1.6, 5, -2.6]} s={[40, 20, 0.1]} color="#0a0c30" line={0} />
    <SpotCone p={[-1.6, 9, 0.2]} h={9} r={2.0} color="#fff6d8" o={0.2 * dim} />
    <Person p={P} h={h} look={demCoat} f={f} pose={{ mood: t < 8.5 ? "worry" : "gulp", nerv: 0.4 + 0.5 * dim, sweat: dim, lookX: Math.sin(f * 0.6) * 0.8 * dim, hunch: 0.3 * dim, armR: clip > 0 ? [0.22, 0.48] : undefined, armRK: clip }} />
    <FaceGroup p={P}><group scale={clip + 0.001}><CanvasPlane p={[hand(h, [0.22, 0.48], 0, false, 0.3)[0] + 0.15, hand(h, [0.22, 0.48], 0, false, 0.3)[1] + 0.25, 0.34]} s={[0.8, 1.0]} px={[160, 200]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#8a6a3a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fffaf0"; c.fillRect(10, 20, W - 20, H - 30); c.fillStyle = INK; c.font = "800 18px Inter, Arial"; c.textAlign = "center"; c.fillText("OPERATIONS", W / 2, 60); c.fillText("PERFORMED", W / 2, 84); c.fillStyle = "#e5233a"; c.font = "900 80px Inter, Arial"; c.fillText("0", W / 2, 170); }} /></group></FaceGroup>
    {void Shaft}
  </>);
};

/* ============ S4 10.9 – 13.1  "Ferdinand Demara is no doctor." (steel corridor, name + stamp) ============ */
const K4: Key[] = [
  { t: 10.8, pos: [1.6, 2.0, 7.0], look: [0.0, 1.8, -2.4], fov: 52 },
  { t: 13.2, pos: [0.8, 2.1, 6.2], look: [0.0, 1.8, -2.4], fov: 48 },
];
export const SteelCorridor: React.FC<{ t: number; f: number; red?: number }> = ({ t, f, red = 0 }) => (<>
  <Lights warm="#fff0d0" />
  <Floor kind="tile" a="#1c2a6e" b="#22327a" unit={1.0} w={30} d={24} />
  <SideWall x={-7} kind="plain" a="#2f4cb0" b="#2f4cb0" /><SideWall x={7} kind="plain" a="#2f4cb0" b="#2f4cb0" />
  {[1.2, 2.0, 7.6].map((y) => <Cyl key={y} p={[0, y + 0.0, -5.6]} rt={0.12} h={14} color={y > 7 ? "#ffc23a" : y > 1.5 ? "#e5233a" : "#d8b24a"} line={2} rot={[0, 0, Math.PI / 2]} />)}
  {[-4.8, 4.8].map((x) => <React.Fragment key={x}><Box p={[x, 6.2, -5.5]} s={[0.6, 0.4, 0.3]} color="#3a4654" line={2} /><Glow p={[x, 5.9, -5.2]} r={1.5} color={red > 0 ? "rgba(255,40,40,1)" : "rgba(230,240,255,1)"} o={red > 0 ? 0.4 + 0.4 * Math.abs(Math.sin(f * 0.25)) : 0.45} /></React.Fragment>)}
  <Cyl p={[5.6, 0.7, -5.3]} rt={0.22} h={1.4} color="#e5233a" line={2} />
  <Dust t={t} area={[6, 5, 4]} color="rgba(220,235,255,.9)" />
</>);
export const S4 = ({ t, f }: Ctx) => {
  const tag = seg(t, 11.44, 11.7, E.out(E.back(3))), stamp = seg(t, 12.15, 12.35, E.out(E.cubic));
  const P: V3 = [0, 0, -1.6];
  return (<>
    <Cam t={t} keys={K4} />
    <SteelCorridor t={t} f={f} />
    <WallDoor z={-6} W={14} kind="plain" a="#3a5ac0" b="#3a5ac0" door={{ x: -3.2, w: 1.6, h: 4.2 }} base="#141650" />
    <Door p={[-3.2, 0, -5.9]} w={1.6} h={4.2} color="#d8dee8" />
    <CanvasPlane p={[-3.2, 4.8, -5.85]} s={[2.4, 0.5]} px={[480, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#f2f4f8"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 40px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SURGEON  LT. J. CYR", W / 2, H / 2 + 2); }} />
    <CanvasPlane p={[2.6, 3.4, -5.85]} s={[1.6, 2.0]} px={[160, 200]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = "#e5233a"; c.fillRect(W / 2 - 18, 30, 36, 110); c.fillRect(W / 2 - 55, 67, 110, 36); c.fillStyle = INK; c.font = "900 26px Inter, Arial"; c.textAlign = "center"; c.fillText("SICK BAY →", W / 2, 180); }} />
    <Person p={P} h={3.6} look={demCoat} f={f} pose={{ mood: t < 12.1 ? "smile" : "gulp", nerv: t > 12.15 ? 0.5 : 0, sweat: t > 12.3 ? 1 : 0, arms: "hold", armK: 0.5, lookX: t > 12.2 ? -0.6 : 0 }} />
    <group position={[0, 3.95, -1.3]} scale={tag + 0.001}><CanvasPlane p={[0, 0, 0]} s={[2.6, 0.62]} px={[520, 124]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = "#1d2a5a"; c.fillRect(0, 0, W, 30); c.fillStyle = "#fff"; c.font = "900 22px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("REAL NAME", W / 2, 16); c.fillStyle = INK; c.font = "900 46px Inter, Arial"; c.fillText("FERDINAND DEMARA", W / 2, 80); }} /></group>
    {stamp > 0 ? <group position={[0, 1.9, -1.2]} rotation={[0, 0, -0.22]} scale={2.0 - stamp}><CanvasPlane p={[0, 0, 0]} s={[2.4, 0.7]} px={[480, 140]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.globalAlpha = stamp; c.strokeStyle = "#e5233a"; c.lineWidth = 12; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = "#e5233a"; c.font = "900 66px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("NOT A DOCTOR", W / 2, H / 2 + 4); }} /></group> : null}
  </>);
};

/* ============ S5 13.1 – 16.85  "He borrowed the name and credentials of a real physician, Joseph Cyr," (Canadian clinic) ============ */
const K5: Key[] = [
  { t: 13.0, pos: [2.4, 2.5, 8.2], look: [0.4, 1.8, -2.0], fov: 54 },
  { t: 15.5, pos: [0.8, 2.6, 7.6], look: [-0.2, 1.9, -2.4], fov: 52 },
  { t: 16.95, pos: [0.0, 2.6, 7.2], look: [-0.6, 2.0, -2.6], fov: 50 },
];
export const Clinic: React.FC<{ t: number; f: number }> = ({ t, f }) => (<>
  <Lights warm="#ffe2b0" />
  <Floor kind="plank" a="#8a5a32" b="#7a4a2a" unit={1.3} w={30} d={26} />
  <WallDoor z={-7} W={30} kind="wood" a="#a8784a" b="#9a6c40" base="#4a2a14" />
  <SideWall x={-8} kind="wood" a="#a8784a" b="#9a6c40" /><SideWall x={8} kind="wood" a="#a8784a" b="#9a6c40" />
  <WindowCity p={[4.6, 4.4, -6.9]} s={[2.6, 3.2]} /><Curtain p={[3.0, 4.5, -6.8]} s={[0.8, 5]} color="#2f5a3a" /><Curtain p={[6.2, 4.5, -6.8]} s={[0.8, 5]} color="#2f5a3a" />
  <Shelf p={[-6.2, 0, -6.4]} w={2.6} rows={5} seed={11} wood="#4a2a14" /><Plant p={[6.8, 0, -5.6]} s={1.4} /><Lamp p={[-3.8, 0, -6]} h={3.2} />
  <Box p={[6.2, 1.0, -3.4]} s={[1.0, 2.0, 2.6]} color="#e8eef2" line={3} /><Box p={[6.2, 2.1, -3.4]} s={[1.1, 0.2, 2.7]} color="#cfd8e0" line={2} />
  <Rug p={[0, 0, -1.4]} s={[8, 5]} a="#2f5a3a" b="#d8b24a" />
  <Dust t={t} area={[6, 5, 4]} />{void f}
</>);
const MD = (title: string) => (c: CanvasRenderingContext2D, W: number, H: number) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.strokeStyle = "#d8b24a"; c.lineWidth = 8; c.strokeRect(6, 6, W - 12, H - 12); c.fillStyle = INK; c.font = "900 24px Georgia, serif"; c.textAlign = "center"; c.fillText(title, W / 2, 50); c.font = "800 30px Georgia, serif"; c.fillText("Joseph C. Cyr", W / 2, 100); c.fillStyle = "#c0261c"; c.beginPath(); c.arc(W / 2, H - 46, 22, 0, 7); c.fill(); };
export const S5 = ({ t, f }: Ctx) => {
  const reach = seg(t, 13.25, 13.6, io), take = t > 13.6, lift = seg(t, 13.6, 13.9, io), tuck = seg(t, 14.2, 14.6, io), lab = seg(t, 15.99, 16.25, E.out(E.back(3)));
  const D: V3 = [1.4, 0, -1.0], h = 3.6;
  const armL: [number, number] = !take ? [lerp(-0.18, -0.42, reach), lerp(0.4, 0.46, reach)] : tuck < 1 ? [lerp(-0.3, 0.06, tuck), lerp(0.55, 0.36, tuck)] : [-0.18, 0.4];
  const hp = hand(h, armL, 0, false, 0.32);
  return (<>
    <Cam t={t} keys={K5} />
    <Clinic t={t} f={f} />
    <CanvasPlane p={[-1.2, 4.6, -6.85]} s={[2.0, 1.5]} px={[200, 150]} frame="#d8b24a" draw={MD("DOCTOR OF MEDICINE")} />
    {/* the real Dr. Cyr, dozing behind his desk */}
    <Person p={[-1.2, 0.45, -3.6]} h={3.4} look={cyr} f={f} shadow={false} pose={{ mood: "deadpan", hunch: 0.5, tilt: -0.12, lookX: 0, squash: 0.02 * Math.sin(f * 0.12) }} />
    <CanvasPlane p={[-0.4, 3.4, -3.4]} s={[0.8, 0.6]} px={[80, 60]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 30px Inter, Arial"; c.fillText("z", 6 + Math.sin(t * 3) * 3, 50); c.font = "900 22px Inter, Arial"; c.fillText("z", 40, 26 + Math.sin(t * 3 + 1) * 3); }} />
    <group position={[-1.2, 4.1, -3.2]} scale={lab + 0.001}><CanvasPlane p={[0, 0, 0]} s={[2.6, 0.55]} px={[520, 110]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#2f7a3a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 50px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("DR. JOSEPH CYR", W / 2, H / 2 + 3); }} /></group>
    <Table p={[-1.0, 0, -2.5]} w={3.4} d={1.4} h={1.8} top="#5a3a1a" leg="#3a2210" /><Box p={[-1.0, 0.95, -2.5]} s={[3.2, 0.9, 1.2]} color="#4a2a14" line={2} />
    <Cyl p={[-2.2, 1.95, -2.6]} rt={0.14} h={0.3} color="#2f7a3a" line={2} /><Box p={[-1.6, 1.86, -2.4]} s={[0.7, 0.1, 0.5]} color="#fffaf0" line={1} />
    {!take ? <group position={[0.2, 1.84, -2.2]} rotation={[-Math.PI / 2, 0, 0.2]}><CanvasPlane p={[0, 0, 0]} s={[0.8, 0.6]} px={[200, 150]} frame={INK} draw={MD("MEDICAL LICENSE")} /></group> : null}
    {/* Demara (civilian) borrows the papers into his briefcase */}
    <Person p={D} h={h} look={demCivil} f={f} pose={{ mood: t < 14.6 ? "smile" : "grin", lookX: -0.8, armL, armLK: 1, armR: [0.22, 0.3], armRK: 1, hunch: 0.25 * reach, tilt: -0.08 * reach }} />
    <FaceGroup p={D}>
      <Suitcase p={[hand(h, [0.22, 0.3], 0, false, 0.3)[0] + 0.05, hand(h, [0.22, 0.3], 0, false, 0.3)[1] - 0.55, 0.3]} s={0.9} open={seg(t, 14.0, 14.2) * (1 - seg(t, 14.6, 14.8))} color="#4a2a14" />
      {take && tuck < 1 ? <CanvasPlane p={[hp[0] - 0.1, hp[1] + 0.25 - 0.3 * tuck, 0.36]} s={[0.8 * (1 - 0.5 * tuck), 0.6 * (1 - 0.5 * tuck) * Math.max(0.2, lift)]} px={[200, 150]} frame={INK} draw={MD("MEDICAL LICENSE")} /> : null}
    </FaceGroup>
    {void [Portrait, Frame, clamp]}
  </>);
};

/* ============ S6 16.85 – 20.2  "...and the Navy, short on doctors, never checked twice." (recruiting office) ============ */
const K6: Key[] = [
  { t: 16.8, pos: [-1.4, 2.4, 8.2], look: [0.0, 1.8, -2.0], fov: 56 },
  { t: 20.3, pos: [0.4, 2.4, 6.8], look: [0.4, 1.9, -2.4], fov: 50 },
];
export const S6 = ({ t, f }: Ctx) => {
  const give = seg(t, 17.2, 17.6, io) * (1 - seg(t, 17.9, 18.1)), slide = seg(t, 17.6, 18.0, E.out(E.quad)), stampK = seg(t, 18.85, 18.98, E.in(E.quad)) * (1 - seg(t, 19.05, 19.3)), stamped = seg(t, 18.98, 19.1), check = seg(t, 19.27, 19.4), blink = t > 19.55 ? Math.abs(Math.sin(f * 0.4)) : 0;
  const O: V3 = [0.9, 0.45, -3.6], oh = 3.5;
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#e8eeff" />
    <Floor kind="tile" a="#f2c85a" b="#e6b848" unit={1.4} w={30} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#3a4a7a" b="#344476" base="#1a2240" />
    <SideWall x={-8} kind="plain" a="#3a4a7a" b="#344476" /><SideWall x={8} kind="plain" a="#3a4a7a" b="#344476" />
    <CanvasPlane p={[0.6, 6.4, -6.85]} s={[6.4, 1.2]} px={[640, 120]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = "#c0261c"; c.font = "900 46px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("NAVY NEEDS DOCTORS!", W / 2, 44); c.fillStyle = "#1d2a5a"; c.font = "800 30px Inter, Arial"; c.fillText("ROYAL CANADIAN NAVY", W / 2, 92); }} />
    {/* empty applicant chairs: short on doctors */}
    {[-6, -5, -4].map((x) => <React.Fragment key={x}><Box p={[x, 0.55, -4.6]} s={[0.8, 0.1, 0.8]} color="#7a1632" line={2} /><Box p={[x, 1.0, -4.95]} s={[0.8, 0.8, 0.1]} color="#7a1632" line={2} />{[-0.3, 0.3].map((dx) => <Box key={dx} p={[x + dx, 0.25, -4.6]} s={[0.08, 0.5, 0.08]} color="#2b3350" line={1} />)}</React.Fragment>)}
    <CanvasPlane p={[-5, 2.6, -5.0]} s={[2.4, 0.6]} px={[240, 60]} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("APPLICANTS: 0", W / 2, H / 2 + 2); }} />
    {/* checklist board */}
    <Box p={[5.2, 3.6, -6.85]} s={[3.2, 2.4, 0.1]} color="#5a3a1a" line={3} />
    <CanvasPlane p={[5.2, 3.6, -6.78]} s={[3.0, 2.2]} px={[300, 220]} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 26px Inter, Arial"; c.fillText("CHECKLIST", 20, 36); c.font = "800 24px Inter, Arial"; const rows = ["NAME", "PAPERS", "CHECK TWICE"]; rows.forEach((r, i) => { const y = 80 + i * 50; c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(20, y - 22, 28, 28); c.fillStyle = i === 2 && blink > 0.5 ? "#e5233a" : INK; c.fillText(r, 62, y); if ((i === 0 && check > 0) || (i === 1 && check > 0.5)) { c.strokeStyle = "#1f9a4a"; c.lineWidth = 6; c.beginPath(); c.moveTo(22, y - 10); c.lineTo(32, y); c.lineTo(50, y - 26); c.stroke(); } }); }} />
    <Plant p={[7, 0, -5.6]} s={1.4} /><Frame p={[-2.8, 4.4, -6.8]} s={[1.4, 1.1]} art={2} /><Rug p={[0, 0, -1.4]} s={[8, 5]} a="#1d2a5a" b="#d8b24a" />
    {/* officer, not even looking (reading his paper) */}
    <Person p={O} h={oh} look={{ ...sailor(3), outfit: "suit", tie: "#111", body: "#1d2a5a" }} f={f} shadow={false} pose={{ mood: "deadpan", lookX: 0.9, armR: [lerp(0.2, 0.28, stampK), lerp(0.5, 0.42, stampK) + 0.08 * (1 - stampK)], armRK: 1, armL: [-0.22, 0.55], armLK: 1 }} />
    <FaceGroup p={O}><Box p={[hand(oh, [0.24, 0.5], 0, false, 0.3)[0], hand(oh, [0.24, 0.5], 0, false, 0.3)[1] + 0.1 - 0.25 * stampK, 0.34]} s={[0.22, 0.3, 0.22]} color="#7a1632" line={2} /><CanvasPlane p={[hand(oh, [-0.22, 0.55], 0, false, 0.3)[0] - 0.15, hand(oh, [-0.22, 0.55], 0, false, 0.3)[1] + 0.2, 0.34]} s={[0.8, 0.6]} px={[160, 120]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#f2ead6"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 20px Georgia, serif"; c.fillText("SPORTS", 10, 26); c.fillStyle = "#777"; for (let y = 40; y < H - 6; y += 12) c.fillRect(10, y, W - 20, 4); }} /></FaceGroup>
    <Table p={[0.9, 0, -2.5]} w={3.4} d={1.4} h={1.8} top="#5a3a1a" leg="#3a2210" /><Box p={[0.9, 0.95, -2.5]} s={[3.2, 0.9, 1.2]} color="#4a2a14" line={2} />
    {slide > 0 ? <group position={[lerp(-0.6, 0.9, slide), 1.84, -2.3]} rotation={[-Math.PI / 2 + 0.25, 0, 0]}><Letter p={[0, 0, 0]} s={1.1} seal={false} head="J. CYR, M.D." headColor="#2f7a3a" stamp={stamped} stampText="ACCEPTED" stampColor="#1f9a4a" /></group> : null}
    <Person p={[-1.8, 0, -1.0]} h={3.6} look={demCivil} f={f} pose={{ mood: t < 19.0 ? "smile" : "grin", lookX: 1, armR: give > 0 ? [lerp(0.2, 0.4, give), 0.48] : undefined, armRK: give, tilt: 0.05 * give }} />
    {give > 0 && slide === 0 ? <FaceGroup p={[-1.8, 0, -1.0]}><Letter p={[hand(3.6, [lerp(0.2, 0.4, give), 0.48], 0, false, 0.3)[0] + 0.15, hand(3.6, [0.3, 0.48], 0, false, 0.3)[1] + 0.2, 0.34]} s={0.8} seal={false} head="J. CYR, M.D." headColor="#2f7a3a" /></FaceGroup> : null}
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* ============ S7 20.2 – 23.65  "Now men are bleeding out, so he retreats to his cabin," (red alarm, real door) ============ */
const K7: Key[] = [
  { t: 20.1, pos: [1.8, 2.5, 8.2], look: [0.4, 1.7, -1.0], fov: 56 },
  { t: 22.3, pos: [0.0, 2.4, 7.6], look: [-1.2, 1.7, -1.6], fov: 54 },
  { t: 23.75, pos: [-2.0, 2.3, 6.4], look: [-3.6, 1.8, -3.8], fov: 52 },
];
export const S7 = ({ t, f }: Ctx) => {
  const back = seg(t, 22.08, 22.7, io), toDoor = seg(t, 22.7, 23.15, io), reachK = seg(t, 22.95, 23.1), door = seg(t, 23.05, 23.3, io), inside = seg(t, 23.25, 23.65, E.linear);
  let x = lerp(0.6, -1.2, back), z = lerp(0.0, -0.6, back);
  if (toDoor > 0) { x = lerp(-1.2, -4.0, toDoor); z = lerp(-0.6, -3.4, toDoor); }
  if (inside > 0) { z = lerp(-3.4, -5.8, inside); }
  const dist = Math.hypot(1.8, 0.6) * back + Math.hypot(2.8, 2.8) * toDoor + 2.4 * inside, mv = (t > 22.08 && t < 22.95) || t > 23.25;
  return (<>
    <Cam t={t} keys={K7} />
    <SteelCorridor t={t} f={f} red={1} />
    <WallDoor z={-4} W={14} kind="plain" a="#3a5ac0" b="#3a5ac0" door={{ x: -4.0, w: 1.6, h: 4.2 }} base="#141650" />
    <Box p={[-4.0, 2.1, -7.6]} s={[3, 4.2, 0.2]} color="#c8a878" line={2} /><Glow p={[-4.0, 2.2, -5.4]} r={2} color="rgba(255,220,150,1)" o={0.4 * door} />
    <Door p={[-4.0, 0, -3.9]} w={1.6} h={4.2} color="#d8dee8" open={door} />
    <CanvasPlane p={[-4.0, 4.7, -3.85]} s={[1.8, 0.4]} px={[360, 80]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#f2f4f8"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 40px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CABIN 3", W / 2, H / 2 + 2); }} />
    <Cyl p={[2.6, 5.8, -3.8]} rt={0.25} h={0.4} color="#e5233a" line={2} /><Glow p={[2.6, 5.8, -3.5]} r={3} color="rgba(255,30,30,1)" o={0.35 + 0.45 * Math.abs(Math.sin(f * 0.3))} />
    <Stretcher p={[2.8, 0.18, 0.8]} rotY={0.3} /><Stretcher p={[4.2, 0.18, -1.8]} rotY={-0.2} blanket="#6a5a3a" />
    <Monitor2 p={[1.2, 1.6, -2.8]} t={t} bpm={140} />
    {[[1.6, 1.6], [4.6, -0.6]].map(([sx, sz], i) => <Person key={i} p={[sx, 0, sz]} h={3.2} look={sailor(i + 4)} f={f + i * 6} pose={{ mood: "shock", lookX: -1, flip: true, hunch: 0.5, arms: "box", armK: 0.7, nerv: 0.7, sweat: 1 }} />)}
    <Person p={[x, 0, z]} h={3.6} look={demCoat} f={f} pose={{ mood: t < 22.0 ? "shock" : "gulp", nerv: 0.8, sweat: 1, walk: mv ? dist * WALK : undefined, speed: mv ? 0.8 : 0, flip: toDoor === 0 ? false : true, lookX: toDoor > 0 ? -1 : 0.6, armR: reachK > 0 && door < 1 ? [0.36, 0.48] : undefined, armRK: reachK, hunch: 0.35 }} />
  </>);
};

/* ============ S8 23.65 – 26.05  "opens a surgical textbook, and reads." (cabin, high angle) ============ */
const K8: Key[] = [
  { t: 23.55, pos: [0.8, 4.4, 5.6], look: [0.0, 1.8, -2.4], fov: 50 },
  { t: 26.15, pos: [0.4, 3.6, 4.8], look: [0.0, 2.0, -2.6], fov: 46 },
];
export const S8 = ({ t, f }: Ctx) => {
  const open = seg(t, 23.73, 24.05, io), flip = seg(t, 24.6, 25.9, E.linear) * 5;
  const P: V3 = [0, 0.45, -3.6];
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe2b0" />
    <Floor kind="plank" a="#6a5a4a" b="#5e4e40" unit={1.0} w={20} d={20} />
    <WallDoor z={-6} W={16} kind="plain" a="#2f7a5a" b="#2a7054" base="#143a2a" />
    <SideWall x={-5} kind="plain" a="#2f7a5a" b="#2a7054" /><SideWall x={5} kind="plain" a="#2f7a5a" b="#2a7054" />
    {/* porthole with the sea */}
    <group position={[2.6, 4.0, -5.85]}><Cyl p={[0, 0, 0]} rt={0.9} h={0.2} color="#c9a24a" line={3} rot={[Math.PI / 2, 0, 0]} /><CanvasPlane p={[0, 0, 0.12]} s={[1.4, 1.4]} px={[140, 140]} draw={(c, W, H) => { c.save(); c.beginPath(); c.arc(W / 2, H / 2, W / 2, 0, 7); c.clip(); c.fillStyle = "#8aa0c0"; c.fillRect(0, 0, W, H); const y = H * 0.55 + Math.sin(t * 1.6) * 10; c.fillStyle = "#2f5f8a"; c.fillRect(0, y, W, H); c.restore(); }} /></group>
    {/* bunk, locker, books */}
    <Box p={[-3.4, 0.7, -4.2]} s={[2.6, 1.4, 3.4]} color="#5a6470" line={3} /><Box p={[-3.4, 1.5, -4.2]} s={[2.4, 0.3, 3.2]} color="#e8e0d0" line={2} /><Box p={[-3.4, 1.75, -5.4]} s={[1.6, 0.3, 0.7]} color="#ffffff" line={2} />
    <Box p={[4.0, 2.0, -4.6]} s={[1.4, 4.0, 1.4]} color="#7e8894" line={3} /><Shelf p={[0.0, 3.2, -5.9]} w={2.2} rows={1} seed={3} wood="#5a3a1a" />
    <group rotation={[0, 0, Math.sin(t * 1.2) * 0.12]} position={[0, 0, 0]}><HangLamp p={[0.0, 6.2, -2.8]} color="#2f5a3a" /></group>
    {/* Demara at the desk with the textbook */}
    <Person p={P} h={3.6} look={demCoat} f={f} shadow={false} pose={{ mood: t < 24.6 ? "worry" : "deadpan", nerv: 0.4, sweat: 1, lookX: t > 25.3 ? Math.sin(f * 0.9) * 0.9 : 0, hunch: 0.45, armR: [0.24, 0.5], armRK: open, armL: [-0.24, 0.5], armLK: open }} />
    <Table p={[0.0, 0, -2.6]} w={3.2} d={1.4} h={1.8} top="#5a3a1a" leg="#3a2210" /><Box p={[0.0, 0.95, -2.6]} s={[3.0, 0.9, 1.2]} color="#4a2a14" line={2} />
    <Book p={[0.0, 1.84, -2.4]} rot={[0.35, 0, 0]} s={1.3} open={open} flip={flip} title="SURGERY" />
    <Glow p={[0.0, 2.3, -2.4]} r={1.6} color="rgba(255,240,190,1)" o={0.4 * open} />
    <Lamp p={[-1.3, 1.8, -3.0]} h={1.1} color="#ffe0a0" /><Cyl p={[1.3, 1.95, -2.9]} rt={0.12} h={0.25} color="#ffffff" line={2} />
    <Dust t={t} area={[4, 4, 3]} />
    {void [Shaft, Portrait]}
  </>);
};
