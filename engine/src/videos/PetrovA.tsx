// PETROV v10 — part A: scenes 1-7 (the alarm, the protocol, the stakes, the doubt)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Clock, seg, lerp, clamp, V3 } from "../style/kit";
import { Look } from "../style/puppet";
import { Floor, WallDoor, SideWall, Glow, Shaft, Frame, Lamp, Rug, Dust } from "../style/props";
import { Cam, Key, FaceGroup, hand, Stars, SpotCone, Curtain } from "../style/extra";
import { Table, Chandelier, Flag } from "../style/extra2";
import { Beacon, Console, MapScreen, RedPhone, Missile, Radar } from "../style/extra6";
import { Ctx, crowd } from "./LustigShared";

const E = Easing, io = E.inOut(E.sin);
export const petrov: Look = { skin: "#f1d0b0", body: "#4a5a32", outfit: "suit", tie: "#1b1b1b", hair: "short", hairColor: "#3a2a1a", hat: "#4a5a32", badge: "#ffd23a", shoe: "#1b1b1b" };
export const officer = (i: number): Look => ({ ...crowd[(i + 2) % 8], outfit: "suit", tie: "#1b1b1b", body: ["#3a4a2a", "#4a3a2a", "#2a3a2a"][i % 3], hat: ["#3a4a2a", "#4a3a2a", "#2a3a2a"][i % 3], hair: "grey", hairColor: "#c8c8d0", badge: "#ffd23a" });

/* ---------- Serpukhov-15 bunker (shared) ---------- */
export const Bunker: React.FC<{ t: number; f: number; alarm?: number; n?: number; flash?: string; dream?: boolean }> = ({ t, f, alarm = 1, n = 0, flash, dream }) => (<>
  <Lights warm={alarm > 0 ? "#ffb0a0" : "#d8f0ff"} />
  <Floor kind="tile" a="#1a2a3a" b="#162636" unit={1.2} w={34} d={28} />
  <WallDoor z={-7} W={30} kind="plain" a="#2a4a5a" b="#264656" base="#0a1a22" />
  <SideWall x={-9} kind="plain" a="#2a4a5a" b="#264656" /><SideWall x={9} kind="plain" a="#2a4a5a" b="#264656" />
  <Box p={[0, 8.6, -6.8]} s={[30, 0.6, 0.6]} color="#1a3040" line={2} />
  {[-6, 6].map((x) => <Cyl key={x} p={[x, 4.5, -6.6]} rt={0.4} h={9} color="#1f3a4a" line={2} />)}
  {[1.2, 2.0].map((y) => <Cyl key={y} p={[0, 7.4 + y * 0.4, -6.4]} rt={0.12} h={30} color={y > 1.5 ? "#ffc23a" : "#c0161e"} line={2} rot={[0, 0, Math.PI / 2]} />)}
  <MapScreen p={[0, 4.8, -6.7]} s={[10, 4.6]} t={t} n={n} flash={flash} red={alarm > 0 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 6)) * (flash ? 1 : 0.4) : 0} />
  <Glow p={[0, 4.8, -6.0]} r={6} color={alarm > 0 ? "rgba(255,40,40,1)" : "rgba(80,220,240,1)"} o={0.28} />
  {[[-7.6, 6.6, -6.4], [7.6, 6.6, -6.4], [-8.6, 5.0, -2], [8.6, 5.0, -2]].map(([x, y, z], i) => <Beacon key={i} p={[x, y, z]} t={t + i * 0.4} on={alarm} />)}
  <Console p={[-5.4, 0, -3.2]} w={3.2} t={t} rot={[0, 0.5, 0]} /><Console p={[5.4, 0, -3.2]} w={3.2} t={t + 1} rot={[0, -0.5, 0]} />
  <Person p={[-5.6, 0, -2.0]} h={3.2} look={{ ...crowd[1], outfit: "shirt", body: "#4a5a32", hat: "#4a5a32" }} f={f + 5} pose={{ mood: alarm > 0 ? "shock" : "deadpan", lookX: 0.8, nerv: alarm > 0 ? 0.6 : 0, sweat: alarm > 0 ? 1 : 0 }} />
  <Person p={[5.6, 0, -2.0]} h={3.2} look={{ ...crowd[4], outfit: "shirt", body: "#4a5a32", hat: "#4a5a32" }} f={f + 9} pose={{ mood: alarm > 0 ? "worry" : "deadpan", lookX: -0.8, flip: true, nerv: alarm > 0 ? 0.6 : 0, arms: alarm > 0 ? "head" : undefined, armK: 0.7 }} />
  <Clock p={[-7.0, 6.0, -6.6]} r={0.7} t={t} />
  {dream ? null : <Dust t={t} area={[7, 5, 5]} color={alarm > 0 ? "rgba(255,170,160,.85)" : "rgba(200,240,255,.85)"} />}
</>);
/* Petrov's duty desk with the red phone */
export const Desk: React.FC<{ f: number; lift?: number; glow?: number }> = ({ f, lift = 0, glow = 0 }) => (<>
  <Table p={[0, 0, -0.6]} w={3.2} d={1.4} h={1.6} top="#3a4a3a" leg="#1a2a1a" /><Box p={[0, 0.8, -0.6]} s={[3.0, 0.8, 1.2]} color="#2a3a2a" line={2} />
  <group position={[1.15, 1.62, -0.7]} scale={0.7}><RedPhone p={[0, 0, 0]} lift={lift} glow={glow} f={f} /></group>
  <Box p={[-0.7, 1.64, -0.4]} s={[0.9, 0.08, 0.6]} color="#f2ead6" line={2} /><Cyl p={[-1.2, 1.75, -0.7]} rt={0.12} h={0.25} color="#f2f2f2" line={2} />
</>);

/* ============ S1 0 – 4.15  "Red lights flood the bunker. A screen flashes LAUNCH." ============ */
const K1: Key[] = [
  { t: 0, pos: [0, 5.6, 14], look: [0, 4.2, -5], fov: 56 },
  { t: 4.3, pos: [0, 3.0, 8.8], look: [0, 3.4, -4], fov: 54 },
];
export const S1 = ({ t, f }: Ctx) => {
  const on = seg(t, 0.25, 0.5), flash = t > 3.34 && Math.sin(t * 14) > -0.3 ? "LAUNCH" : undefined;
  return (<>
    <Cam t={t} keys={K1} fovKick={[3.34]} />
    <Bunker t={t} f={f} alarm={on} flash={flash} />
    <Person p={[0, 0.45, -1.8]} h={3.6} look={petrov} f={f} shadow={false} pose={{ mood: t < 3.3 ? "deadpan" : "shock", lookX: t > 1.9 ? 0 : 0.3, nerv: t > 3.4 ? 0.5 : 0, squash: t > 3.34 && t < 3.6 ? 0.08 : 0 }} />
    <Desk f={f} />
  </>);
};

/* ============ S2 4.15 – 10.1  "Lieutenant Colonel Stanislav Petrov watches a satellite report one American missile, then four more." ============ */
const K2: Key[] = [
  { t: 4.05, pos: [2.2, 2.4, 6.6], look: [0.2, 2.0, -1.5], fov: 52 },
  { t: 7.4, pos: [1.4, 3.4, 5.6], look: [0.0, 4.4, -6.5], fov: 54 },
  { t: 10.2, pos: [0.8, 3.6, 5.0], look: [0.0, 4.6, -6.5], fov: 50 },
];
export const S2 = ({ t, f }: Ctx) => {
  const n = t < 7.78 ? 0 : t < 9.27 ? 1 : Math.min(5, 1 + Math.floor(seg(t, 9.27, 9.7, E.linear) * 4.99)), tag = seg(t, 4.94, 5.2, E.out(E.back(3)));
  return (<>
    <Cam t={t} keys={K2} fovKick={[7.78, 9.65]} />
    <Bunker t={t} f={f} n={n} flash={n > 0 && Math.sin(t * 10) > 0 ? "LAUNCH" : undefined} />
    <Person p={[0, 0.45, -1.8]} h={3.6} look={petrov} f={f} shadow={false} pose={{ mood: n === 0 ? "worry" : n === 1 ? "shock" : "gulp", lookX: t > 6.2 ? -0.2 : 0.4, nerv: 0.4 + 0.1 * n, sweat: n > 0 ? 1 : 0 }} />
    <Desk f={f} />
    <group position={[0, 4.1, -1.5]} scale={tag + 0.001}><CanvasPlane p={[0, 0, 0]} s={[2.8, 0.6]} px={[560, 120]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#c0161e"; c.fillRect(0, 0, W, 30); c.fillStyle = "#fff"; c.font = "900 22px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("DUTY OFFICER", W / 2, 16); c.fillStyle = INK; c.font = "900 46px Inter, Arial"; c.fillText("LT. COL. S. PETROV", W / 2, 80); }} /></group>
  </>);
};

/* ============ S3 10.1 – 13.55  "His job is simple: pick up the phone and tell his commanders." ============ */
const K3: Key[] = [
  { t: 10.0, pos: [1.6, 3.4, 4.6], look: [0.4, 1.8, -1.0], fov: 50 },
  { t: 13.7, pos: [0.8, 3.0, 4.2], look: [0.2, 2.2, -1.2], fov: 48 },
];
export const S3 = ({ t, f }: Ctx) => {
  const card = seg(t, 10.76, 11.0, E.out(E.back(2.5))), step1 = t > 11.32, step2 = t > 12.39, chain = seg(t, 12.8, 13.3, io);
  return (<>
    <Cam t={t} keys={K3} />
    <Bunker t={t} f={f} n={5} />
    <Person p={[0, 0.45, -1.8]} h={3.6} look={petrov} f={f} shadow={false} pose={{ mood: "worry", lookX: 0.5, nerv: 0.5, sweat: 1 }} />
    <Desk f={f} glow={t > 11.72 ? 1 : 0} />
    <group position={[-1.6, 3.4, -1.0]} scale={card + 0.001}><CanvasPlane p={[0, 0, 0]} s={[2.4, 1.5]} px={[480, 300]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#c0161e"; c.fillRect(0, 0, W, 54); c.fillStyle = "#fff"; c.font = "900 38px Inter, Arial"; c.textAlign = "center"; c.fillText("PROTOCOL", W / 2, 40); c.textAlign = "left"; c.fillStyle = INK; c.font = "800 34px Inter, Arial"; c.fillText((step1 ? "☑ " : "☐ ") + "PICK UP PHONE", 24, 130); c.fillText((step2 ? "☑ " : "☐ ") + "REPORT UP", 24, 200); c.fillStyle = "#c0161e"; c.font = "900 30px Inter, Arial"; c.fillText("NO DELAY", 24, 270); }} /></group>
    <group position={[1.9, 3.6, -1.0]} scale={chain + 0.001}><CanvasPlane p={[0, 0, 0]} s={[1.6, 1.9]} px={[320, 380]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#1b1b2a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; ["KREMLIN", "COMMAND", "PETROV"].forEach((s, i) => { c.fillText(s, W / 2, 70 + i * 120); if (i < 2) { c.fillStyle = "#ff3b3b"; c.fillText("▲", W / 2, 128 + i * 120); c.fillStyle = "#ffd23a"; } }); }} /></group>
  </>);
};

/* ============ S4 13.55 – 18.3  "Soviet leaders are on edge, convinced Washington is preparing a first strike." (Kremlin war room) ============ */
const K4: Key[] = [
  { t: 13.45, pos: [-3.6, 3.4, 8.2], look: [0, 2.2, -2.2], fov: 56 },
  { t: 16.0, pos: [0.0, 3.6, 8.6], look: [0, 2.4, -2.2], fov: 56 },
  { t: 18.4, pos: [3.2, 3.2, 7.6], look: [0.4, 2.6, -2.6], fov: 54 },
];
export const S4 = ({ t, f }: Ctx) => {
  const strike = seg(t, 17.38, 17.65, E.out(E.back(3))), arrows = seg(t, 16.17, 17.4, E.linear);
  const gens: [number, number, number][] = [[-2.4, -3.6, 0], [0, -4.0, 1], [2.4, -3.6, 2]];
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#ffd0a0" />
    <Floor kind="carpet" a="#7a1020" b="#6e0e1c" unit={1.4} w={30} d={24} />
    <WallDoor z={-7} W={30} kind="plain" a="#9a1a2a" b="#921828" base="#d8b24a" />
    <SideWall x={-8} kind="plain" a="#9a1a2a" b="#921828" /><SideWall x={8} kind="plain" a="#9a1a2a" b="#921828" />
    <Curtain p={[-5.6, 4.6, -6.8]} s={[2.2, 8]} color="#d8b24a" /><Curtain p={[5.6, 4.6, -6.8]} s={[2.2, 8]} color="#d8b24a" />
    <CanvasPlane p={[-3.4, 4.2, -6.75]} s={[2.0, 1.3]} px={[200, 130]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#c0161e"; c.fillRect(0, 0, W, H); c.strokeStyle = "#ffd23a"; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3 : 7; c.lineTo(34 + Math.cos(a) * r, 18 + Math.sin(a) * r); } c.closePath(); c.stroke(); c.lineWidth = 5; c.beginPath(); c.arc(34, 44, 13, Math.PI * 0.15, Math.PI * 1.25); c.stroke(); c.beginPath(); c.moveTo(24, 36); c.lineTo(46, 58); c.stroke(); c.beginPath(); c.moveTo(20, 40); c.lineTo(28, 32); c.stroke(); }} /><Chandelier p={[0, 8.6, -2]} s={1.5} o={0.5} />
    <Box p={[0, 5.0, -6.85]} s={[6.4, 3.4, 0.12]} color="#2a1a0a" line={3} />
    <CanvasPlane p={[0, 5.0, -6.76]} s={[6.2, 3.2]} px={[620, 320]} draw={(c, W, H) => { c.fillStyle = "#e8dcb8"; c.fillRect(0, 0, W, H); c.fillStyle = "#c8b890"; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(W * 0.22, H * 0.5, W * 0.18, H * 0.28, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(W * 0.74, H * 0.42, W * 0.24, H * 0.26, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.font = "900 26px Inter, Arial"; c.textAlign = "center"; c.fillText("USA", W * 0.22, H * 0.52); c.fillText("USSR", W * 0.74, H * 0.44);
      c.strokeStyle = "#c0161e"; c.lineWidth = 8; for (let k = 0; k < 3; k++) { const u = clamp(arrows * 1.4 - k * 0.2); if (u <= 0) continue; c.beginPath(); c.moveTo(W * 0.3, H * (0.4 + k * 0.08)); c.lineTo(W * lerp(0.3, 0.6, u), H * (0.4 + k * 0.08 - 0.05 * u)); c.stroke(); }
      if (strike > 0) { c.save(); c.translate(W / 2, H * 0.84); c.scale(strike, strike); c.fillStyle = "#c0161e"; c.fillRect(-200, -34, 400, 64); c.fillStyle = "#fff"; c.font = "900 46px Inter, Arial"; c.fillText("FIRST STRIKE?", 0, 14); c.restore(); } }} />
    {gens.map(([x, z, i]) => <Person key={i} p={[x, 0.4, z]} h={3.5} look={officer(i)} f={f + i * 7} shadow={false} pose={{ mood: t > 17.3 ? "shock" : "worry", nerv: 0.6, sweat: 1, lookX: i === 1 ? 0 : i === 0 ? 0.8 : -0.8, flip: i === 2, arms: i === 1 && t > 17.4 ? "head" : undefined, armK: seg(t, 17.4, 17.6), hunch: 0.3 }} />)}
    <Table p={[0, 0, -2.4]} w={6.4} d={2.0} h={1.8} top="#5a2a0a" leg="#3a1a08" /><Box p={[0, 0.95, -2.4]} s={[6.2, 0.9, 1.8]} color="#4a2208" line={2} />
    <CanvasPlane p={[0, 1.82, -2.2]} rot={[-Math.PI / 2, 0, 0]} s={[4.2, 1.4]} px={[420, 140]} draw={(c, W, H) => { c.fillStyle = "#e8dcb8"; c.fillRect(0, 0, W, H); c.strokeStyle = "#c0161e"; c.lineWidth = 6; c.beginPath(); c.moveTo(40, 70); c.lineTo(380, 70); c.stroke(); c.fillStyle = INK; c.font = "800 22px Inter, Arial"; c.fillText("TOP SECRET", 150, 30); }} />
    <Dust t={t} area={[7, 5, 4]} />
  </>);
};

/* ============ S5 18.3 – 21.35  "One call could send missiles flying within minutes." (silos in the snow) ============ */
const K5: Key[] = [
  { t: 18.2, pos: [-1.6, 1.4, 9.4], look: [0.4, 2.6, -2.0], fov: 60 },
  { t: 21.5, pos: [1.0, 1.6, 8.0], look: [1.0, 3.4, -2.0], fov: 58 },
];
export const S5 = ({ t, f }: Ctx) => {
  const open = seg(t, 19.0, 19.4, io), rise = seg(t, 19.43, 20.3, E.out(E.quad)), mins = Math.max(0, 20 * 60 - Math.floor(seg(t, 20.36, 21.2, E.linear) * 20 * 60));
  const xs = [-4, 0, 4];
  return (<>
    <Cam t={t} keys={K5} quake={0.01 * rise} />
    <Lights warm="#d8e4ff" />
    <Stars p={[0, 26, -60]} s={[180, 70]} t={t} top="#060a2a" bottom="#2a3a8a" n={140} />
    <Surface p={[0, 0, -10]} s={[70, 50]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#e8eef8" b="#dce4f2" unit={3} />
    {[-14, -9, 9, 14].map((x, i) => <group key={i} position={[x, 0, -8 - i]}><Cyl p={[0, 1.4, 0]} rt={0.2} h={2.8} color="#4a3a2a" line={2} /><mesh position={[0, 3.2, 0]}><coneGeometry args={[1.3, 3.6, 8]} /><meshToonMaterial color="#1f5a3a" /></mesh></group>)}
    {xs.map((x, i) => <group key={i} position={[x, 0, -2]}>
      <Cyl p={[0, 0.1, 0]} rt={1.3} h={0.2} color="#5a6470" line={3} />
      <group position={[-1.2 * open, 0.22, 0]}><Cyl p={[0, 0, 0]} rt={1.15} h={0.14} color="#8a96a8" line={2} /></group>
      {open > 0.5 ? <><Missile p={[0, -1.4 + rise * 3.4, 0]} s={1.1} flame={rise > 0 ? 0.6 : 0} /><Glow p={[0, 0.6, 0.4]} r={2.2} color="rgba(255,170,60,1)" o={0.5 * rise} /></> : null}
      {rise > 0 ? Array.from({ length: 5 }, (_, k) => <Ball key={k} p={[Math.sin(k * 2 + i) * 1.2 * rise, 0.4 + k * 0.3, 0.4]} r={0.5 + 0.2 * k * rise} color="#e8eef8" ink={0.01} s={[1, 0.7, 0.6]} />) : null}
    </group>)}
    <Box p={[5.6, 3.0, -4]} s={[2.6, 1.4, 0.2]} color="#1b1b2a" line={3} />
    <CanvasPlane p={[5.6, 3.0, -3.88]} s={[2.4, 1.2]} px={[240, 120]} draw={(c, W, H) => { c.fillStyle = "#0a0a14"; c.fillRect(0, 0, W, H); c.fillStyle = "#ff3b3b"; c.font = "900 26px Inter, Arial"; c.textAlign = "center"; c.fillText("FLIGHT TIME", W / 2, 34); c.font = "900 54px Inter, Arial"; c.fillText(`${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`, W / 2, 96); }} />
    <Cyl p={[5.6, 1.15, -4]} rt={0.08} h={2.3} color="#2b3350" line={2} />
    <Dust t={t} n={30} area={[10, 7, 6]} color="rgba(255,255,255,.95)" fall />
  </>);
};

/* ============ S6 21.35 – 22.8  "Petrov hesitates." (hand hovers over the phone) ============ */
const K6: Key[] = [
  { t: 21.25, pos: [0.6, 3.0, 4.2], look: [0.3, 2.1, -1.4], fov: 46 },
  { t: 22.9, pos: [0.5, 2.8, 3.6], look: [0.3, 2.1, -1.4], fov: 42 },
];
export const S6 = ({ t, f }: Ctx) => {
  const reach = seg(t, 21.4, 21.9, io), trem = Math.sin(f * 2.3) * 0.012;
  return (<>
    <Cam t={t} keys={K6} />
    <Bunker t={t} f={f} n={5} />
    <Person p={[0, 0.45, -1.8]} h={3.6} look={petrov} f={f} shadow={false} pose={{ mood: "gulp", nerv: 0.95, sweat: 1, lookX: 0.6, armR: [lerp(0.2, 0.3, reach) + trem, lerp(0.4, 0.52, reach)], armRK: reach, hunch: 0.3 }} />
    <Desk f={f} glow={1} />
  </>);
};

/* ============ S7 22.8 – 29.3  "Five missiles seems too few... The warning system is brand new. Ground radar shows nothing." ============ */
const K7: Key[] = [
  { t: 22.7, pos: [-3.4, 3.4, 5.4], look: [-3.4, 3.6, -4.8], fov: 52 },
  { t: 25.2, pos: [-3.0, 3.4, 5.6], look: [-3.2, 3.6, -4.8], fov: 52 },
  { t: 26.6, pos: [0.0, 3.4, 5.6], look: [0.0, 3.6, -4.8], fov: 52 },
  { t: 28.1, pos: [3.2, 3.4, 5.6], look: [3.4, 3.6, -4.8], fov: 52 },
  { t: 29.4, pos: [3.6, 3.4, 5.4], look: [3.4, 3.4, -4.8], fov: 54 },
];
export const S7 = ({ t, f }: Ctx) => {
  const a = seg(t, 23.6, 24.4, E.out(E.cubic)), b = seg(t, 26.4, 26.7, E.out(E.back(3))), c2 = seg(t, 28.41, 28.7, E.out(E.back(3)));
  const w1 = seg(t, 25.4, 26.5, io), w2 = seg(t, 27.1, 28.1, io), px = lerp(lerp(-1.2, 1.8, w1), 4.6, w2), pmv = (w1 > 0 && w1 < 1) || (w2 > 0 && w2 < 1);
  return (<>
    <Cam t={t} keys={K7} />
    <Bunker t={t} f={f} n={5} />
    {[-3.4, 0, 3.4].map((x) => <Box key={x} p={[x, 3.6, -5.0]} s={[3.0, 2.4, 0.3]} color="#1b1b2a" line={3} />)}
    <CanvasPlane p={[-3.4, 3.6, -4.83]} s={[2.8, 2.2]} px={[280, 220]} draw={(c, W, H) => { c.fillStyle = "#06141c"; c.fillRect(0, 0, W, H); c.fillStyle = "#ff3b3b"; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(30 + i * 22, 60, 8, 0, 7); c.fill(); } c.font = "900 24px Inter, Arial"; c.fillText("DETECTED: 5", 20, 30); c.fillStyle = "#ffd23a"; c.fillText("FIRST STRIKE: 100s", 20, 110); const k = Math.floor(a * 160); for (let i = 0; i < k; i++) { c.beginPath(); c.arc(20 + (i % 20) * 12, 130 + Math.floor(i / 20) * 10, 3.5, 0, 7); c.fill(); } }} />
    <CanvasPlane p={[0, 3.6, -4.83]} s={[2.8, 2.2]} px={[280, 220]} draw={(c, W, H) => { c.fillStyle = "#06141c"; c.fillRect(0, 0, W, H); c.fillStyle = "#5affd0"; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.fillText("WARNING SYSTEM", W / 2, 50); c.font = "900 44px Inter, Arial"; c.fillText("OKO  v1.0", W / 2, 110); if (b > 0) { c.save(); c.translate(W * 0.66, 172); c.rotate(-0.2); c.scale(b, b); c.fillStyle = "#ffd23a"; c.fillRect(-80, -26, 160, 52); c.fillStyle = INK; c.font = "900 30px Inter, Arial"; c.fillText("BRAND NEW", 0, 10); c.restore(); } }} />
    <Radar p={[3.4, 3.7, -4.83]} t={t} r={0.9} />
    <CanvasPlane p={[3.4, 2.65, -4.83]} s={[2.6, 0.4]} px={[260, 40]} draw={(c, W, H) => { c.fillStyle = "#06141c"; c.fillRect(0, 0, W, H); c.fillStyle = c2 > 0 ? "#3cff78" : "#5affd0"; c.font = "900 24px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(c2 > 0 ? "GROUND RADAR: NOTHING" : "GROUND RADAR", W / 2, H / 2 + 2); }} />
    <Person p={[px, 0, 0.4]} h={3.6} look={petrov} f={f} pose={{ mood: t < 25 ? "worry" : t < 28.5 ? "deadpan" : "smile", lookX: -0.2, walk: pmv ? (px + 1.2) * 3.4 : undefined, speed: pmv ? 0.7 : 0, armR: pmv ? undefined : [0.1, 0.72], armRK: 1, tilt: 0.05 * Math.sin(t), nerv: 0.2 }} />
    {void [Frame, Lamp, Rug, Shaft, SpotCone, Missile, hand, FaceGroup, Ball]}
  </>);
};
