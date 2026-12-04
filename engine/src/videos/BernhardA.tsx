// BERNHARD Short — part A: scenes 1-9 (the fake money, the camp, the workshop)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, INK } from "../style/toon";
import { Person, Lights, seg, lerp, clamp, V3 } from "../style/kit";
import { Look } from "../style/puppet";
import { Floor, WallDoor, SideWall, Glow, Plant, Lamp, Dust } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Table, Chandelier } from "../style/extra2";
import { Bulb } from "../style/extra2";
import { Bars } from "../style/extra5";
import { Beacon } from "../style/extra6";
import { Slab } from "../style/extra7";
import { Note, Mag, Crate, Plane, Press } from "../style/extra8";
import { Ctx, crowd } from "./LustigShared";
import { officerL } from "./ForgerA";

const E = Easing, io = E.inOut(E.sin), pop = (t: number, a: number) => seg(t, a, a + 0.26, E.out(E.back(3)));
export const prisL = (i: number): Look => ({ ...crowd[(i * 3 + 1) % 8], outfit: "shirt", body: ["#8a98b8", "#7f8da8"][i % 2], hair: "short", hairColor: "#2a2a2a", badge: "#ffd23a", shoe: "#222" });
export const expertL = (i: number): Look => ({ ...crowd[(i * 2 + 2) % 8], outfit: "suit", tie: "#1b1b1b", body: ["#3a4a6a", "#4a4a5a"][i % 2], glasses: true, hair: "grey", hairColor: "#bbb" });
const kk = (a: number, b: number, p0: V3, l0: V3, p1: V3, l1: V3, f0 = 56, f1 = 50): Key[] => [{ t: a, pos: p0, look: l0, fov: f0 }, { t: b, pos: p1, look: l1, fov: f1 }];

/* S1 0 – 5.6 "The Nazis forged British banknotes so well that even experts struggled to tell them apart." */
export const S1 = ({ t, f }: Ctx) => {
  const lab = pop(t, 1.55), q = pop(t, 4.1), who = pop(t, 3.42);
  const A = lab > 0 ? 1 : 0;
  return (<>
    <Cam t={t} keys={kk(-0.1, 5.7, [0, 2.7, 9.2], [0, 2.4, -2], [0, 2.7, 7.6], [0, 2.6, -2], 56, 50)} />
    <Lights warm="#ffe8c0" />
    <Floor kind="marble" a="#d8e8d0" b="#c8dcc0" unit={2} w={34} d={28} />
    <WallDoor z={-7} W={30} kind="plain" a="#2f6a4a" b="#285e42" base="#d8b24a" />
    <SideWall x={-8} kind="plain" a="#2f6a4a" b="#285e42" /><SideWall x={8} kind="plain" a="#2f6a4a" b="#285e42" />
    <Chandelier p={[0, 8.6, -2]} s={1.4} o={0.5} /><Glow p={[0, 4.4, -3]} r={6} color="rgba(255,235,170,1)" o={0.18} />
    <Note p={[-1.25, 4.5, -2.0]} rot={[0, 0.12, 0.03]} w={2.1} h={1.15} />
    <Note p={[1.25, 4.5, -2.0]} rot={[0, -0.12, -0.03]} w={2.1} h={1.15} />
    <group position={[-1.25, 3.5, -1.8]} scale={A * (q > 0 ? 0.001 : lab) + 0.001}><Slab p={[0, 0, 0]} s={[1.5, 0.5]} text="REAL" bg="#2fa86a" fg="#fff" size={44} /></group>
    <group position={[1.25, 3.5, -1.8]} scale={A * (q > 0 ? 0.001 : lab) + 0.001}><Slab p={[0, 0, 0]} s={[1.5, 0.5]} text="FAKE" bg="#e5233a" fg="#fff" size={44} /></group>
    <group position={[0, 3.5, -1.6]} scale={q + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.6]} text="WHICH IS FAKE?" bg="#ffd23a" fg="#1b1b2a" size={44} /></group>
    {[-1.55, 1.55].map((x, i) => <Person key={i} p={[x, 0, -1.0]} h={3.0} look={expertL(i)} f={f + i * 5} pose={{ mood: q > 0 ? "worry" : "deadpan", lookX: x < 0 ? 0.8 : -0.8, flip: x > 0, arms: who > 0 ? "head" : "chest", armK: who > 0 ? seg(t, 4.3, 4.6) : 1, nerv: q > 0 ? 0.6 : 0, sweat: q > 0 ? 1 : 0, tilt: 0.04 * Math.sin(f * 0.1) }} />)}
    <group position={[0.0, 2.5, -0.9]} rotation={[0, 0, Math.sin(f * 0.07) * 0.25]}><Mag p={[Math.sin(f * 0.05) * 1.4, 0, 0]} s={0.9} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S2 5.6 – 9.34 "And the forgers were prisoners. It's 1942." */
export const S2 = ({ t, f }: Ctx) => {
  const pr = pop(t, 6.73), cal = seg(t, 7.77, 8.06, E.out(E.back(3))), hide = t > 7.7 ? 0 : 1;
  return (<>
    <Cam t={t} keys={kk(5.5, 9.4, [0.4, 2.4, 7.0], [0.2, 1.9, -2.6], [0.0, 2.4, 5.4], [0.0, 1.9, -2.6], 54, 46)} />
    <Lights warm="#bcd8ff" />
    <Floor kind="tile" a="#3a4a5a" b="#334352" unit={1.2} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="brick" a="#4a5a6a" b="#425262" base="#1a242e" />
    <SideWall x={-7} kind="brick" a="#4a5a6a" b="#425262" /><SideWall x={7} kind="brick" a="#4a5a6a" b="#425262" />
    <Bars p={[-3.2, 3.2, -6.7]} w={2.8} h={3.6} slide={1} /><Bars p={[3.4, 3.2, -6.7]} w={2.8} h={3.6} slide={1} />
    <Ball p={[0, 5.6, -6.8]} r={0.7} color="#fff6c8" ink={0} /><Glow p={[0, 5.6, -6.5]} r={4} color="rgba(200,220,255,1)" o={0.4} />
    <Table p={[1.9, 0, -2.6]} w={2.2} d={1.2} h={1.5} top="#6a5a4a" leg="#3a2a1a" />
    <Note p={[1.9, 1.62, -2.6]} rot={[-Math.PI / 2, 0, 0.2]} w={1.0} h={0.55} />
    <Person p={[-0.9, 0, -2.2]} h={3.6} look={prisL(0)} f={f} pose={{ mood: "worry", lookX: 0.8, armR: [0.34 + 0.02 * Math.sin(f * 0.8), 0.5], armRK: 1, hunch: 0.3, nerv: 0.4 }} />
    <group position={[0.0, 4.5, -1.6]} scale={pr * hide + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.6]} text="PRISONERS" bg="#1b1b2a" fg="#ffd23a" size={50} /></group>
    <group position={[0.2, 4.35, -1.6]} scale={cal * 0.85 + 0.001}><CanvasPlane p={[0, 0, 0]} s={[2.4, 1.5]} px={[480, 300]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#1b1b2a"; c.fillRect(0, 0, W, 78); c.fillStyle = "#ffd23a"; c.font = "900 54px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GERMANY", W / 2, 42); c.fillStyle = INK; c.font = "900 150px Inter, Arial"; c.fillText("1942", W / 2, 190); }} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(200,225,255,.9)" />
  </>);
};

/* S3 9.34 – 13.82 "Nazi Germany is losing the economic war, so it comes up with a plan:" */
export const S3 = ({ t, f }: Ctx) => {
  const nz = pop(t, 9.73), ch = seg(t, 10.37, 11.9, io), bulb = pop(t, 13.17);
  return (<>
    <Cam t={t} keys={kk(9.2, 13.9, [0.3, 2.6, 8.6], [0.1, 2.3, -2.4], [0.0, 2.6, 7.2], [0.1, 2.4, -2.4], 56, 50)} />
    <Lights warm="#ffc0b0" />
    <Floor kind="carpet" a="#5a0e18" b="#500c16" unit={1.4} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#7a1620" b="#6e121c" base="#1b1b2a" />
    <SideWall x={-7} kind="plain" a="#7a1620" b="#6e121c" /><SideWall x={7} kind="plain" a="#7a1620" b="#6e121c" />
    <CanvasPlane p={[0.4, 3.8, -4.2]} s={[3.6, 2.4]} px={[360, 240]} frame={INK} draw={(c, W, H) => {
      c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#1b1b2a"; c.fillRect(0, 0, W, 38); c.fillStyle = "#fff"; c.font = "900 22px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ECONOMY", W / 2, 20);
      c.strokeStyle = "#ccc"; c.lineWidth = 2; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(20, 40 + i * 38); c.lineTo(W - 20, 40 + i * 38); c.stroke(); }
      c.strokeStyle = "#e5233a"; c.lineWidth = 8; c.lineJoin = "round"; c.beginPath(); const N = 24; for (let i = 0; i <= Math.floor(N * ch); i++) { const u = i / N, y = 70 + 130 * u + Math.sin(u * 9) * 14 * (1 - u); i ? c.lineTo(30 + u * (W - 60), y) : c.moveTo(30, y); } c.stroke();
    }} />
    <group position={[0.2, 5.8, -1.2]} scale={nz + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.58]} text="NAZI GERMANY" bg="#1b1b2a" fg="#ffd23a" size={44} /></group>
    <Person p={[-1.8, 0, -1.6]} h={3.8} look={officerL} f={f} pose={{ mood: t < 13 ? "angry" : "grin", lookX: 0.5, arms: t < 13 ? "chest" : "point", armK: t < 13 ? 1 : seg(t, 12.9, 13.2), squash: 0.02 * Math.sin(f * 0.3) }} />
    <group position={[-1.8, 4.9, -1.2]} scale={bulb + 0.001}><Bulb p={[0, 0, 0]} s={1.3} on={1} /></group>
    <group position={[2.0, 2.4, -1.4]} scale={bulb + 0.001}><Slab p={[0, 0, 0]} s={[1.6, 0.58]} text="PLAN" bg="#ffd23a" fg="#1b1b2a" size={52} /></group>
    <Lamp p={[5.6, 0, -4]} h={3.4} /><Dust t={t} area={[6, 5, 4]} color="rgba(255,190,180,.8)" />
  </>);
};

/* S4 13.82 – 17.11 "flood Britain with fake money and crash its economy." */
export const S4 = ({ t, f }: Ctx) => {
  const br = pop(t, 14.22), fk = pop(t, 14.76), cr = seg(t, 15.77, 16.5, E.in(E.cubic)), ec = pop(t, 16.39);
  const px = lerp(-4.0, 4.0, seg(t, 13.8, 17.1, io));
  return (<>
    <Cam t={t} keys={kk(13.7, 17.2, [0, 3.0, 9.6], [0, 3.0, -2.2], [0, 3.0, 8.4], [0, 3.0, -2.2], 58, 54)} />
    <Lights warm="#cfe0ff" />
    <Floor kind="plank" a="#3a6a3a" b="#356235" unit={1.4} w={34} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#1a2a5a" b="#162452" base="#0e1638" />
    <SideWall x={-9} kind="plain" a="#1a2a5a" b="#162452" /><SideWall x={9} kind="plain" a="#1a2a5a" b="#162452" />
    <Ball p={[3.6, 7.0, -6.8]} r={0.8} color="#fff6c8" ink={0} />
    <Plane p={[px, 6.2, -2.4]} s={1.1} rot={[0.3, -0.6, 0]} />
    {Array.from({ length: 14 }, (_, i) => { const s0 = 14.2 + i * 0.2, u = seg(t, s0, s0 + 1.6, E.in(E.quad)); if (u <= 0 || u >= 1) return null; return <Note key={i} p={[lerp(-3.4, 3.4, ((i * 5) % 14) / 13) + Math.sin(f * 0.1 + i) * 0.2, lerp(6.0, 0.4, u), -2.0 + (i % 3) * 0.5]} rot={[0.3 * Math.sin(f * 0.1 + i), 0.4 * Math.sin(f * 0.07 + i), 0.5]} w={0.9} h={0.5} />; })}
    <group position={[-2.6, 0, -2.2]}>{[0, 1, 2].map((i) => <Box key={i} p={[i * 0.8, lerp(1.4 - i * 0.2, 0.15, cr) , 0]} s={[0.55, lerp(2.8 - i * 0.4, 0.3, cr) , 0.55]} color={["#2fa86a", "#2f6bd0", "#f2c230"][i]} line={3} />)}</group>
    <group position={[2.6, 0.9, -2.0]}><Box p={[0, 0, 0]} s={[1.6, 1.2, 1.2]} color="#c9a070" line={3} /><Box p={[0, 0.8, 0]} s={[1.8, 0.4, 1.4]} color="#a02a2a" line={3} /></group>
    <group position={[0.2, 7.7, -1.6]} scale={br + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.6]} text="BRITAIN" bg="#2f6bd0" fg="#fff" size={52} /></group>
    <group position={[1.2, 5.0, -1.4]} scale={fk + 0.001}><Slab p={[0, 0, 0]} s={[2.0, 0.55]} text="FAKE MONEY" bg="#e5233a" fg="#fff" size={34} /></group>
    <group position={[-1.7, 4.0, -1.4]} scale={ec + 0.001}><Slab p={[0, 0, 0]} s={[2.0, 0.55]} text="ECONOMY" bg="#1b1b2a" fg="#ff3b3b" size={42} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(200,220,255,.8)" />
  </>);
};

/* S5 17.11 – 19.48 "The job goes to a concentration camp." */
export const S5 = ({ t, f }: Ctx) => {
  const cm = pop(t, 18.09);
  return (<>
    <Cam t={t} keys={kk(17.0, 19.6, [0.4, 2.8, 10.4], [0.2, 2.6, -2.2], [0.1, 2.8, 8.4], [0.2, 2.8, -2.2], 58, 52)} />
    <Lights warm="#b0b8d8" />
    <Floor kind="tile" a="#2a2a30" b="#25252b" unit={1.4} w={34} d={28} />
    <WallDoor z={-7} W={30} kind="plain" a="#20243a" b="#1c2034" base="#0b0d1a" />
    <SideWall x={-9} kind="plain" a="#20243a" b="#1c2034" /><SideWall x={9} kind="plain" a="#20243a" b="#1c2034" />
    <Glow p={[0, 4.5, -5]} r={9} color="rgba(120,140,200,1)" o={0.18} />
    {Array.from({ length: 13 }, (_, i) => <Box key={i} p={[-5.4 + i * 0.9, 1.3, -2.4]} s={[0.12, 2.6, 0.12]} color="#4a4a52" line={2} />)}
    {[0.7, 1.5, 2.3].map((y) => <Box key={y} p={[0, y, -2.4]} s={[10.8, 0.05, 0.05]} color="#6a6a74" line={1} />)}
    <Box p={[-3.6, 3.0, -4.2]} s={[0.2, 6, 0.2]} color="#3a3a42" line={2} /><Box p={[-2.2, 3.0, -4.2]} s={[0.2, 6, 0.2]} color="#3a3a42" line={2} />
    <Box p={[-2.9, 6.4, -4.2]} s={[2.2, 1.0, 1.2]} color="#4a4a52" line={3} /><Box p={[-2.9, 7.1, -4.2]} s={[2.5, 0.3, 1.4]} color="#2a2a30" line={3} />
    <Beacon p={[-2.9, 6.5, -3.4]} t={t} on={1} />
    <Box p={[2.6, 1.5, -2.2]} s={[2.4, 3.0, 0.4]} color="#3a3a42" line={3} /><Box p={[2.6, 2.7, -2.0]} s={[2.4, 0.5, 0.12]} color="#8a8a94" line={1} />
    <group position={[0.4, 5.0, -1.2]} scale={cm + 0.001}><Slab p={[0, 0, 0]} s={[3.6, 0.7]} text="CONCENTRATION CAMP" bg="#1b1b2a" fg="#ff3b3b" size={36} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(180,190,230,.7)" />
  </>);
};

/* S6 19.48 – 26.30 "Around 140 prisoners, printers, engravers and bankers, pulled together in a locked workshop." */
export const S6 = ({ t, f }: Ctx) => {
  const n = Math.round(140 * seg(t, 19.79, 20.9, E.out(E.cubic))), cnt = pop(t, 19.62);
  const r = [pop(t, 21.44), pop(t, 22.18), pop(t, 23.3)], rk = t > 24.8 ? 0 : 1, lk = seg(t, 25.07, 25.33, E.out(E.back(3)));
  return (<>
    <Cam t={t} keys={kk(19.4, 26.4, [0.2, 2.9, 10.2], [0.1, 2.5, -2.4], [0.2, 2.9, 8.2], [0.1, 2.5, -2.4], 58, 52)} impacts={[[25.07, 0.03]]} />
    <Lights warm="#ffd8a0" />
    <Floor kind="plank" a="#6a5a4a" b="#5e5042" unit={1.2} w={32} d={26} />
    <WallDoor z={-7} W={30} kind="brick" a="#8a6a4a" b="#7e603f" base="#3a2a1a" />
    <SideWall x={-9} kind="brick" a="#8a6a4a" b="#7e603f" /><SideWall x={9} kind="brick" a="#8a6a4a" b="#7e603f" />
    <Press p={[-4.6, 0, -4.8]} s={1.3} k={f * 0.3} /><Press p={[4.6, 0, -4.8]} s={1.3} k={f * 0.3 + 1} />
    <Table p={[0, 0, -2.6]} w={7.2} d={1.4} h={1.5} top="#7a5a3a" leg="#3a2a1a" />
    {[0, 1, 2, 3, 4].map((i) => <Note key={i} p={[-2.8 + i * 1.4, 1.58, -2.6]} rot={[-Math.PI / 2, 0, 0.1 * i]} w={0.9} h={0.5} />)}
    {[-2.7, -0.9, 0.9, 2.7].map((x, i) => <Person key={i} p={[x, 0, -3.6]} h={3.4} look={prisL(i + 1)} f={f + i * 7} pose={{ mood: "deadpan", lookX: 0, armR: [0.3 + 0.03 * Math.sin(f * 0.6 + i), 0.5], armRK: 1, armL: [-0.2, 0.46], armLK: 1, hunch: 0.25 }} />)}
    <group position={[0, 6.3, -1.4]} scale={cnt + 0.001}><CanvasPlane p={[0, 0, 0]} s={[3.6, 0.9]} px={[432, 108]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#1b1b2a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 50px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(`${n} PRISONERS`, W / 2, H / 2 + 4); }} /></group>
    {["PRINTERS", "ENGRAVERS", "BANKERS"].map((s, i) => <group key={s} position={[-1.85 + i * 1.85, 5.3, -1.2]} scale={r[i] * rk + 0.001}><Slab p={[0, 0, 0]} s={[1.75, 0.5]} text={s} bg={["#2f6bd0", "#2fa86a", "#e08a2a"][i]} fg="#fff" size={30} /></group>)}
    <group position={[0, 4.3, -1.0]} scale={lk + 0.001}><Slab p={[0, 0, 0]} s={[2.8, 0.8]} text="LOCKED" bg="#e5233a" fg="#fff" size={72} rot={[0, 0, -0.05]} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,220,170,.8)" />
  </>);
};

/* S7 26.30 – 29.53 "Their orders: copy the British pound, perfectly." */
export const S7 = ({ t, f }: Ctx) => {
  const od = pop(t, 26.45), cp = seg(t, 27.17, 27.6, E.out(E.back(3))), ok = seg(t, 28.68, 28.9, E.out(E.cubic)), sl = pop(t, 27.3);
  return (<>
    <Cam t={t} keys={kk(26.2, 29.6, [0, 2.7, 9.4], [0, 2.5, -2], [0, 2.7, 7.8], [0, 2.7, -2], 56, 50)} />
    <Lights warm="#ffe0b0" />
    <Floor kind="carpet" a="#1b1b2a" b="#161624" unit={1.4} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#2a2a4a" b="#242442" base="#d8b24a" />
    <SideWall x={-7} kind="plain" a="#2a2a4a" b="#242442" /><SideWall x={7} kind="plain" a="#2a2a4a" b="#242442" />
    <Glow p={[0, 4.4, -3]} r={6} color="rgba(255,235,170,1)" o={0.16} />
    <Note p={[-1.35, 4.6, -2.0]} w={2.2} h={1.2} rot={[0, 0.1, 0.02]} />
    <group position={[1.35, 4.6, -2.0]} scale={cp + 0.001}><Note p={[0, 0, 0]} w={2.2} h={1.2} rot={[0, -0.1, -0.02]} stamp="PERFECT" stampK={ok} stampColor="#1f9a4a" glow={ok} /></group>
    <group position={[0.1, 6.4, -1.2]} scale={od + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.6]} text="ORDERS" bg="#e5233a" fg="#fff" size={52} /></group>
    <group position={[0.1, 3.3, -1.2]} scale={sl + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.6]} text="COPY THE POUND" bg="#ffd23a" fg="#1b1b2a" size={44} /></group>
    <Person p={[-2.1, 0, -1.2]} h={3.5} look={officerL} f={f} pose={{ mood: "angry", lookX: 0.7, arms: "point", armK: seg(t, 26.4, 26.7), squash: 0.02 * Math.sin(f * 0.3) }} />
    <Person p={[2.1, 0, -1.2]} h={3.2} look={prisL(2)} f={f + 6} pose={{ mood: ok > 0.5 ? "smile" : "worry", lookX: -0.7, flip: true, nerv: 0.4, hunch: 0.2, arms: "hold", armK: 0.6 }} />
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S8 29.53 – 32.63 "If they fail, they die. So they succeed." */
export const S8 = ({ t, f }: Ctx) => {
  const fl = pop(t, 29.79) * (t > 31.2 ? 0 : 1), sc = pop(t, 31.88), die = t > 30.4 && t < 31.2 ? 1 : 0;
  return (<>
    <Cam t={t} keys={kk(29.4, 32.7, [0, 2.6, 9.0], [0, 2.4, -2], [0, 2.6, 7.2], [0, 2.5, -2], 56, 48)} impacts={[[30.61, 0.04]]} />
    <Lights warm={t < 31.2 ? "#ffa090" : "#fff0c8"} />
    <Floor kind="tile" a="#2a0f14" b="#240c10" unit={1.4} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#6a1220" b="#601020" base="#1a0508" />
    <SideWall x={-7} kind="plain" a="#6a1220" b="#601020" /><SideWall x={7} kind="plain" a="#6a1220" b="#601020" />
    <Glow p={[-1.0, 2.8, -1]} r={3} color={t < 31.2 ? "rgba(255,40,50,1)" : "rgba(80,255,140,1)"} o={0.32} />
    <Person p={[-1.2, 0, -1.4]} h={3.6} look={prisL(3)} f={f} pose={{ mood: t < 31.2 ? "shock" : "grin", nerv: t < 31.2 ? 0.9 : 0, sweat: t < 31.2 ? 1 : 0, lookX: 0.6, arms: t < 31.2 ? "head" : "up", armK: seg(t, 29.8, 30.1) * (t < 31.2 ? 1 : seg(t, 31.8, 32.1)), hunch: t < 31.2 ? 0.35 : 0 }} />
    <Person p={[2.0, 0, -1.6]} h={3.8} look={officerL} f={f + 4} pose={{ mood: "angry", lookX: -0.7, flip: true, arms: "point", armK: seg(t, 29.9, 30.3) }} />
    <group position={[0.4, 5.6, -1.2]} scale={fl + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.9]} text="FAIL = DIE" bg="#1b1b2a" fg="#ff3b3b" size={72} rot={[0, 0, -0.04]} /></group>
    <group position={[0.4, 5.6, -1.2]} scale={sc + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.9]} text="SUCCEED" bg="#1f9a4a" fg="#fff" size={72} rot={[0, 0, 0.04]} /></group>
    {die ? <Glow p={[0, 3, 0]} r={9} color="rgba(255,0,0,1)" o={0.12} /> : null}
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,190,180,.8)" />
  </>);
};

/* S9 32.63 – 36.62 "The paper. The ink. The watermark. Even the serial numbers." */
export const S9 = ({ t, f }: Ctx) => {
  const hl = t < 33.4 ? 1 : t < 34.11 ? 2 : t < 35.07 ? 3 : 4, ts = [32.63, 33.4, 34.11, 35.07][hl - 1], lp = pop(t, ts);
  const txt = ["THE PAPER", "THE INK", "THE WATERMARK", "SERIAL NUMBERS"][hl - 1];
  return (<>
    <Cam t={t} keys={kk(32.5, 36.7, [0, 3.6, 8.4], [0, 3.8, -2], [0, 3.8, 6.8], [0, 3.8, -2], 54, 46)} />
    <Lights warm="#fff0c8" />
    <Floor kind="carpet" a="#12402a" b="#0e3624" unit={1.4} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#1f6a46" b="#1a5e3e" base="#d8b24a" />
    <SideWall x={-7} kind="plain" a="#1f6a46" b="#1a5e3e" /><SideWall x={7} kind="plain" a="#1f6a46" b="#1a5e3e" />
    <Glow p={[0, 4.4, -3]} r={6} color="rgba(255,240,180,1)" o={0.2} />
    <Note p={[0, 5.0, -1.6]} w={3.4} h={1.86} hl={hl} glow={0.5} />
    <group position={[0, 3.55, -1.2]} scale={lp + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.75]} text={txt} bg="#ffd23a" fg="#1b1b2a" size={50} /></group>
    <Mag p={[1.4 + Math.sin(f * 0.07) * 0.5, 5.9, -0.6]} s={0.9} />
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};
