// SALAD OIL v9 — part B: scenes 8-15 (borrowing, the crash, the fallout, the moral)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, Lamp, Rug, Dust, WindowCity } from "../style/props";
import { Cam, Key, FaceGroup, hand, Stars, Building, SpotCone } from "../style/extra";
import { Table, Bulb } from "../style/extra2";
import { MoneyBag } from "../style/extra3";
import { Tank, Phone, Balloon, Bars } from "../style/extra5";
import { Ctx, WALK, crowd } from "./LustigShared";
import { inspector, tino, Farm } from "./SaladA";

const E = Easing, io = E.inOut(E.sin);
const banker = (i: number) => ({ ...crowd[i % 8], outfit: "suit" as const, tie: ["#c9a227", "#e5233a", "#2f6bff"][i % 3], body: ["#2a2a4a", "#3a2a2a", "#2a3a4a"][i % 3], hat: "#14141e" });

/* ---------- Tino's office (S9, S10) ---------- */
const Office: React.FC<{ t: number; f: number; crash?: number }> = ({ t, f, crash = 0 }) => (<>
  <Lights warm="#ffd8a0" />
  <Floor kind="plank" a="#7a3a1c" b="#6e3418" unit={1.2} w={30} d={24} />
  <WallDoor z={-7} W={30} kind="plain" a="#1f6a4a" b="#1c6244" base="#0a2a1a" />
  <SideWall x={-8} kind="plain" a="#1f6a4a" b="#1c6244" /><SideWall x={8} kind="plain" a="#1f6a4a" b="#1c6244" />
  <WindowCity p={[-4.6, 4.6, -6.9]} s={[3.0, 3.6]} dusk />
  <Box p={[2.6, 4.8, -6.85]} s={[5.6, 3.4, 0.12]} color="#10202c" line={3} />
  <CanvasPlane p={[2.6, 4.8, -6.76]} s={[5.4, 3.2]} px={[540, 320]} draw={(c, W, H) => {
    c.fillStyle = "#06141c"; c.fillRect(0, 0, W, H); c.fillStyle = "#7fe8ff"; c.font = "800 30px Inter, Arial"; c.fillText("SOYBEAN OIL FUTURES", 20, 40);
    const pts = [0.8, 0.72, 0.66, 0.6, 0.52, 0.45, 0.38, 0.3, 0.24]; const n = pts.length; c.lineWidth = 8; c.lineJoin = "round";
    c.strokeStyle = crash > 0 ? "#ff2b3b" : "#2fe86a"; c.beginPath(); for (let i = 0; i < n; i++) { let y = pts[i]; if (crash > 0 && i > 5) y = lerp(pts[i], 0.92, clamp(crash * 3 - (i - 6))); const x = 30 + i * (W - 60) / (n - 1); i ? c.lineTo(x, y * H) : c.moveTo(x, y * H); } c.stroke();
    if (crash > 0.3) { c.fillStyle = "#ff2b3b"; c.font = "900 80px Inter, Arial"; c.textAlign = "center"; c.fillText("▼ CRASH", W / 2, H * 0.6); }
  }} />
  <Glow p={[2.6, 4.8, -6.2]} r={4} color={crash > 0 ? "rgba(255,40,60,1)" : "rgba(60,255,140,1)"} o={0.25} />
  <Shelf p={[6.6, 0, -6.4]} w={2.2} rows={4} seed={2} wood="#3a1a0a" /><Plant p={[-7, 0, -5.6]} s={1.5} /><Lamp p={[-2.0, 0, -6]} h={3.2} /><Frame p={[-7.4, 4.4, -6.8]} s={[1.2, 1.5]} art={1} />
  <Rug p={[0, 0, -1.4]} s={[9, 5]} a="#7a1632" b="#d8b24a" />
  <Dust t={t} area={[6, 5, 4]} />{void f}
</>);

/* ============ S8 27.5 – 30.85  "He borrows against it, pours the money into commodity futures," ============ */
const K8: Key[] = [
  { t: 27.4, pos: [-3.0, 2.4, 8.0], look: [-1.6, 1.8, -1.6], fov: 56 },
  { t: 29.0, pos: [0.0, 2.6, 8.6], look: [0.6, 2.2, -1.6], fov: 58 },
  { t: 31.0, pos: [2.4, 2.8, 8.4], look: [2.4, 2.6, -1.6], fov: 58 },
];
export const S8 = ({ t, f }: Ctx) => {
  const give = seg(t, 27.8, 28.12, io), got = t > 28.12, toss = seg(t, 28.69, 30.3, E.linear);
  const T: V3 = [0.2, 0, -0.6], h = 3.6;
  const bills = Array.from({ length: 14 }, (_, i) => { const u = (toss * 5 - i * 0.28); if (u <= 0 || u >= 1 || toss <= 0) return null; const a: V3 = [0.9, 2.4, -0.2], b: V3 = [3.6, 4.4, -2.6]; return <Box key={i} p={[lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * 1.4, lerp(a[2], b[2], u)]} s={[0.5, 0.02, 0.26]} rot={[u * 6 + i, u * 4, i]} color="#58c47a" line={1} />; });
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe0b0" />
    <Floor kind="marble" a="#f2e4c4" b="#e0d0a8" unit={2} w={30} d={24} />
    <WallDoor z={-7} W={30} kind="plain" a="#1d2a8a" b="#1a2682" base="#d8b24a" />
    <SideWall x={-8} kind="plain" a="#1d2a8a" b="#1a2682" /><SideWall x={8} kind="plain" a="#1d2a8a" b="#1a2682" />
    <CanvasPlane p={[-3.6, 6.2, -6.85]} s={[4.4, 0.9]} px={[440, 90]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#0a1440"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 46px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BANK LOANS", W / 2, H / 2 + 3); }} />
    {/* teller counter + banker */}
    <Person p={[-3.4, 0.45, -3.2]} h={3.4} look={banker(0)} f={f} shadow={false} pose={{ mood: "grin", lookX: 1, armR: give > 0 && !got ? [lerp(0.2, 0.42, give), 0.48] : undefined, armRK: give * (got ? 0 : 1) }} />
    <Box p={[-3.4, 1.0, -2.2]} s={[3.2, 2.0, 1.0]} color="#6a3a1a" line={3} /><Box p={[-3.4, 2.05, -2.2]} s={[3.4, 0.12, 1.2]} color="#d8b24a" line={2} />
    {give > 0 && !got ? <MoneyBag p={[lerp(-2.6, -1.2, give), 2.1, -1.8]} s={0.8} /> : null}
    {/* futures board + funnel */}
    <Box p={[3.6, 5.6, -6.85]} s={[5.4, 2.6, 0.12]} color="#06141c" line={3} />
    <CanvasPlane p={[3.6, 5.6, -6.76]} s={[5.2, 2.4]} px={[520, 240]} draw={(c, W, H) => { c.fillStyle = "#06141c"; c.fillRect(0, 0, W, H); c.fillStyle = "#7fe8ff"; c.font = "800 30px Inter, Arial"; c.fillText("COMMODITY FUTURES", 20, 40); c.fillStyle = "#2fe86a"; c.font = "900 64px Inter, Arial"; c.fillText("SOY OIL ▲", 20, 130); c.font = "900 40px Inter, Arial"; c.fillText(`+${(toss * 12).toFixed(1)}%`, 20, 200); }} />
    <mesh position={[3.6, 3.6, -2.6]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[1.4, 2.2, 32, 1, true]} /><meshToonMaterial color="#d8b24a" side={2} /></mesh>
    <Cyl p={[3.6, 2.0, -2.6]} rt={0.25} h={1.4} color="#d8b24a" line={2} />
    <CanvasPlane p={[3.6, 3.8, -1.2]} s={[2.2, 0.5]} px={[440, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 56px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("FUTURES", W / 2, H / 2 + 3); }} />
    {bills}
    <Person p={T} h={h} look={tino} f={f} pose={{ mood: "grin", lookX: t < 28.5 ? -1 : 1, flip: false, armL: got && toss < 0.05 ? [-0.24, 0.36] : undefined, armLK: 1, armR: toss > 0 ? [0.3 + 0.08 * Math.sin(f * 0.9), 0.6 + 0.08 * Math.sin(f * 0.9)] : undefined, armRK: 1 }} />
    {got && toss < 0.05 ? <FaceGroup p={T}><MoneyBag p={[hand(h, [-0.24, 0.36], 0, false, 0.3)[0] - 0.1, hand(h, [-0.24, 0.36], 0, false, 0.3)[1] - 0.85, 0.35]} s={0.8} /></FaceGroup> : null}
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* ============ S9 30.85 – 32.6  "...and keeps the lie alive." (pumping the balloon) ============ */
const K9: Key[] = [
  { t: 30.75, pos: [0.6, 2.6, 7.0], look: [0.6, 2.6, -1.6], fov: 52 },
  { t: 32.7, pos: [0.4, 2.8, 6.2], look: [0.6, 2.8, -1.6], fov: 48 },
];
export const S9 = ({ t, f }: Ctx) => {
  const grow = seg(t, 30.9, 32.5, E.linear), pump = Math.sin(t * 14) * 0.5 + 0.5;
  const T: V3 = [-1.0, 0, -0.6], h = 3.6;
  return (<>
    <Cam t={t} keys={K9} />
    <Office t={t} f={f} />
    <Box p={[0.4, 0.1, -0.6]} s={[0.9, 0.2, 0.5]} color="#e5233a" line={2} /><Cyl p={[0.4, 0.9, -0.6]} rt={0.14} h={1.4} color="#e5233a" line={2} />
    <Cyl p={[0.4, 1.7 + 0.5 * pump, -0.6]} rt={0.04} h={0.8} color="#c9d0d8" line={1} /><Box p={[0.4, 2.1 + 0.5 * pump, -0.6]} s={[1.0, 0.1, 0.1]} color="#1b1b2a" line={1} />
    <Cyl p={[1.4, 0.15, -0.8]} rt={0.05} h={2.0} color="#2a2a3a" line={1} rot={[0, 0, Math.PI / 2]} />
    <Balloon p={[2.6, 2.4 + grow * 0.6, -1.0]} size={0.7 + 0.8 * grow} />
    <Person p={T} h={h} look={tino} f={f} pose={{ mood: "gulp", nerv: 0.6, sweat: 1, lookX: 0.8, armR: [0.36, 0.5 + 0.12 * pump], armRK: 1, armL: [0.3, 0.5 + 0.12 * pump], armLK: 1, hunch: 0.3 + 0.2 * pump, squash: -0.04 * pump }} />
  </>);
};

/* ============ S10 32.6 – 37.4  "Then the market turns, and margin calls he can't cover bring everything down." ============ */
const K10: Key[] = [
  { t: 32.5, pos: [-2.4, 3.0, 9.4], look: [0.6, 3.0, -2.6], fov: 58, roll: 0.06 },
  { t: 35.0, pos: [-0.6, 2.8, 8.4], look: [0.6, 2.6, -2.2], fov: 54, roll: -0.04 },
  { t: 37.5, pos: [0.2, 2.6, 7.6], look: [0.2, 2.0, -1.6], fov: 54, roll: 0.0 },
];
export const S10 = ({ t, f }: Ctx) => {
  const crash = seg(t, 33.67, 34.4, E.in(E.quad)), ring = t > 34.48 ? 1 : 0, pop = seg(t, 36.43, 36.6), fall = seg(t, 36.6, 37.0, E.out(E.quad));
  const T: V3 = [-0.6, 0, -0.4];
  const shards = pop > 0 ? Array.from({ length: 8 }, (_, i) => { const a = i * 0.785, d = (t - 36.43) * 6; return <Box key={i} p={[2.6 + Math.cos(a) * d, 3.0 + Math.sin(a) * d - (t - 36.43) ** 2 * 6, -1.0]} s={[0.25, 0.15, 0.04]} rot={[0, 0, a + t * 8]} color="#e5233a" line={1} />; }) : null;
  return (<>
    <Cam t={t} keys={K10} impacts={[[36.43, 0.05]]} />
    <Office t={t} f={f} crash={crash} />
    <Table p={[0.6, 0, -2.6]} w={4.4} d={1.5} h={1.6} top="#5a3a1a" leg="#3a2210" />
    {[[-0.8, -2.4], [0.6, -2.5], [2.0, -2.4]].map(([x, z], i) => <React.Fragment key={i}><Phone p={[x, 1.6, z]} ring={ring} f={f + i * 7} color={["#1b1b2a", "#e5233a", "#1b1b2a"][i]} />
      <group position={[x, 2.7, z + 0.2]} scale={seg(t, 34.5 + i * 0.25, 34.75 + i * 0.25, E.out(E.back(3))) + 0.001}><CanvasPlane p={[0, 0, 0]} s={[1.3, 0.4]} px={[260, 80]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#ff2b3b"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("MARGIN CALL", W / 2, H / 2 + 2); }} /></group></React.Fragment>)}
    <Balloon p={[2.6, 3.0, -1.0]} size={1.5} pop={pop} />
    {pop > 0 ? <Glow p={[2.6, 3.0, -0.6]} r={2.4} color="rgba(255,255,255,1)" o={0.9 * Math.exp(-(t - 36.43) * 8)} /> : null}
    {shards}
    <Person p={[T[0] - 0.4 * fall, 0, T[2]]} h={3.6} look={tino} f={f} pose={{ mood: t < 33.6 ? "smile" : t < 36.4 ? "shock" : "gulp", nerv: t > 33.7 ? 0.8 : 0, sweat: t > 33.9 ? 1 : 0, arms: t > 34.5 ? "head" : undefined, armK: seg(t, 34.5, 34.7), lookX: t > 34.4 ? Math.sin(f * 0.5) : 0.5, tilt: -0.35 * fall, squash: -0.15 * fall, hunch: 0.3 * fall }} />
  </>);
};

/* ============ S11 37.4 – 40.55  "Brokerage firms fail, banks take heavy losses," (falling slabs chain) ============ */
const K11: Key[] = [
  { t: 37.3, pos: [-6.0, 3.0, 8.0], look: [-2.0, 2.0, -1.0], fov: 56 },
  { t: 40.6, pos: [3.0, 3.6, 9.0], look: [2.6, 1.8, -1.6], fov: 58 },
];
const SLABS = ["BROKER", "BROKER", "BANK", "BANK", "BANK"], ST = [37.49, 37.97, 38.95, 39.27, 39.84];
export const S11 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K11} />
  <Lights warm="#ffd8b0" />
  <Stars p={[0, 26, -60]} s={[180, 70]} t={t} top="#1a1460" bottom="#ff7a4a" n={30} />
  {Array.from({ length: 10 }, (_, i) => <Building key={i} p={[-24 + i * 5.4, 0, -22]} s={[4.6, 10 + ((i * 5) % 9), 4]} color={i % 2 ? "#3a2a7a" : "#2a2a6a"} face="+z" seed={i + 2} lit={0.6} trim="#120a30" />)}
  <Surface p={[0, 0, -6]} s={[50, 30]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#1c2a6e" b="#22327a" unit={1.4} />
  {SLABS.map((lab, i) => { const a = (i < 4 ? 1.25 : Math.PI / 2) * clamp((t - ST[i]) / 0.5) ** 2, x = -5.2 + i * 2.5; const bank = lab === "BANK";
    return <group key={i} position={[x + 0.25, 0, -1.6]} rotation={[0, 0, -a]}><Box p={[-0.25, 2.0, 0]} s={[0.5, 4.0, 2.2]} color={bank ? "#d8b24a" : "#2f6bd0"} line={4} />
      <CanvasPlane p={[-0.25, 2.0, 1.12]} s={[0.46, 3.6]} px={[60, 460]} draw={(c, W, H) => { c.fillStyle = bank ? "#d8b24a" : "#2f6bd0"; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, H / 2); c.rotate(-Math.PI / 2); c.fillStyle = "#fff"; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(lab, 0, 2); c.restore(); }} /></group>; })}
  {[[-6.6, 1.6], [5.8, 1.4]].map(([x, z], i) => <Person key={i} p={[x, 0, z]} h={3.2} look={banker(i + 1)} f={f + i * 5} pose={{ mood: t > 38.4 ? "shock" : "worry", lookX: x > 0 ? -1 : 1, flip: x > 0, arms: t > 38.5 ? "head" : undefined, armK: seg(t, 38.5, 38.7), nerv: 0.6, sweat: t > 38.6 ? 1 : 0 }} />)}
  <Dust t={t} area={[8, 5, 4]} color="rgba(255,220,170,.85)" fall={t > 38} />
</>);

/* ============ S12 40.55 – 44.95  "...and American Express, whose warehouse unit vouched for the oil, pays dearly." ============ */
const K12: Key[] = [
  { t: 40.45, pos: [0.0, 4.4, 7.4], look: [0.0, 4.6, -3], fov: 56 },
  { t: 43.2, pos: [0.0, 3.8, 9.0], look: [0.0, 3.8, -3], fov: 58 },
  { t: 45.1, pos: [0.4, 3.2, 10.4], look: [0.4, 2.8, -3], fov: 60 },
];
export const S12 = ({ t, f }: Ctx) => {
  const stamp = seg(t, 42.86, 43.05, E.out(E.cubic)), drain = seg(t, 43.98, 44.9, E.in(E.quad));
  return (<>
    <Cam t={t} keys={K12} />
    <Lights warm="#fff0d0" />
    <Floor kind="marble" a="#1f3a6a" b="#1a3460" unit={2.2} w={34} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#2a4a9a" b="#264692" base="#d8b24a" />
    <Box p={[0, 4.8, -3.15]} s={[6.4, 4.2, 0.12]} color="#2b2b1a" line={4} />
    <CanvasPlane p={[0, 4.8, -3.05]} s={[6.2, 4.0]} px={[930, 600]} draw={(c, W, H) => {
      c.fillStyle = "#f4ecd2"; c.fillRect(0, 0, W, H); c.strokeStyle = "#1d4a9a"; c.lineWidth = 14; c.strokeRect(16, 16, W - 32, H - 32);
      c.fillStyle = "#1d4a9a"; c.font = "900 54px Georgia, serif"; c.textAlign = "center"; c.fillText("FIELD WAREHOUSE RECEIPT", W / 2, 96);
      c.fillStyle = INK; c.font = "800 38px Inter, Arial"; c.fillText("American Express Field Warehousing", W / 2, 160);
      c.font = "900 76px Georgia, serif"; c.fillText("SALAD OIL: FULL", W / 2, 290); c.fillStyle = "#777"; for (let y = 340; y < 440; y += 22) c.fillRect(100, y, W - 200 - (y % 5) * 30, 7);
      if (stamp > 0) { c.save(); c.translate(W * 0.7, H * 0.8); c.rotate(-0.2); const q = 1.6 - 0.6 * stamp; c.scale(q, q); c.globalAlpha = stamp; c.strokeStyle = "#1f9a4a"; c.lineWidth = 12; c.strokeRect(-170, -50, 340, 100); c.fillStyle = "#1f9a4a"; c.font = "900 66px Inter, Arial"; c.fillText("VOUCHED", 0, 22); c.restore(); }
    }} />
    {/* vault below drains */}
    <Box p={[-4.6, 1.6, -5.2]} s={[3.0, 3.2, 1.2]} color="#8a96a8" line={4} /><Cyl p={[-4.6, 1.6, -4.55]} rt={1.1} h={0.2} color="#c9d0d8" line={3} rot={[Math.PI / 2, 0, 0]} />
    {Array.from({ length: 8 }, (_, i) => { const u = clamp(drain * 1.6 - i * 0.1); return <MoneyBag key={i} p={[lerp(-4.6 + (i % 3) * 0.7, 9 + i, u), u > 0 ? Math.sin(u * Math.PI) * 2 : (i % 3) * 0.1, lerp(-3.6 + Math.floor(i / 3) * 0.7, -2 - i * 0.3, u)]} s={0.8} rot={[0, u * 6, 0]} />; })}
    <CanvasPlane p={[3.8, 1.6, -2.6]} s={[2.6, 0.8]} px={[260, 80]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#ff2b3b"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 46px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(drain > 0 ? "PAYS DEARLY" : "LIABLE", W / 2, H / 2 + 3); }} />
    <Glow p={[0, 4.8, -2.6]} r={5} color="rgba(255,240,190,1)" o={0.2 + 0.2 * stamp} />
    <Person p={[2.8, 0, -0.8]} h={3.4} look={banker(2)} f={f} pose={{ mood: drain > 0 ? "shock" : "smile", lookX: -1, flip: true, arms: drain > 0.2 ? "head" : undefined, armK: seg(t, 44.1, 44.3), nerv: drain > 0 ? 0.6 : 0, sweat: drain > 0 ? 1 : 0 }} />
    <Plant p={[6.8, 0, -5.6]} s={1.4} pot="#d8b24a" /><Shaft p={[0, 7, -2]} s={[4, 10]} color="255,240,190" o={0.14} /><Dust t={t} area={[6, 6, 4]} />
  </>);
};

/* ---------- prison cell (S13, S14) ---------- */
const Cell: React.FC<{ t: number; f: number }> = ({ t, f }) => (<>
  <Lights warm="#c8d8ff" />
  <Floor kind="tile" a="#3a3f5a" b="#343954" unit={1.0} w={20} d={20} />
  <WallDoor z={-5} W={16} kind="brick" a="#4a4f7a" b="#444972" base="#1a1c30" />
  <SideWall x={-5} kind="brick" a="#4a4f7a" b="#444972" /><SideWall x={5} kind="brick" a="#4a4f7a" b="#444972" />
  <Box p={[2.6, 5.6, -4.9]} s={[1.6, 1.2, 0.1]} color="#0a1040" line={2} /><Ball p={[2.9, 5.8, -4.85]} r={0.25} color="#fff6c8" ink={0} />{Array.from({ length: 4 }, (_, i) => <Cyl key={i} p={[2.0 + i * 0.4, 5.6, -4.8]} rt={0.03} h={1.2} color="#6a6a7a" line={1} />)}
  <Box p={[-3.4, 0.5, -3.6]} s={[2.6, 1.0, 1.4]} color="#5a6470" line={3} /><Box p={[-3.4, 1.05, -3.6]} s={[2.4, 0.2, 1.2]} color="#c8c0b0" line={2} />
  <SpotCone p={[0, 7, -1.6]} h={7} r={2.4} color="#fff6d8" o={0.14} />
  <Dust t={t} area={[4, 4, 3]} color="rgba(220,230,255,.9)" />{void f}
</>);

/* ============ S13 44.95 – 46.7  "De Angelis goes to prison." ============ */
const K13: Key[] = [
  { t: 44.85, pos: [1.4, 2.4, 8.2], look: [0.0, 1.8, -1.6], fov: 54 },
  { t: 46.8, pos: [0.6, 2.4, 7.2], look: [0.0, 1.8, -1.6], fov: 50 },
];
export const S13 = ({ t, f }: Ctx) => {
  const slide = seg(t, 45.75, 46.1, E.in(E.quad)), clang = t > 46.1;
  return (<>
    <Cam t={t} keys={K13} impacts={[[46.1, 0.03]]} />
    <Cell t={t} f={f} />
    <Person p={[0, 0, -1.8]} h={3.6} look={{ ...tino, hat: undefined }} f={f} pose={{ mood: clang ? "worry" : "gulp", nerv: 0.4, sweat: 1, lookX: clang ? 0 : 0.8, hunch: clang ? 0.5 : 0.2, arms: clang ? "up" : undefined, armK: seg(t, 46.2, 46.5) * 0.6 }} />
    <Bars p={[0, 0, 0.6]} w={5} h={4.6} slide={slide} />
  </>);
};

/* ============ S14 46.7 – 48.65  "Nobody was fooled by genius." (the bulb goes out) ============ */
const K14: Key[] = [
  { t: 46.6, pos: [0.0, 2.8, 6.6], look: [0.0, 2.6, -2.4], fov: 52 },
  { t: 48.8, pos: [0.2, 2.8, 5.8], look: [0.0, 2.8, -2.4], fov: 48 },
];
export const S14 = ({ t, f }: Ctx) => {
  const flick = t < 47.4 ? 1 : t < 47.87 ? (Math.sin(f * 3.1) > 0 ? 1 : 0.2) : 0, x = seg(t, 47.87, 48.05, E.out(E.back(3)));
  return (<>
    <Cam t={t} keys={K14} />
    <Cell t={t} f={f} />
    {/* chalk sketch of the trick on the wall */}
    <CanvasPlane p={[2.4, 3.0, -4.9]} s={[2.6, 2.2]} px={[260, 220]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 5; c.strokeRect(50, 30, 110, 160); c.beginPath(); c.moveTo(50, 60); c.lineTo(160, 60); c.stroke(); c.fillStyle = "rgba(255,255,255,.85)"; c.font = "800 22px Inter, Arial"; c.fillText("OIL", 84, 52); c.fillText("WATER", 70, 130); c.font = "900 40px Inter, Arial"; c.fillText("=$", 172, 120); }} />
    <Person p={[-0.4, 0, -1.8]} h={3.6} look={{ ...tino, hat: undefined }} f={f} pose={{ mood: t < 47.8 ? "smile" : "worry", lookX: 0.4, hunch: 0.3 }} />
    <FaceGroup p={[-0.4, 0, -1.8]}><Bulb p={[0.1, 4.2, 0.2]} s={1.2} on={flick} /></FaceGroup>
    <CanvasPlane p={[-0.3, 4.95, -1.4]} s={[1.6, 0.4]} px={[320, 80]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 54px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GENIUS?", W / 2, H / 2 + 3); }} />
    {x > 0 ? <group position={[-0.3, 4.4, -1.2]} scale={x}>{[1, -1].map((s) => <Box key={s} p={[0, 0, 0]} s={[2.2, 0.22, 0.05]} rot={[0, 0, s * 0.7]} color="#e5233a" line={2} />)}</group> : null}
    <Bars p={[0, 0, 0.6]} w={5} h={4.6} slide={1} />
  </>);
};

/* ============ S15 48.65 – 52.2  "They simply trusted the top of the tank, and never checked the bottom." (top -> bottom) ============ */
const TK: V3 = [0, 0, -16];
const K15: Key[] = [
  { t: 48.55, pos: [0.0, 11.0, -6.4], look: [0.0, 9.2, -16], fov: 56 },
  { t: 50.2, pos: [0.0, 10.4, -6.0], look: [0.0, 8.0, -16], fov: 58 },
  { t: 51.6, pos: [0.0, 2.6, -5.0], look: [0.0, 1.6, -16], fov: 58 },
  { t: 52.3, pos: [0.0, 2.4, -5.2], look: [0.0, 1.5, -16], fov: 58 },
];
export const S15 = ({ t, f }: Ctx) => {
  const top = seg(t, 49.78, 50.0, E.out(E.back(3))), bot = seg(t, 51.35, 51.55, E.out(E.back(3)));
  return (<>
    <Cam t={t} keys={K15} />
    <Farm t={t} f={f} skip />
    <Tank p={TK} r={3.6} H={8} cut water={0.9} oil={0.05} t={t} />
    <Box p={[0, 8.1, -15.6]} s={[9, 0.2, 1.2]} color="#5a6470" line={3} />
    {[-2.4, 0, 2.4].map((x, i) => <Person key={i} p={[x, 8.2, -15.6]} sy={8.2} h={2.8} look={{ ...inspector, body: ["#2f6bd0", "#e5233a", "#2fa86a"][i] }} f={f + i * 5} pose={{ mood: "grin", armR: [0.22, 0.78], armRK: top, lookX: 0, hunch: 0.2 }} />)}
    <group position={[0, 11.2, -15.0]} scale={top + 0.001}><CanvasPlane p={[0, 0, 0]} s={[2.2, 0.6]} px={[440, 120]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#1f9a4a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 58px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TOP ✓", W / 2, H / 2 + 3); }} /></group>
    <group position={[0, 1.2, -15.2]} scale={bot + 0.001}><CanvasPlane p={[0, 0, 0]} s={[5.2, 1.0]} px={[780, 150]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#ff2b3b"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 62px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BOTTOM: NEVER CHECKED", W / 2, H / 2 + 3); }} /></group>
    <Glow p={[0, 7.6, -15.4]} r={3} color="rgba(255,220,60,1)" o={0.4} />
  </>);
};
