// CASSIE CHADWICK v6 — part A: scenes 1-7 (mansion step -> Cleveland gossip)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Door, seg, lerp, clamp, V3 } from "../style/kit";
import { Look } from "../style/puppet";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, Lamp, Chair, Rug, Dust } from "../style/props";
import { Cam, Key, camAt, FaceGroup, hand, Stars, StreetLamp, Building, Curtain } from "../style/extra";
import { Letter, Table, Chandelier, WallHole } from "../style/extra2";
import { Carriage, Portrait, ThoughtCloud, Sparkle } from "../style/extra3";
import { Ctx, WALK, crowd, Tree, toWorld } from "./LustigShared";

const E = Easing, io = E.inOut(E.sin);
export const cassie: Look = { skin: "#f6d6bd", body: "#7a2a8a", outfit: "blazer", shirt: "#ffe6f2", hair: "bob", hairColor: "#5a3420", hat: "#3a1a4a", shoe: "#2a1020" };
export const dillon: Look = { skin: "#f1d0b0", body: "#2d3142", outfit: "suit", tie: "#c9a227", hair: "grey", hairColor: "#c9c9d2", glasses: true, hat: "#1b1b2a", shoe: "#14141e" };
export const carnegie: Look = { skin: "#f4d3b4", body: "#1b1b2a", outfit: "suit", tie: "#e8e8f0", hair: "grey", hairColor: "#eeeef6", shoe: "#0b0d1a" };
export const banker = (i: number): Look => ({ ...crowd[i % 8], outfit: "suit", tie: ["#c9a227", "#e5233a", "#2f6bff", "#2fd46a"][i % 4], hat: "#14141e", body: ["#3a3a4a", "#2d3142", "#4a3a2a", "#2a3a4a", "#3a2a3a"][i % 5] });

/* ---------- shared night street (Fifth Avenue mansion) ---------- */
const Street: React.FC<{ t: number; f: number; doorOpen?: number }> = ({ t, f, doorOpen = 0 }) => (<>
  <Lights warm="#b8c8ff" />
  <Stars p={[0, 26, -40]} s={[140, 60]} t={t} top="#0a0c2a" bottom="#2a2a6a" n={110} />
  <Ball p={[9, 17, -38]} r={1.8} color="#fff6c8" ink={0} /><Glow p={[9, 17, -37]} r={6} color="rgba(190,210,255,1)" o={0.5} />
  {/* sidewalk + cobbled street */}
  <Surface p={[0, 0, -2]} s={[40, 4]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#8a8a9a" b="#7e7e8e" unit={1.3} />
  <Surface p={[0, -0.01, 6]} s={[40, 12]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#4a4a62" b="#424258" unit={0.7} />
  <Box p={[0, 0.06, 0.02]} s={[40, 0.12, 0.2]} color="#9a9aaa" line={2} />
  {/* mansion facade with a real doorway */}
  <WallDoor z={-4} W={30} kind="brick" a="#8a4a3a" b="#7e4434" door={{ x: -3, w: 2.4, h: 4.2 }} base="#3a1a14" />
  <Box p={[-3, 2.4, -6.5]} s={[4, 4.8, 0.3]} color="#ffd890" line={2} /><Glow p={[-3, 2.4, -4.6]} r={2.6} color="rgba(255,210,130,1)" o={0.55 * doorOpen + 0.1} />
  <Chandelier p={[-3, 4.2, -5.6]} s={0.6} o={0.5} />
  <Door p={[-3, 0, -3.9]} w={2.4} h={4.2} color="#3a1a14" open={doorOpen} />
  {[-8, 2, 6.5, 11].map((x) => [2.6, 6.2].map((y) => <React.Fragment key={x + "," + y}><Box p={[x, y, -3.85]} s={[1.6, 2.0, 0.1]} color={(x + y) % 3 > 1 ? "#ffd890" : "#ffcf70"} line={3} /><Glow p={[x, y, -3.5]} r={1.5} color="rgba(255,210,130,1)" o={0.4} /><Box p={[x, y - 1.1, -3.75]} s={[2.0, 0.16, 0.4]} color="#d8c8b0" line={2} /></React.Fragment>))}
  {[-3, 6.2].map((y) => null)}
  <Box p={[-3, 4.75, -3.8]} s={[3.4, 0.4, 0.4]} color="#d8c8b0" line={2} /><Box p={[-3, 8.6, -3.8]} s={[30, 0.5, 0.6]} color="#d8c8b0" line={3} />
  <CanvasPlane p={[-0.9, 3.2, -3.8]} s={[1.2, 0.5]} px={[240, 100]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#1b1b2a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 40px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CARNEGIE", W / 2, H / 2 + 3); }} />
  {[-5.2, -0.8].map((x) => <React.Fragment key={x}><Cyl p={[x, 1.8, -3.6]} rt={0.18} h={3.6} color="#d8c8b0" line={2} /><Ball p={[x, 3.7, -3.6]} r={0.24} color="#d8c8b0" /></React.Fragment>)}
  {[-7, 7.5].map((x) => <StreetLamp key={x} p={[x, 0, -0.6]} h={5.4} on={1} flip={x > 0} />)}
  <Tree p={[-10.5, 0, -2.4]} s={1.3} c="#2a5a4a" /><Tree p={[10.2, 0, -2.4]} s={1.3} c="#2a5a4a" />
  {[-9, 9].map((x) => <Box key={x} p={[x, 0.5, -1.6]} s={[0.2, 1.0, 0.2]} color="#1b1b2a" line={2} />)}
  <Building p={[-20, 0, -10]} s={[8, 14, 6]} color="#5a3a4a" face="+z" seed={2} lit={0.5} trim="#2a1a2a" /><Building p={[20, 0, -10]} s={[8, 16, 6]} color="#4a3a5a" face="+z" seed={6} lit={0.5} trim="#2a1a2a" />
  <Dust t={t} n={22} area={[9, 7, 5]} color="rgba(240,245,255,.95)" fall />
  {void f}
</>);

/* ============ S1 0 – 5.45  "Cassie Chadwick steps out of Andrew Carnegie's New York mansion and stumbles on the carriage step." ============ */
const K1: Key[] = [
  { t: 0, pos: [-3.0, 2.6, 6.4], look: [-3.0, 2.2, -3.5], fov: 58 },
  { t: 1.6, pos: [-1.8, 2.3, 8.2], look: [-1.4, 1.6, 0.0], fov: 56 },
  { t: 3.6, pos: [1.4, 2.1, 9.0], look: [2.2, 1.5, 2.6], fov: 52 },
  { t: 5.6, pos: [1.8, 2.0, 8.2], look: [2.4, 1.5, 2.8], fov: 48 },
];
const C1 = (t: number) => { const k = seg(t, 0.9, 3.7, E.inOut(E.quad)); return { x: lerp(-3, 2.2, k), z: lerp(-3.6, 2.9, k), d: Math.hypot(5.2, 6.5) * k }; };
export const S1 = ({ t, f }: Ctx) => {
  const door = seg(t, 0.35, 0.95, io), c = C1(t), moving = t > 0.9 && t < 3.7;
  const trip = seg(t, 4.31, 4.45, E.out(E.quad)) * (1 - seg(t, 4.75, 5.15, io)), hop = t > 4.31 && t < 4.7 ? Math.sin(clamp((t - 4.31) / 0.39) * Math.PI) * 0.18 : 0;
  const lift = seg(t, 3.72, 4.0, io) * (1 - seg(t, 4.31, 4.4));
  const P: V3 = [c.x + 0.25 * trip, hop + 0.12 * lift, c.z], h = 3.4;
  return (<>
    <Cam t={t} keys={K1} impacts={[[4.38, 0.02]]} />
    <Street t={t} f={f} doorOpen={door} />
    <Carriage p={[2.4, 0, 1.6]} door={1} />
    <Person p={P} sy={0} h={h} look={cassie} f={f} pose={{ mood: t < 4.3 ? "smile" : t < 5.0 ? "shock" : "worry", walk: moving ? c.d * WALK : undefined, speed: moving ? 0.75 : 0,
      armR: t < 4.31 ? [0.26, 0.42] : undefined, armRK: 1, arms: t >= 4.31 ? "up" : undefined, armK: trip, tilt: 0.3 * trip, squash: t > 4.31 && t < 4.4 ? -0.12 : hop > 0 ? 0.08 : 0, air: hop > 0.02 ? 1 : 0, lookX: 0.4, nerv: t > 4.4 ? 0.3 : 0, sweat: t > 4.5 ? 1 : 0 }} />
    <FaceGroup p={P}><Letter p={[hand(h, t < 4.31 ? [0.26, 0.42] : [0.3, 0.6], 0, false, 0.3)[0] + 0.1, hand(h, t < 4.31 ? [0.26, 0.42] : [0.3, 0.6], 0, false, 0.3)[1] + 0.1, 0.3]} s={0.55} seal={false} head="NOTE" headColor="#2f7a3a" /></FaceGroup>
  </>);
};

/* ============ S2 5.45 – 9.7  "A paper slips from her hand. Lawyer Dillon picks it up and freezes." ============ */
const K2: Key[] = [
  { t: 5.3, pos: [2.0, 2.2, 9.2], look: [2.3, 1.5, 2.6], fov: 52 },
  { t: 6.6, pos: [1.6, 1.3, 8.6], look: [1.9, 0.9, 3.0], fov: 52 },
  { t: 7.9, pos: [0.6, 2.0, 10.6], look: [1.0, 1.5, 3.4], fov: 56 },
  { t: 8.9, pos: [1.0, 2.2, 9.6], look: [1.1, 1.6, 3.5], fov: 54 },
  { t: 9.9, pos: [1.0, 2.2, 9.2], look: [1.1, 1.6, 3.5], fov: 52 },
];
const PL: V3 = [1.95, 0.03, 3.55];
export const S2 = ({ t, f }: Ctx) => {
  const h = 3.4, CP: V3 = [2.2, 0, 2.9];
  const board = seg(t, 6.75, 7.35, io), cx = lerp(2.2, 3.1, board), cz = lerp(2.9, 2.15, board), cy = 0.55 * seg(t, 6.75, 7.0, io);
  const drive = Math.max(0, t - 7.75) ** 2 * 1.6;
  // paper: released at 6.0 from her hand, flutters down, lands at PL by 6.9
  const camR = camAt(6.0, K2).pos, rel = toWorld(CP, hand(h, [0.26, 0.42], 0, false, 0.3), camR);
  const fu = seg(t, 6.0, 6.9, E.linear), fall = fu * fu;
  let paper: V3 = [lerp(rel[0] + 0.1, PL[0], fu) + Math.sin(fu * 9) * 0.35 * (1 - fu), lerp(rel[1], PL[1], fall), lerp(rel[2], PL[2], fu)];
  let paperRot: V3 = [-Math.PI / 2 * fu + Math.sin(fu * 11) * 0.5 * (1 - fu), fu * 2, Math.sin(fu * 8) * 0.6 * (1 - fu)];
  const dk = seg(t, 7.1, 8.0, E.out(E.sin)), dx = lerp(-1.6, 0.95, dk), dMoving = t > 7.1 && t < 8.0;
  const bend = seg(t, 8.0, 8.25, io) * (1 - seg(t, 8.3, 8.6, io)), grab = t > 8.25;
  const read = seg(t, 8.35, 8.7, io), freeze = t > 8.88;
  const DP: V3 = [dx, 0, 3.55], dh = 3.6;
  const handT: [number, number] = grab ? [lerp(0.32, 0.16, read), lerp(0.1, 0.52, read)] : [lerp(0.2, 0.32, bend), lerp(0.4, 0.1, bend)];
  return (<>
    <Cam t={t} keys={K2} fovKick={[8.88]} />
    <Street t={t} f={f} doorOpen={1} />
    <Carriage p={[2.4 + drive, 0, 1.6]} door={1 - seg(t, 7.3, 7.6, io)} spin={drive / 0.75} />
    {board < 1 ? <Person p={[cx, cy, cz]} sy={0} h={h} look={cassie} f={f} pose={{ mood: "smile", lookX: 0.8, walk: board > 0 ? board * 1.2 * WALK : undefined, speed: board > 0 ? 0.6 : 0, armR: t < 6.0 ? [0.26, 0.42] : undefined, armRK: 1, nerv: 0 }} /> : null}
    {t < 6.0 ? <FaceGroup p={CP}><Letter p={[hand(h, [0.26, 0.42], 0, false, 0.3)[0] + 0.1, hand(h, [0.26, 0.42], 0, false, 0.3)[1] + 0.1, 0.3]} s={0.55} seal={false} head="NOTE" headColor="#2f7a3a" /></FaceGroup>
      : !grab ? <group position={paper} rotation={paperRot}><Letter p={[0, 0, 0]} s={0.55} seal={false} head="NOTE" headColor="#2f7a3a" /></group>
      : <FaceGroup p={DP}><Letter p={[hand(dh, handT, 0, false, 0.32)[0] + 0.1 - 0.12 * read, hand(dh, handT, 0, false, 0.32)[1] + 0.12, 0.34]} s={lerp(0.55, 0.9, read)} seal={false} head="NOTE" headColor="#2f7a3a" /></FaceGroup>}
    <Person p={DP} h={dh} look={dillon} f={f} pose={{ mood: freeze ? "shock" : t > 8.4 ? "deadpan" : "smile", walk: dMoving ? (dx + 1.6) * WALK : undefined, speed: dMoving ? 0.8 : 0, armR: handT, armRK: t > 7.95 ? 1 : 0, armL: read > 0 ? [-0.1, 0.52] : undefined, armLK: read, hunch: 0.7 * bend, tilt: 0.12 * bend, lookX: t < 8.0 ? 0.5 : 0.2, squash: freeze ? 0.06 * Math.exp(-(t - 8.88) * 6) : 0, nerv: 0 }} />
    {freeze ? <><Glow p={[DP[0], 2.6, DP[2] + 0.3]} r={2.4} color="rgba(170,220,255,1)" o={0.45 * Math.exp(-(t - 8.88) * 1.5)} />{[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[DP[0] + Math.cos(i * 1.05) * 1.1, 2.5 + Math.sin(i * 1.05) * 1.2, DP[2] + 0.4]} s={[0.12, 0.12, 0.12]} rot={[t * 3 + i, t * 2, 0.785]} color="#dff4ff" line={1} />)}</> : null}
    {void Sparkle}
  </>);
};

/* ============ S3 9.7 – 14.25  "It is a two million dollar promissory note, signed by Carnegie himself." ============ */
const K3: Key[] = [
  { t: 9.5, pos: [0.4, 4.6, 5.0], look: [0.2, 4.8, -3], fov: 50 },
  { t: 11.2, pos: [0.0, 4.0, 8.6], look: [0.0, 4.2, -3], fov: 56 },
  { t: 12.4, pos: [0.8, 3.4, 7.6], look: [0.8, 3.6, -3], fov: 54 },
  { t: 14.4, pos: [0.2, 3.0, 9.4], look: [0.0, 3.4, -3], fov: 58 },
];
export const S3 = ({ t, f }: Ctx) => {
  const amt = Math.round(2000000 * seg(t, 10.11, 10.99, E.out(E.cubic))), head = seg(t, 11.32, 11.6, E.out(E.back(2.5))), sig = seg(t, 12.37, 13.4, E.inOut(E.quad)), seal = seg(t, 13.45, 13.7, E.out(E.back(3)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#fff0c0" />
    <Stars p={[0, 14, -26]} s={[90, 50]} t={t} top="#0a2a1a" bottom="#2a5a3a" n={60} />
    <Floor kind="marble" a="#1f4a3a" b="#1a4032" unit={2.2} w={40} d={30} />
    {Array.from({ length: 14 }, (_, i) => { const a = i * 0.9, r = 5 + (i % 4); return <group key={i} position={[Math.cos(a + t * 0.2) * r, 2 + ((i * 1.7 + t * 0.6) % 7), -4 + Math.sin(a + t * 0.2) * 2]} rotation={[t + i, t * 0.7, i]}><Box p={[0, 0, 0]} s={[0.7, 0.35, 0.02]} color="#7fd08a" line={1} /></group>; })}
    {[-5.5, 5.5].map((x) => <React.Fragment key={x}><Cyl p={[x, 3.5, -4]} rt={0.5} h={7} color="#d8c8a0" line={3} /><Box p={[x, 7.2, -4]} s={[1.4, 0.4, 1.4]} color="#d8b24a" line={2} /><Box p={[x, 0.2, -4]} s={[1.4, 0.4, 1.4]} color="#d8b24a" line={2} /></React.Fragment>)}
    {/* the giant note */}
    <Box p={[0, 4.4, -3.15]} s={[6.2, 4.1, 0.12]} color="#2b2b1a" line={4} />
    <CanvasPlane p={[0, 4.4, -3.05]} s={[6.0, 3.84]} px={[900, 575]} draw={(c, W, H) => {
      c.fillStyle = "#f4ecd2"; c.fillRect(0, 0, W, H); c.strokeStyle = "#2f7a3a"; c.lineWidth = 14; c.strokeRect(16, 16, W - 32, H - 32); c.lineWidth = 3; c.strokeRect(36, 36, W - 72, H - 72);
      c.save(); c.translate(W / 2, 100); const q = 0.4 + 0.6 * head; c.scale(q, q); c.globalAlpha = head; c.fillStyle = "#2f7a3a"; c.font = "900 64px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PROMISSORY NOTE", 0, 0); c.restore();
      c.fillStyle = INK; c.font = "900 140px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(`$${amt.toLocaleString("en-US")}`, W / 2, 255);
      c.fillStyle = "#777"; for (let y = 350; y < 420; y += 18) c.fillRect(80, y, W - 160 - (y % 5) * 30, 6);
      c.strokeStyle = "#555"; c.lineWidth = 3; c.beginPath(); c.moveTo(W * 0.5, H - 70); c.lineTo(W - 80, H - 70); c.stroke();
      if (sig > 0) { c.strokeStyle = "#1a2a8a"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); const N = Math.floor(60 * sig); for (let i = 0; i <= N; i++) { const u = i / 60, x = W * 0.52 + u * (W * 0.38), y = H - 100 + Math.sin(u * 26) * 22 * (1 - u * 0.3) - Math.sin(u * 5) * 18; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      c.fillStyle = "#555"; c.font = "800 26px Inter, Arial"; c.textAlign = "left"; c.fillText("ANDREW CARNEGIE", W * 0.52, H - 46);
      if (seal > 0) { c.save(); c.translate(150, H - 110); c.scale(seal, seal); c.fillStyle = "#b8121e"; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r = k % 2 ? 62 : 72; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#ffd23a"; c.font = "900 40px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("AC", 0, 3); c.restore(); }
    }} />
    <Glow p={[0, 4.4, -2.6]} r={6} color="rgba(255,230,150,1)" o={0.25 + 0.2 * seal} />
    <Shaft p={[-2, 6, -2]} s={[3, 10]} rot={[0, 0, 0.3]} color="255,240,190" o={0.18} /><Shaft p={[2.6, 6, -2]} s={[2.2, 10]} rot={[0, 0, -0.25]} color="255,240,190" o={0.14} />
    {[-3.4, 3.4].map((x) => <Plant key={x} p={[x, 0, -2.6]} s={1.3} pot="#d8b24a" />)}
    <Rug p={[0, 0, 0]} s={[8, 5]} a="#1a4032" b="#d8b24a" />
    <Dust t={t} area={[6, 6, 4]} color="rgba(255,240,190,.95)" />
    {/* tiny Dillon, frozen in awe */}
    <Person p={[-1.9, 0, 1.6]} h={3.4} look={dillon} f={f} pose={{ mood: t < 12.37 ? "shock" : "gulp", lookX: 0.6, nerv: 0.35, sweat: t > 12.5 ? 1 : 0, arms: "head", armK: seg(t, 9.9, 10.3), hunch: 0.2 }} />
    {void Frame}
  </>);
};

/* ============ S4 14.25 – 17.25  "Cassie goes pale and begs him to keep her secret." (low angle, carriage lantern) ============ */
const K4: Key[] = [
  { t: 14.1, pos: [-0.6, 1.5, 10.2], look: [1.0, 1.8, 3.0], fov: 52 },
  { t: 15.6, pos: [-0.2, 1.6, 9.2], look: [1.0, 1.8, 3.0], fov: 50 },
  { t: 17.4, pos: [0.2, 1.7, 8.6], look: [1.0, 1.8, 3.0], fov: 46 },
];
const lerpHex = (a: string, b: string, k: number) => { const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)); return "#" + pa.map((v, i) => Math.round(lerp(v, pb[i], k)).toString(16).padStart(2, "0")).join(""); };
export const S4 = ({ t, f }: Ctx) => {
  const pale = seg(t, 14.99, 15.4), beg = seg(t, 15.6, 15.9, io) * (1 - seg(t, 16.6, 16.75)), shh = seg(t, 16.7, 16.95, io);
  const bob = beg > 0.5 ? Math.abs(Math.sin(f * 0.5)) * 0.04 : 0;
  return (<>
    <Cam t={t} keys={K4} />
    <Street t={t} f={f} doorOpen={0} />
    <Carriage p={[-2.6, 0, 1.4]} rotY={Math.PI} horse={false} door={0} />
    <Glow p={[-0.4, 2.4, 2.6]} r={2.4} color="rgba(255,200,120,1)" o={0.35} />
    <Person p={[0.0, 0, 3.0]} h={3.4} look={{ ...cassie, skin: lerpHex("#f6d6bd", "#e4eef2", pale) }} f={f} pose={{ mood: t < 14.9 ? "worry" : t < 16.7 ? "gulp" : "worry", nerv: 0.4 + 0.3 * pale, sweat: pale, lookX: 1, arms: beg > 0 ? "chest" : undefined, armK: beg, armR: shh > 0 ? [0.07, 0.72] : undefined, armRK: shh, hunch: 0.5 * beg, tilt: 0.1 * beg, squash: -bob }} />
    <Person p={[2.3, 0, 3.3]} h={3.6} look={dillon} f={f + 9} pose={{ mood: "deadpan", lookX: -1, flip: true, armR: [0.18, 0.5], armRK: 1, nerv: 0.1 }} />
    <FaceGroup p={[2.3, 0, 3.3]}><Letter p={[-hand(3.6, [0.18, 0.5], 0, true, 0.3)[0] * -1 - 0.1, 1.95, 0.32]} s={0.8} seal={false} head="NOTE" headColor="#2f7a3a" /></FaceGroup>
    {void Chair}
  </>);
};

/* ============ S5 17.25 – 21.15  "Then she whispers it: she is Carnegie's illegitimate daughter." (high angle, thought cloud) ============ */
const K5: Key[] = [
  { t: 17.1, pos: [1.0, 2.6, 9.4], look: [1.0, 2.0, 3.0], fov: 52 },
  { t: 18.7, pos: [1.0, 2.8, 10.2], look: [1.0, 2.7, 2.8], fov: 58 },
  { t: 21.3, pos: [1.0, 2.8, 10.4], look: [1.0, 2.6, 2.8], fov: 58 },
];
export const S5 = ({ t, f }: Ctx) => {
  const lean = seg(t, 17.6, 18.0, io) * (1 - seg(t, 19.0, 19.3, io)), cloud = seg(t, 18.7, 19.0, E.out(E.back(2))), p1 = seg(t, 19.16, 19.4, E.out(E.back(3))), line = seg(t, 19.88, 20.4, io), p2 = seg(t, 19.9, 20.15, E.out(E.back(3))), lab = seg(t, 20.62, 20.85, E.out(E.back(3)));
  const J0 = 20.55, jt = clamp((t - J0) / 0.4), air = t > J0 && t < J0 + 0.4 ? Math.sin(jt * Math.PI) * 0.45 : 0;
  const dsq = t > J0 - 0.12 && t < J0 ? -0.12 : air > 0 ? 0.1 : t > J0 + 0.4 && t < J0 + 0.6 ? -0.18 : 0;
  const dx = lerp(2.0, 2.7, E.out(E.quad)(jt));
  return (<>
    <Cam t={t} keys={K5} />
    <Street t={t} f={f} doorOpen={0} />
    <Carriage p={[-3.2, 0, 1.4]} rotY={Math.PI} horse={false} />
    <Person p={[0.3 + 0.4 * lean, 0, 3.0]} h={3.4} look={cassie} f={f} pose={{ mood: t < 19.2 ? "worry" : "smile", lookX: 1, tilt: 0.2 * lean, armR: lean > 0 ? [0.12, 0.7] : undefined, armRK: lean, nerv: 0.2, sweat: 0 }} />
    <Person p={[dx, air, 3.3]} sy={0} h={3.6} look={dillon} f={f + 9} pose={{ mood: t < 20.5 ? "deadpan" : "shock", lookX: -1, flip: true, squash: dsq, air: air > 0.02 ? 1 : 0, arms: t > 20.62 ? "head" : undefined, armK: seg(t, 20.62, 20.8), nerv: t > 20.6 ? 0.4 : 0 }} />
    {/* thought cloud: portraits joined by a dotted line */}
    <group position={[1.2, 4.55, 2.6]} scale={0.78 * cloud + 0.001}>
      <ThoughtCloud p={[0, 0, 0]} s={1.5} />
      <group scale={p1 + 0.001}><Portrait p={[-1.0, 0.35, 0.3]} s={[1.1, 1.4]} who="tycoon" label="CARNEGIE" /></group>
      <group scale={p2 + 0.001}><Portrait p={[1.0, 0.35, 0.3]} s={[1.1, 1.4]} who="lady" label="CASSIE" /></group>
      <CanvasPlane p={[0, 0.35, 0.32]} s={[1.0, 0.4]} px={[100, 40]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#e5233a"; for (let i = 0; i < 5; i++) if (i / 5 < line) { c.beginPath(); c.arc(10 + i * 20, H / 2, 6, 0, 7); c.fill(); } }} />
      <group scale={lab + 0.001}><CanvasPlane p={[0, -1.0, 0.35]} s={[2.6, 0.5]} px={[520, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("DAUGHTER?!", W / 2, H / 2 + 3); }} /></group>
    </group>
  </>);
};

/* ============ S6 21.15 – 22.85  "Dillon swears silence, then..." (train compartment heading home) ============ */
const K6: Key[] = [
  { t: 21.0, pos: [0.6, 2.4, 7.0], look: [0.8, 1.9, -3.5], fov: 50 },
  { t: 23.0, pos: [0.9, 2.4, 6.0], look: [1.0, 2.0, -3.5], fov: 44 },
];
export const S6 = ({ t, f }: Ctx) => {
  const oath = seg(t, 21.5, 21.75, E.out(E.back(2))) * (1 - seg(t, 21.95, 22.1)), zip = seg(t, 22.1, 22.5, io), out = (t - 21) * 6;
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe0c0" />
    <Floor kind="plank" a="#5a3a2a" b="#4e3224" unit={1.2} w={26} d={22} />
    <WallHole p={[0, 0, -7]} W={26} H={9} hole={{ x: 3.2, y: 3.8, w: 4.0, h: 3.2 }} color="#2a5a4a" trim="#d8b24a" />
    <SideWall x={-9} kind="plain" a="#2a5a4a" b="#244e40" />
    <group position={[-(out % 30), 0, 0]}>
      <Surface p={[20, -0.1, -24]} s={[120, 30]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#6a9a4a" b="#5e8e40" unit={3} />
      {Array.from({ length: 14 }, (_, i) => <Tree key={i} p={[-4 + i * 5, 0, -14 - (i % 3) * 3]} s={1.4} c={i % 2 ? "#3fae5a" : "#58c06a"} />)}
      {Array.from({ length: 10 }, (_, i) => <Box key={"p" + i} p={[-4 + i * 6, 2.2, -10]} s={[0.15, 4.4, 0.15]} color="#5a3a1a" line={2} />)}
    </group>
    <Stars p={[4, 20, -40]} s={[140, 60]} t={t} top="#ff9a8a" bottom="#ffe0b0" n={0} />
    <Glow p={[-10, 6, -38]} r={9} color="rgba(255,200,120,1)" o={0.8} />
    <CanvasPlane p={[-3.6, 5.6, -6.8]} s={[3.0, 0.8]} px={[300, 80]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#10202c"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffe9a8"; c.font = "900 36px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("NEW YORK → CLEVELAND", W / 2, H / 2 + 2); }} />
    <Frame p={[-3.6, 3.6, -6.8]} s={[1.4, 1.0]} art={2} /><Lamp p={[6.6, 0, -6]} h={3.2} /><Plant p={[-7.4, 0, -5.4]} s={1.2} />
    <Box p={[-6.0, 6.4, -6.5]} s={[2.6, 0.2, 1.0]} color="#d8b24a" line={2} /><Box p={[-6.4, 6.8, -6.5]} s={[1.0, 0.6, 0.6]} color="#5a3a1a" line={2} />
    <Person p={[0.6, 0.45, -4.4]} h={3.8} look={dillon} f={f} shadow={false} pose={{ mood: t < 22.4 ? "deadpan" : "grin", armR: oath > 0 ? [0.26, 0.86] : zip > 0 ? [lerp(0.14, -0.1, zip), 0.7] : undefined, armRK: Math.max(oath, zip > 0 && zip < 1 ? 1 : 0), lookX: t > 22.5 ? 0.8 : 0, nerv: 0 }} />
    <Box p={[0.6, 0.8, -3.2]} s={[3.6, 1.5, 1.6]} color="#8a1c3a" line={4} /><Box p={[0.6, 1.5, -3.9]} s={[3.6, 0.3, 0.6]} color="#8a1c3a" line={3} />
    <Box p={[-1.3, 0.8, -3.2]} s={[0.3, 1.9, 1.6]} color="#d8b24a" line={2} /><Box p={[2.5, 0.8, -3.2]} s={[0.3, 1.9, 1.6]} color="#d8b24a" line={2} />
    <Rug p={[0.6, 0, -1.4]} s={[6, 3]} a="#2a5a4a" b="#d8b24a" /><Dust t={t} area={[5, 4, 3]} />
  </>);
};

/* ============ S7 22.85 – 25.5  "...goes home to Cleveland and tells everyone." (gentlemen's club, gossip chain) ============ */
const K7: Key[] = [
  { t: 22.7, pos: [0.0, 2.6, 10.0], look: [0.0, 1.8, -2.0], fov: 58 },
  { t: 24.3, pos: [0.4, 2.6, 8.8], look: [0.2, 1.8, -2.0], fov: 58 },
  { t: 25.7, pos: [-0.2, 3.0, 9.6], look: [0.0, 2.0, -2.0], fov: 60 },
];
export const S7 = ({ t, f }: Ctx) => {
  const ring: [number, number][] = [[-2.8, -0.2], [-1.6, -2.4], [0.4, -3.0], [2.2, -2.4], [3.0, -0.4], [-0.2, 1.4]];
  const gasp = (i: number) => seg(t, 24.39 + i * 0.13, 24.55 + i * 0.13, E.out(E.back(3)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffcf90" />
    <Floor kind="plank" a="#6a3a1c" b="#5a3016" unit={1.3} w={34} d={30} />
    <WallDoor z={-7} W={30} kind="wood" a="#6a3a1c" b="#5e3218" base="#2a1608" />
    <SideWall x={-9} kind="wood" a="#6a3a1c" b="#5e3218" /><SideWall x={9} kind="wood" a="#6a3a1c" b="#5e3218" />
    <CanvasPlane p={[0, 6.4, -6.85]} s={[5.6, 1.0]} px={[560, 100]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#2a1608"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 52px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CLEVELAND CLUB", W / 2, H / 2 + 3); }} />
    {/* fireplace */}
    <Box p={[0, 1.4, -6.6]} s={[3.6, 2.8, 0.8]} color="#8a7a6a" line={3} /><Box p={[0, 1.0, -6.2]} s={[2.2, 1.8, 0.2]} color="#1a0a04" line={2} />
    {[0, 1, 2].map((i) => <Ball key={i} p={[-0.5 + i * 0.5, 0.6 + Math.abs(Math.sin(f * 0.4 + i)) * 0.2, -6.0]} r={0.28} color={i % 2 ? "#ffb02a" : "#ff6a1a"} ink={0.02} />)}<Glow p={[0, 1.0, -5.6]} r={2.6} color="rgba(255,150,50,1)" o={0.6} />
    <Portrait p={[0, 4.3, -6.85]} s={[1.4, 1.6]} who="tycoon" />
    <Shelf p={[-6.6, 0, -6.4]} w={3} rows={5} seed={2} wood="#2a1608" /><Shelf p={[6.6, 0, -6.4]} w={3} rows={5} seed={7} wood="#2a1608" />
    {[-6.6, 6.6].map((x) => <React.Fragment key={x}><Box p={[x, 0.6, -2.4]} s={[1.6, 1.2, 1.4]} color="#7a1632" line={3} /><Box p={[x, 1.6, -3.0]} s={[1.6, 1.4, 0.3]} color="#7a1632" line={3} /></React.Fragment>)}
    <Lamp p={[-4.6, 0, -5]} h={3.2} /><Lamp p={[4.6, 0, -5]} h={3.2} /><Plant p={[-8, 0, -4]} s={1.4} /><Rug p={[0, 0, -1]} s={[9, 6]} a="#7a1632" b="#d8b24a" /><Chandelier p={[0, 8.6, -1]} s={1.3} o={0.45} />
    <Dust t={t} area={[6, 5, 4]} />
    {ring.map(([x, z], i) => { const g = gasp(i); return <React.Fragment key={i}><Person p={[x, 0, z]} h={3.2} look={banker(i + 1)} f={f + i * 6} pose={{ mood: g > 0.3 ? "shock" : "deadpan", lookX: x > 0 ? -0.8 : 0.8, flip: x > 0, arms: g > 0.3 ? "head" : undefined, armK: g, tilt: (x > 0 ? -1 : 1) * 0.1 * (t > 23.2 ? 1 : 0), squash: g > 0 && g < 1 ? 0.08 : 0, nerv: 0 }} />
      <group position={[x, 3.6 + 0.2 * g, z + 0.3]} scale={g + 0.001}><CanvasPlane p={[0, 0, 0]} s={[0.6, 0.6]} px={[60, 60]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(W / 2, H / 2, 26, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.font = "900 40px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("!", W / 2, H / 2 + 2); }} /></group></React.Fragment>; })}
    <Person p={[0.2, 0, -1.0]} h={3.6} look={dillon} f={f} pose={{ mood: t < 24.2 ? "grin" : "laugh", lookX: Math.sin(f * 0.15), armR: [0.14, 0.72], armRK: seg(t, 23.0, 23.3) * (1 - seg(t, 24.2, 24.4)), arms: t > 24.3 ? "up" : undefined, armK: seg(t, 24.3, 24.5), tilt: 0.06 * Math.sin(f * 0.2) }} />
    {void [Table, Curtain, Sparkle]}
  </>);
};
