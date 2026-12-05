// DAM Short — part A: scenes 1-6 (the race, the two methods, the cheer, the crack, the heat)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, INK } from "../style/toon";
import { Person, Lights, seg, lerp, clamp, V3 } from "../style/kit";
import { Look } from "../style/puppet";
import { Floor, WallDoor, SideWall, Glow, Dust } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Slab } from "../style/extra7";
import { DamWall, HeatBlock, Thermo, Headline } from "../style/extra9";
import { Ctx, crowd } from "./LustigShared";

const E = Easing, io = E.inOut(E.sin), pop = (t: number, a: number) => seg(t, a, a + 0.26, E.out(E.back(3)));
export const engC: Look = { skin: "#f1d0b0", body: "#2f6bd0", outfit: "shirt", hair: "short", hairColor: "#2a1a10", hat: "#ffd23a", glasses: true, shoe: "#222" };
export const engR: Look = { skin: "#e0b48c", body: "#e08a2a", outfit: "shirt", hair: "short", hairColor: "#222", hat: "#ffd23a", shoe: "#222" };
export const mayorL: Look = { skin: "#f4d3b4", body: "#5a3a7a", outfit: "suit", tie: "#ffd23a", hair: "short", hairColor: "#888", hat: "#1b1b2a", badge: "#ffd23a", shoe: "#111" };
export const kk = (a: number, b: number, p0: V3, l0: V3, p1: V3, l1: V3, f0 = 56, f1 = 50): Key[] => [{ t: a, pos: p0, look: l0, fov: f0 }, { t: b, pos: p1, look: l1, fov: f1 }];
export const Hills: React.FC<{ z?: number }> = ({ z = -12 }) => (<>
  {[[-7, 5, 0], [-2, 6.4, 1], [5, 5.6, 2], [9, 4.4, 3]].map(([x, h, i]) => <group key={i} position={[x as number, 0, z]}><mesh position={[0, (h as number) / 2, 0]}><coneGeometry args={[(h as number) * 0.9, h as number, 6]} /><meshToonMaterial color={["#5a8a5a", "#6a9a6a", "#4a7a4a", "#5a8a6a"][i as number]} /></mesh></group>)}
</>);
const Sky: React.FC<{ a?: string }> = ({ a = "#7ec8f0" }) => (<><Box p={[0, 4.5, -14.5]} s={[60, 16, 0.4]} color={a} line={0} /><Glow p={[4, 7, -13]} r={5} color="rgba(255,250,200,1)" o={0.5} /></>);
const Grass: React.FC = () => <Floor kind="plank" a="#4a8a3a" b="#438036" unit={1.4} w={40} d={30} />;

/* S1 0 – 2.45 "Two engineers raced to build a dam." */
export const S1 = ({ t, f }: Ctx) => {
  const a = pop(t, 0.33), b = pop(t, 0.91), r = pop(t, 1.83);
  return (<>
    <Cam t={t} keys={kk(-0.1, 2.5, [0, 2.8, 9.4], [0, 2.8, -2.2], [0, 2.8, 8.2], [0, 2.9, -2.2], 56, 50)} />
    <Lights warm="#fff0d0" /><Grass /><Sky /><Hills />
    <Box p={[0, 1.4, -5.5]} s={[8, 2.8, 1.6]} color="#b7bcc6" line={3} /><Box p={[-2.2, 3.1, -5.5]} s={[2.4, 0.8, 1.2]} color="#a0a6b2" line={3} />
    <Person p={[-1.35, 0, -1.2]} h={3.6} look={engC} f={f} pose={{ mood: "smile", lookX: 0.5, arms: "chest", armK: 1 }} />
    <Person p={[1.35, 0, -1.2]} h={3.6} look={engR} f={f + 5} pose={{ mood: "grin", lookX: -0.5, flip: true, arms: "chest", armK: 1, squash: 0.02 * Math.sin(f * 0.3) }} />
    <group position={[-1.2, 4.9, -1.0]} scale={a + 0.001}><Slab p={[0, 0, 0]} s={[1.7, 0.5]} text="CAREFUL" bg="#2f6bd0" fg="#fff" size={40} /></group>
    <group position={[1.2, 4.9, -1.0]} scale={b + 0.001}><Slab p={[0, 0, 0]} s={[1.7, 0.5]} text="FAST" bg="#e08a2a" fg="#fff" size={44} /></group>
    <group position={[0, 5.9, -1.0]} scale={r + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.6]} text="DAM RACE" bg="#1b1b2a" fg="#ffd23a" size={50} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S2 2.45 – 8.86 "One had a strange rule: pour the concrete in small blocks, and run cold water through every single one." */
export const S2 = ({ t, f }: Ctx) => {
  const sb = pop(t, 4.1) * (t > 6.2 ? 0 : 1), cw = pop(t, 6.28), pipes = seg(t, 6.3, 8.2, E.linear);
  const cols = 4, rows = 3;
  return (<>
    <Cam t={t} keys={kk(2.4, 8.9, [0, 2.9, 9.4], [0, 3.0, -2.2], [0, 3.0, 7.8], [0, 3.2, -2.2], 56, 50)} />
    <Lights warm="#fff0d0" /><Grass /><Sky /><Hills />
    {Array.from({ length: cols * rows }, (_, i) => { const r = Math.floor(i / cols), cI = i % cols, u = seg(t, 4.43 + i * 0.26, 4.43 + i * 0.26 + 0.22, E.out(E.back(2))); if (u <= 0) return null; return (<group key={i} position={[-1.4 + cI * 0.94, 2.85 + r * 0.8, -2.6]} scale={u}>
      <Box p={[0, 0, 0]} s={[0.9, 0.76, 0.9]} color="#b7bcc6" line={3} />
      {t > 6.3 ? <Box p={[0, 0, 0.46]} s={[0.78 * seg(t, 6.3 + i * 0.14, 6.7 + i * 0.14), 0.07, 0.02]} color="#2f9be0" line={0} /> : null}
    </group>); })}
    <Person p={[0, 0, -0.4]} h={3.5} look={engC} f={f} pose={{ mood: "smile", lookX: 0, arms: "point", armK: seg(t, 2.8, 3.2), squash: 0.015 * Math.sin(f * 0.25) }} />
    <group position={[0, 5.7, -1.0]} scale={sb + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="SMALL BLOCKS" bg="#ffd23a" fg="#1b1b2a" size={48} /></group>
    <group position={[0, 5.7, -1.0]} scale={cw + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.65]} text="COLD WATER PIPES" bg="#2f9be0" fg="#fff" size={44} /></group>
    {pipes > 0 ? Array.from({ length: 6 }, (_, i) => <Ball key={i} p={[-1.5 + ((f * 0.05 + i * 0.5) % 3), 3.0 + (i % 3) * 0.8, -2.1]} r={0.07} color="#9ad8ff" ink={0} />) : null}
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S3 8.86 – 14.06 "His rival laughed. He poured the whole dam in one go, and finished months early." */
export const S3 = ({ t, f }: Ctx) => {
  const g = seg(t, 10.34, 12.4, E.out(E.cubic)), one = pop(t, 11.5), me = pop(t, 13.0);
  return (<>
    <Cam t={t} keys={kk(8.8, 14.1, [0, 2.9, 9.4], [0, 3.0, -2.2], [0, 3.0, 8.0], [0, 3.1, -2.2], 56, 50)} />
    <Lights warm="#fff0d0" /><Grass /><Sky /><Hills />
    <group position={[0.4, 0.15, -3.2]} scale={[1, Math.max(0.02, g), 1]}><DamWall p={[0, 1.8, 0]} w={3.4} h={3.6} /></group>
    {g > 0 && g < 1 ? Array.from({ length: 5 }, (_, i) => <Ball key={i} p={[0.4 + Math.sin(f * 0.5 + i) * 0.5, 4.6 - ((f * 0.2 + i * 0.9) % 3) , -2.8]} r={0.14} color="#8a8f98" ink={0.02} />) : null}
    <Person p={[-2.0, 0, -1.0]} h={3.4} look={engR} f={f} pose={{ mood: t < 10.2 ? "laugh" : "grin", lookX: 0.6, arms: t < 10.2 ? "chest" : "up", armK: t < 10.2 ? 1 : seg(t, 12.3, 12.6), squash: 0.02 * Math.sin(f * 0.6) }} />
    <Person p={[2.05, 0, -1.0]} h={2.9} look={engC} f={f + 6} pose={{ mood: t < 12 ? "worry" : "deadpan", lookX: -0.7, flip: true, hunch: 0.2 }} />
    <group position={[0, 5.8, -1.0]} scale={one + 0.001}><Slab p={[0, 0, 0]} s={[2.8, 0.6]} text="ONE POUR" bg="#e08a2a" fg="#fff" size={52} /></group>
    <group position={[0, 5.1, -1.0]} scale={me + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.6]} text="MONTHS EARLY" bg="#1f9a4a" fg="#fff" size={46} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S4 14.06 – 17.45 "The mayor cheered. The newspapers called him a genius." */
export const S4 = ({ t, f }: Ctx) => {
  const np = seg(t, 15.31, 15.62, E.out(E.back(3))), ch = seg(t, 14.5, 14.8);
  return (<>
    <Cam t={t} keys={kk(14.0, 17.5, [0, 2.8, 9.2], [0, 3.0, -2.2], [0, 2.9, 7.8], [0, 3.2, -2.2], 56, 50)} />
    <Lights warm="#ffe8c0" /><Grass /><Sky /><Hills />
    <Box p={[0, 1.2, -4.6]} s={[7, 2.4, 1.2]} color="#b7bcc6" line={3} />
    <Person p={[0, 0, -1.2]} h={3.9} look={mayorL} f={f} pose={{ mood: "grin", lookX: 0, arms: "up", armK: ch, air: 0.05 * Math.abs(Math.sin(f * 0.4)) * ch }} />
    {[-1.85, 1.85].map((x, i) => <Person key={i} p={[x, 0, -1.0]} h={3.0} look={crowd[(i * 3 + 2) % 8]} f={f + i * 5} pose={{ mood: "laugh", arms: "up", armK: ch, air: 0.06 * Math.abs(Math.sin(f * 0.5 + i)) * ch, flip: x > 0 }} />)}
    <group position={[0, 5.4, -1.0]} scale={np + 0.001}><Headline p={[0, 0, 0]} w={2.0} h={2.4} head="GENIUS!" sub="DAM DONE EARLY" /></group>
    {ch > 0 ? Array.from({ length: 14 }, (_, i) => <Ball key={i} p={[-2.6 + ((i * 37) % 52) / 10, 6.4 - ((f * 0.12 + i * 0.7) % 6.4), -1.6]} r={0.09} color={["#e5233a", "#ffd23a", "#2f6bd0", "#2fa86a"][i % 4]} ink={0} />) : null}
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S5 17.45 – 20.06 "Some time later, the dam started to crack." */
export const S5 = ({ t, f }: Ctx) => {
  const lt = pop(t, 17.45) * (t > 19.3 ? 0 : 1), ck = pop(t, 19.41), crack = seg(t, 18.4, 20.0, E.in(E.quad));
  return (<>
    <Cam t={t} keys={kk(17.4, 20.1, [0, 3.0, 9.6], [0, 3.2, -2.2], [0, 3.0, 8.2], [0, 3.3, -2.2], 56, 50)} impacts={[[19.41, 0.05]]} />
    <Lights warm="#d8d8e8" /><Grass /><Sky a="#9aa8b8" /><Hills />
    <DamWall p={[0, 3.2, -3.0]} w={4.4} h={4.4} crack={crack} leak={seg(t, 19.6, 20.1)} />
    <Person p={[-2.0, 0, -0.8]} h={3.2} look={mayorL} f={f} pose={{ mood: t < 19.4 ? "smile" : "shock", lookX: 0.6, arms: t < 19.4 ? "chest" : "head", armK: t < 19.4 ? 1 : seg(t, 19.4, 19.7), nerv: t > 19.4 ? 0.7 : 0 }} />
    <group position={[0, 6.2, -1.0]} scale={lt + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="SOME TIME LATER" bg="#1b1b2a" fg="#ffd23a" size={44} /></group>
    <group position={[0.4, 6.2, -1.0]} scale={ck + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.75]} text="CRACK!" bg="#e5233a" fg="#fff" size={64} rot={[0, 0, -0.05]} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(220,220,235,.8)" />
  </>);
};

/* S6 20.06 – 22.95 "Because concrete doesn't dry. It heats up." */
export const S6 = ({ t, f }: Ctx) => {
  const dr = pop(t, 20.95) * (t > 21.95 ? 0 : 1), hu = pop(t, 22.05), lvl = seg(t, 22.05, 22.9, E.out(E.cubic));
  return (<>
    <Cam t={t} keys={kk(20.0, 23.0, [0, 3.2, 9.0], [0, 3.4, -2.2], [0, 3.2, 7.8], [0, 3.5, -2.2], 56, 50)} />
    <Lights warm={t > 22 ? "#ffb890" : "#fff0d0"} /><Floor kind="tile" a="#3a4a5a" b="#334352" unit={1.4} w={30} d={24} />
    <WallDoor z={-7} W={28} kind="plain" a="#2a3a4a" b="#243242" base="#10181e" />
    <HeatBlock p={[-0.8, 3.9, -2.6]} s={3.0} hot={seg(t, 22.05, 22.9) * 0.7} />
    <Thermo p={[1.9, 0.6, -2.0]} level={lvl} h={3.4} />
    <Glow p={[-0.8, 3.9, -2.2]} r={4} color="rgba(255,80,30,1)" o={0.4 * lvl} />
    <group position={[0, 6.0, -1.0]} scale={dr + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.65]} text="NOT DRYING" bg="#1b1b2a" fg="#9ad8ff" size={50} /></group>
    <group position={[0, 6.0, -1.0]} scale={hu + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.7]} text="HEATS UP" bg="#e5233a" fg="#fff" size={56} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,190,150,.8)" />
  </>);
};
