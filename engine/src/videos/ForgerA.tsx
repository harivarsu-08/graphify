// FORGER Short — part A: scenes 1-6 (the sale, the stakes, the trail, the treason)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Look } from "../style/puppet";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, WindowCity, Lamp, Rug, Dust } from "../style/props";
import { Cam, Key, FaceGroup, hand, Stars, SpotCone, Curtain } from "../style/extra";
import { Table, Chandelier } from "../style/extra2";
import { MoneyBag } from "../style/extra3";
import { Bars, Pipe } from "../style/extra5";
import { Beacon } from "../style/extra6";
import { Painting, Easel, Hourglass, Slab, Candle } from "../style/extra7";
import { Ctx, crowd } from "./LustigShared";

const E = Easing, io = E.inOut(E.sin);
export const painterL: Look = { skin: "#f1d0b0", body: "#6a4a2a", outfit: "shirt", hair: "short", hairColor: "#2a1a10", hat: "#7a1632", shoe: "#2a1a12" };
export const officerL: Look = { skin: "#f4d3b4", body: "#6e7a6a", outfit: "suit", tie: "#1b1b1b", hair: "short", hairColor: "#c8b890", hat: "#4a5a4a", badge: "#ffd23a", shoe: "#0b0d1a" };
export const guardL = (i: number): Look => ({ ...crowd[(i + 3) % 8], outfit: "suit", tie: "#1b1b1b", body: "#3a4a6a", hat: "#2a3a5a", badge: "#c9d0d8" });
export const detL = (i: number): Look => ({ ...crowd[(i + 1) % 8], outfit: "suit", tie: "#5a3a1a", body: ["#8a7a5a", "#6a6a5a"][i % 2], hat: "#5a4a2a" });

/* ============ S1 0 – 3.0  "He sold a fake masterpiece to a Nazi leader." (opulent gallery, FAKE stamp slams, money changes hands) ============ */
const K1: Key[] = [
  { t: 0, pos: [0.1, 2.6, 8.4], look: [0.1, 2.1, -1.5], fov: 56 },
  { t: 1.6, pos: [0.1, 2.6, 7.4], look: [0.1, 2.2, -1.5], fov: 52 },
  { t: 3.2, pos: [0.1, 2.6, 6.6], look: [0.1, 2.3, -1.5], fov: 48 },
];
export const S1 = ({ t, f }: Ctx) => {
  const fake = seg(t, 0.53, 0.68, E.out(E.cubic)), ex = seg(t, 1.75, 2.7, io), tag = seg(t, 1.94, 2.2, E.out(E.back(3)));
  const P: V3 = [-1.25, 0, -1.4], O: V3 = [1.45, 0, -1.3];
  const px = lerp(P[0] + 0.8, O[0] - 0.95, ex), bagX = lerp(O[0] - 1.0, P[0] + 0.6, ex);
  return (<>
    <Cam t={t} keys={K1} fovKick={[0.53]} />
    <Lights warm="#ffe0b0" />
    <Floor kind="marble" a="#f2e4c4" b="#e0d0a8" unit={2} w={34} d={28} />
    <WallDoor z={-7} W={30} kind="plain" a="#8a1c3a" b="#7a1632" base="#d8b24a" />
    <SideWall x={-8} kind="plain" a="#8a1c3a" b="#7a1632" /><SideWall x={8} kind="plain" a="#8a1c3a" b="#7a1632" />
    <Chandelier p={[0, 8.6, -2]} s={1.5} o={0.55} />
    {[-5.2, 5.4].map((x, i) => <React.Fragment key={x}><Painting p={[x, 4.4, -6.8]} w={1.6} h={2.0} /><Cyl p={[x * 1.4, 2.0, -5.4]} rt={0.4} h={4} color="#f2ead8" line={3} /></React.Fragment>)}
    <Plant p={[-6.8, 0, -4.4]} s={1.5} pot="#d8b24a" /><Plant p={[6.8, 0, -4.4]} s={1.5} pot="#d8b24a" /><Rug p={[0, 0, -1.2]} s={[9, 5]} a="#5a0e28" b="#d8b24a" />
    {[-3, 3].map((x) => <React.Fragment key={x}><Cyl p={[x, 0.55, 0.8]} rt={0.08} h={1.1} color="#d8b24a" line={2} /><Ball p={[x, 1.15, 0.8]} r={0.12} color="#d8b24a" /></React.Fragment>)}
    <Shaft p={[0, 6, -2]} s={[4, 10]} color="255,235,170" o={0.16} /><Dust t={t} area={[6, 5, 4]} />
    <Person p={P} h={3.6} look={painterL} f={f} pose={{ mood: ex > 0.5 ? "grin" : "smile", lookX: 0.6, armR: ex < 0.7 ? [0.4, 0.52] : [0.2, 0.3], armRK: 1, armL: ex < 0.7 ? [0.16, 0.62] : undefined, armLK: ex < 0.7 ? 1 : 0, nerv: 0.2, sweat: t > 0.6 ? 1 : 0, hunch: 0.15 }} />
    <Person p={O} h={3.8} look={officerL} f={f + 4} pose={{ mood: t < 1.0 ? "deadpan" : "grin", lookX: -0.7, armL: [-0.34, 0.4], armLK: ex < 0.8 ? 1 : 0, arms: ex > 0.8 ? "chest" : undefined, armK: ex > 0.8 ? seg(t, 2.7, 3.0) : 0, squash: 0.02 * Math.sin(f * 0.3) }} />
    <Painting p={[px, 2.35, -0.7]} w={1.5} h={1.9} fake={fake} plaque="VERMEER" glow={0.5 + 0.3 * Math.sin(f * 0.2)} />
    {t > 1.73 ? <MoneyBag p={[bagX, 1.05, -0.4]} s={0.9} /> : null}
    <group position={[O[0] - 0.7, 4.6, O[2] + 0.2]} scale={tag + 0.001}><Slab p={[0, 0, 0]} s={[2.0, 0.46]} text="NAZI LEADER" bg="#1b1b2a" fg="#ffd23a" size={36} /></group>
  </>);
};

/* ============ S2 3.0 – 6.5  "Then he had to prove it was fake to save his life." (cell, hourglass) ============ */
const K2: Key[] = [
  { t: 2.9, pos: [0.4, 2.4, 6.8], look: [0.2, 1.8, -2.6], fov: 54 },
  { t: 6.6, pos: [0.0, 2.3, 5.0], look: [0.0, 1.8, -2.6], fov: 46 },
];
export const S2 = ({ t, f }: Ctx) => {
  const prove = seg(t, 4.0, 4.3, E.out(E.back(3))), stamp = seg(t, 4.73, 4.9, E.out(E.cubic)), sand = 1 - seg(t, 3.1, 6.5, E.linear), heart = t > 5.79 ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5)) : 0;
  const P: V3 = [-0.7, 0, -2.4];
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#bcd8ff" />
    <Floor kind="tile" a="#1a3a4a" b="#163240" unit={1.2} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="brick" a="#245a6a" b="#205262" base="#0a1e28" />
    <SideWall x={-7} kind="brick" a="#245a6a" b="#205262" /><SideWall x={7} kind="brick" a="#245a6a" b="#205262" />
    <Ball p={[3.2, 5.2, -7.2]} r={1.0} color="#fff6c8" ink={0} /><Glow p={[3.2, 5.2, -6.9]} r={4} color="rgba(200,220,255,1)" o={0.5} />
    <Bars p={[3.2, 3.2, -6.7]} w={2.6} h={3.4} slide={1} />
    <Box p={[-4.2, 0.5, -5.2]} s={[2.8, 1.0, 1.6]} color="#4a5a6a" line={3} /><Box p={[-4.2, 1.1, -5.2]} s={[2.6, 0.2, 1.4]} color="#8a9aaa" line={2} />
    <Painting p={[-4.6, 4.6, -6.7]} w={1.6} h={2.0} fake={stamp} />
    <Candle p={[-2.6, 0, -5.4]} f={f} flame={1} />
    <Table p={[2.4, 0, -3.4]} w={2.2} d={1.2} h={1.6} top="#5a4a3a" leg="#3a2a1a" />
    <Hourglass p={[2.4, 1.64, -3.4]} s={0.9} sand={sand} f={f} />
    <Glow p={[P[0], 2.8, P[2] + 0.4]} r={2.6} color="rgba(255,40,50,1)" o={0.35 * heart} />
    <Dust t={t} area={[6, 5, 4]} color="rgba(200,225,255,.9)" />
    <Person p={P} h={3.6} look={painterL} f={f} pose={{ mood: t < 4.0 ? "shock" : "worry", nerv: 0.8, sweat: 1, lookX: 1, arms: t > 3.4 ? "head" : undefined, armK: seg(t, 3.3, 3.6), hunch: 0.4 }} />
    <group position={[-0.4, 5.1, -2.0]} scale={prove + 0.001}><Slab p={[0, 0, 0]} s={[2.4, 0.6]} text="PROVE IT" bg="#ffd23a" fg="#1b1b2a" size={52} /></group>
  </>);
};

/* ============ S3 6.5 – 10.35  "In nineteen forty three, a Dutch painter sold a priceless Vermeer..." (studio, painting appears stroke by stroke) ============ */
const K3: Key[] = [
  { t: 6.4, pos: [-1.8, 2.4, 7.2], look: [0.2, 1.9, -2.4], fov: 56 },
  { t: 10.4, pos: [1.6, 2.5, 6.0], look: [0.6, 2.2, -2.4], fov: 48 },
];
export const S3 = ({ t, f }: Ctx) => {
  const cal = seg(t, 6.66, 6.95, E.out(E.back(3))), prog = seg(t, 6.9, 9.7, E.linear), pr = seg(t, 9.07, 9.4), pl = t > 9.78;
  const P: V3 = [-1.2, 0, -1.4], stroke = Math.sin(f * 0.9) * 0.05;
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffd2a0" />
    <Floor kind="plank" a="#b07444" b="#a26a3c" unit={1.2} w={30} d={24} />
    <WallDoor z={-7} W={30} kind="brick" a="#c47a4a" b="#b86d3e" base="#6a3a22" />
    <SideWall x={-9} kind="brick" a="#c47a4a" b="#b86d3e" /><SideWall x={9} kind="brick" a="#c47a4a" b="#b86d3e" />
    <WindowCity p={[-4.6, 4.4, -6.9]} s={[2.8, 3.6]} /><Curtain p={[-6.3, 4.4, -6.8]} s={[0.9, 6]} color="#2f5a3a" />
    <Shelf p={[6.4, 0, -6.4]} w={2.4} rows={4} seed={4} wood="#4a2a14" />
    {[[-3.4, -4.8], [-4.2, -4.4], [3.6, -4.6]].map(([x, z], i) => <Painting key={i} p={[x * 1.4, 1.2 + i * 0.4, z]} w={1.0} h={1.3} rot={[0, 0.4 * (i % 2 ? 1 : -1), 0]} />)}
    <Table p={[3.2, 0, -3.2]} w={2.4} d={1.2} h={1.7} top="#5a3a1a" leg="#3a2210" />{[0, 1, 2, 3].map((i) => <Cyl key={i} p={[2.4 + i * 0.5, 1.9, -3.2]} rt={0.12} h={0.3} color={["#e5233a", "#2f6bd0", "#f2c230", "#2fa86a"][i]} line={2} />)}
    <Lamp p={[5.6, 0, -4]} h={3.4} /><Plant p={[-6.6, 0, -4]} s={1.4} />
    <group position={[0.2, 5.3, -2.0]} scale={cal + 0.001}><CanvasPlane p={[0, 0, 0]} s={[2.4, 1.5]} px={[480, 300]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#e23b3b"; c.fillRect(0, 0, W, 78); c.fillStyle = "#fff"; c.font = "900 54px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("AMSTERDAM", W / 2, 42); c.fillStyle = INK; c.font = "900 150px Inter, Arial"; c.fillText("1943", W / 2, 190); }} /></group>
    <Easel p={[0.9, 0, -3.2]} h={3.8} />
    <Painting p={[0.9, 3.0, -2.8]} w={1.5} h={1.9} progress={prog} plaque={pl ? "VERMEER" : undefined} glow={pr} />
    {pr > 0 ? Array.from({ length: 6 }, (_, i) => <Glow key={i} p={[0.2 + i * 0.35, 2.4 + Math.sin(f * 0.4 + i) * 0.5 + (i % 3) * 0.3, -2.4]} r={0.35} color="rgba(255,240,170,1)" o={0.6 * pr * (0.5 + 0.5 * Math.sin(f * 0.5 + i * 2))} />) : null}
    <Person p={P} h={3.6} look={painterL} f={f} pose={{ mood: t < 9.0 ? "smile" : "grin", lookX: 0.8, armR: [0.4 + stroke, 0.62 + 0.04 * Math.sin(f * 0.9)], armRK: prog > 0 && prog < 1 ? 1 : seg(t, 9.7, 9.9) < 1 ? 0.5 : 0.2, armL: [-0.26, 0.34], armLK: 1, tilt: 0.04 }} />
    <FaceGroup p={P}><Cyl p={[hand(3.6, [0.4, 0.62], 0, false, 0.3)[0] + 0.16, hand(3.6, [0.4, 0.62], 0, false, 0.3)[1] + 0.2, 0.34]} rt={0.03} h={0.7} color="#5a3a1a" line={1} rot={[0, 0, -0.6]} /></FaceGroup>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* ============ S4 10.35 – 14.35  "...to Hermann Goering for about one point six five million guilders." (high angle, money slides in) ============ */
const K4: Key[] = [
  { t: 10.25, pos: [0, 8.4, 7.0], look: [0, 1.4, -2.4], fov: 58 },
  { t: 14.5, pos: [0.6, 7.0, 5.6], look: [0.2, 1.6, -2.2], fov: 54 },
];
export const S4 = ({ t, f }: Ctx) => {
  const nm = seg(t, 10.84, 11.1, E.out(E.back(3))), amt = Math.round(1650000 * seg(t, 12.1, 13.65, E.out(E.cubic))), n = Math.min(9, Math.floor(seg(t, 12.1, 13.5, E.linear) * 9.99));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#ffd8e8" />
    <Floor kind="carpet" a="#4a1a6a" b="#421660" unit={1.4} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#5a2a8a" b="#522682" base="#d8b24a" />
    <Table p={[0, 0, -2.6]} w={6} d={3} h={1.9} top="#5a2a0a" leg="#3a1a08" />
    <Painting p={[-1.6, 1.98, -2.6]} rot={[-Math.PI / 2, 0, 0.12]} w={1.5} h={1.9} />
    {Array.from({ length: n }, (_, i) => { const u = seg(t, 12.1 + i * 0.16, 12.5 + i * 0.16, E.out(E.quad)); return <MoneyBag key={i} p={[lerp(3.4, 1.0 + (i % 3) * 0.7, u), 1.98 + Math.floor(i / 3) * 0.45, -3.4 + (i % 3) * 0.4]} s={0.8} />; })}
    <CanvasPlane p={[-0.2, 1.99, -1.4]} rot={[-Math.PI / 2, 0, 0]} s={[2.8, 0.72]} px={[340, 90]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#06141c"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 54px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(`ƒ ${amt.toLocaleString("en-US")}`, W / 2, H / 2 + 3); }} />
    <Person p={[0.2, 0.5, -4.6]} h={3.8} look={officerL} f={f} shadow={false} pose={{ mood: "grin", lookX: -0.3, arms: "hold", armK: 0.7, squash: 0.02 * Math.sin(f * 0.3) }} />
    <group position={[0.2, 5.4, -4.2]} scale={nm + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.62]} text="HERMANN GOERING" bg="#fffaf0" fg="#1b1b2a" size={40} /></group>
    <Person p={[-3.2, 0, 0.2]} h={3.4} look={painterL} f={f + 6} pose={{ mood: "grin", lookX: 0.8, hunch: 0.35, armR: [0.2, 0.34], armRK: 1, tilt: 0.1 }} />
    <Chandelier p={[0, 8.8, -2]} s={1.2} o={0.4} /><Dust t={t} area={[6, 5, 4]} color="rgba(255,225,190,.9)" />
  </>);
};

/* ============ S5 14.35 – 18.5  "After the war, investigators traced the painting to Han van Meegeren." (detective board, red string) ============ */
const BP: V3[] = [[-2.4, 5.0, -6.5], [0.2, 3.4, -6.5], [2.6, 5.2, -6.5]];
const K5: Key[] = [
  { t: 14.25, pos: [-0.6, 3.0, 9.6], look: [0.0, 3.6, -3.0], fov: 60 },
  { t: 17.2, pos: [0.2, 3.4, 8.6], look: [0.2, 3.9, -4.0], fov: 58 },
  { t: 18.6, pos: [0.6, 3.6, 8.0], look: [0.4, 4.0, -4.0], fov: 54 },
];
export const S5 = ({ t, f }: Ctx) => {
  const inv = seg(t, 15.48, 15.75, E.out(E.back(3))), s1 = seg(t, 16.26, 17.0, E.linear), s2 = seg(t, 17.0, 17.9, E.linear), han = seg(t, 17.3, 17.6, E.out(E.back(3)));
  const mid = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe8c0" />
    <Floor kind="plank" a="#4a3a2a" b="#42342a" unit={1.2} w={26} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#3a4a6a" b="#344464" base="#1a2438" />
    <Box p={[0, 4.2, -6.85]} s={[9, 5.6, 0.14]} color="#b8864a" line={4} /><Box p={[0, 4.2, -6.75]} s={[9.4, 6.0, 0.08]} color="#5a3a1a" line={3} />
    <Painting p={[-2.4, 5.0, -6.6]} w={1.4} h={1.8} rot={[0, 0, 0.05]} />
    <Slab p={[0.2, 3.4, -6.6]} s={[1.6, 1.2]} text="ART|DEALER" bg="#f2ead6" fg="#1b1b2a" size={30} />
    <CanvasPlane p={[2.6, 5.2, -6.6]} s={[1.6, 1.9]} px={[160, 190]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#f2ead6"; c.fillRect(0, 0, W, H); c.fillStyle = "#f1d0b0"; c.beginPath(); c.arc(W / 2, H * 0.42, 40, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.fillStyle = "#7a1632"; c.beginPath(); c.ellipse(W / 2, H * 0.28, 48, 16, 0, Math.PI, 0); c.fill(); c.stroke(); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(W * 0.38, H * 0.56); c.quadraticCurveTo(W / 2, H * 0.52, W * 0.62, H * 0.56); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(W * 0.42, H * 0.4, 4, 0, 7); c.arc(W * 0.58, H * 0.4, 4, 0, 7); c.fill(); c.font = "900 18px Inter, Arial"; c.textAlign = "center"; c.fillText("VAN MEEGEREN", W / 2, H * 0.9); }} />
    {s1 > 0 ? <Pipe a={BP[0]} b={mid(BP[0], BP[1], s1)} r={0.05} color="#e5233a" /> : null}{s2 > 0 ? <Pipe a={BP[1]} b={mid(BP[1], BP[2], s2)} r={0.05} color="#e5233a" /> : null}
    {BP.map((p, i) => <Ball key={i} p={[p[0], p[1] + 1.0, p[2] + 0.3]} r={0.1} color="#e5233a" ink={0.02} />)}
    <group position={[-2.4, 7.4, -6.4]} scale={inv + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.5]} text="INVESTIGATORS" bg="#2f6bd0" fg="#fff" size={40} /></group>
    <group position={[2.6, 2.7, -6.2]} scale={han + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.6]} text="HAN VAN MEEGEREN" bg="#e5233a" fg="#fff" size={38} /></group>
    <Glow p={[2.6, 5.2, -6.2]} r={2.6} color="rgba(255,60,60,1)" o={0.4 * han} />
    {[[-3.2, 0], [-1.2, 1]].map(([x, i]) => <Person key={i} p={[x as number, 0, -1.8]} h={3.5} look={detL(i as number)} f={f + (i as number) * 7} pose={{ mood: s2 > 0.9 ? "grin" : "deadpan", lookX: 0.8, armR: i === 0 ? [0.34, 0.62] : undefined, armRK: i === 0 ? 1 : 0, tilt: 0.05 * Math.sin(f * 0.1), nerv: 0 }} />)}
    <FaceGroup p={[-3.2, 0, -1.8]}><mesh position={[hand(3.5, [0.34, 0.62], 0, false, 0.3)[0] + 0.1, hand(3.5, [0.34, 0.62], 0, false, 0.3)[1] + 0.35, 0.36]}><torusGeometry args={[0.34, 0.06, 10, 24]} /><meshToonMaterial color="#8a6a3a" /></mesh><Glow p={[hand(3.5, [0.34, 0.62], 0, false, 0.3)[0] + 0.1, hand(3.5, [0.34, 0.62], 0, false, 0.3)[1] + 0.35, 0.4]} r={0.5} color="rgba(255,255,255,1)" o={0.4} /></FaceGroup>
    <Lamp p={[5.6, 0, -4]} h={3.4} /><Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* ============ S6 18.5 – 23.35  "Selling Dutch treasure to the enemy was treason, and treason could mean death." (the border conveyor) ============ */
const K6: Key[] = [
  { t: 18.4, pos: [0, 2.8, 11.6], look: [0, 2.2, -2.0], fov: 58 },
  { t: 23.5, pos: [0.4, 2.8, 9.4], look: [0.2, 2.6, -2.0], fov: 54 },
];
export const S6 = ({ t, f }: Ctx) => {
  const x = lerp(-2.6, 2.6, seg(t, 19.42, 20.9, io)), cross = x > 0, tr = seg(t, 20.77, 21.0, E.out(E.back(3))), de = seg(t, 22.75, 23.0, E.out(E.back(3))), shake = de > 0 ? Math.sin(f * 2.4) * 0.05 : 0;
  return (<>
    <Cam t={t} keys={K6} impacts={[[20.77, 0.03], [22.75, 0.04]]} />
    <Lights warm="#ffb0a0" />
    <Floor kind="tile" a="#2a0f14" b="#240c10" unit={1.4} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#6a1220" b="#601020" base="#1a0508" />
    <Box p={[0, 0.03, -1.0]} s={[0.3, 0.04, 12]} color="#f2f2f2" line={1} />
    <Slab p={[-2.2, 4.4, -3.0]} s={[2.2, 0.6]} text="DUTCH SIDE" bg="#2f6bd0" fg="#fff" size={36} /><Slab p={[2.2, 4.4, -3.0]} s={[2.2, 0.6]} text="ENEMY SIDE" bg="#1b1b2a" fg="#ffd23a" size={36} />
    <Box p={[0, 1.1, -2.2]} s={[8, 0.3, 1.4]} color="#3a3a4a" line={3} />{Array.from({ length: 13 }, (_, i) => <Cyl key={i} p={[-3.8 + i * 0.63, 1.1, -1.5]} rt={0.13} h={1.5} color="#5a5a6a" line={1} rot={[Math.PI / 2, 0, 0]} />)}
    <Painting p={[x, 2.75, -2.2]} w={1.5} h={1.9} glow={0.6} />
    {[-3.6, 3.6].map((px, i) => <Beacon key={i} p={[px, 3.2, -2.2]} t={t + i * 0.3} on={cross ? 1 : 0} />)}
    <Glow p={[0, 3.4, -1.0]} r={7} color="rgba(255,30,40,1)" o={cross ? 0.18 + 0.18 * Math.abs(Math.sin(f * 0.4)) : 0} />
    <group position={[0, 5.6, -1.5]} scale={tr + 0.001}><Slab p={[0, 0, 0]} s={[3.8, 1.0]} text="TREASON" bg="#e5233a" fg="#fff" size={96} rot={[0, 0, -0.06]} /></group>
    <group position={[shake, 4.0 + 2.1 * (1 - de), -1.2]} scale={de > 0 ? 1 : 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.9]} text="DEATH" bg="#1b1b2a" fg="#ff3b3b" size={88} /></group>
    <Person p={[2.6, 0, 1.2]} h={3.0} look={painterL} f={f} pose={{ mood: t < 20.5 ? "worry" : "shock", nerv: 0.8, sweat: 1, lookX: -0.6, flip: true, arms: t > 21 ? "head" : undefined, armK: seg(t, 21, 21.3), hunch: 0.3 }} />
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,190,180,.85)" />{void [Stars, SpotCone, Curtain, Frame, Rug, Shelf, Bars, hand]}
  </>);
};
