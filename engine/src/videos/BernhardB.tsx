// BERNHARD Short — part B: scenes 10-17 (the bank, the numbers, the lake, the ending)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, INK } from "../style/toon";
import { Person, Lights, seg, lerp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Dust } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Table, CashStack, Envelope, Chandelier } from "../style/extra2";
import { Sea } from "../style/extra4";
import { Slab } from "../style/extra7";
import { Note, Mag, Crate, Plane } from "../style/extra8";
import { Ctx } from "./LustigShared";
import { officerL } from "./ForgerA";
import { prisL, expertL } from "./BernhardA";

const E = Easing, io = E.inOut(E.sin), pop = (t: number, a: number) => seg(t, a, a + 0.26, E.out(E.back(3)));
const kk = (a: number, b: number, p0: V3, l0: V3, p1: V3, l1: V3, f0 = 56, f1 = 50): Key[] => [{ t: a, pos: p0, look: l0, fov: f0 }, { t: b, pos: p1, look: l1, fov: f1 }];
const spyL = { skin: "#f1d0b0", body: "#5a5a4a", outfit: "suit" as const, tie: "#1b1b1b", hair: "short" as const, hairColor: "#2a2a2a", hat: "#3a3a30", glasses: true, shoe: "#111" };
const banker = (i: number) => ({ ...expertL(i), body: "#2a3a5a" });

/* S10 36.62 – 40.81 "The Bank of England later admitted the notes were almost impossible to spot." */
export const S10 = ({ t, f }: Ctx) => {
  const bk = pop(t, 37.11), im = pop(t, 39.34);
  return (<>
    <Cam t={t} keys={kk(36.5, 40.9, [0.2, 2.7, 9.2], [0.1, 2.4, -2.4], [0.0, 2.7, 7.4], [0.1, 2.6, -2.4], 56, 48)} />
    <Lights warm="#fff0d0" />
    <Floor kind="marble" a="#e8e0d0" b="#d8d0bc" unit={2} w={34} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#b8a888" b="#ac9c7c" base="#6a5a3a" />
    <SideWall x={-8} kind="plain" a="#b8a888" b="#ac9c7c" /><SideWall x={8} kind="plain" a="#b8a888" b="#ac9c7c" />
    {[-5.4, -3.2, 3.2, 5.4].map((x) => <Cyl key={x} p={[x, 3.6, -5.6]} rt={0.5} h={7.2} color="#efe6d0" line={3} />)}
    <Table p={[0, 0, -3.0]} w={4.2} d={1.4} h={1.6} top="#5a3a1a" leg="#3a2210" />
    <Note p={[0, 1.7, -3.0]} rot={[-Math.PI / 2 + 0.5, 0, 0]} w={1.8} h={1.0} />
    <Mag p={[-0.4 + Math.sin(f * 0.06) * 0.7, 2.7, -2.3]} s={1.0} />
    {[-1.7, 1.7].map((x, i) => <Person key={i} p={[x, 0, -1.2]} h={3.2} look={banker(i)} f={f + i * 6} pose={{ mood: t > 38.9 ? "shock" : "worry", lookX: x < 0 ? 0.8 : -0.8, flip: x > 0, arms: t > 38.9 ? "shrug" : "chest", armK: t > 38.9 ? seg(t, 38.9, 39.3) : 1, nerv: 0.5, sweat: t > 38.9 ? 1 : 0 }} />)}
    <group position={[0, 5.8, -1.2]} scale={bk + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.65]} text="BANK OF ENGLAND" bg="#1a3a8a" fg="#fff" size={40} /></group>
    <group position={[0, 4.5, -1.0]} scale={im + 0.001}><Slab p={[0, 0, 0]} s={[3.6, 1.0]} text="IMPOSSIBLE|TO SPOT" bg="#e5233a" fg="#fff" size={54} rot={[0, 0, -0.04]} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S11 40.81 – 46.87 "In total, they printed about nine million notes, worth over a hundred and thirty million pounds." */
export const S11 = ({ t, f }: Ctx) => {
  const a = Math.round(9e6 * seg(t, 42.35, 43.6, E.out(E.cubic))), b = Math.round(130e6 * seg(t, 44.24, 46.2, E.out(E.cubic))), ca = pop(t, 41.95), cb = pop(t, 44.0);
  const g = seg(t, 41.0, 46.0, E.linear);
  return (<>
    <Cam t={t} keys={kk(40.7, 46.95, [0, 3.4, 9.6], [0, 2.9, -2.4], [0, 3.4, 8.0], [0, 3.1, -2.4], 58, 52)} />
    <Lights warm="#fff0c0" />
    <Floor kind="carpet" a="#0e3624" b="#0a2e1e" unit={1.4} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#165a3a" b="#125034" base="#d8b24a" />
    <SideWall x={-7} kind="plain" a="#165a3a" b="#125034" /><SideWall x={7} kind="plain" a="#165a3a" b="#125034" />
    <Glow p={[0, 4, -3]} r={8} color="rgba(255,235,120,1)" o={0.2} />
    <Table p={[0, 0, -2.4]} w={6.4} d={1.6} h={1.5} top="#5a3a1a" leg="#3a2210" />{[-1.9, -0.95, 0, 0.95, 1.9].map((x, i) => <CashStack key={i} p={[x, 1.6, -2.4 + (i % 2) * 0.3]} s={1.1} n={Math.max(1, Math.round(1 + g * (4 + (i % 3))))} />)}
    <group position={[0, 6.8, -1.2]} scale={ca + 0.001}><CanvasPlane p={[0, 0, 0]} s={[3.6, 0.9]} px={[432, 108]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#1b1b2a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 42px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(`${a.toLocaleString("en-US")} NOTES`, W / 2, H / 2 + 4); }} /></group>
    <group position={[0, 5.5, -1.2]} scale={cb + 0.001}><CanvasPlane p={[0, 0, 0]} s={[3.6, 0.9]} px={[432, 108]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 46px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(`£${b.toLocaleString("en-US")}`, W / 2, H / 2 + 4); }} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,240,170,.9)" />
  </>);
};

/* S12 46.87 – 49.68 "But the plan to drop them on Britain never happened." */
export const S12 = ({ t, f }: Ctx) => {
  const pl = pop(t, 47.09), x = lerp(-4.2, 0.2, seg(t, 46.9, 48.6, io)), no = seg(t, 48.67, 48.95, E.out(E.back(3))), nv = pop(t, 48.97);
  return (<>
    <Cam t={t} keys={kk(46.8, 49.8, [0, 3.0, 9.4], [0, 3.0, -2.2], [0, 3.0, 8.2], [0, 3.0, -2.2], 58, 54)} impacts={[[48.67, 0.03]]} />
    <Lights warm="#cfe0ff" />
    <Floor kind="plank" a="#3a6a3a" b="#356235" unit={1.4} w={34} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#1a2a5a" b="#162452" base="#0e1638" />
    <SideWall x={-9} kind="plain" a="#1a2a5a" b="#162452" /><SideWall x={9} kind="plain" a="#1a2a5a" b="#162452" />
    <Plane p={[x, 5.0, -2.4]} s={1.3} rot={[0.3, -0.6, 0]} />
    <group position={[2.4, 0.9, -2.0]}><Box p={[0, 0, 0]} s={[1.6, 1.2, 1.2]} color="#c9a070" line={3} /><Box p={[0, 0.8, 0]} s={[1.8, 0.4, 1.4]} color="#a02a2a" line={3} /></group>
    <group position={[-2.4, 0.9, -2.0]}><Box p={[0, 0, 0]} s={[1.6, 1.2, 1.2]} color="#c9a070" line={3} /><Box p={[0, 0.8, 0]} s={[1.8, 0.4, 1.4]} color="#2f6bd0" line={3} /></group>
    <group position={[x, 5.0, -1.2]} scale={no + 0.001}><Box p={[0, 0, 0]} s={[3.6, 0.35, 0.2]} color="#e5233a" line={3} rot={[0, 0, 0.7]} /><Box p={[0, 0, 0]} s={[3.6, 0.35, 0.2]} color="#e5233a" line={3} rot={[0, 0, -0.7]} /></group>
    <group position={[0, 7.4, -1.4]} scale={pl + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.6]} text="DROP ON BRITAIN" bg="#2f6bd0" fg="#fff" size={40} /></group>
    <group position={[0, 3.5, -1.0]} scale={nv + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.8]} text="NEVER HAPPENED" bg="#1b1b2a" fg="#ff3b3b" size={50} rot={[0, 0, -0.04]} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(200,220,255,.8)" />
  </>);
};

/* S13 49.68 – 54.31 "Instead, the Nazis used the fake cash to pay spies and buy supplies." */
export const S13 = ({ t, f }: Ctx) => {
  const mv = seg(t, 51.3, 52.5, io), sp = pop(t, 52.46), su = pop(t, 53.42), cr = [seg(t, 53.5, 53.8), seg(t, 53.7, 54.0), seg(t, 53.9, 54.2)];
  return (<>
    <Cam t={t} keys={kk(49.6, 54.4, [0, 2.7, 9.6], [0, 2.5, -2.2], [0, 2.7, 8.0], [0, 2.6, -2.2], 58, 52)} />
    <Lights warm="#e0d0b0" />
    <Floor kind="tile" a="#2a2a3a" b="#242434" unit={1.4} w={30} d={24} />
    <WallDoor z={-7} W={28} kind="brick" a="#3a3a4a" b="#343444" base="#1a1a24" />
    <SideWall x={-8} kind="brick" a="#3a3a4a" b="#343444" /><SideWall x={8} kind="brick" a="#3a3a4a" b="#343444" />
    <Glow p={[0, 4, -3]} r={7} color="rgba(255,220,150,1)" o={0.14} />
    <Person p={[1.6, 0, -1.6]} h={3.4} look={officerL} f={f} pose={{ mood: "grin", lookX: -0.7, flip: true, armL: [-0.3, 0.5], armLK: mv < 0.9 ? 1 : 0, arms: mv >= 0.9 ? "chest" : undefined, armK: 1 }} />
    <Person p={[-1.6, 0, -1.6]} h={3.3} look={spyL} f={f + 5} pose={{ mood: "smile", lookX: 0.7, armR: [0.28, 0.5], armRK: 1, tilt: -0.04 }} />
    {mv > 0 && mv < 1 ? <Note p={[lerp(1.8, -1.9, mv), 2.4 + Math.sin(mv * Math.PI) * 0.4, -1.0]} w={0.9} h={0.5} rot={[0, 0, 0.3 * Math.sin(f * 0.3)]} /> : null}
    {mv >= 1 ? <Note p={[-1.9, 2.0, -1.0]} w={0.9} h={0.5} /> : null}
    {[0, 1, 2].map((i) => cr[i] > 0 ? <Crate key={i} p={[4.2 - (i % 2) * 0.1, lerp(5, 0 + Math.floor(i / 2) * 0.8 + (i === 2 ? 0.8 : 0), cr[i]), -2.8 - (i === 1 ? 0.0 : 0)]} s={1.2} label="SUPPLY" /> : null)}
    <group position={[-1.2, 5.6, -1.0]} scale={sp + 0.001}><Slab p={[0, 0, 0]} s={[1.9, 0.6]} text="SPIES" bg="#1b1b2a" fg="#ffd23a" size={52} /></group>
    <group position={[1.3, 5.6, -1.0]} scale={su + 0.001}><Slab p={[0, 0, 0]} s={[2.2, 0.6]} text="SUPPLIES" bg="#2f6bd0" fg="#fff" size={46} /></group>
    <Dust t={t} area={[6, 5, 4]} />{void [Envelope, Chandelier, Table, Ball]}
  </>);
};

/* S14 54.31 – 57.76 "When the war ended, the rest was dumped in an Austrian lake." */
export const S14 = ({ t, f }: Ctx) => {
  const lk = pop(t, 56.66), ws = pop(t, 54.52);
  return (<>
    <Cam t={t} keys={kk(54.2, 57.9, [0, 3.2, 10.0], [0, 2.4, -3.0], [0, 3.0, 8.4], [0, 2.4, -3.0], 58, 52)} />
    <Lights warm="#d8ecff" />
    <Sea y={0.2} t={t} color="#2f7ac0" w={60} d={40} z={-14} />
    <Box p={[0, 4.5, -16]} s={[60, 14, 0.4]} color="#8ac8f0" line={0} />
    {[[-7, 5, -13], [-2, 6.4, -14], [5, 5.6, -13], [9, 4.4, -12]].map(([x, h, z], i) => <group key={i} position={[x as number, 0, z as number]}><mesh position={[0, (h as number) / 2, 0]}><coneGeometry args={[(h as number) * 0.8, h as number, 6]} /><meshToonMaterial color={["#5a7a5a", "#6a8a6a", "#4a6a4a", "#5a7a6a"][i]} /></mesh><mesh position={[0, (h as number) * 0.8, 0]}><coneGeometry args={[(h as number) * 0.25, (h as number) * 0.4, 6]} /><meshToonMaterial color="#f2f6fa" /></mesh></group>)}
    {[0, 1, 2, 3, 4].map((i) => { const s0 = 56.0 + i * 0.22, u = seg(t, s0, s0 + 1.4, E.in(E.quad)); const y = u < 0.35 ? lerp(6.5, 0.4, u / 0.35) : lerp(0.4, -2.5, (u - 0.35) / 0.65); return u > 0 && u < 1 ? <Crate key={i} p={[-2.4 + i * 1.2, y, -1.6 + (i % 2)]} s={1.1} rot={[0.3 * u, 0.5 * u, 0.2]} /> : null; })}
    {[0, 1, 2, 3, 4].map((i) => { const u = seg(t, 56.4 + i * 0.22, 57.4 + i * 0.22); return u > 0 && u < 1 ? <Glow key={i} p={[-2.4 + i * 1.2, 0.3, -1.0 + (i % 2)]} r={0.4 + u * 1.2} color="rgba(255,255,255,1)" o={0.7 * (1 - u)} /> : null; })}
    <group position={[0, 6.3, -1.4]} scale={lk + 0.001}><Slab p={[0, 0, 0]} s={[3.6, 0.7]} text="AUSTRIAN LAKE" bg="#1a3a8a" fg="#fff" size={44} /></group>
    <group position={[0, 6.3, -1.4]} scale={ws * (t > 56.6 ? 0 : 1) + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.6]} text="WAR ENDED" bg="#ffd23a" fg="#1b1b2a" size={42} /></group>
  </>);
};

/* S15 57.76 – 61.11 "And the prisoners? Many survived, because they were useful." */
export const S15 = ({ t, f }: Ctx) => {
  const q = pop(t, 57.94) * (t > 58.95 ? 0 : 1), sv = pop(t, 59.03), us = pop(t, 60.2), up = seg(t, 59.03, 59.4);
  return (<>
    <Cam t={t} keys={kk(57.6, 61.2, [0, 2.7, 9.4], [0, 2.4, -2.2], [0, 2.7, 7.8], [0, 2.6, -2.2], 56, 50)} />
    <Lights warm={t < 59 ? "#bcd0ff" : "#fff0c8"} />
    <Floor kind="plank" a="#4a5a6a" b="#42525f" unit={1.3} w={30} d={24} />
    <WallDoor z={-7} W={28} kind="plain" a={t < 59 ? "#3a4a6a" : "#2a7a5a"} b={t < 59 ? "#344464" : "#246e50"} base="#1a2438" />
    <SideWall x={-8} kind="plain" a={t < 59 ? "#3a4a6a" : "#2a7a5a"} b="#246e50" /><SideWall x={8} kind="plain" a={t < 59 ? "#3a4a6a" : "#2a7a5a"} b="#246e50" />
    <Glow p={[0, 4.4, -3]} r={7} color="rgba(255,240,170,1)" o={0.25 * up} />
    {[-1.95, -0.65, 0.65, 1.95].map((x, i) => <Person key={i} p={[x, 0, -1.4 - (i % 2) * 0.5]} h={3.2} look={prisL(i)} f={f + i * 5} pose={{ mood: t < 59 ? "worry" : "grin", arms: t < 59 ? "chest" : "up", armK: t < 59 ? 1 : up, nerv: t < 59 ? 0.5 : 0, air: up * 0.18 * Math.abs(Math.sin(f * 0.25 + i)), tilt: 0.04 * Math.sin(f * 0.2 + i) }} />)}
    <group position={[0, 6.0, -1.4]} scale={q + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.7]} text="THE PRISONERS?" bg="#1b1b2a" fg="#ffd23a" size={46} /></group>
    <group position={[0, 6.0, -1.4]} scale={sv + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.8]} text="MANY SURVIVED" bg="#1f9a4a" fg="#fff" size={50} /></group>
    <group position={[0, 4.9, -1.4]} scale={us + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.6]} text="THEY WERE USEFUL" bg="#ffd23a" fg="#1b1b2a" size={36} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S16 61.11 – 63.97 "The Bank of England had to withdraw its big notes." */
export const S16 = ({ t, f }: Ctx) => {
  const bk = pop(t, 61.59), wd = seg(t, 62.4, 62.7, E.out(E.cubic)), off = seg(t, 62.9, 63.9, E.in(E.quad));
  return (<>
    <Cam t={t} keys={kk(61.0, 64.1, [0, 2.9, 9.4], [0, 2.9, -2.2], [0, 2.9, 7.8], [0, 3.0, -2.2], 56, 50)} impacts={[[62.4, 0.03]]} />
    <Lights warm="#fff0d0" />
    <Floor kind="marble" a="#e8e0d0" b="#d8d0bc" unit={2} w={34} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#7a8a9a" b="#6e7e8e" base="#3a4a5a" />
    <SideWall x={-8} kind="plain" a="#7a8a9a" b="#6e7e8e" /><SideWall x={8} kind="plain" a="#7a8a9a" b="#6e7e8e" />
    <Cyl p={[0, 4.4, -6.2]} rt={2.6} h={0.5} color="#9aa8b8" line={3} rot={[Math.PI / 2, 0, 0]} /><Cyl p={[0, 4.4, -5.9]} rt={1.0} h={0.3} color="#cfd8e0" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Note p={[lerp(0, 5.2, off), 3.8 + off * 0.6, -1.6]} w={2.8} h={1.54} rot={[0, 0, off * 0.5]} stamp="WITHDRAWN" stampK={wd} stampColor="#e5233a" />
    <group position={[0, 6.9, -1.2]} scale={bk + 0.001}><Slab p={[0, 0, 0]} s={[3.6, 0.65]} text="BANK OF ENGLAND" bg="#1a3a8a" fg="#fff" size={40} /></group>
    <Person p={[-2.8, 0, -1.2]} h={3.5} look={banker(0)} f={f} pose={{ mood: "worry", lookX: 0.7, arms: wd > 0.5 ? "shrug" : "chest", armK: 1, nerv: 0.4 }} />
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S17 63.97 – 67.4 "The perfect fake was real enough to change real money." */
export const S17 = ({ t, f }: Ctx) => {
  const fk = seg(t, 64.63, 64.85, E.out(E.cubic)), rl = seg(t, 65.35, 65.6, E.out(E.cubic)), pf = pop(t, 64.05), end = pop(t, 66.5);
  const stamp = t < 65.35 ? "FAKE" : "REAL", k = t < 65.35 ? fk : rl;
  return (<>
    <Cam t={t} keys={kk(63.9, 67.5, [0, 3.2, 9.0], [0, 3.8, -2], [0, 3.6, 7.4], [0, 3.9, -2], 56, 48)} impacts={[[64.63, 0.04], [65.35, 0.04]]} />
    <Lights warm="#fff0c8" />
    <Floor kind="carpet" a="#12402a" b="#0e3624" unit={1.4} w={28} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#1f6a46" b="#1a5e3e" base="#d8b24a" />
    <SideWall x={-7} kind="plain" a="#1f6a46" b="#1a5e3e" /><SideWall x={7} kind="plain" a="#1f6a46" b="#1a5e3e" />
    <Glow p={[0, 4.4, -3]} r={7} color={t < 65.35 ? "rgba(255,80,80,1)" : "rgba(255,240,150,1)"} o={0.25 + 0.2 * rl} />
    <Note p={[0, 4.4, -1.6]} w={3.4} h={1.86} stamp={stamp} stampK={k} stampColor={t < 65.35 ? "#e5233a" : "#1f9a4a"} glow={rl} />
    <group position={[0, 6.4, -1.2]} scale={pf + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.7]} text="THE PERFECT FAKE" bg="#ffd23a" fg="#1b1b2a" size={44} /></group>
    <group position={[0, 2.5, -1.0]} scale={end + 0.001}><Slab p={[0, 0, 0]} s={[3.6, 0.75]} text="REAL MONEY" bg="#1f9a4a" fg="#fff" size={56} rot={[0, 0, -0.03]} /></group>
    {rl > 0 ? Array.from({ length: 8 }, (_, i) => <Glow key={i} p={[-2.6 + i * 0.75, 3.2 + Math.sin(f * 0.3 + i) * 0.5, -1.0]} r={0.35} color="rgba(255,240,160,1)" o={0.7 * (0.5 + 0.5 * Math.sin(f * 0.5 + i * 2))} />) : null}
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,240,170,.9)" />
  </>);
};
