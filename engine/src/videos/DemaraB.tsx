// DEMARA v7 — part B: scenes 9-17 (the operating room, the hero, the undoing, the lesson)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Clock, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, Lamp, Rug, Dust } from "../style/props";
import { Cam, Key, FaceGroup, hand, Stars, SpotCone, Curtain, PressCam, StreetLamp, Building, Globe } from "../style/extra";
import { Newspaper, Letter, Table, Chandelier } from "../style/extra2";
import { Sea, Book, OpTable, OpLamp, Monitor2, Scalpel, Mortarboard, Scale, Medal } from "../style/extra4";
import { Ctx, WALK, crowd, Tree, Cloud } from "./LustigShared";
import { demCoat, demNavy, cyr, sailor, SteelCorridor, Clinic } from "./DemaraA";

const E = Easing, io = E.inOut(E.sin);
const surgeon = { ...demCoat, hat: "#e8f4f0" };

/* ============ S9 26.05 – 28.3  "Then he walks into the operating room." (double doors swing away) ============ */
const K9: Key[] = [
  { t: 26.0, pos: [-3.4, 2.3, 6.4], look: [-2.4, 1.6, -2.0], fov: 54 },
  { t: 27.5, pos: [-0.8, 2.3, 6.4], look: [0.4, 1.7, -3.0], fov: 52 },
  { t: 28.4, pos: [0.8, 2.4, 5.4], look: [1.2, 2.0, -6.0], fov: 50 },
];
export const S9 = ({ t, f }: Ctx) => {
  const walk1 = seg(t, 26.6, 27.55, E.linear), push = seg(t, 27.45, 27.75, E.out(E.back(1.4))), walk2 = seg(t, 27.6, 28.3, E.linear);
  const x = lerp(-4.2, 1.2, walk1), z = walk2 > 0 ? lerp(-2.8, -6.2, walk2) : -2.8, dist = 5.4 * walk1 + 3.4 * walk2;
  const mv = t > 26.6 && t < 28.3;
  return (<>
    <Cam t={t} keys={K9} />
    <SteelCorridor t={t} f={f} />
    <WallDoor z={-4} W={14} kind="plain" a="#3a5ac0" b="#3a5ac0" door={{ x: 1.2, w: 2.6, h: 4.2 }} base="#141650" />
    <Box p={[1.2, 2.4, -8.6]} s={[4, 4.8, 0.2]} color="#f2fbff" line={2} /><Glow p={[1.2, 2.4, -5]} r={3.4} color="rgba(220,255,250,1)" o={0.3 + 0.5 * push} />
    {[-1, 1].map((s) => <group key={s} position={[1.2 + s * 1.3, 0, -3.95]} rotation={[0, s * -push * 1.35, 0]}><Box p={[-s * 0.65, 2.1, 0]} s={[1.3, 4.2, 0.12]} color="#cfe0e8" line={3} /><Cyl p={[-s * 0.65, 3.0, 0.07]} rt={0.28} h={0.04} color="#9fd4ff" line={2} rot={[Math.PI / 2, 0, 0]} /></group>)}
    <CanvasPlane p={[1.2, 4.8, -3.85]} s={[3.2, 0.5]} px={[640, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#c0261c"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 54px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("OPERATING ROOM", W / 2, H / 2 + 3); }} />
    <Person p={[x, 0, z]} h={3.6} look={surgeon} f={f} pose={{ mood: "deadpan", walk: mv ? dist * WALK : undefined, speed: mv ? 0.75 : 0, lookX: 0.5, squash: 0.03, armR: push > 0 && push < 1 ? [0.34, 0.5] : undefined, armRK: push > 0 && walk2 < 0.5 ? 1 : 0, nerv: 0.1 }} />
  </>);
};

/* ============ S10 28.3 – 31.5  "The book lies open beside him as he makes the first cut." (OR) ============ */
const K10: Key[] = [
  { t: 28.2, pos: [-3.0, 3.0, 6.6], look: [-0.8, 1.9, -2.4], fov: 54 },
  { t: 30.0, pos: [-1.0, 2.8, 5.4], look: [-0.4, 2.0, -2.6], fov: 48 },
  { t: 31.6, pos: [0.2, 2.8, 4.6], look: [0.2, 2.0, -2.6], fov: 44 },
];
export const OR: React.FC<{ t: number; f: number }> = ({ t, f }) => (<>
  <Lights warm="#e8fff8" />
  <Floor kind="tile" a="#1f6f8a" b="#1a6680" unit={1.0} w={24} d={22} />
  <WallDoor z={-7} W={24} kind="plain" a="#14a88a" b="#12a084" base="#0a4a40" />
  <SideWall x={-7} kind="plain" a="#14a88a" b="#12a084" /><SideWall x={7} kind="plain" a="#14a88a" b="#12a084" />
  <OpLamp p={[0, 5.4, -2.2]} /><Shaft p={[0, 3.6, -2.2]} s={[3.2, 4]} color="255,255,230" o={0.22} />
  <Monitor2 p={[3.2, 2.6, -3.6]} t={t} bpm={88} rot={[0, -0.4, 0]} />
  <Box p={[-5.2, 1.6, -6.4]} s={[2.6, 3.2, 1.0]} color="#e8eef2" line={3} />{[0.8, 1.8, 2.8].map((y) => <Box key={y} p={[-5.2, y, -5.88]} s={[2.4, 0.04, 0.04]} color={INK} line={1} />)}
  <Box p={[4.8, 0.6, -5.8]} s={[1.6, 1.2, 1.0]} color="#cfd8e0" line={3} /><Cyl p={[4.6, 1.5, -5.8]} rt={0.18} h={0.6} color="#9fd4ff" line={2} />
  <Cyl p={[-3.4, 2.0, -4.6]} rt={0.04} h={4} color="#8a96a4" line={1} /><Box p={[-3.4, 3.8, -4.6]} s={[0.4, 0.6, 0.2]} color="#e8f4ff" line={2} />
  <Dust t={t} area={[5, 4, 3]} color="rgba(230,255,250,.9)" />{void f}
</>);
export const S10 = ({ t, f }: Ctx) => {
  const P: V3 = [0.4, 0.4, -3.4], h = 3.6;
  const raise = seg(t, 29.9, 30.3, io), cut = seg(t, 30.95, 31.2, E.in(E.quad)), glance = t > 29.95 && t < 30.6;
  const armR: [number, number] = [lerp(0.2, 0.26, raise) + 0.06 * cut, lerp(0.42, 0.62, raise) - 0.2 * cut];
  const hp = hand(h, armR, 0, false, 0.3);
  return (<>
    <Cam t={t} keys={K10} />
    <OR t={t} f={f} />
    <Person p={P} h={h} look={surgeon} f={f} shadow={false} pose={{ mood: glance ? "worry" : t > 31.0 ? "deadpan" : "worry", lookX: glance ? -1 : 0.2, nerv: 0.35, sweat: 1, armR, armRK: 1, hunch: 0.3 }} />
    <FaceGroup p={P}><Scalpel p={[hp[0] + 0.05, hp[1] + 0.1, 0.34]} rot={[0, 0, -0.5 - 0.6 * cut]} /></FaceGroup>
    {/* nurse */}
    <Person p={[2.4, 0.4, -3.6]} h={3.4} look={{ ...crowd[1], body: "#7fc8b0", outfit: "shirt", hat: "#e8f4f0" }} f={f + 7} shadow={false} pose={{ mood: "worry", lookX: -1, flip: true, nerv: 0.2, arms: "hold", armK: 0.7 }} />
    <OpTable p={[0.2, 0, -2.0]} />
    {/* the open textbook on a stand beside him */}
    <Box p={[-1.9, 0.9, -2.4]} s={[0.3, 1.8, 0.3]} color="#8a96a4" line={2} />
    <Book p={[-1.9, 1.85, -2.4]} rot={[0.5, 0.3, 0]} s={1.2} open={1} flip={seg(t, 29.9, 30.2) * 1.2} />
    <Glow p={[-1.9, 2.3, -2.2]} r={1.4} color="rgba(255,240,190,1)" o={0.35 + 0.25 * seg(t, 28.45, 28.8)} />
    {cut > 0.6 ? <Glow p={[0.6, 1.9, -1.8]} r={0.6} color="rgba(255,255,255,1)" o={0.9 * Math.exp(-(t - 31.15) * 6)} /> : null}
  </>);
};

/* ============ S11 31.5 – 36.85  "By most accounts, he performs one major surgery after another, and his patients survive." ============ */
const K11: Key[] = [
  { t: 31.4, pos: [-4.0, 2.6, 7.4], look: [-2.2, 1.8, -2.0], fov: 56 },
  { t: 34.5, pos: [1.0, 2.6, 7.8], look: [0.6, 1.8, -2.0], fov: 56 },
  { t: 36.95, pos: [0.4, 3.0, 9.4], look: [0.0, 2.0, -2.0], fov: 60 },
];
export const S11 = ({ t, f }: Ctx) => {
  const n = Math.min(16, Math.floor(seg(t, 32.7, 35.0, E.linear) * 16)), cheer = seg(t, 36.06, 36.3, E.out(E.back(2)));
  const beds = [-4.2, -1.4, 1.4, 4.2];
  const wipe = seg(t, 33.2, 33.5) * (1 - seg(t, 34.2, 34.5));
  return (<>
    <Cam t={t} keys={K11} />
    <Lights warm="#e8fff8" />
    <Floor kind="tile" a="#1c2a6e" b="#22327a" unit={1.0} w={30} d={22} />
    <WallDoor z={-7} W={30} kind="plain" a="#2f5cd0" b="#2a56c8" base="#141650" />
    <SideWall x={-8} kind="plain" a="#2f5cd0" b="#2a56c8" /><SideWall x={8} kind="plain" a="#2f5cd0" b="#2a56c8" />
    <Box p={[0, 6.0, -6.85]} s={[5.4, 2.0, 0.1]} color="#1f3a2a" line={3} />
    <CanvasPlane p={[0, 6.0, -6.78]} s={[5.2, 1.8]} px={[520, 180]} draw={(c, W, H) => { c.fillStyle = "#1f3a2a"; c.fillRect(0, 0, W, H); c.fillStyle = "#f2f2e0"; c.font = "800 40px Inter, Arial"; c.textAlign = "left"; c.fillText("SURGERIES", 24, 60); c.fillText("LOST", 24, 140); c.font = "900 72px Georgia, serif"; c.fillStyle = "#2fe86a"; c.fillText(String(n), 340, 68); c.fillStyle = "#f2f2e0"; c.fillText("0", 340, 148); }} />
    <Clock p={[-5.6, 6.0, -6.8]} r={0.8} t={t} speed={60} />
    <Shaft p={[-3, 5, -3]} s={[3, 9]} rot={[0, 0, 0.3]} color="255,255,230" o={0.16} />
    {beds.map((x, i) => { const up = cheer; return <React.Fragment key={i}>
      <Box p={[x, 0.5, -3.2]} s={[1.8, 1.0, 2.6]} color="#cfd8e0" line={3} /><Box p={[x, 1.6, -4.45]} s={[1.8, 1.4, 0.12]} color="#8a96a4" line={2} />
      <Person p={[x, 0.55, -3.9]} h={2.7} look={sailor(i + 2)} f={f + i * 7} shadow={false} pose={{ mood: up > 0.3 ? "laugh" : t > 34 ? "smile" : "deadpan", arms: up > 0 ? "up" : undefined, armK: up, lookX: 0, squash: 0.02 * Math.sin(f * 0.2 + i) }} />
      <Box p={[x, 1.2, -2.8]} s={[1.7, 0.45, 1.8]} color="#7fc8b0" line={3} /><Box p={[x - 0.1, 2.75, -3.75]} s={[0.5, 0.12, 0.3]} color="#ffffff" line={1} />
      <Monitor2 p={[x + 1.1, 2.4, -4.2]} t={t + i} bpm={70 + i * 6} /></React.Fragment>; })}
    <Person p={[0.0, 0, -0.6]} h={3.6} look={surgeon} f={f} pose={{ mood: t < 35.8 ? "deadpan" : "grin", nerv: 0.15, sweat: t < 35 ? 1 : 0, armR: wipe > 0 ? [0.16, 0.8] : undefined, armRK: wipe, lookX: Math.sin(f * 0.1) * 0.6, arms: cheer > 0 ? "up" : undefined, armK: cheer * 0.6 }} />
    <Dust t={t} area={[7, 5, 4]} color="rgba(230,255,250,.9)" />
  </>);
};

/* ============ S12 36.85 – 39.15  "The press makes him a national hero." (spinning headline + medal + flashes) ============ */
const K12: Key[] = [
  { t: 36.75, pos: [0.0, 2.6, 8.4], look: [0.0, 2.2, -1.0], fov: 54 },
  { t: 39.3, pos: [0.0, 2.5, 7.2], look: [0.0, 2.0, -1.0], fov: 50 },
];
export const S12 = ({ t, f }: Ctx) => {
  const spin = seg(t, 36.9, 37.55, E.out(E.cubic)), away = seg(t, 37.75, 38.15, io), medal = seg(t, 38.45, 38.65, E.out(E.back(3)));
  const reps: [number, number][] = [[-3.2, 0.4], [3.2, 0.6], [-4.4, -1.4], [4.4, -1.2]];
  return (<>
    <Cam t={t} keys={K12} fovKick={[38.51]} />
    <Lights warm="#fff0d0" />
    <Floor kind="plank" a="#b07444" b="#a26a3c" unit={1.1} w={30} d={24} />
    <Stars p={[0, 22, -40]} s={[120, 50]} t={t} top="#141650" bottom="#4a7ae0" n={40} />
    <Box p={[0, 3, -6]} s={[16, 6, 0.4]} color="#2a3a8a" line={4} />
    <CanvasPlane p={[0, 4.6, -5.75]} s={[9, 1.4]} px={[900, 140]} draw={(c, W, H) => { const k = 9; for (let i = 0; i < k; i++) { c.fillStyle = ["#e5233a", "#fff", "#e5233a"][i % 3]; c.fillRect(i * W / k, 0, W / k, H); } c.fillStyle = INK; c.font = "900 60px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("WELCOME HOME, HERO", W / 2, H / 2 + 3); }} />
    <Box p={[0, 0.3, -2]} s={[5, 0.6, 3]} color="#7a1632" line={3} />
    {reps.map(([x, z], i) => { const fl = Math.sin(f * 0.9 + i * 2.1) > 0.75; return <React.Fragment key={i}><Person p={[x, 0, z]} h={3.2} look={crowd[(i + 4) % 8]} f={f + i * 5} pose={{ mood: "grin", lookX: x > 0 ? -1 : 1, flip: x > 0, armR: [0.14, 0.62], armRK: 1, nerv: 0 }} />
      <FaceGroup p={[x, 0, z]}><PressCam p={[(x > 0 ? -1 : 1) * 0.45, 2.15, 0.3]} s={1.2} />{fl ? <Glow p={[(x > 0 ? -1 : 1) * 0.45, 2.2, 0.5]} r={1.3} color="rgba(255,255,255,1)" o={1} /> : null}</FaceGroup></React.Fragment>; })}
    <Person p={[0, 0.6, -2]} sy={0.6} h={3.6} look={demNavy} f={f} pose={{ mood: "grin", arms: "hold", armK: 0.6, squash: 0.04, lookX: 0 }} />
    <FaceGroup p={[0, 0.6, -2]}><group scale={medal + 0.001}><Medal p={[-0.3, 1.7, 0.3]} s={1.3} /></group></FaceGroup>
    <Glow p={[-0.3, 2.3, -1.6]} r={0.8} color="rgba(255,225,90,1)" o={0.7 * medal} />
    {/* the spinning front page */}
    {away < 1 ? <group position={[lerp(0, -2.6, away), lerp(2.2, 5.4, away), lerp(4.0, 0, away)]} rotation={[0, 0, (1 - spin) * Math.PI * 4]} scale={lerp(0.05, 1, spin) * lerp(1, 0.4, away)}><Newspaper p={[0, 0, 0]} w={2.6} h={3.2} head="MIRACLE|SURGEON|AT SEA!" sub="NATIONAL HERO" /></group> : null}
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* ============ S13 39.15 – 42.0  "That fame is his undoing, because it reaches people" (snowy New Brunswick street) ============ */
const K13: Key[] = [
  { t: 39.1, pos: [-1.6, 2.4, 8.0], look: [-0.4, 1.7, -1.0], fov: 56 },
  { t: 42.1, pos: [1.6, 2.4, 7.0], look: [1.6, 1.8, -1.2], fov: 52 },
];
export const S13 = ({ t, f }: Ctx) => {
  const thr = seg(t, 40.3, 40.8, E.linear), pick = seg(t, 41.0, 41.3, io), read = (i: number) => seg(t, 41.4 + i * 0.15, 41.7 + i * 0.15, E.out(E.back(2)));
  const boy: V3 = [-2.0, 0, 0.6], porch: V3 = [2.0, 0.05, -2.0];
  const paper: V3 = [lerp(-1.4, porch[0], thr), lerp(1.6, porch[1] + 0.1, thr) + Math.sin(thr * Math.PI) * 1.4, lerp(0.9, porch[2], thr)];
  return (<>
    <Cam t={t} keys={K13} />
    <Lights warm="#ffe0c0" />
    <Stars p={[0, 22, -50]} s={[150, 70]} t={t} top="#2a2a7a" bottom="#ff9a6a" n={40} />
    <Surface p={[0, 0, -10]} s={[60, 40]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#f2f6fa" b="#e6ecf2" unit={2} />
    <Box p={[0, 0.01, 2.6]} s={[60, 0.02, 2.4]} color="#b8c0c8" line={1} />
    {/* houses with snowy roofs */}
    {[[-6, -5, "#a8484a"], [2.4, -4.6, "#4a6a8a"], [9, -5.2, "#6a8a4a"]].map(([x, z, col], i) => <group key={i} position={[x as number, 0, z as number]}>
      <Box p={[0, 1.8, 0]} s={[4.4, 3.6, 3.6]} color={col as string} line={4} />
      <group position={[0, 3.6, 0]}><Box p={[-1.2, 0.8, 0]} s={[2.9, 0.25, 3.9]} rot={[0, 0, 0.55]} color="#f6f8fa" line={3} /><Box p={[1.2, 0.8, 0]} s={[2.9, 0.25, 3.9]} rot={[0, 0, -0.55]} color="#f6f8fa" line={3} /></group>
      <Box p={[0.8, 1.1, 1.82]} s={[1.0, 2.2, 0.06]} color="#5a3a1a" line={2} /><Box p={[-1.1, 2.2, 1.82]} s={[1.0, 0.9, 0.06]} color="#ffd88a" line={2} />
      <Box p={[0, 0.15, 2.4]} s={[2.0, 0.3, 1.0]} color="#8a6a4a" line={2} /></group>)}
    <CanvasPlane p={[-4.6, 3.6, 1.4]} s={[2.6, 0.6]} px={[520, 120]} frame="#f2f2f2" draw={(c, W, H) => { c.fillStyle = "#11804a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 48px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GRAND FALLS, N.B.", W / 2, H / 2 + 3); }} /><Cyl p={[-4.6, 1.7, 1.4]} rt={0.06} h={3.4} color="#2b3350" line={2} />
    {[-9, 5.6, 12].map((x, i) => <Tree key={i} p={[x, 0, -1.6 - i]} s={1.2} c="#2a5a4a" />)}
    <StreetLamp p={[6.4, 0, 1.4]} h={5} on={0.6} flip />
    <Dust t={t} n={30} area={[10, 7, 6]} color="rgba(255,255,255,.95)" fall />
    {/* newsboy tosses a paper onto the porch */}
    <Person p={boy} h={2.6} look={{ ...crowd[5], outfit: "shirt", body: "#8a3a2a", hat: "#3a2a1a" }} f={f} pose={{ mood: "grin", armR: thr > 0 ? [lerp(0.2, 0.42, seg(t, 40.25, 40.45)), 0.66] : [0.24, 0.42], armRK: 1, armL: [-0.24, 0.3], armLK: 1, lookX: 1 }} />
    <FaceGroup p={boy}><Box p={[-0.55, 0.65, 0.3]} s={[0.7, 0.6, 0.4]} color="#d8cfa8" line={2} />{t < 40.3 ? <Box p={[0.62, 1.2, 0.3]} s={[0.5, 0.15, 0.3]} color="#f2ead6" line={2} /> : null}</FaceGroup>
    {t >= 40.3 && pick === 0 ? <Box p={paper} s={[0.5, 0.15, 0.3]} rot={[0, thr * 6, 0]} color="#f2ead6" line={2} /> : null}
    {/* neighbours read it */}
    {[[1.4, -0.2], [3.2, 0.2], [4.6, -0.6]].map(([x, z], i) => { const r = read(i); return <React.Fragment key={i}><Person p={[x, 0, z]} h={3.2} look={{ ...crowd[(i + 2) % 8], hat: i === 1 ? "#3a2a1a" : undefined }} f={f + i * 5} pose={{ mood: r > 0.3 ? "shock" : "smile", lookX: -0.6, flip: true, armR: i === 0 && pick > 0 ? [0.18, 0.52] : undefined, armRK: pick, arms: i > 0 && r > 0.3 ? "head" : undefined, armK: r, nerv: 0 }} />
      {i === 0 && pick > 0 ? <FaceGroup p={[x, 0, z]}><Newspaper p={[-hand(3.2, [0.18, 0.52], 0, true, 0.3)[0] * -1 - 0.3, 1.8, 0.35]} w={0.9} h={1.1} head="MIRACLE|SURGEON" /></FaceGroup> : null}</React.Fragment>; })}
  </>);
};

/* ============ S14 42.0 – 45.65  "...who know the real Dr. Cyr is nowhere near Korea." (map: Canada vs Korea) ============ */
const K14: Key[] = [
  { t: 41.9, pos: [1.4, 2.4, 7.4], look: [0.4, 1.8, -2.0], fov: 52 },
  { t: 43.8, pos: [-0.6, 2.8, 8.2], look: [-1.0, 2.5, -3.0], fov: 58 },
  { t: 45.8, pos: [-0.7, 2.8, 8.6], look: [-1.0, 2.5, -3.0], fov: 58 },
];
export const S14 = ({ t, f }: Ctx) => {
  const shock = t > 42.65, point = seg(t, 43.95, 44.2, io), line = seg(t, 44.2, 44.9, io), far = seg(t, 44.56, 44.85, E.out(E.back(3)));
  const C: V3 = [0.3, 0, -1.8], h = 3.5;
  return (<>
    <Cam t={t} keys={K14} fovKick={[42.65]} />
    <Clinic t={t} f={f} />
    {/* wall map */}
    <Box p={[-2.0, 3.6, -6.85]} s={[5.4, 3.2, 0.12]} color="#5a3a1a" line={3} />
    <CanvasPlane p={[-2.0, 3.6, -6.76]} s={[5.2, 3.0]} px={[780, 450]} draw={(c, W, H) => {
      c.fillStyle = "#9fc8e8"; c.fillRect(0, 0, W, H); c.fillStyle = "#e8d8a8"; c.strokeStyle = INK; c.lineWidth = 4;
      const blob = (pts: [number, number][]) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x * W, y * H) : c.moveTo(x * W, y * H))); c.closePath(); c.fill(); c.stroke(); };
      blob([[0.05, 0.15], [0.32, 0.1], [0.36, 0.3], [0.3, 0.5], [0.22, 0.62], [0.12, 0.5], [0.05, 0.35]]);
      blob([[0.45, 0.12], [0.9, 0.1], [0.95, 0.3], [0.86, 0.5], [0.7, 0.55], [0.55, 0.5], [0.48, 0.3]]);
      blob([[0.25, 0.65], [0.33, 0.7], [0.3, 0.95], [0.24, 0.85]]);
      const A = [0.28, 0.32], B = [0.83, 0.42];
      c.setLineDash([14, 10]); c.strokeStyle = "#e5233a"; c.lineWidth = 6; c.beginPath(); c.moveTo(A[0] * W, A[1] * H); const N = 20; for (let i = 1; i <= Math.floor(N * line); i++) { const u = i / N; c.lineTo(lerp(A[0], B[0], u) * W, (lerp(A[1], B[1], u) - Math.sin(u * Math.PI) * 0.18) * H); } c.stroke(); c.setLineDash([]);
      c.fillStyle = "#2f6bff"; c.beginPath(); c.arc(A[0] * W, A[1] * H, 14, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.font = "900 30px Inter, Arial"; c.fillText("DR. CYR: HERE", A[0] * W - 90, A[1] * H - 24);
      c.fillStyle = "#e5233a"; c.beginPath(); c.arc(B[0] * W, B[1] * H, 14, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.fillText("KOREA", B[0] * W - 40, B[1] * H + 44);
      if (far > 0) { c.save(); c.translate(W * 0.56, H * 0.2); c.scale(far, far); c.fillStyle = "#fff"; c.fillRect(-150, -30, 300, 56); c.strokeRect(-150, -30, 300, 56); c.fillStyle = "#e5233a"; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.fillText("10,000 KM AWAY", 0, 10); c.restore(); }
    }} />
    <Person p={C} h={h} look={cyr} f={f} pose={{ mood: shock ? (t < 43.9 ? "shock" : "angry") : "smile", lookX: point > 0 ? -1 : 0, flip: point > 0.5, armR: point > 0 ? [0.48, 0.66] : [0.2, 0.5], armRK: 1, armL: point === 0 ? [-0.2, 0.5] : undefined, armLK: point === 0 ? 1 : 0, squash: shock && t < 43 ? 0.06 * Math.exp(-(t - 42.65) * 6) : 0, nerv: shock ? 0.3 : 0 }} />
    {point === 0 ? <FaceGroup p={C}><Newspaper p={[0, 0.5 * h + 0.1, 0.4]} w={1.3} h={1.5} head="MIRACLE|SURGEON|DR. J. CYR" /></FaceGroup> : <Newspaper p={[1.9, 1.86, -2.3]} rot={[-Math.PI / 2 + 0.2, 0, 0.3]} w={1.1} h={1.3} head="MIRACLE|SURGEON|DR. J. CYR" />}
    <Table p={[2.2, 0, -2.6]} w={2.6} d={1.3} h={1.8} top="#5a3a1a" leg="#3a2210" />
    <Cyl p={[2.8, 1.95, -2.6]} rt={0.14} h={0.3} color="#ffffff" line={2} />
  </>);
};

/* ============ S15 45.65 – 48.0  "The Navy sends him home without charges." (dock, gangplank) ============ */
const K15: Key[] = [
  { t: 45.55, pos: [-3.4, 3.4, 8.4], look: [-3.2, 3.0, -1.6], fov: 56 },
  { t: 48.1, pos: [1.6, 2.4, 8.6], look: [2.0, 1.7, 0.4], fov: 52 },
];
export const S15 = ({ t, f }: Ctx) => {
  const down = seg(t, 45.85, 46.95, E.linear), along = seg(t, 46.95, 47.95, E.linear);
  const x = down < 1 ? lerp(-4.6, -0.6, down) : lerp(-0.6, 2.6, along), y = down < 1 ? lerp(2.6, 0, down) : 0, z = lerp(-2.2, 0.6, down);
  const dist = Math.hypot(4, 2.8) * down + 3.2 * along, mv = t > 45.85 && t < 47.95;
  const salute = seg(t, 46.4, 46.6) * (1 - seg(t, 47.4, 47.6)), cuffs = seg(t, 46.94, 47.2);
  return (<>
    <Cam t={t} keys={K15} />
    <Lights warm="#ffd0a0" />
    <Stars p={[0, 26, -80]} s={[220, 80]} t={t} top="#141650" bottom="#ff8a4a" n={30} />
    <Glow p={[30, 6, -78]} r={18} color="rgba(255,150,70,1)" o={0.8} />
    <Sea y={-1.0} t={t} color="#1f4fb0" />
    <Surface p={[0, 0, 2.4]} s={[30, 6]} rot={[-Math.PI / 2, 0, 0]} kind="plank" a="#8a6a4a" b="#7e5e40" unit={1.0} />
    <Box p={[0, -0.5, 2.4]} s={[30, 1, 6]} color="#5a4a3a" line={3} />
    {[-10, -5, 5, 10].map((x) => <Cyl key={x} p={[x, 0.5, 5.2]} rt={0.25} h={1} color="#3a3a4a" line={2} />)}
    {/* ship hull */}
    <Box p={[-4, 2.2, -4.6]} s={[22, 6.4, 4]} color="#3a4a8a" line={4} /><Box p={[-4, 0.3, -2.58]} s={[22, 0.6, 0.04]} color="#e5233a" line={2} /><Box p={[-4, 5.6, -4.6]} s={[22.2, 0.3, 4.2]} color="#c9d0d8" line={2} />
    <CanvasPlane p={[-9, 3.0, -2.58]} s={[3, 2]} px={[300, 200]} draw={(c, W, H) => { c.fillStyle = "#3a4a8a"; c.fillRect(0, 0, W, H); c.fillStyle = "#f2f4f8"; c.font = "900 140px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("218", W / 2, H / 2 + 6); }} />
    <Box p={[-4, 8, -5.6]} s={[8, 4.4, 3]} color="#6f86c0" line={4} /><Cyl p={[-3, 12, -5.6]} rt={0.14} h={6} color="#7e8894" line={2} />
    {/* gangplank from the deck down to the dock */}
    <group position={[-2.6, 1.24, -0.8]} rotation={[0, -0.611, 0]}><group rotation={[0, 0, -0.489]}><Box p={[0, 0, 0]} s={[5.8, 0.12, 1.3]} color="#8a6a3a" line={3} />{[-2.4, -0.8, 0.8, 2.4].map((x) => <Box key={x} p={[x, 0.08, 0]} s={[0.08, 0.05, 1.3]} color="#5a3a1a" line={1} />)}</group></group>
    <Person p={[-6.4, 2.6, -2.4]} h={3.2} look={sailor(6)} f={f} pose={{ mood: "deadpan", lookX: 1, armR: salute > 0 ? [0.12, 0.84] : undefined, armRK: salute }} />
    {/* officer with unused cuffs */}
    <Person p={[3.6, 0, -0.6]} h={3.4} look={{ ...sailor(3), outfit: "suit", tie: "#111" }} f={f + 4} pose={{ mood: cuffs > 0.5 ? "deadpan" : "angry", lookX: -1, flip: true, armR: [0.24, lerp(0.5, 0.3, cuffs)], armRK: 1, arms: cuffs > 0.6 ? "shrug" : undefined, armK: seg(t, 47.2, 47.4) }} />
    {cuffs < 0.95 ? <FaceGroup p={[3.6, 0, -0.6]}>{[-0.1, 0.1].map((dx) => <mesh key={dx} position={[-0.82 + dx, lerp(1.75, 1.05, cuffs), 0.35]}><torusGeometry args={[0.12, 0.03, 8, 20]} /><meshToonMaterial color="#c9d0d8" /></mesh>)}</FaceGroup> : null}
    <CanvasPlane p={[5.4, 2.0, -1.2]} s={[2.0, 0.8]} px={[200, 80]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 26px Inter, Arial"; c.textAlign = "center"; c.fillText("CHARGES:", W / 2, 30); c.fillStyle = "#1f9a4a"; c.fillText("NONE", W / 2, 64); }} /><Cyl p={[5.4, 0.8, -1.2]} rt={0.05} h={1.6} color="#2b3350" line={2} />
    <Person p={[x, y, z]} sy={y} h={3.6} look={demNavy} f={f} pose={{ mood: t < 47 ? "deadpan" : "smile", walk: mv ? dist * WALK : undefined, speed: mv ? 0.7 : 0, armR: [0.14, 0.72], armRK: 1, lookX: 0.6 }} />
    <FaceGroup p={[x, y, z]}><Cyl p={[0.62, 2.0, -0.2]} rt={0.3} h={1.0} color="#3a4a3a" line={3} rot={[0, 0, 0.25]} /></FaceGroup>
    <Dust t={t} area={[8, 5, 4]} color="rgba(230,240,255,.85)" />
  </>);
};

/* ============ S16 48.0 – 50.0  "Demara never needed a degree." (empty degree frames, cap tossed) ============ */
const K16: Key[] = [
  { t: 47.9, pos: [0.6, 2.4, 7.6], look: [0.0, 2.0, -2.0], fov: 52 },
  { t: 50.1, pos: [0.2, 2.5, 6.8], look: [0.0, 2.2, -2.0], fov: 48 },
];
export const S16 = ({ t, f }: Ctx) => {
  const toss = seg(t, 49.35, 49.95, E.linear), lift = seg(t, 49.15, 49.35, io);
  const P: V3 = [0.4, 0, -1.2], h = 3.6;
  const capY = toss > 0 ? 3.05 + 3.2 * toss - 4.8 * toss * toss : 3.05;
  return (<>
    <Cam t={t} keys={K16} />
    <Lights warm="#f0e0ff" />
    <Floor kind="plank" a="#5a3a6a" b="#4e325e" unit={1.2} w={26} d={22} />
    <WallDoor z={-6} W={26} kind="plain" a="#6a3a8a" b="#623684" base="#2a1a3a" />
    <SideWall x={-7} kind="plain" a="#6a3a8a" b="#623684" /><SideWall x={7} kind="plain" a="#6a3a8a" b="#623684" />
    {[-3.6, 0.4, 4.4].map((x, i) => <React.Fragment key={x}><Box p={[x, 4.4, -5.85]} s={[2.2, 1.7, 0.1]} color="#d8b24a" line={3} /><CanvasPlane p={[x, 4.4, -5.78]} s={[1.9, 1.4]} px={[190, 140]} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#bbb"; c.font = "900 80px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", W / 2, H / 2 + 4); }} /><CanvasPlane p={[x, 3.25, -5.8]} s={[1.8, 0.35]} px={[180, 35]} draw={(c, W, H) => { c.fillStyle = "#d8b24a"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 22px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(["M.D.", "PH.D.", "DEGREE"][i], W / 2, H / 2 + 2); }} /></React.Fragment>)}
    <SpotCone p={[0.4, 8, -1.0]} h={8} r={2.2} color="#fff0f8" o={0.14} /><Plant p={[-5.4, 0, -5]} s={1.4} /><Plant p={[5.6, 0, -5]} s={1.4} /><Rug p={[0, 0, -1.0]} s={[7, 4]} a="#2a1a3a" b="#d8b24a" />
    <Person p={P} h={h} look={demCoat} f={f} pose={{ mood: t < 49.3 ? "smile" : "grin", armR: lift > 0 && toss < 0.3 ? [0.18, 0.92] : undefined, armRK: lift * (1 - seg(t, 49.5, 49.7)), lookX: toss > 0 ? 0.6 : 0, arms: t > 49.7 ? "shrug" : undefined, armK: seg(t, 49.7, 49.9) }} />
    <FaceGroup p={P}><Mortarboard p={[toss * 1.6, capY, 0.1 + toss * 0.4]} rot={[toss * 5, toss * 3, 0.1]} s={1.05} /></FaceGroup>
    <Dust t={t} area={[5, 5, 3]} color="rgba(240,220,255,.9)" />
  </>);
};

/* ============ S17 50.0 – 54.6  "He just understood that people trust confidence long before they ask for proof." ============ */
const K17: Key[] = [
  { t: 49.9, pos: [-0.6, 3.0, 9.8], look: [-0.2, 2.6, -2.4], fov: 58 },
  { t: 54.7, pos: [0.0, 3.0, 8.8], look: [0.0, 2.6, -2.4], fov: 58 },
];
export const S17 = ({ t, f }: Ctx) => {
  const tip = seg(t, 51.6, 52.4, E.out(E.back(1.4))), clap = (i: number) => t > 51.0 + i * 0.12 ? Math.abs(Math.sin(f * 0.6 + i)) : 0, proof = seg(t, 53.8, 54.0);
  const crowdPos: [number, number][] = [[-4.2, 1.2], [-2.6, 2.2], [2.8, 2.2], [4.4, 1.2]];
  return (<>
    <Cam t={t} keys={K17} />
    <Lights warm="#fff0d0" />
    <Floor kind="plank" a="#6a3a1c" b="#5e3218" unit={1.2} w={30} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#1a2a4a" b="#182644" base="#0a1020" />
    <Curtain p={[-6.4, 4.6, -6.6]} s={[3, 9.2]} color="#7a1632" /><Curtain p={[6.4, 4.6, -6.6]} s={[3, 9.2]} color="#7a1632" /><Curtain p={[0, 8.6, -6.6]} s={[16, 1.6]} folds={14} color="#7a1632" />
    <Box p={[0, 0.35, -3.0]} s={[12, 0.7, 5]} color="#3a2a1a" line={3} /><Surface p={[0, 0.71, -3.0]} s={[12, 5]} rot={[-Math.PI / 2, 0, 0]} kind="plank" a="#8a5a2a" b="#7a4e24" unit={1.2} />
    <Scale p={[1.4, 0.7, -4.0]} tip={tip} />
    <SpotCone p={[-2.2, 9, -2.8]} h={8.3} r={2.2} color="#fff6d8" o={0.16} /><SpotCone p={[1.4, 9, -4]} h={8.3} r={3} color="#fff6d8" o={0.1} />
    <Glow p={[-0.8, 3.5, -3.6]} r={2.4} color="rgba(80,140,255,1)" o={0.4 * tip} />
    {proof > 0 ? <Glow p={[3.6, 6.2, -3.6]} r={1.6} color="rgba(255,80,80,1)" o={0.5 * proof} /> : null}
    <Person p={[-2.2, 0.7, -2.6]} sy={0.7} h={3.7} look={demCoat} f={f} pose={{ mood: t < 51.5 ? "smile" : "grin", arms: "hold", armK: 0.8, squash: 0.04, lookX: t > 52.5 ? 0.6 : 0, tilt: -0.04 }} />
    {crowdPos.map(([x, z], i) => { const c = clap(i); return <Person key={i} p={[x, 0, z]} h={3.1} look={crowd[(i + 1) % 8]} f={f + i * 6} pose={{ mood: t > 51 ? "grin" : "smile", arms: c > 0 ? "chest" : undefined, armK: 0.5 + 0.5 * c, lookX: x > 0 ? -0.8 : 0.8, flip: x > 0, squash: 0.03 * c }} />; })}
    <Dust t={t} area={[7, 6, 4]} />
    {void [Chandelier, Globe, Building, Cloud, Frame, Shelf, Lamp, Sea, Letter, Table, clamp, Ball]}
  </>);
};
