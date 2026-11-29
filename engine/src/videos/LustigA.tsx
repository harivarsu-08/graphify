// LUSTIG v5 — part A: scenes 1-8 (to "Poisson takes the hint")
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, Calendar, Clock, Door, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, WindowCity, Lamp, Chair, Rug, Dust } from "../style/props";
import { Cam, Key, camAt, FaceGroup, hand, SpotCone, Stars, StreetLamp, Building, Curtain, Lectern, Bench, Bin, Hydrant, Barrier } from "../style/extra";
import { Newspaper, Eiffel, Letter, Bulb, Paddle, Table, Chandelier, Flag, WallHole, Torch, ProtestSign, Envelope } from "../style/extra2";
import { Ctx, WALK, lustig, lustigHat, poisson, crowd, Bunting, Awning, RoundTable, Cup, Tree, Cloud, Poster, toWorld } from "./LustigShared";

const E = Easing;
const io = E.inOut(E.sin);

/* ============ S1 0 – 2.95  "Victor Lustig folds the newspaper and smiles." (Paris café, morning, warm) ============ */
const K1: Key[] = [
  { t: 0, pos: [-1.8, 2.2, 10.4], look: [1.0, 1.7, 0], fov: 58 },
  { t: 1.4, pos: [0.2, 2.3, 8.2], look: [1.0, 1.65, 0], fov: 52 },
  { t: 3.2, pos: [0.8, 2.3, 6.4], look: [1.0, 1.6, 0], fov: 47 },
];
export const S1 = ({ t, f }: Ctx) => {
  const h = 3.6, P: V3 = [1.0, 0, 0];
  const fold = seg(t, 0.9, 1.75, io), lower = seg(t, 1.55, 2.05, io), grin = t > 2.2;
  const hy = lerp(0.4, 0.3, lower);
  const bob = grin ? -0.05 * Math.sin(clamp((t - 2.2) / 0.3) * Math.PI) : 0;
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#fff0c8" />
    <Floor kind="tile" a="#d9b98a" b="#c9a574" unit={1.6} w={34} d={30} />
    <WallDoor z={-7} W={34} kind="brick" a="#c47a4a" b="#b86d3e" door={{ x: -5.2, w: 2.4, h: 4.2 }} base="#6a3a22" />
    <SideWall x={-12} kind="brick" a="#c47a4a" b="#b86d3e" /><SideWall x={12} kind="brick" a="#c47a4a" b="#b86d3e" />
    <WindowCity p={[4.6, 4.4, -6.9]} s={[3.2, 3.6]} /><WindowCity p={[9.0, 4.4, -6.9]} s={[2.4, 3.6]} />
    <CanvasPlane p={[-1.2, 6.4, -6.85]} s={[5.2, 1.1]} px={[520, 110]} frame="#2b1a10" draw={(c, W, H) => { c.fillStyle = "#1b3fa8"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffe9a8"; c.font = "900 66px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CAFÉ DE PARIS", W / 2, H / 2 + 4); }} />
    <Awning p={[-1.0, 5.4, -4.6]} w={13} d={3.4} /><Bunting a={[-9, 5.0, -2.8]} b={[8, 5.0, -2.8]} n={14} sag={0.7} />
    <Box p={[-5.2, 4.9, -6.7]} s={[3.2, 0.3, 0.3]} color="#6a3a22" line={2} />
    {/* the hero table + neighbours */}
    <RoundTable p={[2.6, 0, 0.4]} /><Cup p={[2.6, 1.2, 0.4]} /><Cup p={[3.0, 1.2, 0.2]} />
    <RoundTable p={[-4.4, 0, -1.2]} /><Chair p={[-5.4, 0, -1.2]} rotY={0.9} color="#2b3350" /><Chair p={[-3.4, 0, -1.2]} rotY={-0.9} color="#2b3350" /><Cup p={[-4.4, 1.2, -1.2]} />
    <RoundTable p={[6.2, 0, -2.4]} /><Chair p={[7.2, 0, -2.4]} rotY={-0.9} color="#2b3350" /><Chair p={[5.2, 0, -2.4]} rotY={0.9} color="#2b3350" />
    <Plant p={[-8.2, 0, -5.4]} s={1.5} /><Plant p={[9.2, 0, -5.4]} s={1.4} /><StreetLamp p={[-7.4, 0, -1.5]} h={5.6} on={0.3} />
    <Box p={[-8.6, 0.5, -3]} s={[1.4, 1.0, 1.0]} color="#8a5a32" line={3} /><Box p={[-8.4, 1.3, -3]} s={[1.0, 0.6, 0.9]} color="#a36a3c" line={3} />
    <Cyl p={[7.9, 0.45, -0.4]} rt={0.5} h={0.9} color="#e8d8b8" line={3} /><Ball p={[7.9, 1.1, -0.4]} r={0.42} color="#e86a8a" /><Ball p={[8.25, 1.0, -0.35]} r={0.3} color="#ffd23a" />
    <Shaft p={[2, 4.8, -2]} s={[3, 9]} rot={[0, 0, 0.35]} color="255,236,160" o={0.2} /><Dust t={t} area={[6, 5, 4]} />
    {/* Lustig + newspaper */}
    <Person p={P} h={h} look={lustigHat} f={f} pose={{ mood: grin ? "grin" : t > 1.2 ? "smile" : "deadpan", armR: [0.22, hy], armL: [-0.22, hy], armRK: 1, armLK: 1, lookX: t < 0.8 ? 0 : t < 1.8 ? 0.3 : 0, squash: bob }} />
    <FaceGroup p={P}><Newspaper p={[0, (hy + 0.05) * h, 0.42]} w={1.3} h={1.5} fold={fold} head="EIFFEL TOWER|CRUMBLING?" /></FaceGroup>
  </>);
};

/* ============ S2 2.95 – 7.7  "The article says the Eiffel Tower is rusting and Paris can barely afford to paint it." (sunset pink) ============ */
const K2: Key[] = [
  { t: 2.9, pos: [-3.6, 3.4, 8.6], look: [-3.0, 3.4, 1.0], fov: 54 },
  { t: 4.2, pos: [-0.5, 3.8, 11.5], look: [2.0, 5.2, -6.0], fov: 60 },
  { t: 5.4, pos: [0.6, 1.6, 9.0], look: [1.8, 2.6, -2.0], fov: 60 },
  { t: 6.4, pos: [1.0, 0.9, 7.0], look: [2.0, 1.5, 0], fov: 60 },
  { t: 7.9, pos: [1.5, 1.1, 6.0], look: [1.9, 1.5, 0], fov: 54 },
];
export const S2 = ({ t, f }: Ctx) => {
  const rust = seg(t, 4.89, 6.2, E.linear), signK = seg(t, 5.85, 6.2, E.out(E.back(2.4)));
  const tilt = seg(t, 6.3, 6.85, io), shrug = seg(t, 6.95, 7.2);
  const painter: V3 = [1.7, 0, 1.8], ph = 3.3;
  const drip = seg(t, 6.6, 7.4, E.in(E.quad));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#ffd0b0" />
    <Stars p={[0, 26, -70]} s={[170, 80]} t={t} top="#e8508a" bottom="#ffd27a" n={0} />
    <Glow p={[-18, 7, -66]} r={13} color="rgba(255,220,120,1)" o={0.9} /><Ball p={[-18, 6, -68]} r={4.4} color="#fff2a8" ink={0} />
    <Cloud p={[-6, 15, -50]} s={3} color="#ffd9e6" /><Cloud p={[16, 19, -55]} s={3.4} color="#ffc7dc" /><Cloud p={[2, 12, -48]} s={2.4} color="#ffe6ee" />
    <Surface p={[0, 0, -20]} s={[90, 90]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#58b84f" b="#4aa845" unit={3} />
    <Box p={[2.5, 0.02, -2]} s={[3.2, 0.04, 40]} color="#ecd9b4" line={1} />
    {[-9, -5, 11, 14, 7, -12].map((x, i) => <Tree key={i} p={[x, 0, -3 - (i % 3) * 5]} s={1.5 + (i % 2) * 0.5} c={i % 2 ? "#3fae5a" : "#58c06a"} />)}
    {[-1, 1].map((s) => <Box key={s} p={[2.5 + s * 3.6, 0.35, -8]} s={[0.8, 0.7, 26]} color="#2f9a47" line={2} />)}
    <StreetLamp p={[-3.2, 0, -2]} h={5.2} on={0.8} /><StreetLamp p={[7.8, 0, -2]} h={5.2} on={0.8} flip /><Bench p={[-1.8, 0, -0.5]} rotY={0} />
    <Eiffel p={[2.5, 0, -12]} H={17} rust={rust} />
    {/* rust specks drifting off */}
    {rust > 0.1 ? Array.from({ length: 6 }, (_, i) => <Box key={i} p={[1.4 + i * 0.7, 9 - ((t * 1.4 + i * 0.9) % 6), -10.5]} s={[0.12, 0.08, 0.1]} rot={[t * 5 + i, t * 3, 0]} color="#c8571a" line={1} />) : null}
    {/* the newspaper billboard (foreground) */}
    <group position={[-3.2, 3.5, 1.2]} rotation={[0, 0.22, 0]}><Newspaper p={[0, 0, 0]} w={3.6} h={4.6} head="EIFFEL TOWER|IS RUSTING!" sub="PARIS CAN'T PAY" /><Cyl p={[0, -3.2, -0.05]} rt={0.07} h={2.3} color="#5a3a1a" line={2} /></group>
    {/* budget sign + painter */}
    <group position={[4.4, 0, 1.2]} rotation={[0, -0.25, 0]} scale={signK + 0.001}><Cyl p={[0, 1.2, 0]} rt={0.06} h={2.4} color="#5a3a1a" line={2} />
      <CanvasPlane p={[0, 2.7, 0.05]} s={[2.4, 1.5]} px={[240, 150]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 36px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PAINT BUDGET", W / 2, 36); c.fillStyle = "#e5233a"; c.font = "900 78px Inter, Arial"; c.fillText("€ 3", W / 2, 100); }} /></group>
    <Person p={painter} h={ph} look={crowd[0]} f={f} pose={{ mood: t < 6.3 ? "deadpan" : "worry", nerv: t > 6.3 ? 0.4 : 0, sweat: t > 6.6 ? 1 : 0, armR: t < 6.3 ? [0.26, 0.38] : [0.3, lerp(0.38, 0.5, tilt)], armRK: 1, arms: shrug > 0 ? "shrug" : undefined, armK: shrug, lookX: t > 6.8 ? 0.2 : 0.7, hunch: t > 6.5 ? 0.4 : 0 }} />
    <FaceGroup p={painter}><group position={hand(ph, [0.3, lerp(0.38, 0.5, tilt)], 0, false, 0.3)} rotation={[0, 0, tilt * 2.2]}><Cyl p={[0, -0.3, 0]} rt={0.34} rb={0.28} h={0.6} color="#e5233a" line={3} /><Cyl p={[0, 0, 0]} rt={0.35} h={0.04} color="#7a0c22" line={1} /><Box p={[0.3, 0.1, 0]} s={[0.04, 0.5, 0.04]} color="#c9c9d2" line={1} /></group></FaceGroup>
    {drip > 0 ? <Ball p={[1.7 + 0.5, 1.4 - drip * 1.2, 2.1]} r={0.07} color="#e5233a" ink={0.02} /> : null}
  </>);
};

/* ============ S3 7.7 – 14.45  "Days later, six scrap metal dealers sit in a Paris hotel suite, summoned by letters on forged government stationery." ============ */
const K3: Key[] = [
  { t: 7.6, pos: [-4.4, 1.8, 3.4], look: [-3.6, 1.3, -4.3], fov: 58 },
  { t: 9.6, pos: [-2.4, 1.8, 3.4], look: [-1.6, 1.3, -4.3], fov: 58 },
  { t: 11.0, pos: [1.6, 1.9, 3.3], look: [2.2, 1.4, -4.4], fov: 56 },
  { t: 12.3, pos: [3.8, 1.9, 3.2], look: [4.4, 1.4, -4.5], fov: 56 },
  { t: 14.6, pos: [4.6, 2.0, 2.8], look: [5.0, 1.6, -6], fov: 54 },
];
const D0 = (i: number) => 8.0 + i * 0.35, DV = 3.0, DX = 5.0, DS = -6.5;
const dealerPos = (i: number, t: number): { p: V3; moving: boolean; dist: number; dirX: number } => {
  const dt = Math.max(0, t - D0(i)), x1 = Math.min(DX, DS + DV * dt), zi = -4.3 + (i % 2) * 0.55;
  const dz = Math.max(0, DV * (dt - (DX - DS) / DV)), z = Math.max(-8.8, zi - dz);
  return { p: [x1, 0, z], moving: dt > 0 && z > -8.8, dist: DV * dt, dirX: dz > 0 ? 0 : 1 };
};
export const S3 = ({ t, f }: Ctx) => {
  const door = seg(t, 10.7, 11.5, E.inOut(E.cubic)), day = t < 8.15 ? "12" : t < 8.35 ? "13" : "15";
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffe0b0" />
    <Floor kind="carpet" a="#6b1230" b="#5a0e28" unit={1.6} w={40} d={30} />
    <Box p={[2, 0.02, -2.6]} s={[40, 0.03, 2.2]} color="#d8b24a" line={1} />
    <WallDoor z={-6} W={40} kind="plain" a="#caa05e" b="#c09650" door={{ x: DX, w: 2.4, h: 4.2 }} base="#4a0a22" />
    <SideWall x={-14} kind="plain" a="#caa05e" b="#c09650" />
    {/* suite interior glowing behind the opening */}
    <Box p={[DX, 4.5, -11]} s={[9, 9, 0.3]} color="#ffd8a0" line={2} /><Surface p={[DX, 0.01, -8.5]} s={[9, 5]} rot={[-Math.PI / 2, 0, 0]} kind="carpet" a="#1f6b4a" b="#195c40" unit={1.2} />
    <Chandelier p={[DX, 7.2, -8.6]} s={1.1} /><Glow p={[DX, 3.2, -7]} r={5} color="rgba(255,210,130,1)" o={0.5 * door} />
    <Door p={[DX, 0, -5.9]} w={2.4} h={4.2} color="#6b3a1a" open={door} label="SUITE 12" />
    {[-10.5, -6.6, -2.4, 10.4].map((x, i) => <Door key={x} p={[x, 0, -5.9]} w={2.4} h={4.2} color="#6b3a1a" label={String(8 + i + (i > 2 ? 4 : 0))} />)}
    {[-8.5, -4.5, 1.5, 8.2, 12].map((x) => <React.Fragment key={x}><Box p={[x, 4.3, -5.8]} s={[0.4, 0.9, 0.25]} color="#d8b24a" line={2} /><Glow p={[x, 4.3, -5.4]} r={1.4} color="rgba(255,215,140,1)" o={0.55} /></React.Fragment>)}
    <Frame p={[-4.5, 3.4, -5.8]} s={[1.3, 1.7]} art={1} /><Frame p={[-0.2, 3.4, -5.8]} s={[1.2, 0.9]} art={2} /><Frame p={[8.2, 3.2, -5.8]} s={[1.1, 1.4]} art={3} />
    <Calendar p={[-7.4, 5.6, -5.8]} month="MAY" day={day} s={1.5} />
    <CanvasPlane p={[-7.4, 7.2, -5.8]} s={[3.6, 0.7]} px={[360, 70]} draw={(c, W, H) => { c.fillStyle = "#1b1b2a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GRAND HÔTEL", W / 2, H / 2 + 3); }} />
    <Plant p={[-12, 0, -5]} s={1.4} /><Plant p={[0.4, 0, -5]} s={1.2} pot="#ffc23a" /><Plant p={[9, 0, -5]} s={1.3} /><Cyl p={[2.8, 0.7, -4.8]} rt={0.4} rb={0.3} h={1.4} color="#2f6bd0" line={3} /><Cyl p={[-8.6, 0.7, -4.8]} rt={0.4} rb={0.3} h={1.4} color="#2f6bd0" line={3} />
    <Box p={[7, 0.35, -4.6]} s={[1.6, 0.7, 0.9]} color="#8a1c3a" line={3} /><Box p={[-11.5, 0.35, -4.6]} s={[1.6, 0.7, 0.9]} color="#8a1c3a" line={3} />
    <Shaft p={[-2.5, 4.5, -3]} s={[2.4, 9]} rot={[0, 0, 0.3]} color="255,226,150" o={0.16} /><Dust t={t} area={[8, 5, 3]} />
    {/* six dealers file in; letters on forged stationery get stamped */}
    {Array.from({ length: 6 }, (_, i) => {
      const d = dealerPos(i, t), h = 3.2, st = seg(t, 12.82 + i * 0.13, 13.05 + i * 0.13, E.out(E.cubic)), up = seg(t, 10.9 + i * 0.1, 11.4 + i * 0.1);
      const tgt: [number, number] = [0.24, lerp(0.38, 0.66, up)];
      return <React.Fragment key={i}><Person p={d.p} h={h} look={crowd[(i + 3) % 8]} f={f + i * 7} pose={{ mood: t > 12.8 ? "worry" : "deadpan", walk: d.moving ? d.dist * WALK : undefined, speed: d.moving ? 0.8 : 0, armR: tgt, armRK: 1, lookX: 0.5, nerv: 0 }} />
        <FaceGroup p={d.p}><Letter p={[hand(h, tgt, 0, false, 0.3)[0] + 0.18, hand(h, tgt, 0, false, 0.3)[1] + 0.25, 0.32]} s={1.25} stamp={st} /></FaceGroup></React.Fragment>;
    })}
  </>);
};

/* ============ S4 14.45 – 19.75  "Lustig, now a deputy director of the Ministry of Posts, whispers that the sale is secret." (emerald suite) ============ */
const K4: Key[] = [
  { t: 14.4, pos: [0.4, 5.5, 11], look: [0.2, 1.9, -3], fov: 58 },
  { t: 16.4, pos: [1.2, 2.6, 6.0], look: [0.6, 1.6, -3.4], fov: 58 },
  { t: 17.8, pos: [3.2, 3.0, 3.8], look: [1.9, 2.1, -4.4], fov: 50 },
  { t: 19.9, pos: [3.6, 3.0, 3.0], look: [1.9, 2.2, -4.4], fov: 46 },
];
export const S4 = ({ t, f }: Ctx) => {
  const badge = seg(t, 15.55, 15.9, E.out(E.back(3))), plate = seg(t, 16.4, 17.2, E.out(E.back(2))), whisper = seg(t, 17.93, 18.3, io), secret = seg(t, 19.1, 19.3, E.out(E.back(3)));
  const lean = whisper * (1 - seg(t, 19.45, 19.7));
  const L: V3 = [1.9, 0, -4.4], lh = 3.7;
  const dealers: [number, number, number][] = [[-3.3, -0.4, 0], [-1.9, -0.8, 1], [-0.5, -0.4, 2], [-2.6, -2.2, 3], [-1.2, -2.4, 4], [0.2, -2.2, 5]];
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#e8ffd8" />
    <Floor kind="plank" a="#8a5a32" b="#7a4a2a" unit={1.4} w={34} d={30} />
    <WallDoor z={-8} W={30} kind="plain" a="#1f7a52" b="#1b6e4a" base="#d8b24a" />
    <SideWall x={-9} kind="plain" a="#1f7a52" b="#1b6e4a" /><SideWall x={9} kind="plain" a="#1f7a52" b="#1b6e4a" />
    <WindowCity p={[-1.4, 4.4, -7.8]} s={[2.4, 3.6]} /><Curtain p={[-3.0, 4.6, -7.7]} s={[1.0, 6.2]} color="#8a1c3a" /><Curtain p={[0.2, 4.6, -7.7]} s={[1.0, 6.2]} color="#8a1c3a" />
    <Flag p={[-0.4, 1.6, -7.2]} s={1.3} t={t} /><Flag p={[5.2, 1.6, -7.4]} s={1.3} t={t + 1} />
    <CanvasPlane p={[1.9, 5.4, -7.8]} s={[4.2, 1.0]} px={[420, 100]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#1a3a8a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffe9a8"; c.font = "900 31px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("MINISTÈRE DES POSTES", W / 2, H / 2 + 3); }} />
    <Frame p={[-4.2, 4.4, -7.8]} s={[1.4, 1.8]} art={4} /><Frame p={[8.2, 4.6, -7.8]} s={[1.3, 1.7]} art={0} />
    <Shelf p={[-6.4, 0, -7.2]} w={2.2} rows={4} seed={5} wood="#4a2a14" /><Plant p={[5.4, 0, -6.6]} s={1.5} /><Lamp p={[3.7, 0, -7]} h={3.2} />
    <Chandelier p={[0.5, 8.4, -2]} s={1.3} o={0.5} />
    <Rug p={[0.4, 0, -1.4]} s={[9, 6.4]} a="#7a0c22" b="#d8b24a" />
    <Table p={[L[0], 0, -3.4]} w={3.6} d={1.5} h={1.9} top="#5a3a1a" leg="#3a2210" />
    <Box p={[L[0], 1.0, -3.4]} s={[3.4, 0.9, 1.3]} color="#4a2a14" line={2} />
    <Chair p={[L[0], 0, -6.5]} rotY={0} color="#8a1c3a" />
    {/* nameplate on the desk, shows when he says the title */}
    <group position={[L[0] + 1.0, 1.95, -2.8]} scale={plate + 0.001}><CanvasPlane p={[0, 0.2, 0]} s={[1.6, 0.44]} px={[400, 110]} frame="#d8b24a" draw={(c, W, H) => { c.fillStyle = "#fff6d8"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("DEPUTY DIRECTOR", W / 2, 34); c.font = "800 26px Inter, Arial"; c.fillText("MINISTRY OF POSTS", W / 2, 78); }} /></group>
    {/* TOP SECRET folder + stamp */}
    <group position={[L[0] - 1.0, 1.96, -2.9]}><Box p={[0, 0.03, 0]} s={[1.0, 0.06, 0.7]} color="#e8c978" line={2} />
      <CanvasPlane p={[0, 0.065, 0]} rot={[-Math.PI / 2, 0, 0.1]} s={[0.9, 0.6]} px={[180, 120]} draw={(c, W, H) => { c.fillStyle = "#e8c978"; c.fillRect(0, 0, W, H); if (secret > 0) { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.3); const q = 1.6 - 0.6 * secret; c.scale(q, q); c.globalAlpha = secret; c.strokeStyle = "#e5233a"; c.lineWidth = 6; c.strokeRect(-70, -26, 140, 52); c.fillStyle = "#e5233a"; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SECRET", 0, 2); c.restore(); } }} /></group>
    <Glow p={[L[0] - 1.0, 2.6, -2.8]} r={1.4} color="rgba(255,50,60,1)" o={0.5 * secret} />
    {/* six dealers listening */}
    {dealers.map(([x, z, k]) => <Person key={k} p={[x, 0, z]} h={3.0} look={crowd[(k + 3) % 8]} f={f + k * 9} pose={{ mood: t > 17.9 ? "deadpan" : "smile", lookX: 1, tilt: 0.1 * lean, hunch: 0.3 * lean, nerv: 0, squash: 0.01 * Math.sin(f * 0.2 + k) }} />)}
    {/* Lustig behind the desk, medal pops on "deputy director" */}
    <Person p={[L[0], 0.5, -4.4]} h={lh} look={{ ...lustig, badge: badge > 0.05 ? "#ffc23a" : undefined }} f={f} shadow={false} pose={{ mood: t < 17.9 ? "smile" : "deadpan", lookX: -0.9 * (t > 17.8 ? 1 : 0.3), tilt: -0.12 * whisper * (1 - seg(t, 19.45, 19.7)), armR: whisper > 0 ? [lerp(0.2, 0.1, whisper), lerp(0.4, 0.74, whisper)] : undefined, armRK: whisper, arms: t > 15.5 ? "hold" : undefined, armK: t > 15.5 && whisper < 0.1 ? seg(t, 15.5, 15.9) : 0, hunch: 0.2 * whisper }} />
    <Glow p={[L[0] + 0.6, 3.3, -4.2]} r={0.8} color="rgba(255,225,100,1)" o={0.7 * badge} />
    <Dust t={t} area={[6, 5, 4]} color="rgba(220,255,200,.9)" />
  </>);
};

/* ============ S5 19.75 – 21.1  "The public would riot." (grey-blue street, angry crowd) ============ */
const K5: Key[] = [
  { t: 19.7, pos: [-1.5, 1.3, 9.0], look: [0.4, 3.2, 0], fov: 62, roll: 0.05 },
  { t: 21.3, pos: [0.8, 1.9, 6.4], look: [0.2, 3.6, 0], fov: 54, roll: -0.04 },
];
export const S5 = ({ t, f }: Ctx) => {
  const rows: [number, number][] = [[-2.8, 0], [-0.9, -0.6], [1.0, 0.2], [2.9, -0.4], [-1.9, -2.2], [0.1, -2.6], [2.0, -2.1], [-3.4, -3.8], [3.4, -3.4]];
  const jump = (i: number) => { const w = Math.sin((t * 5.2 + i * 0.7)); return Math.max(0, w) * 0.5 * seg(t, 20.2, 20.5); };
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#cfe0ff" />
    <Stars p={[0, 22, -60]} s={[150, 70]} t={t} top="#4a5878" bottom="#9aaabf" n={0} />
    <Surface p={[0, 0, -16]} s={[50, 50]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#6a7488" b="#5e687c" unit={1.3} />
    {[-1, 1].map((s) => [0, 1, 2].map((k) => <Building key={s + "b" + k} p={[s * 9.5, 0, -2 - k * 8]} s={[6, 12 + k * 3, 7]} color={k % 2 ? "#8a7a8a" : "#7a8aa0"} face={s < 0 ? "+x" : "-x"} seed={k + s + 4} lit={0.3} trim="#3a3a56" />))}
    <Eiffel p={[0, 0, -34]} H={26} rust={0.6} iron="#4a4a58" />
    {[-5, 5].map((x) => <StreetLamp key={x} p={[x, 0, -5]} h={5.4} on={0.5} flip={x > 0} />)}
    <Box p={[-5.6, 0.5, -1]} s={[1.2, 1, 1.2]} color="#6a4a2a" line={3} /><Bin p={[5.4, 0, 0.4]} /><Hydrant p={[-5.5, 0, 3]} /><Barrier p={[0, 0, 3.4]} w={6} />
    <Poster p={[-8.9, 4.2, -6.2]} text="NON!" bg="#fff" rot={[0, 1.4, 0]} /><Poster p={[9.0, 3.6, -9]} text="PAS|DE VENTE" bg="#ffe9a8" s={[1.6, 2.2]} rot={[0, -1.4, 0]} />
    <Dust t={t} area={[6, 5, 4]} color="rgba(220,230,255,.9)" />
    {rows.map(([x, z], i) => { const P: V3 = [x, jump(i), z], up = seg(t, 20.2, 20.45);
      return <React.Fragment key={i}><Person p={P} sy={0} h={3.3} look={crowd[i % 8]} f={f + i * 4} pose={{ mood: "angry", arms: "up", armK: 0.4 + 0.6 * up, air: jump(i) > 0.05 ? 1 : 0, squash: jump(i) > 0.05 ? 0.08 : -0.05 * up, lookX: 0, nerv: 0 }} />
        {i % 3 === 0 ? <FaceGroup p={[x, 0, z]}><ProtestSign p={[0.5, jump(i) + 4.4, 0.3]} text={["NON!", "SHAME", "NO!"][(i / 3) | 0]} s={1.4} /></FaceGroup> : null}
        {i % 3 === 1 ? <FaceGroup p={[x, 0, z]}><Torch p={[0.55, jump(i) + 3.7, 0.3]} f={f + i * 3} /></FaceGroup> : null}</React.Fragment>; })}
  </>);
};

/* ============ S6 21.1 – 24.55  "Seven thousand tons of iron, one winning bidder." (steel-blue scrap yard auction) ============ */
const K6: Key[] = [
  { t: 21.0, pos: [-2.0, 0.9, 10.5], look: [0.0, 4.5, -4], fov: 62 },
  { t: 22.5, pos: [-0.6, 3.4, 12.5], look: [0.4, 4.0, -3], fov: 60 },
  { t: 23.4, pos: [1.6, 3.0, 9.0], look: [2.0, 3.2, 1.0], fov: 54 },
  { t: 24.7, pos: [2.2, 3.2, 7.2], look: [2.2, 3.4, 1.0], fov: 46 },
];
export const S6 = ({ t, f }: Ctx) => {
  const tons = Math.round(7000 * seg(t, 21.25, 22.45, E.out(E.cubic))), showB = t > 23.0;
  const down = seg(t, 23.38, 23.7, io), spot = seg(t, 23.4, 23.8);
  const girders: { p: V3; r: V3; len: number }[] = [];
  for (let i = 0; i < 14; i++) girders.push({ p: [-4.5 + ((i * 37) % 10) * 0.9, 0.35 + Math.floor(i / 5) * 0.7, -5 - (i % 5) * 0.5], r: [0, ((i * 13) % 7) * 0.08 - 0.2, 0], len: 6 + (i % 4) });
  const bidders: [number, number][] = [[-2.8, 1.8], [-0.4, 2.4], [1.4, 1.6], [3.0, 2.4], [-1.4, 0.2], [0.8, 0.4]];
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#cfe6ff" />
    <Stars p={[0, 24, -50]} s={[140, 70]} t={t} top="#3a5a8a" bottom="#9ac0e0" n={0} />
    <Surface p={[0, 0, -10]} s={[60, 50]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#5a6a7a" b="#4e5e6e" unit={2} />
    {/* iron mountain */}
    {girders.map((g, i) => <group key={i} position={g.p} rotation={g.r}><Box p={[0, 0, 0]} s={[g.len, 0.5, 0.5]} color={["#8a5a3a", "#6a4a3a", "#7a7a8a", "#9a5a2a"][i % 4]} line={3} /><Box p={[0, 0.25, 0]} s={[g.len, 0.08, 0.9]} color="#6a6a7a" line={2} /><Box p={[0, -0.25, 0]} s={[g.len, 0.08, 0.9]} color="#6a6a7a" line={2} /></group>)}
    {Array.from({ length: 6 }, (_, i) => <Ball key={i} p={[-3 + i * 1.4, 2.2 + (i % 3) * 0.3, -5.6]} r={0.8} color={["#8a5a3a", "#9a6a4a", "#6a6a7a"][i % 3]} />)}
    <Cyl p={[3.8, 3.2, -6]} rt={0.5} h={6.4} color="#9a5a2a" line={3} rot={[0, 0, 1.2]} /><Cyl p={[-4, 3.0, -6.4]} rt={0.5} h={6.4} color="#7a7a8a" line={3} rot={[0, 0, -1.1]} />
    <Box p={[9, 3.0, -7]} s={[3, 6, 3]} color="#c9892a" line={3} /><Box p={[-9, 2.0, -7]} s={[3, 4, 3]} color="#c9892a" line={3} />
    <Cyl p={[7.5, 5, -3]} rt={0.12} h={10} color="#d8b24a" line={2} /><Box p={[5.5, 9.8, -3]} s={[5, 0.3, 0.3]} color="#d8b24a" line={2} /><Cyl p={[3.3, 7.9, -3]} rt={0.03} h={3.8} color="#2b3350" line={1} /><Box p={[3.3, 5.9, -3]} s={[1.2, 0.4, 1.0]} color="#e5233a" line={2} />
    {/* weigh board counter */}
    <CanvasPlane p={[0.6, 8.3, -7.2]} s={[7.4, 2.6]} px={[740, 260]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#06141c"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 120px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(`${tons.toLocaleString("en-US")}`, W / 2, H * 0.4); c.fillStyle = "#7fe8ff"; c.font = "800 62px Inter, Arial"; c.fillText("TONS OF IRON", W / 2, H * 0.8); }} />
    <Glow p={[0.6, 8.3, -6.8]} r={6} color="rgba(255,210,60,1)" o={0.25} />
    <Barrier p={[-5, 0, 5]} w={4} /><Barrier p={[5.4, 0, 5]} w={4} /><Bin p={[-6.5, 0, 1.2]} />
    {showB ? null : null}
    <SpotCone p={[2.4, 9, 1.0]} h={9} r={2.4} color="#fff1c8" o={0.2 * spot} />
    {/* bidders: all six raise paddles, five drop on "one winning bidder" */}
    {bidders.map(([x, z], i) => { const win = i === 3, a = win ? 0 : down, hP: [number, number] = [0.22, lerp(0.74, 0.35, a)];
      return <React.Fragment key={i}><Person p={[x, 0, z]} h={win ? 3.4 : 3.0} look={win ? poisson : crowd[(i + 2) % 8]} f={f + i * 6} pose={{ mood: win && t > 23.5 ? "grin" : "worry", armR: hP, armRK: 1, lookX: 0, nerv: win && t > 23.5 ? 0.2 : 0, squash: win ? 0 : -0.03 * a }} />
        <FaceGroup p={[x, 0, z]}><Paddle p={[hand(win ? 3.4 : 3.0, hP, 0, false, 0.3)[0] + 0.0, hand(win ? 3.4 : 3.0, hP, 0, false, 0.3)[1] + 0.6, 0.35]} n={i + 1} color={win ? "#ffd23a" : "#f2efe6"} glow={win && t > 23.45} /></FaceGroup></React.Fragment>; })}
    <Dust t={t} area={[6, 5, 4]} color="rgba(200,220,255,.9)" />
  </>);
};

/* ============ S7 24.55 – 28.3  "A dealer named André Poisson leans in, desperate to impress." (reverse angle: window shows Eiffel) ============ */
const K7: Key[] = [
  { t: 24.5, pos: [2.4, 2.4, 9.2], look: [-0.4, 2.4, -2], fov: 60 },
  { t: 26.0, pos: [1.0, 2.4, 7.2], look: [-1.0, 2.35, -2.5], fov: 52 },
  { t: 27.4, pos: [0.0, 2.4, 5.8], look: [-0.6, 2.3, -2.5], fov: 46 },
  { t: 28.5, pos: [-0.1, 2.4, 5.4], look: [-0.6, 2.3, -2.5], fov: 44 },
];
export const S7 = ({ t, f }: Ctx) => {
  const tag = seg(t, 25.39, 25.7, E.out(E.back(3))), lean = seg(t, 26.42, 26.85, io), imp = t > 27.07 ? 1 : 0, card = seg(t, 27.5, 27.9, io);
  const px = lerp(-1.6, -0.55, lean);
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffd7a0" />
    <Floor kind="plank" a="#8a5a32" b="#7a4a2a" unit={1.4} w={34} d={30} />
    <WallHole p={[0, 0, -8]} W={30} H={10} hole={{ x: 2.0, y: 4.6, w: 5.2, h: 5.6 }} color="#8a1c3a" trim="#d8b24a" />
    {/* the view outside the window: Eiffel at golden hour */}
    <Stars p={[0, 20, -40]} s={[110, 50]} t={t} top="#ff9a6a" bottom="#ffe0a0" n={0} /><Eiffel p={[2.2, 0, -26]} H={18} rust={0.8} iron="#6a4a3a" /><Surface p={[0, -0.2, -26]} s={[60, 30]} rot={[-Math.PI / 2, 0, 0]} kind="plain" a="#5a8a4a" b="#5a8a4a" />
    <Curtain p={[-1.0, 4.6, -7.6]} s={[1.5, 7.2]} color="#d8b24a" /><Curtain p={[5.0, 4.6, -7.6]} s={[1.5, 7.2]} color="#d8b24a" />
    <SideWall x={-9} kind="plain" a="#8a1c3a" b="#7a1632" /><SideWall x={9} kind="plain" a="#8a1c3a" b="#7a1632" />
    <Frame p={[-6.2, 4.6, -7.8]} s={[1.6, 2.1]} art={4} /><Frame p={[8.2, 4.4, -7.8]} s={[1.2, 1.5]} art={2} /><Shelf p={[-7.8, 0, -7.2]} w={2.2} rows={4} seed={9} wood="#4a2a14" />
    <Chandelier p={[1.0, 8.8, -3]} s={1.4} o={0.5} /><Rug p={[0.5, 0, -2.4]} s={[8, 5]} a="#1f6b4a" b="#d8b24a" /><Plant p={[7.4, 0, -6.4]} s={1.6} pot="#ffc23a" /><Lamp p={[-4.8, 0, -6]} h={3.2} />
    <Table p={[1.8, 0, -4.6]} w={5.2} d={1.7} h={1.9} top="#5a3a1a" leg="#3a2210" /><Box p={[1.8, 1.0, -4.6]} s={[5.0, 0.9, 1.5]} color="#4a2a14" line={2} />
    <Cup p={[0.4, 1.95, -4.4]} /><Box p={[3.0, 1.98, -4.4]} s={[0.9, 0.05, 0.6]} color="#f2ead6" line={2} />
    <Shaft p={[2.6, 5, -5]} s={[3.4, 9]} rot={[0, 0, 0.3]} color="255,210,140" o={0.2} /><Dust t={t} area={[5, 5, 3]} />
    {/* Lustig behind the desk (small, calm) */}
    <Person p={[2.4, 0, -4.7]} h={3.3} look={lustig} f={f} shadow={false} pose={{ mood: t < 26.4 ? "smile" : "deadpan", lookX: -0.9, arms: "hold", armK: 1, hunch: 0 }} />
    {/* Poisson in the foreground, leaning in */}
    <Person p={[px, 0, -1.2]} h={4.3} look={poisson} f={f} pose={{ mood: imp ? "grin" : "smile", lookX: 0.8, flip: false, tilt: 0.16 * lean, hunch: 0.35 * lean + 0.2 * imp, nerv: imp ? 0.55 : 0.1, sweat: imp ? 1 : 0, armR: t > 27.45 ? [lerp(0.3, 0.46, card), lerp(0.4, 0.5, card)] : undefined, armRK: card, arms: t < 27.45 ? "hold" : undefined, armK: t < 27.45 ? 0.6 + 0.4 * lean : 0, squash: 0.02 * Math.sin(f * 0.5) * imp }} />
    <FaceGroup p={[px, 0, -1.2]}><CanvasPlane p={[0, 4.15, 0.2]} s={[1.9 * tag + 0.001, 0.46 * tag + 0.001]} px={[460, 110]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, 28); c.fillStyle = "#fff"; c.font = "900 22px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("HELLO MY NAME IS", W / 2, 15); c.fillStyle = INK; c.font = "900 44px Inter, Arial"; c.fillText("ANDRÉ POISSON", W / 2, 70); }} />
      {t > 27.5 ? <CanvasPlane p={[hand(4.3, [lerp(0.3, 0.46, card), lerp(0.4, 0.5, card)], 0, false, 0.3)[0] + 0.2, hand(4.3, [lerp(0.3, 0.46, card), lerp(0.4, 0.5, card)], 0, false, 0.3)[1], 0.32]} s={[0.7, 0.42]} px={[140, 84]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 24px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SCRAP KING", W / 2, H * 0.4); c.font = "700 16px Inter, Arial"; c.fillText("★ BEST PRICES ★", W / 2, H * 0.72); }} /> : null}</FaceGroup>
  </>);
};

/* ============ S8 28.3 – 32.6  "Then Lustig sighs about his pitiful salary. Poisson takes the hint." (dusk balcony) ============ */
const K8: Key[] = [
  { t: 28.2, pos: [3.6, 2.4, 8.6], look: [0.2, 1.7, -2.2], fov: 56 },
  { t: 29.9, pos: [0.6, 2.4, 6.2], look: [-0.8, 1.7, -2.2], fov: 48 },
  { t: 31.2, pos: [0.0, 2.4, 5.4], look: [0.9, 1.8, -2.1], fov: 46 },
  { t: 32.7, pos: [0.4, 2.3, 5.0], look: [1.4, 1.9, -2.1], fov: 42 },
];
export const S8 = ({ t, f }: Ctx) => {
  const sigh = seg(t, 29.2, 29.5, io) * (1 - seg(t, 30.0, 30.2, io)), pock = seg(t, 30.19, 30.55, E.out(E.back(2))), idea = seg(t, 32.12, 32.35, E.out(E.back(4)));
  const breath = seg(t, 29.33, 30.2, E.linear);
  const coinY = 3.2 - 3.0 * seg(t, 30.45, 31.1, E.in(E.quad)) + 0.5 * Math.sin(clamp((t - 30.4) / 0.2) * Math.PI) * (1 - seg(t, 30.4, 31, E.linear));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffb08a" />
    <Stars p={[0, 22, -80]} s={[200, 90]} t={t} top="#3a2a7a" bottom="#ff9a5a" n={90} />
    <Glow p={[-24, 5, -78]} r={14} color="rgba(255,150,90,1)" o={0.8} />
    <Surface p={[0, -0.2, -50]} s={[120, 90]} rot={[-Math.PI / 2, 0, 0]} kind="plain" a="#2a2a5a" b="#2a2a5a" />
    {Array.from({ length: 10 }, (_, i) => <Building key={i} p={[-30 + i * 7, -0.2, -34 - (i % 3) * 4]} s={[5, 7 + ((i * 5) % 7), 4]} color={i % 2 ? "#4a3a7a" : "#5a3a6a"} face="+z" seed={i + 3} lit={0.55} trim="#2a1a4a" />)}
    <Eiffel p={[4, -0.2, -26]} H={24} rust={0.9} iron="#2a1a3a" />
    {Array.from({ length: 14 }, (_, i) => <Glow key={i} p={[4 + Math.sin(i * 2.1) * 2.2 * (1 - (i % 7) / 8), 1.6 + (i % 7) * 3, -25.4]} r={0.7} color="rgba(255,220,140,1)" o={0.45 + 0.3 * Math.sin(f * 0.15 + i)} />)}
    {/* balcony */}
    <Surface p={[0, 0, -2]} s={[16, 10]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#6a5a7a" b="#5e4e6e" unit={1.2} />
    <Box p={[0, 1.0, -6.2]} s={[16, 0.2, 0.4]} color="#2b2040" line={3} />
    {Array.from({ length: 20 }, (_, i) => <Cyl key={i} p={[-7.6 + i * 0.8, 0.5, -6.2]} rt={0.09} h={1.0} color="#3a2e58" line={2} />)}
    <Box p={[-8, 0.5, -3]} s={[0.4, 1.0, 6.4]} color="#2b2040" line={3} /><Box p={[8, 0.5, -3]} s={[0.4, 1.0, 6.4]} color="#2b2040" line={3} />
    <Plant p={[-6.6, 0, -5.2]} s={1.2} pot="#d86a3a" /><Plant p={[6.8, 0, -5.2]} s={1.3} pot="#ffc23a" />
    <RoundTableLocal p={[6.0, 0, -1.6]} /><Cup p={[6.0, 1.2, -1.6]} /><Chair p={[7.2, 0, -1.6]} rotY={-1.2} color="#3a2e58" />
    <StreetLamp p={[-6.4, 0, -4]} h={4.8} on={1} /><Bunting a={[-8, 6.4, -6]} b={[8, 6.4, -6]} n={12} sag={0.8} colors={["#ffc23a", "#ff6a8a", "#7fe8ff"]} />
    <Dust t={t} area={[7, 5, 4]} color="rgba(255,200,150,.9)" />
    {/* Lustig sighs, Poisson watches */}
    <Person p={[-1.0, 0, -2.2]} h={3.7} look={lustig} f={f} pose={{ mood: t < 29.2 ? "smile" : "worry", lookX: 0.6, hunch: 0.7 * sigh, tilt: -0.08 * sigh, squash: -0.05 * sigh, arms: pock > 0 ? "shrug" : undefined, armK: pock, armR: t < 30.19 ? [0.2, 0.52] : undefined, armRK: t < 30.19 ? 1 : 0, nerv: 0 }} />
    {breath > 0 && breath < 1 ? <Ball p={[-0.2 + breath * 0.9, 3.15 + breath * 0.2, -1.7]} r={0.14 + breath * 0.45} color="#fff6f6" ink={0.02} s={[1.3, 0.8, 0.6]} /> : null}
    <FaceGroup p={[-1.0, 0, -2.2]}>{pock > 0 ? <group scale={pock}><Letter p={[0.9, 1.9, 0.4]} s={1.1} seal={false} /></group> : null}</FaceGroup>
    <CanvasPlane p={[-0.1, 2.3, -1.4]} s={[1.2 * pock + 0.001, 0.6 * pock + 0.001]} px={[240, 120]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 36px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SALARY", W / 2, 32); c.fillStyle = "#e5233a"; c.font = "900 58px Inter, Arial"; c.fillText("€ 4", W / 2, 84); }} />
    {t > 30.45 && coinY > 0.25 ? <Cyl p={[-0.2, coinY, -1.8]} rt={0.14} h={0.05} color="#ffd23a" line={2} rot={[t * 14, 0, 1.2]} /> : null}
    <Person p={[2.4, 0, -2.0]} h={3.5} look={poisson} f={f + 11} pose={{ mood: idea > 0.3 ? "grin" : t < 30.0 ? "smile" : "worry", lookX: -1, flip: true, tilt: idea > 0 ? 0.1 * idea : 0, squash: idea > 0 ? -0.1 * Math.sin(idea * Math.PI) : 0, arms: idea > 0.5 ? "up" : undefined, armK: idea > 0.5 ? seg(t, 32.3, 32.5) : 0, nerv: 0.3 }} />
    <FaceGroup p={[2.4, 0, -2.0]}><Bulb p={[0.1, 4.6 + 0.2 * idea, 0.2]} s={idea + 0.001} on={t > 32.2 ? 1 : 0} /></FaceGroup>
  </>);
};
const RoundTableLocal: React.FC<{ p: V3 }> = RoundTable;
void Envelope; void Chair; void camAt; void Lectern; void Newspaper; void Flag; void toWorld; void lustigHat; void Calendar; void Clock;
