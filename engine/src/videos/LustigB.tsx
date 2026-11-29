// LUSTIG v5 — part B: scenes 9-15 (the sale, the train, the shame, the next suite)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Clock, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, WindowCity, Lamp, Chair, Rug, Dust } from "../style/props";
import { Cam, Key, FaceGroup, hand, SpotCone, Stars, StreetLamp, Building, Bench, Bin, HangLamp, Mug } from "../style/extra";
import { Newspaper, Suitcase, CashStack, Envelope, Table, Chandelier, Brick, Bell, WallHole } from "../style/extra2";
import { Ctx, WALK, lustig, lustigHat, poisson, crowd, Bunting, Tree, Cloud, Poster, Cup } from "./LustigShared";

const E = Easing, io = E.inOut(E.sin);

/* ============ S9 32.6 – 35.45  "He slides over a bribe, then the full payment." (dark mahogany bar, high angle) ============ */
const K9: Key[] = [
  { t: 32.5, pos: [-1.4, 5.8, 7.6], look: [-0.4, 1.3, -3], fov: 64 },
  { t: 34.0, pos: [0.8, 5.4, 7.0], look: [0.4, 1.4, -3], fov: 62 },
  { t: 35.6, pos: [1.6, 4.8, 5.8], look: [1.6, 1.6, -3], fov: 56 },
];
export const S9 = ({ t, f }: Ctx) => {
  const env = seg(t, 32.95, 33.75, E.out(E.quad)), tuck = seg(t, 33.9, 34.2, io);
  const slide = (t0: number) => seg(t, t0, t0 + 0.55, E.out(E.quad));
  const pushE = seg(t, 32.7, 32.95) * (1 - seg(t, 33.3, 33.6)), pushC = [34.3, 34.62, 34.95].map((a) => seg(t, a - 0.2, a - 0.02) * (1 - seg(t, a + 0.15, a + 0.4))).reduce((a, b) => Math.max(a, b), 0);
  const stacks = [34.3, 34.62, 34.95];
  const rich = seg(t, 34.4, 35.2);
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffc890" />
    <Floor kind="plank" a="#6a3a1c" b="#5a3016" unit={1.3} w={34} d={30} />
    <WallDoor z={-8} W={30} kind="wood" a="#7a4422" b="#6a3a1c" base="#2a1608" />
    <Shelf p={[-5.0, 0, -7.2]} w={4} rows={5} seed={4} wood="#2a1608" /><Shelf p={[4.8, 0, -7.2]} w={4} rows={5} seed={8} wood="#2a1608" />
    <CanvasPlane p={[0, 6.2, -7.8]} s={[5, 1.0]} px={[500, 100]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#2a1608"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 54px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SALON PRIVÉ", W / 2, H / 2 + 3); }} />
    {[-3.4, 0, 3.4].map((x) => <HangLamp key={x} p={[x, 9.2, -3]} color="#8a4a1c" o={0.8} />)}
    <Rug p={[0, 0, -2.4]} s={[10, 5.6]} a="#7a0c22" b="#d8b24a" /><Plant p={[-8, 0, -6]} s={1.5} /><Plant p={[8.4, 0, -6]} s={1.4} pot="#ffc23a" /><Lamp p={[-7, 0, -3]} h={3.2} /><Lamp p={[7.4, 0, -3.4]} h={3.2} />
    <Frame p={[-9, 4.8, -7.8]} s={[1.5, 2]} art={1} /><Frame p={[9.4, 4.6, -7.8]} s={[1.6, 1.2]} art={3} />
    <Table p={[0, 0, -3]} w={3.6} d={2.2} h={1.9} top="#7a4a2a" leg="#3a2210" />
    <Cup p={[-0.4, 1.96, -3.7]} /><Mug p={[1.0, 2.18, -3.7]} s={1} />
    {/* envelope slides from Poisson to Lustig, gets tucked into his jacket */}
    {tuck < 1 ? <Envelope p={[lerp(lerp(-1.1, 1.4, env), 2.5, tuck), lerp(1.98, 2.0, tuck) + tuck * 0.35, lerp(-3.0, -3.0, tuck)]} rot={[0, -0.2 + env * 0.3, tuck * 0.8]} s={2.0 * (1 - 0.6 * tuck)} bulge /> : null}
    {/* full payment: three cash stacks slide in */}
    {stacks.map((a, i) => slide(a) > 0 ? <CashStack key={i} p={[lerp(-1.1, 0.9 + i * 0.5, slide(a)), 1.98, -3.0 + (i - 1) * 0.4]} rot={[0, 0.1 * i, 0]} s={1.4} n={3 + i} /> : null)}
    <Glow p={[1.9, 2.8, -3]} r={3.2} color="rgba(100,255,140,1)" o={0.4 * rich} />
    <Dust t={t} area={[6, 4, 4]} />
    <Person p={[-2.6, 0, -3]} h={3.7} look={poisson} f={f} pose={{ mood: t < 34.1 ? "smile" : "grin", nerv: 0.55, sweat: 1, armR: [lerp(0.2, 0.42, Math.max(pushE, pushC)), 0.5], armRK: 1, lookX: 1, tilt: 0.12 * Math.max(pushE, pushC), hunch: 0.3 }} />
    <Person p={[2.8, 0, -3.1]} h={3.7} look={lustig} f={f + 6} pose={{ mood: t < 33.3 ? "deadpan" : "grin", lookX: -1, flip: true, arms: tuck > 0 ? "chest" : undefined, armK: tuck > 0 ? tuck * (1 - seg(t, 34.4, 34.7)) : 0, armL: t > 32.9 && tuck === 0 ? [-0.34, 0.5] : undefined, armLK: tuck === 0 ? seg(t, 32.9, 33.3) : 0, squash: 0.02 * Math.sin(f * 0.4) * rich }} />
  </>);
};

/* ============ S10 35.45 – 38.6  "Lustig boards a train to Vienna with a suitcase of cash" (teal station) ============ */
const K10: Key[] = [
  { t: 35.4, pos: [-3.4, 2.0, 6.8], look: [-0.4, 1.9, -2.6], fov: 58 },
  { t: 36.7, pos: [0.4, 2.4, 6.8], look: [1.6, 2.5, -2.6], fov: 56 },
  { t: 37.8, pos: [2.8, 2.0, 5.8], look: [3.6, 1.5, -2.6], fov: 52 },
  { t: 38.8, pos: [5.0, 2.2, 6.4], look: [5.8, 1.8, -3], fov: 54 },
];
const flip = (t: number, i: number) => { const r = seg(t, 36.55 + i * 0.07, 36.95 + i * 0.07, E.linear); return r; };
export const S10 = ({ t, f }: Ctx) => {
  const wk = seg(t, 35.55, 37.15, E.out(E.sin)), x = lerp(-1.4, 3.2, wk), moving = t > 35.55 && t < 37.15 || t > 38.05;
  const put = seg(t, 37.15, 37.35, io), open = seg(t, 37.4, 37.65, E.out(E.back(2))) * (1 - seg(t, 37.95, 38.15, io)), carry2 = seg(t, 38.15, 38.3, io);
  const x2 = t > 38.05 ? lerp(3.2, 5.9, seg(t, 38.05, 38.6, E.linear)) : x, grin = t > 37.35;
  const boardTxt = (i: number) => { const T = "VIENNA", r = flip(t, i); return r >= 1 ? T[i] : "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[(Math.floor(t * 30 + i * 7) % 26)]; };
  const swing = t < 37.15 ? 0 : 0;
  return (<>
    <Cam t={t} keys={K10} />
    <Lights warm="#e8ffff" />
    <Stars p={[0, 22, -50]} s={[150, 70]} t={t} top="#2a8aa8" bottom="#bfeeff" n={0} />
    <Surface p={[0, 0, -4]} s={[60, 20]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#8a96a8" b="#7e8a9c" unit={1.8} />
    <Box p={[0, 0.02, 2.8]} s={[60, 0.04, 0.3]} color="#ffd23a" line={1} />
    {/* the train: long carriage with a real doorway at x=6.6 */}
    <Box p={[-8.2, 2.8, -7]} s={[26.6, 5.6, 2.4]} color="#1f6b73" line={4} /><Box p={[13.4, 2.8, -7]} s={[12.6, 5.6, 2.4]} color="#1f6b73" line={4} />
    <Box p={[6.6, 5.0, -7]} s={[2.9, 1.2, 2.4]} color="#1f6b73" line={4} /><Box p={[6.6, 0.3, -7]} s={[2.9, 0.6, 2.4]} color="#1f6b73" line={4} /><Box p={[6.6, 2.4, -8.0]} s={[2.9, 4.2, 0.4]} color="#3a2a1a" line={2} />
    <Glow p={[6.6, 2.6, -6.2]} r={2.2} color="rgba(255,225,150,1)" o={0.5} />
    <Box p={[-8.2, 5.8, -7]} s={[26.6, 0.6, 2.6]} color="#e8d8b8" line={3} /><Box p={[-8.2, 1.0, -5.8]} s={[26.6, 0.5, 0.1]} color="#d8b24a" line={2} />
    {[-19, -15, -11, -7, -3, 1.4, 11, 15, 19].map((wx) => <Box key={wx} p={[wx, 3.5, -5.8]} s={[2.4, 1.8, 0.1]} color="#bfe8ff" line={3} />)}
    {[-17, -9, -1.2, 9.4, 17].map((wx) => <Cyl key={wx} p={[wx, 0.6, -5.7]} rt={0.7} h={0.3} color="#1b1b2a" line={3} rot={[Math.PI / 2, 0, 0]} />)}
    <Box p={[6.6, 4.6, -5.7]} s={[2.4, 0.5, 0.1]} color="#e5233a" line={2} />
    {/* split-flap board: ... VIENNA */}
    <Box p={[3.2, 4.6, -4.6]} s={[4.6, 1.4, 0.4]} color="#10202c" line={3} />
    <CanvasPlane p={[3.2, 4.6, -4.38]} s={[4.3, 1.1]} px={[600, 160]} draw={(c, W, H) => { c.fillStyle = "#0a141c"; c.fillRect(0, 0, W, H); c.fillStyle = "#7fe8ff"; c.font = "800 34px Inter, Arial"; c.textAlign = "left"; c.fillText("TRAIN 1912  →", 24, 40); for (let i = 0; i < 6; i++) { const done = flip(t, i) >= 1; c.fillStyle = done ? "#ffd23a" : "#eee"; c.fillRect(24 + i * 92, 62, 82, 88); c.fillStyle = "#10202c"; c.font = "900 76px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(boardTxt(i), 24 + i * 92 + 41, 108); c.fillRect(24 + i * 92, 104, 82, 3); } }} />
    {[-6.8, 0, 7.4, 13].map((lx) => <StreetLamp key={lx} p={[lx, 0, -3]} h={5.4} on={0.6} />)}
    <Bench p={[-6.4, 0, 0]} rotY={0} /><Bin p={[-8.4, 0, -2]} /><Poster p={[-10, 3.4, -5.7]} text="VIENNE|VIENNA|WIEN" bg="#fff" s={[1.8, 2.4]} /><Poster p={[10.2, 3.4, -5.7]} text="HÔTEL|GRAND" bg="#ffe9a8" s={[1.5, 2]} />
    <Box p={[-1.8, 0.5, -3.2]} s={[1.2, 1.0, 0.9]} color="#8a5a32" line={3} /><Box p={[-1.6, 1.3, -3.2]} s={[0.9, 0.6, 0.8]} color="#a36a3c" line={3} />
    <Cloud p={[-8, 14, -30]} s={2.6} color="#ffffff" /><Cloud p={[12, 17, -34]} s={3} color="#eaffff" />
    {/* steam */}
    {Array.from({ length: 5 }, (_, i) => { const u = ((t * 0.7 + i * 0.37) % 1.5) / 1.5; return <Ball key={i} p={[7.0 + Math.sin(i * 3 + u * 4) * 0.5, 0.8 + u * 3.2, -5.2]} r={0.25 + u * 0.55} color="#f4fbff" ink={0.01} s={[1, 0.8, 0.6]} />; })}
    <Dust t={t} area={[7, 4, 3]} color="rgba(230,250,255,.9)" />
    {/* Lustig with the suitcase of cash */}
    <Person p={[x2, 0, -2.6]} h={3.7} look={lustigHat} f={f} pose={{ mood: grin ? "grin" : "smile", walk: moving ? (t > 38.05 ? x2 + 1.4 : x - -1.4) * WALK : undefined, speed: moving ? 0.8 : 0, armR: put < 1 || carry2 > 0 || t < 37.15 ? [0.2, lerp(0.3, 0.46, put) * (1 - carry2) + 0.3 * carry2] : [0.3, 0.2], armRK: 1, hunch: put > 0 && put < 1 ? 0.5 : 0, lookX: 0.4, squash: put > 0 && put < 1 ? -0.06 : 0 }} />
    <FaceGroup p={[x2, 0, -2.6]}><Suitcase p={[t < 37.15 || t > 38.15 ? 0.76 + swing : 0.9, t < 37.15 || t > 38.15 ? 0.5 : 0, 0.25]} s={1.5} open={open} cash color="#8a4a1c" /></FaceGroup>
    <Glow p={[x2 + 0.9, 1.2, -2.2]} r={2.4} color="rgba(100,255,150,1)" o={0.7 * open} />
  </>);
};

/* ============ S11 38.6 – 41.2  "...waits for the police to come looking. They never do." (train compartment, window on the platform) ============ */
const K11: Key[] = [
  { t: 38.5, pos: [0.8, 2.6, 8.4], look: [1.4, 2.4, -3.5], fov: 56 },
  { t: 40.0, pos: [1.2, 2.6, 7.4], look: [1.8, 2.4, -3.5], fov: 52 },
  { t: 41.4, pos: [1.2, 2.5, 6.4], look: [1.6, 2.4, -3.5], fov: 46 },
];
export const S11 = ({ t, f }: Ctx) => {
  const out = Math.max(0, t - 40.9) ** 2 * 4.5, look = t < 38.9 ? 0.3 : t < 39.4 ? -0.8 : t < 39.9 ? 0.9 : t < 40.4 ? -0.6 : t < 40.55 ? 0.7 : 0.4;
  const paper = (t * 1.2) % 8;
  return (<>
    <Cam t={t} keys={K11} />
    <Lights warm="#ffe2b0" />
    <Floor kind="plank" a="#6a3a1c" b="#5a3016" unit={1.3} w={30} d={24} />
    <WallHole p={[0, 0, -7]} W={26} H={9} hole={{ x: 3.4, y: 3.8, w: 4.2, h: 3.4 }} color="#7a1632" trim="#d8b24a" />
    <SideWall x={-9} kind="plain" a="#7a1632" b="#6a1228" /><SideWall x={10} kind="plain" a="#7a1632" b="#6a1228" />
    {/* outside: empty platform, nobody comes (scenery slides away when the train starts) */}
    <group position={[-out, 0, 0]}>
      <Surface p={[4, -0.1, -22]} s={[80, 28]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#8a96a8" b="#7e8a9c" unit={1.8} />
      <Stars p={[4, 20, -40]} s={[140, 50]} t={t} top="#6ab0e8" bottom="#d8f0ff" n={0} />
      {[-6, 2, 10, 18].map((lx) => <StreetLamp key={lx} p={[lx, 0, -12]} h={5.2} on={0.3} />)}
      <Building p={[-8, 0, -30]} s={[8, 10, 5]} color="#caa05e" face="+z" seed={3} lit={0.2} /><Building p={[16, 0, -30]} s={[8, 13, 5]} color="#b88a5a" face="+z" seed={5} lit={0.2} />
      <Box p={[4, 2.4, -26]} s={[6, 4.8, 1]} color="#e8d8b8" line={3} /><Box p={[4, 5.4, -26]} s={[7, 1.2, 1.2]} color="#8a5a32" line={3} /><Box p={[4, 1.5, -25.4]} s={[3, 3, 0.2]} color="#1a1020" line={2} />
      <Bench p={[10, 0, -10]} rotY={0} /><Bin p={[-3, 0, -10]} />
      {paper < 7 ? <Ball p={[-4 + paper * 2.4, 0.3 + Math.abs(Math.sin(t * 7)) * 0.2, -9]} r={0.2} color="#f2ead6" ink={0.04} /> : null}
    </group>
    {/* compartment dressing */}
    <Clock p={[-0.4, 6.0, -6.8]} r={0.9} t={t} speed={50} />
    <Frame p={[-4.2, 3.8, -6.8]} s={[1.5, 1.1]} art={2} /><Frame p={[9.0, 4.4, -6.8]} s={[1.2, 1.5]} art={4} />
    <Box p={[-6.4, 6.4, -6.5]} s={[1.6, 0.2, 1.0]} color="#d8b24a" line={2} /><Box p={[-6.4, 6.8, -6.5]} s={[1.0, 0.6, 0.6]} color="#2b3350" line={2} />
    <Lamp p={[7.8, 0, -5.8]} h={3.2} /><Plant p={[-7.8, 0, -5.4]} s={1.3} />
    <Curtain3 />
    <Rug p={[0, 0, -2]} s={[7, 3.6]} a="#1f6b73" b="#d8b24a" />
    {/* seat in front (hides his legs): Lustig is raised on the seat base so his head is at seated height */}
    <Person p={[0.1, 0.45, -4.4]} h={3.9} look={lustigHat} f={f} shadow={false} pose={{ mood: t < 40.5 ? "worry" : "deadpan", lookX: look, nerv: t > 38.7 && t < 40.5 ? 0.3 : 0, sweat: 0, arms: "hold", armK: 1, tilt: look * 0.05 }} />
    <Box p={[0.1, 0.8, -3.2]} s={[3.6, 1.5, 1.6]} color="#2f8c9a" line={4} /><Box p={[0.1, 1.5, -3.9]} s={[3.6, 0.3, 0.6]} color="#2f8c9a" line={3} />
    <Box p={[1.3, 1.85, -3.3]} s={[0.9, 0.4, 0.6]} color="#8a4a1c" line={3} />
    <Box p={[-1.8, 0.8, -3.2]} s={[0.3, 1.9, 1.6]} color="#d8b24a" line={2} /><Box p={[2.0, 0.8, -3.2]} s={[0.3, 1.9, 1.6]} color="#d8b24a" line={2} />
    <Dust t={t} area={[5, 4, 3]} />
  </>);
};
const Curtain3: React.FC = () => (<><CanvasPlane p={[1.0, 5.0, -6.6]} s={[1.0, 6.4]} px={[78, 384]} draw={(c, W, H) => { c.fillStyle = "#d8b24a"; c.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? "rgba(0,0,0,.2)" : "rgba(255,255,255,.18)"; c.fillRect(i * W / 5, 0, W / 5, H); } c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(1, 1, W - 2, H - 2); }} /><CanvasPlane p={[5.9, 5.0, -6.6]} s={[1.0, 6.4]} px={[78, 384]} draw={(c, W, H) => { c.fillStyle = "#d8b24a"; c.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? "rgba(0,0,0,.2)" : "rgba(255,255,255,.18)"; c.fillRect(i * W / 5, 0, W / 5, H); } c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(1, 1, W - 2, H - 2); }} /></>);

/* ============ S12 41.2 – 44.0  "Poisson is too ashamed to admit he was fooled." (night, police door) ============ */
const K12: Key[] = [
  { t: 41.1, pos: [-3.2, 2.2, 9.6], look: [1.0, 3.2, -3], fov: 60 },
  { t: 42.4, pos: [0.4, 2.8, 7.6], look: [2.0, 3.6, -3], fov: 50 },
  { t: 43.4, pos: [0.8, 3.2, 7.0], look: [1.4, 3.6, -3], fov: 45 },
  { t: 44.2, pos: [-0.6, 3.0, 8.0], look: [0.4, 3.4, -3], fov: 50 },
];
export const S12 = ({ t, f }: Ctx) => {
  const wk = seg(t, 41.25, 42.0, E.out(E.quad)), back = seg(t, 43.55, 44.0, io), x = t < 43.55 ? lerp(-1.2, 1.8, wk) : lerp(1.8, 0.4, back);
  const moving = (t > 41.25 && t < 42.0) || t > 43.55;
  const reach1 = seg(t, 42.0, 42.28, io) * (1 - seg(t, 42.5, 42.75, io)), reach2 = seg(t, 42.9, 43.12, io) * (1 - seg(t, 43.2, 43.35, io));
  const rk = Math.max(reach1, reach2), trem = rk > 0.3 ? Math.sin(f * 2.2) * 0.012 : 0;
  const face = seg(t, 43.3, 43.5, io) * (1 - seg(t, 43.5, 43.6));
  return (<>
    <Cam t={t} keys={K12} />
    <Lights warm="#9ab8ff" />
    <Stars p={[0, 22, -40]} s={[120, 60]} t={t} top="#070a2a" bottom="#1f2f7a" n={120} />
    <Ball p={[-9, 14, -38]} r={2.2} color="#fff6c8" ink={0} /><Glow p={[-9, 14, -37]} r={8} color="rgba(190,210,255,1)" o={0.5} />
    <Surface p={[0, 0, -8]} s={[44, 40]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#3a4668" b="#323d5c" unit={1.5} />
    <WallDoor z={-5} W={30} kind="brick" a="#4a5a8a" b="#42507e" door={{ x: 3.4, w: 2.4, h: 4.2 }} base="#1b2342" />
    <Box p={[3.4, 2.4, -8]} s={[3, 4.4, 0.3]} color="#ffd88a" line={2} /><Glow p={[3.4, 2.4, -4.4]} r={3.2} color="rgba(255,210,120,1)" o={0.45} />
    <Door3 />
    <CanvasPlane p={[3.4, 5.6, -4.8]} s={[3.6, 0.8]} px={[360, 80]} frame="#d8d8e0" draw={(c, W, H) => { c.fillStyle = "#1f3fb8"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("POLICE", W / 2, H / 2 + 3); }} />
    <Cyl p={[1.0, 5.2, -4.5]} rt={0.18} h={0.5} color="#2f6bff" line={2} /><Glow p={[1.0, 5.2, -4.2]} r={1.6} color="rgba(60,120,255,1)" o={0.5 + 0.2 * Math.sin(f * 0.4)} />
    {/* window with a sleepy officer inside */}
    <Box p={[-3.8, 3.4, -4.9]} s={[3.2, 2.6, 0.3]} color="#1b2342" line={3} />
    <CanvasPlane p={[-3.8, 3.4, -4.7]} s={[2.8, 2.2]} px={[280, 220]} draw={(c, W, H) => { c.fillStyle = "#ffd88a"; c.fillRect(0, 0, W, H); c.fillStyle = "#1b2342"; c.beginPath(); c.arc(W * 0.5, H * 0.46, 34, 0, 7); c.fill(); c.fillRect(W * 0.5 - 56, H * 0.46 + 30, 112, 100); c.fillStyle = "#1f3fb8"; c.fillRect(W * 0.5 - 44, H * 0.46 - 52, 88, 18); c.fillStyle = "#fff"; c.font = "900 30px Inter, Arial"; c.fillText("Z", W * 0.72 + Math.sin(t * 3) * 3, H * 0.28); c.font = "900 22px Inter, Arial"; c.fillText("z", W * 0.8, H * 0.18); c.strokeStyle = "#1b2342"; c.lineWidth = 6; c.strokeRect(0, 0, W, H); c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke(); }} />
    <Poster p={[-7.4, 3.6, -4.8]} text="WANTED|?" sub="NO LEADS" bg="#e8d8b8" s={[1.5, 2.1]} /><Poster p={[8.0, 3.6, -4.8]} text="REPORT|CRIME" sub="OPEN 24H" bg="#fff" s={[1.4, 1.9]} fg="#1f3fb8" />
    <StreetLamp p={[-6, 0, -2]} h={5.6} on={1} /><StreetLamp p={[8.4, 0, -2.4]} h={5.6} on={1} flip /><Bench p={[-8.2, 0, -3.4]} rotY={0.1} /><Bin p={[6.2, 0, -3]} />
    <Cyl p={[7.6, 0.6, -4.2]} rt={0.3} h={1.2} color="#3a4a7a" line={3} /><Tree p={[11, 0, -3.5]} s={1.2} c="#2a5a4a" /><Tree p={[-11, 0, -3.5]} s={1.2} c="#2a5a4a" />
    <Box p={[1.0, 0.18, -4.4]} s={[7.0, 0.36, 0.7]} color="#6a7498" line={3} /><Box p={[1.0, 0.5, -4.2]} s={[5.4, 0.28, 0.6]} color="#7a84a8" line={3} />
    <Dust t={t} area={[6, 5, 4]} color="rgba(190,210,255,.9)" />
    <Person p={[x, 0, -2.2]} h={3.6} look={poisson} f={f} pose={{ mood: t < 42.0 ? "deadpan" : t < 43.3 ? "worry" : "gulp", nerv: t < 42 ? 0.1 : 0.9, sweat: t > 42.0 ? 1 : 0, walk: moving ? (t < 43.55 ? (x + 1.2) : (1.8 - x)) * WALK : undefined, speed: moving ? 0.8 : 0, flip: t > 43.55,
      armR: rk > 0 ? [0.36 + trem, lerp(0.42, 0.52, rk)] : undefined, armRK: rk, arms: face > 0 ? "head" : undefined, armK: face, hunch: t > 42.5 ? 0.5 : 0, lookX: t > 42.4 ? -0.5 : 0.9, tilt: t > 43.2 ? -0.1 : 0 }} />
  </>);
};
const Door3: React.FC = () => (<group position={[3.4, 0, -4.8]}><Box p={[-1.35, 2.2, 0]} s={[0.24, 4.5, 0.3]} color="#fafafa" /><Box p={[1.35, 2.2, 0]} s={[0.24, 4.5, 0.3]} color="#fafafa" /><Box p={[0, 4.5, 0]} s={[2.9, 0.3, 0.3]} color="#fafafa" /><group position={[-1.2, 0, 0.12]}><Box p={[1.2, 2.1, 0]} s={[2.4, 4.2, 0.14]} color="#2a4aa8" line={3} /><Box p={[1.97, 2.0, 0.12]} s={[0.24, 0.12, 0.1]} color="#d8b24a" line={2} /><CanvasPlane p={[1.2, 3.2, 0.09]} s={[1.5, 0.6]} px={[300, 120]} draw={(c, W, H) => { c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ENTER", W / 2, H / 2 + 3); }} /></group></group>);

/* ============ S13 44.0 – 46.65  "Lustig reads the silence and smiles again." (Vienna café, cool teal; the S1 gesture mirrored) ============ */
const K13: Key[] = [
  { t: 43.9, pos: [2.4, 2.4, 8.2], look: [0.8, 1.7, 0], fov: 54 },
  { t: 45.1, pos: [-2.2, 2.1, 5.2], look: [-2.6, 1.9, 0.6], fov: 46 },
  { t: 46.2, pos: [0.4, 2.3, 6.4], look: [1.2, 1.7, 0], fov: 44 },
  { t: 46.8, pos: [0.4, 2.3, 6.0], look: [1.2, 1.7, 0], fov: 42 },
];
export const S13 = ({ t, f }: Ctx) => {
  const h = 3.7, P: V3 = [1.2, 0, 0], lower = seg(t, 45.5, 46.0, io), fold = seg(t, 45.6, 46.3, io), hy = lerp(0.4, 0.3, lower);
  const dots = seg(t, 44.93, 45.2, E.out(E.back(2)));
  return (<>
    <Cam t={t} keys={K13} />
    <Lights warm="#d8f4ff" />
    <Floor kind="marble" a="#d6e6ea" b="#b6ccd4" unit={2} w={34} d={30} />
    <WallDoor z={-7} W={34} kind="plain" a="#2f8c9a" b="#2a8290" base="#d8b24a" />
    <SideWall x={-10} kind="plain" a="#2f8c9a" b="#2a8290" /><SideWall x={11} kind="plain" a="#2f8c9a" b="#2a8290" />
    <Chandelier p={[1.2, 8.6, -2]} s={1.4} o={0.45} /><Frame p={[-4.4, 4.6, -6.8]} s={[2.0, 2.6]} art={4} /><Frame p={[6.8, 4.8, -6.8]} s={[1.6, 2.1]} art={1} />
    <CanvasPlane p={[1.2, 6.9, -6.8]} s={[4.6, 0.9]} px={[460, 90]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#10202c"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffe9a8"; c.font = "900 50px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CAFÉ WIEN", W / 2, H / 2 + 3); }} />
    <WindowCity p={[-8.2, 4.4, -6.9]} s={[2.4, 4]} dusk /><Plant p={[8.8, 0, -5.8]} s={1.7} /><Plant p={[-7.6, 0, -5]} s={1.4} pot="#ffc23a" /><Lamp p={[6.6, 0, -5.8]} h={3.4} color="#fff0c0" />
    {/* cake stand, round tables, chairs */}
    <RoundT p={[-4.6, 0, -2.4]} /><Chair p={[-5.6, 0, -2.4]} rotY={0.9} color="#10202c" /><Chair p={[-3.6, 0, -2.4]} rotY={-0.9} color="#10202c" /><Cup p={[-4.6, 1.2, -2.4]} />
    <Cyl p={[-4.6, 1.25, -2.0]} rt={0.35} h={0.06} color="#fff" line={2} /><Cyl p={[-4.6, 1.5, -2.0]} rt={0.3} h={0.3} color="#5a2a14" line={3} />
    <RoundT p={[1.2, 0, 0.4]} /><Cup p={[0.8, 1.2, 0.4]} />
    <RoundT p={[7.2, 0, -2.6]} /><Chair p={[8.2, 0, -2.6]} rotY={-0.9} color="#10202c" /><Chair p={[6.2, 0, -2.6]} rotY={0.9} color="#10202c" />
    {/* the silent telephone (cobweb, dust) with an "..." bubble */}
    <group position={[-2.4, 1.2, 0.8]}><Box p={[0, 0.12, 0]} s={[0.9, 0.24, 0.6]} color="#1b1b2a" line={3} /><Box p={[0, 0.3, 0]} s={[0.9, 0.1, 0.2]} color="#1b1b2a" line={2} /><Ball p={[0.28, 0.26, 0.12]} r={0.1} color="#d8d8e0" ink={0.02} /></group>
    <CanvasPlane p={[-2.4, 2.6, 0.9]} s={[1.1, 0.8]} px={[110, 80]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 + Math.cos(i) * 60, H / 2 + Math.sin(i) * 40); c.stroke(); } }} />
    <group position={[-2.1, 3.0, 0.8]} scale={dots + 0.001}><CanvasPlane p={[0, 0, 0]} s={[1.2, 0.8]} px={[120, 80]} draw={(c, W, H) => { c.fillStyle = "#fff"; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(W / 2, H * 0.45, W * 0.46, H * 0.36, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(W * (0.28 + i * 0.22), H * 0.45, 7 + (Math.floor(t * 4) % 3 === i ? 4 : 0), 0, 7); c.fill(); } }} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(220,245,255,.9)" />
    <Person p={P} h={h} look={lustigHat} f={f} pose={{ mood: t > 45.55 ? "grin" : t > 44.4 ? "smile" : "deadpan", armR: [0.22, hy], armL: [-0.22, hy], armRK: 1, armLK: 1, lookX: t < 44.9 ? -0.2 : t < 45.5 ? -1 : 0, squash: t > 45.7 ? -0.04 * Math.sin(clamp((t - 45.7) / 0.3) * Math.PI) : 0 }} />
    <FaceGroup p={P}><Newspaper p={[0, (hy + 0.05) * h, 0.42]} w={1.3} h={1.5} fold={fold} head="NO NEWS|FROM PARIS" sub="…" /></FaceGroup>
  </>);
};
const RoundT: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}><Cyl p={[0, 1.1, 0]} rt={0.95} h={0.1} color="#fdf6e4" line={3} /><Cyl p={[0, 0.55, 0]} rt={0.08} h={1.1} color="#10202c" line={2} /><Cyl p={[0, 0.04, 0]} rt={0.4} h={0.08} color="#10202c" line={2} /></group>);

/* ============ S14 46.65 – 49.3  "Victims protect the con with their own embarrassment," (embarrassment = a wall of SHAME bricks) ============ */
const K14: Key[] = [
  { t: 46.55, pos: [1.6, 2.6, 11.4], look: [0, 1.8, -2], fov: 64 },
  { t: 48.0, pos: [0.4, 2.8, 10.6], look: [0, 1.9, -2], fov: 64 },
  { t: 49.5, pos: [-0.3, 3.2, 11.2], look: [0, 2.0, -2], fov: 64 },
];
const BR = [3, 4]; // cols x rows
const slotPos = (c: number, r: number): V3 => [(c - 1) * 1.36, 0.32 + r * 0.64, -2.0];
export const S14 = ({ t, f }: Ctx) => {
  const vict: { x: number; look: number; slots: [number, number][] }[] = [
    { x: -2.8, look: 0, slots: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 2]] }, { x: 2.8, look: 1, slots: [[2, 0], [2, 1], [2, 2], [2, 3], [1, 1], [1, 3]] },
  ];
  const per = 0.3, t0 = 47.0;
  const wall = seg(t, 48.9, 49.3), note = seg(t, 48.54, 48.85, E.out(E.back(3)));
  const bricks: React.ReactNode[] = [];
  const people = vict.map((v, vi) => {
    const z = 0.8; let pose: { r: [number, number]; k: number; held: boolean } = { r: [0.2, 0.15], k: 1, held: false };
    v.slots.forEach(([c, r], bi) => {
      const s0 = t0 + vi * 0.15 + bi * per, pick = s0, lift = s0 + 0.14, thr = s0 + 0.3, land = s0 + 0.55;
      const sp = slotPos(c, r);
      if (t >= pick && t < thr) pose = { r: [0.26, lerp(0.14, 0.6, seg(t, pick, lift, io))], k: 1, held: true };
      else if (t >= thr && t < land) pose = { r: [0.34, 0.66], k: 1, held: false };
      if (t >= pick && t < thr) { const hp = hand(3.2, [0.26, lerp(0.14, 0.6, seg(t, pick, lift, io))], 0, v.x > 0, 0.3); bricks.push(<FaceGroup key={`h${vi}${bi}`} p={[v.x, 0, z]}><Brick p={[hp[0] + (v.x > 0 ? -0.1 : 0.1), hp[1] + 0.2, 0.34]} s={1.1} label /></FaceGroup>); }
      else if (t >= thr && t < land) { const u = (t - thr) / (land - thr), hp = hand(3.2, [0.26, 0.6], 0, v.x > 0, 0.3); const sx = v.x + (v.x > 0 ? -1 : 1) * hp[0] * 0.8, sy = hp[1] + 0.3, sz = z + 0.3; bricks.push(<Brick key={`f${vi}${bi}`} p={[lerp(sx, sp[0], u), lerp(sy, sp[1], u) + Math.sin(u * Math.PI) * 1.2, lerp(sz, sp[2], u)]} rot={[u * 3, 0, 0]} s={2.1} label />); }
      else if (t >= land) bricks.push(<Brick key={`w${vi}${bi}`} p={[sp[0], sp[1] - 0.12 * Math.exp(-(t - land) * 14) * Math.abs(Math.sin((t - land) * 40)) * -1, sp[2]]} s={2.1} label />);
    });
    return <Person key={vi} p={[v.x, 0, z]} h={3.2} look={crowd[(vi * 2 + 1) % 8]} f={f + vi * 8} pose={{ mood: "worry", nerv: 0.85, sweat: 1, armR: pose.r, armRK: 1, flip: v.x > 0, lookX: v.x > 0 ? -0.6 : 0.6, hunch: 0.35, squash: pose.held ? -0.03 : 0 }} />;
  });
  return (<>
    <Cam t={t} keys={K14} />
    <Lights warm="#ffc890" />
    <Stars p={[0, 20, -40]} s={[140, 60]} t={t} top="#6a3a8a" bottom="#ffb060" n={0} />
    <Glow p={[0, 6, -36]} r={14} color="rgba(255,150,70,1)" o={0.7} /><Ball p={[0, 5, -38]} r={4} color="#ffd88a" ink={0} />
    <Surface p={[0, 0, -10]} s={[50, 40]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#b89a6a" b="#aa8c5e" unit={1.6} />
    <Cloud p={[-9, 12, -34]} s={2.6} color="#ffd0a8" /><Cloud p={[10, 9, -36]} s={2.8} color="#ffbfa0" />
    {[-1, 1].map((s) => [0, 1].map((k) => <Building key={s + "" + k} p={[s * 12, 0, -10 - k * 9]} s={[6, 9 + k * 4, 6]} color={k ? "#8a4a5a" : "#a85a4a"} face={s < 0 ? "+x" : "-x"} seed={k + 3 + s} lit={0.3} trim="#4a2a3a" />))}
    {/* the con: golden chest behind the wall */}
    <Box p={[0, 0.7, -3.4]} s={[3.2, 1.4, 1.6]} color="#e8b82a" line={4} /><Box p={[0, 1.55, -3.4]} s={[3.2, 0.3, 1.6]} color="#c99a1a" line={3} />
    <CanvasPlane p={[0, 0.8, -2.58]} s={[2.6, 0.9]} px={[260, 90]} draw={(c, W, H) => { c.fillStyle = "#e8b82a"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 56px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("THE CON", W / 2, H / 2 + 3); }} />
    <Glow p={[0, 1.4, -3.0]} r={3.4} color="rgba(255,215,90,1)" o={0.4 * (1 - wall * 0.5)} />
    {/* brick pallets beside each victim */}
    {[-2.8, 2.8].map((x, i) => <group key={i} position={[x * 0.6, 0, 2.2]}>{[0, 1, 2].map((k) => <Brick key={k} p={[0, 0.16 + k * 0.32, 0]} s={1.3} label />)}</group>)}
    <Barrier3 /><Bin3 />
    <Dust t={t} area={[7, 5, 4]} color="rgba(255,225,170,.9)" />
    {bricks}{people}
    {note > 0 ? <CanvasPlane p={[0, 5.0, -1.4]} s={[5.8 * note + 0.01, 1.1 * note + 0.01]} px={[720, 136]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#c0261c"; c.font = "900 62px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("EMBARRASSMENT", W / 2, H / 2 + 4); }} /> : null}
  </>);
};
const Barrier3: React.FC = () => (<><Box p={[-9, 0.6, -4]} s={[0.4, 1.2, 4]} color="#7a4a2a" line={3} /><Box p={[9, 0.6, -4]} s={[0.4, 1.2, 4]} color="#7a4a2a" line={3} /></>);
const Bin3: React.FC = () => (<><Cyl p={[-7.6, 0.6, -2]} rt={0.5} h={1.2} color="#6a7a8a" line={3} /><Cyl p={[7.6, 0.6, -2]} rt={0.5} h={1.2} color="#6a7a8a" line={3} /></>);

/* ============ S15 49.3 – 51.6  "...and he is already booking the next suite." (hotel reception, gold) ============ */
const K15: Key[] = [
  { t: 49.2, pos: [3.4, 2.4, 9.8], look: [-0.6, 1.8, -3], fov: 58 },
  { t: 50.5, pos: [0.6, 2.3, 7.4], look: [-1.0, 1.8, -2.4], fov: 52 },
  { t: 51.7, pos: [-0.4, 2.3, 5.8], look: [-1.3, 1.9, -2.2], fov: 46 },
];
export const S15 = ({ t, f }: Ctx) => {
  const ring = seg(t, 50.4, 50.52, io) * (1 - seg(t, 50.52, 50.65, io)), key = seg(t, 50.5, 50.85, io), grin = seg(t, 51.0, 51.2, E.out(E.back(2)));
  const LX = -2.2;
  return (<>
    <Cam t={t} keys={K15} />
    <Lights warm="#fff0c0" />
    <Floor kind="marble" a="#f2e8d0" b="#d8c8a0" unit={2} w={34} d={30} />
    <WallDoor z={-8} W={30} kind="plain" a="#7a1632" b="#6e122c" base="#d8b24a" />
    <SideWall x={-10} kind="plain" a="#7a1632" b="#6e122c" /><SideWall x={10} kind="plain" a="#7a1632" b="#6e122c" />
    <CanvasPlane p={[-0.6, 6.6, -7.8]} s={[5.4, 1.1]} px={[700, 142]} frame="#ffd23a" draw={(c, W, H) => { c.fillStyle = "#10081a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ff6aa8"; c.shadowColor = "#ff6aa8"; c.shadowBlur = 24; c.font = "900 78px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GRAND HÔTEL", W / 2, H / 2 + 4); }} />
    <Glow p={[-0.6, 6.6, -7.4]} r={5} color="rgba(255,100,170,1)" o={0.35} />
    {/* key board with numbered hooks; SUITE 13 key glows */}
    <CanvasPlane p={[3.6, 4.2, -7.8]} s={[4.2, 3.4]} px={[420, 340]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#4a2a14"; c.fillRect(0, 0, W, H); for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const n = 9 + r * 5 + q; const gone = n === 13 && key > 0.5; c.fillStyle = "#ffd23a"; c.beginPath(); c.arc(40 + q * 84, 50 + r * 82, 8, 0, 7); c.fill(); if (!gone) { c.fillRect(34 + q * 84, 58 + r * 82, 12, 28); c.fillStyle = n === 13 ? "#ff6aa8" : "#fff"; c.font = "800 20px Inter, Arial"; c.textAlign = "center"; c.fillText(String(n), 40 + q * 84, 112 + r * 82 - 30); } } }} />
    <Glow p={[3.6 + (13 - 9 - 3) * 0.0, 4.2, -7.4]} r={3} color="rgba(255,140,190,1)" o={0.25} />
    <Chandelier p={[0, 8.8, -3]} s={1.4} o={0.5} /><Frame p={[-7.4, 4.6, -7.8]} s={[1.6, 2.2]} art={4} /><Plant p={[-8.4, 0, -6.2]} s={1.7} pot="#ffc23a" /><Plant p={[8.6, 0, -6.2]} s={1.6} /><Lamp p={[7.4, 0, -6.4]} h={3.4} />
    <Rug p={[-0.5, 0, 0.6]} s={[10, 5]} a="#7a1632" b="#d8b24a" />
    <Cyl p={[-8.2, 1.3, 1.5]} rt={0.35} h={2.6} color="#d8b24a" line={3} /><Cyl p={[8.2, 1.3, 1.5]} rt={0.35} h={2.6} color="#d8b24a" line={3} />
    <Table p={[2.0, 0, -3.8]} w={6.2} d={1.6} h={2.1} top="#d8b24a" leg="#7a4a1a" /><Box p={[2.0, 1.1, -3.8]} s={[6.0, 1.0, 1.4]} color="#8a5a1a" line={2} />
    <Bell p={[0.2, 2.2, -3.4]} press={ring} />
    <Box p={[4.2, 2.18, -3.6]} s={[1.0, 0.1, 0.7]} color="#f2ead6" line={2} /><Cup p={[3.2, 2.2, -3.4]} />
    {/* clerk hands over the key */}
    <Person p={[2.8, 0, -5.0]} h={3.5} look={crowd[2]} f={f + 5} shadow={false} pose={{ mood: "smile", lookX: -0.6, armR: key > 0 ? [lerp(0.1, -0.5, key), lerp(0.55, 0.52, key)] : undefined, armRK: key, hunch: 0 }} />
    <FaceGroup p={[2.8, 0, -5.0]}>{key > 0 && key < 1 ? <Box p={[hand(3.5, [lerp(0.1, -0.5, key), 0.52], 0, false, 0.3)[0], 1.85, 0.3]} s={[0.5, 0.18, 0.05]} color="#ff6aa8" line={2} /> : null}</FaceGroup>
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,235,190,.9)" />
    {/* Lustig, hat, suitcase, already booking */}
    <Person p={[LX, 0, -2.0]} h={3.8} look={lustigHat} f={f} pose={{ mood: grin > 0.3 ? "grin" : "smile", lookX: 0.5, armR: ring > 0 || t < 50.7 ? [lerp(0.28, 0.42, Math.max(ring, seg(t, 50.2, 50.4))), lerp(0.46, 0.5, seg(t, 50.2, 50.4)) - 0.08 * ring] : undefined, armRK: t < 50.7 ? seg(t, 49.9, 50.2) : 1 - seg(t, 50.7, 51.0), squash: 0.05 * Math.sin(clamp((t - 51.0) / 0.3) * Math.PI) * 0 + -0.03 * grin }} />
    <FaceGroup p={[LX, 0, -2.0]}><Suitcase p={[-0.9, 0.45, 0.2]} s={1.3} cash color="#8a4a1c" /></FaceGroup>
    {key > 0.9 ? <Box p={[0.9, 3.05, -2.4]} s={[0.5, 0.18, 0.05]} color="#ff6aa8" line={2} /> : null}
  </>);
};
void Sign; void Shaft; void SpotCone; void Mug; void Chair; void Bunting; void Cup; void Poster; void WALK; void clamp; void lustig; void Clock; void Rug; void Lamp; void Newspaper; void Envelope; void CashStack; void Brick; void Bell; void Table; void WallHole; void Cloud; void Tree; void Building; void StreetLamp; void SideWall; void WindowCity; void Shelf; void Plant; void Frame; void Floor; void Surface; void Stars; void Glow; void Dust; void Cam; void Ball; void Chandelier;
