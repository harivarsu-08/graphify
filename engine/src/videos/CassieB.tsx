// CASSIE CHADWICK v6 — part B: scenes 8-15 (the bankers, the forgeries, the question, the fall)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, Lamp, Rug, Dust, WindowCity } from "../style/props";
import { Cam, Key, camAt, FaceGroup, hand, Stars, Building, Curtain, SpotCone, Bin } from "../style/extra";
import { Letter, Table, Chandelier, WallHole } from "../style/extra2";
import { MoneyBag, Portrait, CardTower, Organ, Sparkle } from "../style/extra3";
import { Ctx, WALK, Cloud, toWorld } from "./LustigShared";
import { cassie, carnegie, banker } from "./CassieA";

const E = Easing, io = E.inOut(E.sin);

/* ============ S8 25.5 – 30.1  "Bankers who would never question a tycoon's hidden child line up to lend her money." ============ */
const K8: Key[] = [
  { t: 25.4, pos: [-3.4, 2.4, 8.0], look: [-1.4, 1.6, -1.4], fov: 56 },
  { t: 28.3, pos: [-0.8, 2.5, 9.0], look: [-0.4, 1.5, -0.4], fov: 60 },
  { t: 30.3, pos: [1.6, 2.3, 7.4], look: [2.0, 1.5, 0.0], fov: 52 },
];
const START: [number, number][] = [[-0.6, -2.0], [-2.0, -2.6], [-3.2, -1.6], [-1.6, -0.8], [-4.4, -2.4]];
const SLOT = (i: number): [number, number] => [1.1 - i * 1.15, 0.2 - i * 0.25];
export const S8 = ({ t, f }: Ctx) => {
  const give = seg(t, 29.45, 29.7, io), drop = seg(t, 29.7, 30.0, E.in(E.quad));
  const C: V3 = [2.7, 0, 0.6];
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#fff0d0" />
    <Floor kind="marble" a="#e8e0d0" b="#d0c4b0" unit={2.2} w={40} d={30} />
    <WallDoor z={-6} W={34} kind="plain" a="#c9b88a" b="#c0ae80" base="#6a5a3a" />
    <SideWall x={-10} kind="plain" a="#c9b88a" b="#c0ae80" /><SideWall x={10} kind="plain" a="#c9b88a" b="#c0ae80" />
    <CanvasPlane p={[0, 6.8, -5.85]} s={[7.2, 1.0]} px={[720, 100]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#1b2a4a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 52px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CITIZENS NATIONAL BANK", W / 2, H / 2 + 3); }} />
    {[-7, -3.5, 3.5, 7].map((x) => <React.Fragment key={x}><Cyl p={[x, 3.6, -5.2]} rt={0.5} h={7.2} color="#f2ead8" line={3} /><Box p={[x, 0.2, -5.2]} s={[1.4, 0.4, 1.4]} color="#d8c8a0" line={2} /></React.Fragment>)}
    {/* teller cages */}
    {[-5.2, -1.8, 1.6, 5.0].map((x) => <React.Fragment key={x}><Box p={[x, 0.7, -4.6]} s={[2.8, 1.4, 0.8]} color="#6a4a2a" line={3} />{[0, 1, 2, 3, 4].map((k) => <Cyl key={k} p={[x - 1.2 + k * 0.6, 2.2, -4.6]} rt={0.03} h={1.6} color="#d8b24a" line={1} />)}<Box p={[x, 3.05, -4.6]} s={[2.8, 0.1, 0.1]} color="#d8b24a" line={2} /></React.Fragment>)}
    <Portrait p={[0, 4.8, -5.85]} s={[1.6, 2.0]} who="tycoon" label="A.C." />
    <Chandelier p={[-2, 8.6, -1]} s={1.3} o={0.4} /><Chandelier p={[3, 8.6, -1]} s={1.3} o={0.4} />
    <Plant p={[-8.6, 0, -4]} s={1.6} pot="#d8b24a" /><Plant p={[8.6, 0, -4]} s={1.6} pot="#d8b24a" /><Rug p={[0, 0, 0]} s={[12, 4]} a="#7a1632" b="#d8b24a" />
    {/* velvet rope posts */}
    {[-5, -3, -1].map((x) => <React.Fragment key={x}><Cyl p={[x, 0.55, 1.6]} rt={0.08} h={1.1} color="#d8b24a" line={2} /><Ball p={[x, 1.15, 1.6]} r={0.12} color="#d8b24a" /></React.Fragment>)}
    <Box p={[-3, 0.95, 1.6]} s={[4, 0.08, 0.08]} color="#a0102a" line={1} />
    <Shaft p={[-2, 5, -3]} s={[3, 10]} rot={[0, 0, 0.3]} color="255,240,200" o={0.16} /><Dust t={t} area={[7, 5, 4]} />
    {/* pile of bags at Cassie's feet (one already there, one lands) */}
    <MoneyBag p={[3.6, 0, 1.2]} s={1.1} /><MoneyBag p={[4.3, 0, 0.8]} s={0.9} rot={[0, 0.5, 0]} />
    <Person p={C} h={3.4} look={cassie} f={f} pose={{ mood: t < 29.5 ? "smile" : "grin", lookX: -0.8, flip: true, armL: give > 0 ? [-0.3, 0.45] : undefined, armLK: give * (1 - drop), nerv: 0 }} />
    {START.map(([sx, sz], i) => {
      const [qx, qz] = SLOT(i), k = seg(t, 28.5 + i * 0.08, 29.2 + i * 0.08, io), x = lerp(sx, qx, k), z = lerp(sz, qz, k), mv = k > 0 && k < 1;
      const first = i === 0, armR: [number, number] = first && give > 0 && drop < 1 ? [lerp(0.24, 0.44, give), 0.42] : [0.24, 0.34];
      const P: V3 = [x, 0, z], h = 3.3;
      const hp = hand(h, armR, 0, false, 0.3);
      const bag = !(first && drop > 0);
      return <React.Fragment key={i}><Person p={P} h={h} look={banker(i)} f={f + i * 7} pose={{ mood: "grin", lookX: 1, walk: mv ? Math.hypot(qx - sx, qz - sz) * k * WALK : undefined, speed: mv ? 0.6 : 0, armR, armRK: 1, hunch: t < 28.4 ? 0.25 + 0.1 * Math.sin(f * 0.2 + i) : 0.1, tilt: 0.05, nerv: 0 }} />
        {bag ? <FaceGroup p={P}><MoneyBag p={[hp[0] + 0.1, hp[1] - 0.85, 0.35]} s={0.85} /></FaceGroup> : null}</React.Fragment>;
    })}
    {seg(t, 29.7, 30.0) > 0 ? <MoneyBag p={[lerp(2.0, 3.2, drop), lerp(1.2, 0, drop) + Math.sin(drop * Math.PI) * 0.4, lerp(0.6, 1.8, drop)]} s={0.85} /> : null}
  </>);
};

/* ============ S9 30.1 – 35.0  "They never write to Carnegie, because who would risk embarrassing the richest man in America?" ============ */
const K9: Key[] = [
  { t: 30.0, pos: [-0.4, 2.3, 6.6], look: [-0.2, 1.7, -2.6], fov: 50 },
  { t: 32.3, pos: [0.4, 2.4, 7.4], look: [0.4, 1.8, -2.4], fov: 54 },
  { t: 33.4, pos: [0.2, 3.4, 9.4], look: [0.2, 4.2, -3], fov: 60 },
  { t: 35.2, pos: [0.0, 3.2, 10.2], look: [0.0, 4.0, -3], fov: 60 },
];
const BIN: V3 = [2.0, 0, -1.2];
export const S9 = ({ t, f }: Ctx) => {
  const B: V3 = [-0.4, 0.45, -3.4], h = 3.6;
  const pen = seg(t, 30.5, 30.8, io), crumple = seg(t, 31.6, 31.95, io), thr = seg(t, 32.0, 32.45, E.linear), plaque = seg(t, 33.46, 33.75, E.out(E.back(3)));
  const camT = camAt(32.0, K9).pos, hp = toWorld(B, hand(h, [0.3, 0.62], 0, false, 0.3), camT);
  const ball: V3 = [lerp(hp[0], BIN[0], thr), lerp(hp[1], BIN[1] + 1.1, thr) + Math.sin(thr * Math.PI) * 1.4, lerp(hp[2], BIN[2], thr)];
  const armR: [number, number] = t < 31.6 ? [0.22, lerp(0.42, 0.5, pen)] : t < 32.0 ? [lerp(0.22, 0.3, crumple), lerp(0.5, 0.62, crumple)] : [lerp(0.3, 0.42, seg(t, 32.0, 32.15)), 0.62];
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffe0b0" />
    <Floor kind="plank" a="#4a2a1a" b="#3e2416" unit={1.3} w={30} d={26} />
    <WallDoor z={-7} W={30} kind="wood" a="#3a4a3a" b="#344234" base="#1a1008" />
    <SideWall x={-8} kind="wood" a="#3a4a3a" b="#344234" /><SideWall x={8} kind="wood" a="#3a4a3a" b="#344234" />
    {/* the looming portrait */}
    <Box p={[0, 6.2, -6.85]} s={[4.0, 4.8, 0.2]} color="#d8b24a" line={4} />
    <Portrait p={[0, 6.2, -6.7]} s={[3.4, 4.2]} who="tycoon" />
    <SpotCone p={[0, 11, -4]} h={8} r={2.6} color="#fff1c8" o={0.18 * plaque} rot={[0.35, 0, 0]} />
    <Glow p={[0, 6.2, -6.2]} r={4} color="rgba(255,225,130,1)" o={0.25 + 0.3 * plaque} />
    <group position={[0, 3.3, -6.6]} scale={plaque + 0.001}><CanvasPlane p={[0, 0, 0]} s={[4.2, 0.7]} px={[600, 100]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#d8b24a"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 44px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("RICHEST MAN IN AMERICA", W / 2, H / 2 + 3); }} /></group>
    {plaque > 0 ? Array.from({ length: 10 }, (_, i) => <Sparkle key={i} p={[Math.cos(i * 0.63) * 2.4, 6.2 + Math.sin(i * 0.63) * 2.6, -6.3]} f={f} i={i} o={plaque} />) : null}
    <Shelf p={[-5.6, 0, -6.4]} w={2.6} rows={5} seed={3} wood="#1a1008" /><Shelf p={[5.6, 0, -6.4]} w={2.6} rows={5} seed={9} wood="#1a1008" />
    <Lamp p={[-3.4, 0, -5.2]} h={3.2} /><Plant p={[4.0, 0, -5.4]} s={1.3} /><Frame p={[-6.2, 5.6, -6.8]} s={[1.2, 1.5]} art={1} /><Rug p={[0, 0, -1.6]} s={[8, 5]} a="#7a1632" b="#d8b24a" />
    <Bin p={BIN} color="#5a3a1a" />
    {/* writer behind the desk */}
    <Person p={B} h={h} look={banker(2)} f={f} shadow={false} pose={{ mood: t < 31.5 ? "deadpan" : t < 32.8 ? "worry" : "gulp", nerv: t > 32.6 ? 0.5 : 0.1, sweat: t > 32.9 ? 1 : 0, armR, armRK: 1, lookX: t < 32.8 ? 0.1 : 0.0, hunch: t > 33.4 ? 0.5 : 0 }} />
    {t < 31.6 ? <FaceGroup p={B}><Cyl p={[hand(h, armR, 0, false, 0.3)[0], hand(h, armR, 0, false, 0.3)[1] + 0.1, 0.32]} rt={0.03} h={0.5} color="#1a1a3a" line={1} rot={[0, 0, -0.5]} /></FaceGroup> : null}
    <Table p={[-0.2, 0, -2.4]} w={3.4} d={1.4} h={1.8} top="#5a3a1a" leg="#3a2210" /><Box p={[-0.2, 0.95, -2.4]} s={[3.2, 0.9, 1.2]} color="#4a2a14" line={2} />
    {t < 31.6 ? <CanvasPlane p={[-0.2, 1.81, -2.2]} rot={[-Math.PI / 2 + 0.3, 0, 0]} s={[1.0, 0.7]} px={[200, 140]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "italic 800 20px Georgia, serif"; c.fillText("Dear Mr. Carnegie,", 12, 30); c.fillStyle = "#999"; for (let y = 50; y < H - 10; y += 14) c.fillRect(12, y, W * 0.3 * pen, 4); }} /> : t < 32.0 ? <FaceGroup p={B}><Ball p={[hand(h, armR, 0, false, 0.3)[0], hand(h, armR, 0, false, 0.3)[1] + 0.12, 0.32]} r={lerp(0.35, 0.16, crumple)} s={[1, lerp(0.7, 1, crumple), 0.6]} color="#fffaf0" ink={0.03} /></FaceGroup> : thr < 1 ? <Ball p={ball} r={0.16} color="#fffaf0" ink={0.03} /> : null}
    <Cyl p={[-1.2, 1.9, -2.6]} rt={0.12} h={0.25} color="#1a1a3a" line={2} /><Box p={[0.9, 1.86, -2.6]} s={[0.8, 0.12, 0.6]} color="#7a1632" line={2} />
    <Dust t={t} area={[6, 6, 4]} />
  </>);
};

/* ============ S10 35.0 – 38.35  "She borrows millions against notes she forged herself." (night desk, purple) ============ */
const K10: Key[] = [
  { t: 34.9, pos: [1.8, 3.4, 6.6], look: [0.2, 1.9, -2.2], fov: 52 },
  { t: 38.5, pos: [0.6, 2.8, 5.4], look: [0.2, 2.1, -2.4], fov: 46 },
];
export const S10 = ({ t, f }: Ctx) => {
  const C: V3 = [0.2, 0.45, -3.4], h = 3.5;
  const total = Math.round(lerp(0, 16, seg(t, 35.4, 36.7, E.out(E.cubic)))), sign = seg(t, 36.9, 37.55, E.linear), wink = t > 37.6;
  const notes = 3 + Math.floor(seg(t, 35.5, 36.8, E.linear) * 6);
  const armR: [number, number] = sign > 0 && sign < 1 ? [0.18 + Math.sin(sign * 30) * 0.04, 0.44] : [0.2, 0.44];
  return (<>
    <Cam t={t} keys={K10} />
    <Lights warm="#e0c0ff" />
    <Floor kind="carpet" a="#3a1a4a" b="#331640" unit={1.4} w={30} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#4a2a6a" b="#442662" base="#1a0a2a" />
    <SideWall x={-8} kind="plain" a="#4a2a6a" b="#442662" /><SideWall x={8} kind="plain" a="#4a2a6a" b="#442662" />
    <WindowCity p={[4.2, 4.6, -6.9]} s={[2.6, 3.6]} dusk /><Curtain p={[2.6, 4.6, -6.8]} s={[0.9, 6]} color="#7a1632" /><Curtain p={[5.8, 4.6, -6.8]} s={[0.9, 6]} color="#7a1632" />
    {/* chalk tally of loans */}
    <Box p={[-3.6, 4.6, -6.85]} s={[4.2, 2.6, 0.12]} color="#5a3a1a" line={3} />
    <CanvasPlane p={[-3.6, 4.6, -6.75]} s={[3.9, 2.3]} px={[390, 230]} draw={(c, W, H) => { c.fillStyle = "#1f3a2a"; c.fillRect(0, 0, W, H); c.fillStyle = "#f2f2e0"; c.font = "800 34px Inter, Arial"; c.textAlign = "center"; c.fillText("LOANS", W / 2, 50); c.font = "900 76px Georgia, serif"; c.fillText(`$${total},000,000`, W / 2, 140); c.font = "700 26px Inter, Arial"; c.fillText("(secured by A.C. notes)", W / 2, 196); }} />
    {/* bags pile behind her */}
    {[[5.2, -5.4, 1.2], [6.0, -5.0, 1.0], [5.6, -4.4, 0.9], [4.6, -4.8, 0.8], [6.6, -5.8, 1.1]].map(([x, z, s], i) => <MoneyBag key={i} p={[x, 0, z]} s={s} />)}
    <Shelf p={[-6.6, 0, -6.4]} w={2.2} rows={4} seed={6} wood="#1a0a2a" /><Plant p={[-4.6, 0, -6]} s={1.3} pot="#d8b24a" /><Frame p={[0.4, 5.6, -6.8]} s={[1.4, 1.1]} art={3} /><Rug p={[0, 0, -1.2]} s={[8, 5]} a="#7a1632" b="#d8b24a" />
    <Person p={C} h={h} look={{ ...cassie, hat: undefined }} f={f} shadow={false} pose={{ mood: wink ? "grin" : t > 36.8 ? "deadpan" : "smile", lookX: wink ? 0.6 : 0.2, armR, armRK: 1, armL: [-0.24, 0.42], armLK: 1, hunch: 0.25 }} />
    <FaceGroup p={C}><Cyl p={[hand(h, armR, 0, false, 0.3)[0] + 0.05, hand(h, armR, 0, false, 0.3)[1] + 0.25, 0.34]} rt={0.02} rb={0.04} h={0.6} color="#fffaf0" line={1} rot={[0, 0, -0.4]} /></FaceGroup>
    <Table p={[0.2, 0, -2.4]} w={3.6} d={1.4} h={1.8} top="#5a3a1a" leg="#3a2210" /><Box p={[0.2, 0.95, -2.4]} s={[3.4, 0.9, 1.2]} color="#4a2a14" line={2} />
    {Array.from({ length: notes }, (_, i) => <Box key={i} p={[-1.0 + (i % 2) * 0.04, 1.84 + i * 0.03, -2.3]} s={[0.9, 0.025, 0.6]} rot={[0, (i % 3) * 0.08, 0]} color="#f3ead2" line={1} />)}
    <CanvasPlane p={[0.4, 1.82, -2.1]} rot={[-Math.PI / 2 + 0.3, 0, 0]} s={[1.1, 0.7]} px={[220, 140]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#f3ead2"; c.fillRect(0, 0, W, H); c.fillStyle = "#2f7a3a"; c.font = "900 20px Georgia, serif"; c.textAlign = "center"; c.fillText("PROMISSORY NOTE", W / 2, 26); c.fillStyle = INK; c.font = "900 32px Georgia, serif"; c.fillText("$250,000", W / 2, 66); if (sign > 0) { c.strokeStyle = "#1a2a8a"; c.lineWidth = 4; c.beginPath(); const N = Math.floor(30 * sign); for (let i = 0; i <= N; i++) { const u = i / 30, x = W * 0.45 + u * W * 0.45, y = H - 30 + Math.sin(u * 20) * 10; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.fillStyle = "#666"; c.font = "700 12px Inter, Arial"; c.fillText("A. CARNEGIE", W * 0.68, H - 8); }} />
    <Lamp p={[-1.6, 1.8, -2.6]} h={1.2} color="#ffe0a0" /><Glow p={[-1.2, 2.6, -2.2]} r={2.4} color="rgba(255,220,150,1)" o={0.55} />
    <Cyl p={[1.5, 1.95, -2.6]} rt={0.12} h={0.25} color="#1a1a3a" line={2} />
    <Dust t={t} area={[5, 4, 3]} color="rgba(230,210,255,.9)" />
  </>);
};

/* ============ S11 38.35 – 41.4  "Her diamonds and her gold organ become proof." (gold parlor) ============ */
const K11: Key[] = [
  { t: 38.2, pos: [-1.8, 2.2, 6.8], look: [-1.0, 1.8, -0.6], fov: 50 },
  { t: 39.6, pos: [0.0, 2.9, 9.4], look: [0.0, 3.0, -2.4], fov: 60 },
  { t: 41.6, pos: [1.6, 2.4, 7.6], look: [1.6, 1.8, -0.6], fov: 52 },
];
export const S11 = ({ t, f }: Ctx) => {
  const org = seg(t, 39.56, 40.1), appr = seg(t, 40.79, 41.0, E.out(E.back(3))), nod = (i: number) => Math.sin(clamp((t - 40.2 - i * 0.15) / 0.5) * Math.PI * 2) * 0.05;
  const CP: V3 = [-1.3, 0, 0.4], ch = 3.4;
  return (<>
    <Cam t={t} keys={K11} />
    <Lights warm="#fff0c0" />
    <Floor kind="marble" a="#f2e4c4" b="#e0d0a8" unit={2} w={34} d={28} />
    <WallDoor z={-7} W={30} kind="plain" a="#7a1632" b="#6e122c" base="#d8b24a" />
    <SideWall x={-9} kind="plain" a="#7a1632" b="#6e122c" /><SideWall x={9} kind="plain" a="#7a1632" b="#6e122c" />
    <Organ p={[0, 0, -5.4]} k={org} f={f} />
    <Chandelier p={[0, 8.6, -2]} s={1.5} o={0.5} /><Portrait p={[-5.4, 4.6, -6.85]} s={[1.6, 2.0]} who="lady" label="MRS C." /><Frame p={[5.4, 4.6, -6.8]} s={[1.6, 1.2]} art={4} />
    <Plant p={[-7.4, 0, -5.2]} s={1.6} pot="#d8b24a" /><Plant p={[7.4, 0, -5.2]} s={1.6} pot="#d8b24a" /><Lamp p={[-4, 0, -5.6]} h={3.4} /><Lamp p={[4, 0, -5.6]} h={3.4} />
    <Rug p={[0, 0, -0.6]} s={[10, 6]} a="#1f3a6a" b="#d8b24a" />
    <Box p={[5.8, 0.5, -2.6]} s={[2.4, 1.0, 1.2]} color="#7a1632" line={3} /><Box p={[5.8, 1.3, -3.1]} s={[2.4, 0.9, 0.3]} color="#7a1632" line={3} />
    <Cyl p={[-5.6, 0.6, -2]} rt={0.6} h={1.2} color="#d8b24a" line={3} /><Ball p={[-5.6, 1.5, -2]} r={0.5} color="#f2f6ff" ink={0.04} />
    <Shaft p={[0, 6, -4]} s={[4, 10]} color="255,230,150" o={0.2 * org} />
    <Dust t={t} area={[7, 6, 4]} color="rgba(255,240,190,.95)" />
    <Person p={CP} h={ch} look={{ ...cassie, badge: "#bfe8ff" }} f={f} pose={{ mood: t < 38.8 ? "smile" : "grin", lookX: 0.6, arms: "chest", armK: seg(t, 38.4, 38.7) * (1 - seg(t, 39.4, 39.7)), armR: t > 39.6 ? [0.32, 0.62] : undefined, armRK: seg(t, 39.6, 39.9), tilt: 0.06 * Math.sin(f * 0.1) }} />
    <FaceGroup p={CP}>{[0, 1, 2, 3, 4, 5].map((i) => <React.Fragment key={i}><Ball p={[-0.32 + i * 0.13, ch * 0.5 - Math.sin(i / 5 * Math.PI) * 0.14, 0.32]} r={0.06} color="#e8f8ff" ink={0.01} /><Sparkle p={[-0.32 + i * 0.13, ch * 0.5 - Math.sin(i / 5 * Math.PI) * 0.14, 0.4]} f={f} i={i} o={seg(t, 38.5, 38.8)} /></React.Fragment>)}</FaceGroup>
    {[[1.7, 0.2], [3.0, -0.4]].map(([x, z], i) => <Person key={i} p={[x, 0, z]} h={3.3} look={banker(i + 3)} f={f + i * 8} pose={{ mood: t > 39.0 ? "grin" : "shock", lookX: -1, flip: true, squash: nod(i), armR: i === 0 ? [0.3, 0.55] : undefined, armRK: i === 0 ? 1 : 0, nerv: 0 }} />)}
    <FaceGroup p={[1.7, 0, 0.2]}><Letter p={[-hand(3.3, [0.3, 0.55], 0, true, 0.3)[0] * -1 - 0.2, hand(3.3, [0.3, 0.55], 0, true, 0.3)[1] + 0.2, 0.34]} s={1.0} seal={false} head="LOAN" headColor="#2f7a3a" stamp={appr} stampText="APPROVED" stampColor="#1f9a4a" /></FaceGroup>
  </>);
};

/* ============ S12 41.4 – 45.5  "For years the lie holds, because no one wants to be the one who asks." (card tower) ============ */
const K12: Key[] = [
  { t: 41.3, pos: [-2.2, 3.4, 8.0], look: [0, 2.0, -1.6], fov: 56 },
  { t: 43.5, pos: [1.6, 3.4, 7.8], look: [0, 2.1, -1.6], fov: 54 },
  { t: 45.6, pos: [0.2, 2.8, 6.6], look: [-0.8, 2.1, -1.6], fov: 50 },
];
const YEARS = ["1897", "1898", "1899", "1900", "1901", "1902", "1903", "1904"];
export const RoundBankTable: React.FC<{ t: number; fall?: number; wob?: number }> = ({ t, fall = 0, wob = 0.3 }) => (<>
  <Cyl p={[0, 1.5, -1.6]} rt={1.9} h={0.14} color="#5a3a1a" line={3} /><Cyl p={[0, 0.75, -1.6]} rt={0.3} h={1.5} color="#3a2210" line={2} /><Cyl p={[0, 0.06, -1.6]} rt={0.9} h={0.12} color="#3a2210" line={2} />
  <CardTower p={[0, 1.57, -1.6]} t={t} wob={wob} fall={fall} s={0.8} />
</>);
export const BankRoom: React.FC<{ t: number; f: number }> = ({ t, f }) => (<>
  <Lights warm="#ffe4b0" />
  <Floor kind="plank" a="#7a4a2a" b="#6e4224" unit={1.4} w={34} d={30} />
  <WallDoor z={-7} W={30} kind="plain" a="#2f5a6a" b="#2a5260" base="#d8b24a" />
  <SideWall x={-9} kind="plain" a="#2f5a6a" b="#2a5260" /><SideWall x={9} kind="plain" a="#2f5a6a" b="#2a5260" />
  <Portrait p={[3.8, 4.8, -6.85]} s={[1.6, 2.0]} who="tycoon" label="A.C." /><Frame p={[-5.8, 4.6, -6.8]} s={[1.4, 1.1]} art={2} />
  <HangLampC p={[0, 8.4, -1.6]} />
  <Shelf p={[-7.0, 0, -6.4]} w={2.4} rows={5} seed={4} wood="#1a1008" /><Plant p={[7.4, 0, -5.4]} s={1.5} /><Lamp p={[6, 0, -5.6]} h={3.2} /><Rug p={[0, 0, -1.4]} s={[9, 7]} a="#7a1632" b="#d8b24a" />
  <Dust t={t} area={[6, 5, 4]} />{void f}
</>);
const HangLampC: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}><Cyl p={[0, 1.6, 0]} rt={0.03} h={3.2} color="#2b3350" line={1} /><Cyl p={[0, 0, 0]} rt={0.4} rb={1.4} h={0.7} color="#2f7a3a" line={3} /><Glow p={[0, -0.8, 0]} r={2.6} color="rgba(255,236,170,1)" o={0.6} /></group>);
export const S12 = ({ t, f }: Ctx) => {
  const yi = Math.min(7, Math.floor(seg(t, 41.5, 42.6, E.linear) * 8));
  const raise = seg(t, 44.15, 44.5, io) * (1 - seg(t, 44.8, 45.15, io)), stare = t > 44.3 && t < 45.3;
  const seats: [number, number, number][] = [[-2.3, -2.4, 0], [-0.8, -3.6, 1], [0.9, -3.6, 2], [2.4, -2.4, 3]];
  return (<>
    <Cam t={t} keys={K12} />
    <BankRoom t={t} f={f} />
    <Calendar p={[-2.6, 5.0, -6.8]} month="YEAR" day={YEARS[yi]} s={1.7} />
    {seats.map(([x, z, i]) => <Person key={i} p={[x, 0, z]} h={3.4} look={banker(i + 5)} f={f + i * 9} pose={{ mood: i === 0 ? (raise > 0.2 ? "gulp" : "worry") : stare ? "deadpan" : "worry", lookX: stare && i !== 0 ? -1 : x > 0 ? -0.6 : 0.6, flip: x > 0 && !stare, armR: i === 0 && raise > 0 ? [0.2, lerp(0.45, 0.74, raise)] : undefined, armRK: raise, nerv: i === 0 && t > 44.2 ? 0.55 : 0.2, sweat: i === 0 && t > 44.3 ? 1 : 0, squash: 0.015 * Math.sin(f * 0.15 + i) }} />)}
    <RoundBankTable t={t} wob={0.4} />
  </>);
};

/* ============ S13 45.5 – 47.9  "Then one bank finally does," (paper plane out of the window) ============ */
const K13: Key[] = [
  { t: 45.4, pos: [-0.4, 2.4, 6.8], look: [0.2, 1.9, -3], fov: 52 },
  { t: 46.8, pos: [0.4, 2.5, 6.4], look: [1.0, 2.3, -4], fov: 52 },
  { t: 48.0, pos: [1.4, 2.8, 5.4], look: [3.0, 3.8, -8], fov: 54 },
];
export const S13 = ({ t, f }: Ctx) => {
  const B: V3 = [-0.6, 0, -3.6], h = 3.6;
  const write = seg(t, 45.6, 46.1), fold = seg(t, 46.1, 46.5, io), wind = seg(t, 46.55, 46.8, io), fly = seg(t, 46.82, 47.85, E.in(E.quad));
  const armR: [number, number] = t < 46.55 ? [0.24, lerp(0.44, 0.56, fold)] : t < 46.82 ? [lerp(0.24, 0.1, wind), lerp(0.56, 0.74, wind)] : [lerp(0.1, 0.42, seg(t, 46.82, 46.95)), 0.7];
  const camT = camAt(46.82, K13).pos, hp = toWorld(B, hand(h, [0.1, 0.74], 0, false, 0.3), camT);
  const W1: V3 = [2.4, 3.6, -6.0], W2: V3 = [9, 7.5, -22];
  const plane: V3 = fly < 0.45 ? [lerp(hp[0], W1[0], fly / 0.45), lerp(hp[1], W1[1], fly / 0.45), lerp(hp[2], W1[2], fly / 0.45)] : [lerp(W1[0], W2[0], (fly - 0.45) / 0.55), lerp(W1[1], W2[1], (fly - 0.45) / 0.55), lerp(W1[2], W2[2], (fly - 0.45) / 0.55)];
  return (<>
    <Cam t={t} keys={K13} />
    <Lights warm="#d8ecff" />
    <Floor kind="tile" a="#d8e0e8" b="#c8d0dc" unit={1.6} w={30} d={26} />
    <WallHole p={[0, 0, -6]} W={26} H={9} hole={{ x: 2.4, y: 3.8, w: 3.0, h: 3.0 }} color="#3a5a8a" trim="#f2f2f2" />
    <SideWall x={-8} kind="plain" a="#3a5a8a" b="#345282" />
    <Stars p={[0, 22, -40]} s={[120, 60]} t={t} top="#5aa0e8" bottom="#d8f0ff" n={0} />
    <Cloud p={[6, 9, -30]} s={2.6} /><Cloud p={[-6, 12, -34]} s={3} />
    {Array.from({ length: 6 }, (_, i) => <Building key={i} p={[-10 + i * 5, 0, -26 - (i % 2) * 4]} s={[4, 8 + (i * 3) % 7, 4]} color={i % 2 ? "#8a6a5a" : "#a07a5a"} face="+z" seed={i + 2} lit={0.2} />)}
    <CanvasPlane p={[-3.4, 6.4, -5.85]} s={[4.4, 0.9]} px={[440, 90]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#1b2a4a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 40px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("OBERLIN BANK", W / 2, H / 2 + 3); }} />
    <Shelf p={[-5.8, 0, -5.4]} w={2.4} rows={5} seed={5} wood="#1a2a3a" /><Frame p={[-3.4, 4.2, -5.8]} s={[1.2, 1.5]} art={1} /><Plant p={[5.6, 0, -5]} s={1.4} /><Lamp p={[-1.8, 0, -5.2]} h={3.2} /><Rug p={[0, 0, -2]} s={[7, 4]} a="#1b2a4a" b="#d8b24a" />
    <Box p={[5.2, 0.8, -5.4]} s={[1.6, 1.6, 1.0]} color="#5a6a7a" line={3} /><Cyl p={[5.2, 0.8, -4.85]} rt={0.4} h={0.1} color="#d8b24a" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Dust t={t} area={[6, 5, 4]} color="rgba(230,240,255,.9)" />
    <Person p={B} h={h} look={banker(7)} f={f} pose={{ mood: t < 46.4 ? "angry" : "grin", lookX: t > 46.6 ? 1 : 0.2, armR, armRK: 1, tilt: 0.12 * wind - 0.05 * seg(t, 46.82, 47.0), squash: t > 46.82 && t < 46.95 ? 0.06 : 0, nerv: 0 }} />
    {t < 46.82 ? <FaceGroup p={B}>{fold < 0.5 ? <Letter p={[hand(h, armR, 0, false, 0.3)[0] + 0.15, hand(h, armR, 0, false, 0.3)[1] + 0.15, 0.32]} s={lerp(0.8, 0.5, fold * 2)} seal={false} head="TO: A. CARNEGIE" headColor="#7a1632" /> : <group position={[hand(h, armR, 0, false, 0.3)[0] + 0.1, hand(h, armR, 0, false, 0.3)[1] + 0.1, 0.32]}><PaperPlane /></group>}</FaceGroup>
      : fly < 1 ? <group position={plane} rotation={[0, -0.6, 0.2]}><PaperPlane /></group> : null}
    {void write}
  </>);
};
export const PaperPlane: React.FC<{ s?: number }> = ({ s = 1 }) => (<group scale={s}><CanvasPlane p={[0, 0, 0]} rot={[-Math.PI / 2 + 0.2, 0, 0]} s={[0.7, 0.5]} px={[140, 100]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fffaf0"; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(W - 4, H / 2); c.lineTo(4, 4); c.lineTo(W * 0.25, H / 2); c.lineTo(4, H - 4); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(W - 4, H / 2); c.lineTo(W * 0.25, H / 2); c.stroke(); }} /></group>);

/* ============ S14 47.9 – 50.3  "...and Carnegie says he has never heard of her." (Carnegie's office) ============ */
const K14: Key[] = [
  { t: 47.8, pos: [-1.6, 2.4, 7.6], look: [-0.4, 2.0, -3], fov: 54 },
  { t: 49.2, pos: [0.0, 2.4, 6.8], look: [0.4, 2.1, -3.2], fov: 48 },
  { t: 50.5, pos: [0.4, 2.4, 6.2], look: [0.5, 2.2, -3.4], fov: 44 },
];
export const S14 = ({ t, f }: Ctx) => {
  const C: V3 = [0.5, 0.45, -3.6], h = 3.8;
  const arrive = seg(t, 47.95, 48.4, E.out(E.quad)), read = seg(t, 48.45, 48.8, io), shrug = seg(t, 49.2, 49.5, E.out(E.back(2))), q = seg(t, 49.65, 49.9, E.out(E.back(3)));
  const catchT: [number, number] = [0.3, 0.55];
  const camT = camAt(48.4, K14).pos, hp = toWorld(C, hand(h, catchT, 0, false, 0.3), camT);
  const plane: V3 = [lerp(-5, hp[0], arrive), lerp(4.2, hp[1], arrive) + Math.sin(arrive * Math.PI) * 0.6, lerp(-1, hp[2], arrive)];
  return (<>
    <Cam t={t} keys={K14} />
    <Lights warm="#ffe0b0" />
    <Floor kind="plank" a="#3a2416" b="#321e12" unit={1.3} w={30} d={26} />
    <WallDoor z={-7} W={30} kind="wood" a="#1f4a3a" b="#1a4032" base="#0a1a12" />
    <SideWall x={-8} kind="wood" a="#1f4a3a" b="#1a4032" /><SideWall x={8} kind="wood" a="#1f4a3a" b="#1a4032" />
    <WindowCity p={[4.4, 4.6, -6.9]} s={[3, 4]} dusk /><Curtain p={[2.6, 4.6, -6.8]} s={[0.9, 6]} color="#7a1632" /><Curtain p={[6.2, 4.6, -6.8]} s={[0.9, 6]} color="#7a1632" />
    <CanvasPlane p={[-3.2, 6.6, -6.85]} s={[4.6, 0.9]} px={[460, 90]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#0a1a12"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 44px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CARNEGIE STEEL", W / 2, H / 2 + 3); }} />
    <Shelf p={[-5.6, 0, -6.4]} w={2.6} rows={5} seed={8} wood="#0a1a12" /><Frame p={[-2.6, 4.2, -6.8]} s={[1.6, 1.2]} art={3} /><Plant p={[-7, 0, -5]} s={1.5} /><Lamp p={[2.4, 0, -5.8]} h={3.4} />
    <Rug p={[0.4, 0, -1.6]} s={[8, 5]} a="#7a1632" b="#d8b24a" /><Glow p={[0.5, 3.2, -3.4]} r={3} color="rgba(255,220,150,1)" o={0.25} />
    <Dust t={t} area={[6, 5, 4]} />
    <Person p={C} h={h} look={carnegie} f={f} shadow={false} pose={{ mood: t < 49.2 ? "deadpan" : "deadpan", lookX: t < 48.4 ? -0.8 : 0, armR: shrug > 0 ? undefined : t > 48.0 ? catchT : undefined, armRK: seg(t, 48.0, 48.3), armL: read > 0 && shrug === 0 ? [-0.14, 0.55] : undefined, armLK: read, arms: shrug > 0 ? "shrug" : undefined, armK: shrug, tilt: 0.06 * shrug, squash: -0.03 * shrug }} />
    {t < 48.4 ? <group position={plane} rotation={[0, 0.8, -0.1]}><PaperPlane /></group> : shrug === 0 ? <FaceGroup p={C}><Letter p={[hand(h, [lerp(0.3, 0.1, read), 0.55], 0, false, 0.32)[0], hand(h, catchT, 0, false, 0.32)[1] + 0.2, 0.34]} s={lerp(0.5, 0.95, read)} seal={false} head="TO: A. CARNEGIE" headColor="#7a1632" /></FaceGroup> : null}
    <Table p={[0.5, 0, -2.6]} w={3.8} d={1.5} h={1.8} top="#5a3a1a" leg="#3a2210" /><Box p={[0.5, 0.95, -2.6]} s={[3.6, 0.9, 1.3]} color="#4a2a14" line={2} />
    {shrug > 0 ? <Letter p={[1.4, 1.83, -2.4]} rot={[-Math.PI / 2 + 0.25, 0, 0.3]} s={0.9} seal={false} head="TO: A. CARNEGIE" headColor="#7a1632" /> : null}
    <Cyl p={[-0.8, 1.95, -2.7]} rt={0.12} h={0.25} color="#1a1a3a" line={2} /><Box p={[1.9, 1.86, -2.8]} s={[0.6, 0.12, 0.5]} color="#7a1632" line={2} />
    <group position={[C[0] + 0.1, 4.6, C[2] + 0.4]} scale={q + 0.001}><CanvasPlane p={[0, 0, 0]} s={[1.0, 1.0]} px={[100, 100]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(W / 2, H / 2, 44, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#e5233a"; c.font = "900 70px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", W / 2, H / 2 + 4); }} /></group>
  </>);
};

/* ============ S15 50.3 – 53.05  "Her con ran on other people's good manners." (tower falls, everyone still bows) ============ */
const K15: Key[] = [
  { t: 50.2, pos: [0.2, 3.0, 7.4], look: [0.0, 2.1, -1.6], fov: 56 },
  { t: 53.2, pos: [0.4, 2.8, 8.8], look: [0.2, 2.0, -1.6], fov: 60 },
];
export const S15 = ({ t, f }: Ctx) => {
  const fall = seg(t, 50.5, 51.3, E.in(E.quad)), bow = (i: number) => seg(t, 52.0 + i * 0.12, 52.3 + i * 0.12, io);
  const seats: [number, number, number][] = [[-2.3, -2.4, 0], [-0.8, -3.6, 1], [0.9, -3.6, 2]];
  return (<>
    <Cam t={t} keys={K15} impacts={[[51.0, 0.012]]} />
    <BankRoom t={t} f={f} />
    <Calendar p={[-2.6, 5.0, -6.8]} month="YEAR" day="1904" s={1.7} />
    {seats.map(([x, z, i]) => { const b = bow(i); return <Person key={i} p={[x, 0, z]} h={3.4} look={banker(i + 5)} f={f + i * 9} pose={{ mood: t < 51.2 ? "shock" : b > 0.3 ? "smile" : "worry", lookX: 0.8, armR: b > 0 ? [0.1, 0.94] : undefined, armRK: b, hunch: 0.6 * b, tilt: 0.1 * b, arms: t > 50.6 && t < 51.6 ? "head" : undefined, armK: seg(t, 50.6, 50.8) * (1 - seg(t, 51.4, 51.6)), nerv: 0.2 }} />; })}
    <RoundBankTable t={t} fall={fall} wob={0} />
    <Person p={[3.0, 0, -1.0]} h={3.4} look={cassie} f={f} pose={{ mood: t < 51.6 ? "worry" : "grin", lookX: -0.8, flip: true, hunch: 0.45 * seg(t, 52.2, 52.5, io), squash: -0.04 * seg(t, 52.2, 52.5, io), armR: [0.24, 0.34], armRK: 1 }} />
    <FaceGroup p={[3.0, 0, -1.0]}><MoneyBag p={[-hand(3.4, [0.24, 0.34], 0, true, 0.3)[0] * -1 - 0.1, hand(3.4, [0.24, 0.34], 0, true, 0.3)[1] - 0.85, 0.35]} s={0.85} /></FaceGroup>
    {void [Surface, Building, Shaft, Bin]}
  </>);
};
