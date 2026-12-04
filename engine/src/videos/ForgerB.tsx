// FORGER Short — part B: scenes 7-11 (the confession, the live forgery, the verdict, the end, the twist)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Look } from "../style/puppet";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, WindowCity, Lamp, Rug, Dust } from "../style/props";
import { Cam, Key, FaceGroup, hand, Stars, SpotCone, Curtain } from "../style/extra";
import { Table } from "../style/extra2";
import { Painting, Easel, Gavel, Slab, Candle } from "../style/extra7";
import { Ctx, crowd } from "./LustigShared";
import { painterL, officerL, guardL } from "./ForgerA";

const E = Easing, io = E.inOut(E.sin);
const judgeL: Look = { skin: "#f1d0b0", body: "#111118", outfit: "blazer", shirt: "#ffffff", hair: "grey", hairColor: "#e8e8f0", glasses: true, shoe: "#0b0d1a" };

/* ============ S7 23.35 – 29.0  "So he made a shocking confession: I didn't sell a national treasure. I forged it." (courtroom) ============ */
const K7: Key[] = [
  { t: 23.3, pos: [-0.8, 2.4, 6.8], look: [0.2, 1.9, -3], fov: 52 },
  { t: 25.8, pos: [0.0, 2.4, 5.2], look: [0.2, 2.0, -3], fov: 44 },
  { t: 28.3, pos: [0.6, 3.0, 9.6], look: [0.2, 2.2, -3], fov: 58 },
];
export const Court: React.FC<{ t: number; f: number; gasp?: number }> = ({ t, f, gasp = 0 }) => (<>
  <Lights warm="#fff0d0" />
  <Floor kind="plank" a="#6a3a1c" b="#5e3218" unit={1.3} w={30} d={26} />
  <WallDoor z={-7.4} W={30} kind="wood" a="#2a6a4a" b="#26603f" base="#1a1008" />
  <SideWall x={-9} kind="wood" a="#2a6a4a" b="#26603f" /><SideWall x={9} kind="wood" a="#2a6a4a" b="#26603f" />
  <Box p={[0, 1.6, -6.0]} s={[6.4, 3.2, 1.6]} color="#4a2a14" line={4} /><Box p={[0, 3.3, -6.0]} s={[6.8, 0.2, 1.8]} color="#6a3a1a" line={3} />
  <Person p={[0, 1.6, -6.9]} sy={1.6} h={3.4} look={judgeL} f={f} shadow={false} pose={{ mood: gasp > 0.3 ? "shock" : "deadpan", lookX: 0, hunch: 0, squash: gasp > 0.3 ? 0.06 : 0 }} />
  <Gavel p={[-1.6, 3.45, -5.2]} hit={0} s={0.9} />
  <Frame p={[0, 6.0, -7.3]} s={[1.6, 1.2]} art={4} /><Lamp p={[-5, 0, -6.4]} h={3.2} /><Plant p={[5.6, 0, -6]} s={1.4} />
  {[[-5.4, -3.0], [-3.6, -3.4], [-5.8, -1.4], [5.4, -3.0], [3.6, -3.4], [5.8, -1.4]].map(([x, z], i) => <Person key={i} p={[x, 0, z]} h={3.3} look={crowd[(i + 2) % 8]} f={f + i * 5} pose={{ mood: gasp > 0.3 ? "shock" : "deadpan", lookX: x > 0 ? -0.9 : 0.9, flip: x > 0, arms: gasp > 0.3 ? "head" : undefined, armK: gasp, air: 0, squash: gasp > 0.3 && gasp < 1 ? 0.08 : 0, nerv: 0 }} />)}
  <Dust t={t} area={[7, 5, 4]} />
</>);
export const S7 = ({ t, f }: Ctx) => {
  const gasp = seg(t, 28.17, 28.5, E.out(E.back(2))), big = seg(t, 27.52, 27.8, E.out(E.back(3.5)));
  const text = "I DIDN'T SELL A NATIONAL TREASURE.", n = Math.floor(seg(t, 25.69, 27.2, E.linear) * text.length);
  return (<>
    <Cam t={t} keys={K7} fovKick={[27.52]} />
    <Court t={t} f={f} gasp={gasp} />
    <Person p={[0, 0, -2.0]} h={3.8} look={painterL} f={f} pose={{ mood: t < 25.6 ? "gulp" : t < 27.5 ? "worry" : "grin", nerv: 0.6, sweat: 1, lookX: 0, arms: t > 25.7 ? "chest" : undefined, armK: seg(t, 25.7, 26.0), tilt: -0.05 * big, squash: big > 0 && big < 1 ? 0.06 : 0 }} />
    <CanvasPlane p={[0.2, 5.5, -1.2]} s={[3.8, 1.2]} px={[760, 240]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; const a = text.slice(0, n), words = a.split(" "); const half = Math.ceil(text.split(" ").length / 2); c.fillText(words.slice(0, half).join(" "), W / 2, H * 0.34); c.fillText(words.slice(half).join(" "), W / 2, H * 0.72); }} />
    {t < 26.6 ? null : null}
    <group position={[0.2, 3.6, -0.6]} scale={big + 0.001}><Slab p={[0, 0, 0]} s={[2.4, 0.8]} text="I FORGED IT." bg="#e5233a" fg="#fff" size={58} rot={[0, 0, -0.06]} /></group>
    {gasp > 0.3 ? [[-5.4, 4.6], [-3.6, 4.8], [-5.8, 4.4], [5.4, 4.6], [3.6, 4.8], [5.8, 4.4]].map(([x, y], i) => <group key={i} position={[x, y, -2.4]} scale={gasp}><Slab p={[0, 0, 0]} s={[0.6, 0.6]} text="!" bg="#ffd23a" fg="#1b1b2a" size={70} /></group>) : null}
    {void [Calendar, Stars, SpotCone, Curtain, Shelf, Rug, WindowCity, Surface, Cyl, Ball, Easel, hand, FaceGroup, lerp, clamp, io]}
  </>);
};

/* ============ S8 29.0 – 34.7  "Nobody believed him. So, under guard, he picked up a brush and painted another Vermeer while they watched." ============ */
const K8: Key[] = [
  { t: 28.9, pos: [-3.8, 2.4, 6.6], look: [0.2, 2.0, -2.6], fov: 54 },
  { t: 31.6, pos: [0.2, 2.4, 6.8], look: [0.2, 2.1, -2.6], fov: 50 },
  { t: 34.8, pos: [3.8, 2.4, 6.0], look: [0.0, 2.1, -2.6], fov: 48 },
];
export const S8 = ({ t, f }: Ctx) => {
  const prog = seg(t, 31.89, 33.7, E.linear), tag = seg(t, 30.72, 31.0, E.out(E.back(3))), shock = seg(t, 33.7, 34.0, E.out(E.back(2))), stroke = Math.sin(f * 0.9);
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffd890" />
    <Floor kind="tile" a="#2a4a3a" b="#254234" unit={1.2} w={26} d={22} />
    <WallDoor z={-7} W={26} kind="brick" a="#3a6a52" b="#34604a" base="#10281c" />
    <SideWall x={-7} kind="brick" a="#3a6a52" b="#34604a" /><SideWall x={7} kind="brick" a="#3a6a52" b="#34604a" />
    <Candle p={[-4.6, 1.6, -5]} f={f} /><Candle p={[4.6, 1.6, -5]} f={f + 3} /><Box p={[-4.6, 0.8, -5]} s={[1.0, 1.6, 1.0]} color="#5a3a1a" line={2} /><Box p={[4.6, 0.8, -5]} s={[1.0, 1.6, 1.0]} color="#5a3a1a" line={2} />
    <Glow p={[0, 5, -3]} r={7} color="rgba(255,190,90,1)" o={0.2} />
    <Easel p={[0.9, 0, -3.0]} h={3.8} />
    <Painting p={[0.9, 3.0, -2.6]} w={1.5} h={1.9} progress={prog} plaque={t > 33.28 ? "VERMEER" : undefined} glow={shock * 0.5} />
    <Person p={[-1.4, 0, -1.6]} h={3.6} look={painterL} f={f} pose={{ mood: "deadpan", lookX: 0.8, armR: [0.42, 0.62 + 0.03 * stroke], armRK: seg(t, 31.3, 31.9), armL: [-0.24, 0.36], armLK: 1, hunch: 0.15, nerv: 0.2 }} />
    {[[-3.8, 0], [3.8, 1]].map(([x, i]) => <Person key={i} p={[x as number, 0, -1.0]} h={3.6} look={guardL(i as number)} f={f + (i as number) * 6} pose={{ mood: shock > 0.3 ? "shock" : "deadpan", lookX: (x as number) > 0 ? -0.8 : 0.8, flip: (x as number) > 0, arms: shock > 0.3 ? "head" : "chest", armK: shock > 0.3 ? shock : 0.9, squash: shock > 0.3 && shock < 1 ? 0.08 : 0 }} />)}
    <group position={[-0.2, 5.8, -1.2]} scale={tag + 0.001}><Slab p={[0, 0, 0]} s={[2.8, 0.6]} text="UNDER GUARD" bg="#1b1b2a" fg="#ffd23a" size={48} /></group>
    {prog > 0 && prog < 1 ? Array.from({ length: 5 }, (_, i) => <Ball key={i} p={[0.4 + Math.sin(f * 0.7 + i) * 0.6, 3.9 - prog * 1.8 + (i % 2) * 0.1, -2.3]} r={0.05} color={["#2f5fb8", "#f2c230", "#a8281c", "#f6edc8", "#2a8a5a"][i]} ink={0} />) : null}
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,225,170,.9)" />
  </>);
};

/* ============ S9 34.7 – 39.1  "It worked. The treason charge became forgery, and he got one year in prison." (the verdict document) ============ */
const K9: Key[] = [
  { t: 34.6, pos: [0, 5.6, 6.6], look: [0, 1.7, -2.6], fov: 54 },
  { t: 39.2, pos: [0.4, 4.6, 5.2], look: [0.2, 1.8, -2.6], fov: 48 },
];
export const S9 = ({ t, f }: Ctx) => {
  const strike = seg(t, 35.59, 36.4, E.linear), forg = seg(t, 36.7, 37.3, E.linear), year = seg(t, 37.86, 38.05, E.out(E.cubic)), hit = t > 36.2 && t < 36.5 ? Math.sin(clamp((t - 36.2) / 0.3) * Math.PI) : 0;
  return (<>
    <Cam t={t} keys={K9} impacts={[[36.39, 0.04], [37.86, 0.03]]} />
    <Lights warm="#ffd8c0" />
    <Floor kind="carpet" a="#5a0e28" b="#500c24" unit={1.4} w={26} d={22} />
    <WallDoor z={-7} W={26} kind="plain" a="#7a1632" b="#6e122c" base="#d8b24a" />
    <Table p={[0, 0, -2.6]} w={6.4} d={3.6} h={1.9} top="#6a3a1a" leg="#3a2210" />
    <CanvasPlane p={[-0.4, 1.99, -2.6]} rot={[-Math.PI / 2, 0, 0.04]} s={[3.4, 4.2]} px={[340, 420]} frame={INK} draw={(c, W, H) => {
      c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#1a3a8a"; c.fillRect(0, 0, W, 54); c.fillStyle = "#fff"; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("VERDICT", W / 2, 30);
      c.fillStyle = INK; c.font = "800 26px Inter, Arial"; c.fillText("CHARGE:", W / 2, 100); c.font = "900 56px Inter, Arial"; c.fillStyle = "#c0161e"; c.fillText("TREASON", W / 2, 170);
      if (strike > 0) { c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(30, 170); c.lineTo(30 + (W - 60) * strike, 170); c.stroke(); }
      if (forg > 0) { c.save(); c.beginPath(); c.rect(0, 0, W * forg, H); c.clip(); c.fillStyle = "#1f9a4a"; c.font = "900 54px Inter, Arial"; c.fillText("FORGERY", W / 2, 250); c.restore(); }
      if (year > 0) { c.save(); c.translate(W / 2, 350); c.rotate(-0.18); const q = 1.7 - 0.7 * year; c.scale(q, q); c.globalAlpha = year; c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.strokeRect(-120, -36, 240, 72); c.fillStyle = "#e5233a"; c.font = "900 48px Inter, Arial"; c.fillText("1 YEAR", 0, 4); c.restore(); }
    }} />
    <Gavel p={[2.8, 1.99, -2.4]} hit={hit} s={1.2} />
    <Person p={[0, 0.5, -5.2]} h={3.8} look={judgeL} f={f} shadow={false} pose={{ mood: t < 36.4 ? "deadpan" : "smile", lookX: 0, armR: [0.34, 0.5 + 0.3 * hit], armRK: 1, squash: 0.02 }} />
    <Person p={[-3.8, 0, -1.4]} h={3.4} look={painterL} f={f + 5} pose={{ mood: t < 35.5 ? "gulp" : t < 36.7 ? "worry" : "grin", lookX: 0.8, nerv: t < 36.5 ? 0.6 : 0, sweat: t < 36.5 ? 1 : 0, arms: "hold", armK: 0.6, hunch: 0.2 * (t < 36.5 ? 1 : 0) }} />
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,225,190,.9)" />{void [Cyl, Ball, Shaft, Surface, Stars, Calendar]}
  </>);
};

/* ============ S10 39.1 – 41.7  "He never served it. Weeks later, he died." (the empty studio, the candle goes out) ============ */
const K10: Key[] = [
  { t: 39.0, pos: [1.6, 2.4, 7.6], look: [0.2, 1.9, -2.6], fov: 54 },
  { t: 41.8, pos: [0.6, 2.5, 6.0], look: [0.0, 2.0, -2.6], fov: 46 },
];
export const S10 = ({ t, f }: Ctx) => {
  const wk = seg(t, 40.3, 41.0, E.linear), out = seg(t, 41.23, 41.45), day = ["1", "8", "15", "22", "29"][Math.min(4, Math.floor(wk * 5))];
  return (<>
    <Cam t={t} keys={K10} />
    <Lights warm="#d8c8ff" />
    <Stars p={[0, 22, -30]} s={[100, 50]} t={t} top="#1a1450" bottom="#7a5aa8" n={60} />
    <Floor kind="plank" a="#5a4a7a" b="#52426e" unit={1.2} w={26} d={22} />
    <WallDoor z={-7} W={26} kind="brick" a="#6a5a9a" b="#625290" base="#2a1a4a" />
    <SideWall x={-8} kind="brick" a="#6a5a9a" b="#625290" /><SideWall x={8} kind="brick" a="#6a5a9a" b="#625290" />
    <Ball p={[-4.2, 5.2, -6.8]} r={1.0} color="#fff6c8" ink={0} /><Glow p={[-4.2, 5.2, -6.5]} r={5} color="rgba(210,200,255,1)" o={0.4} />
    <Easel p={[0.8, 0, -3.0]} h={3.8} />
    <Painting p={[0.8, 3.0, -2.6]} w={1.5} h={1.9} />
    <Cyl p={[0.8, 4.9, -2.4]} rt={0.4} h={0.2} color="#7a1632" line={3} /><Cyl p={[0.8, 5.05, -2.4]} rt={0.2} h={0.12} color="#7a1632" line={2} />
    <Calendar p={[-3.2, 4.4, -6.7]} month="WEEKS" day={day} s={1.8} />
    <Table p={[3.4, 0, -3.4]} w={2.0} d={1.2} h={1.7} top="#4a3a2a" leg="#2a2018" />
    <Candle p={[3.4, 1.74, -3.4]} f={f} flame={1 - out} />
    {out > 0 ? Array.from({ length: 5 }, (_, i) => { const u = clamp((t - 41.23) / 0.9 + i * 0.12); return <Ball key={i} p={[3.4 + Math.sin(i * 2 + u * 4) * 0.12, 2.5 + u * 1.2, -3.4]} r={0.08 + u * 0.14} color="#d8d0e8" ink={0.01} s={[1, 0.8, 0.6]} />; }) : null}
    <Box p={[-2.4, 0.6, -2.6]} s={[0.9, 1.2, 0.9]} color="#6a4a2a" line={3} /><Box p={[-2.4, 1.5, -2.9]} s={[0.9, 0.9, 0.2]} color="#6a4a2a" line={3} />
    <Dust t={t} area={[5, 5, 3]} color="rgba(230,215,255,.9)" />{void [Gavel, hand, FaceGroup, Person, lerp, io, E, Lamp, Plant, Shelf, WindowCity, Curtain, SpotCone, Rug, Frame, Surface, Shaft, officerL]}
  </>);
};

/* ============ S11 41.7 – 46.2  "The man who fooled the Nazis was saved by proving he was a fraud." (after hours: the plaque flips) ============ */
const K11: Key[] = [
  { t: 41.6, pos: [-2.4, 2.6, 9.0], look: [0, 2.4, -2.6], fov: 56 },
  { t: 44.4, pos: [0.0, 2.6, 7.6], look: [0.2, 2.5, -2.6], fov: 50 },
  { t: 46.3, pos: [0.4, 2.6, 6.8], look: [0.2, 2.5, -2.6], fov: 48 },
];
export const S11 = ({ t, f }: Ctx) => {
  const flip = seg(t, 44.28, 44.55, E.out(E.back(2))), saved = seg(t, 43.57, 43.85, E.out(E.back(3))), fk = seg(t, 45.2, 45.38, E.out(E.cubic));
  return (<>
    <Cam t={t} keys={K11} fovKick={[44.28, 45.2]} />
    <Lights warm="#c8f0f0" />
    <Floor kind="marble" a="#cfe0e0" b="#c0d4d4" unit={2} w={30} d={26} />
    <WallDoor z={-7} W={30} kind="plain" a="#1f6f8a" b="#1b6580" base="#d8b24a" />
    <SideWall x={-8} kind="plain" a="#1f6f8a" b="#1b6580" /><SideWall x={8} kind="plain" a="#1f6f8a" b="#1b6580" />
    <SpotCone p={[0, 9.6, -2]} h={9.2} r={3.2} color="#fff6d8" o={0.2} />
    <Painting p={[0, 4.4, -6.7]} w={2.8} h={3.5} fake={fk} plaque={t < 44.28 ? "VERMEER" : "VAN MEEGEREN"} glow={0.25 + flip * 0.25} />
    {[-5.2, 5.2].map((x) => <Painting key={x} p={[x, 4.4, -6.8]} w={1.4} h={1.8} />)}
    <Plant p={[-6.8, 0, -4]} s={1.5} pot="#d8b24a" /><Plant p={[6.8, 0, -4]} s={1.5} pot="#d8b24a" />
    {[-2.8, 2.8].map((x) => <React.Fragment key={x}><Cyl p={[x, 0.55, 0.4]} rt={0.08} h={1.1} color="#d8b24a" line={2} /><Ball p={[x, 1.15, 0.4]} r={0.12} color="#d8b24a" /></React.Fragment>)}
    <Person p={[-1.7, 0, -1.2]} h={3.8} look={officerL} f={f} pose={{ mood: t < 44.2 ? "grin" : "shock", lookX: 0.8, arms: t > 44.3 ? "head" : undefined, armK: seg(t, 44.3, 44.6), squash: t > 44.28 && t < 44.5 ? 0.08 : 0, nerv: 0 }} />
    <Person p={[1.6, 0, -1.2]} h={3.6} look={painterL} f={f + 6} pose={{ mood: "grin", lookX: -0.4, flip: true, arms: "chest", armK: 0.9, squash: 0.03 * Math.sin(f * 0.3) }} />
    <group position={[1.0, 5.4, -1.0]} scale={saved + 0.001}><Slab p={[0, 0, 0]} s={[2.2, 0.6]} text="SAVED" bg="#1f9a4a" fg="#fff" size={56} /></group>
    {flip > 0 && flip < 1 ? <Glow p={[0, 2.2, -6.0]} r={4} color="rgba(255,240,170,1)" o={0.6 * (1 - flip)} /> : null}
    <Dust t={t} area={[6, 5, 4]} color="rgba(230,255,255,.9)" />{void [hand, FaceGroup, Easel, Gavel, Candle, Shelf, Lamp, Rug, Frame, Stars, Curtain, Surface, Shaft, Table, Calendar, WindowCity, lerp, io]}
  </>);
};
