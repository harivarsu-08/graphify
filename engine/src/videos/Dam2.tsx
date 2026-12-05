// DAM Short v2 — richer sets, dam cross-section science, calendar/thermometer, speech bubbles, varied camera. 9:16 720x1280, 12 scenes.
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile, Easing } from "remotion";
import { Box, Ball, CanvasPlane } from "../style/toon";
import { Person, Lights, Grade, seg, lerp, V3 } from "../style/kit";
import { Floor, WallDoor, Glow, Dust } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Slab } from "../style/extra7";
import { Headline } from "../style/extra9";
import { Dam3D2, DamSection, Bubble, BigNum, CalFlip, ThermoBig, Crane } from "../style/extra10";
import { Captions } from "../Main";
import { Scene, FPS, Trans, Ctx, crowd } from "./LustigShared";
import { engC, engR, mayorL, Hills } from "./DamA";

const E = Easing, pop = (t: number, a: number) => seg(t, a, a + 0.26, E.out(E.back(3))), io = E.inOut(E.sin);
const K = (list: [number, V3, V3, number][]): Key[] => list.map(([t, pos, look, fov]) => ({ t, pos, look, fov }));
const Out: React.FC<{ sky?: string; warm?: string }> = ({ sky = "#7ec8f0", warm = "#fff0d0" }) => (<>
  <Lights warm={warm} /><Floor kind="plank" a="#4a8a3a" b="#438036" unit={1.4} w={44} d={34} />
  <Box p={[0, 5, -16]} s={[70, 18, 0.4]} color={sky} line={0} /><Hills z={-13} />
  {[[-6, 8.4], [3, 9.2], [8, 7.8]].map(([x, y], i) => <group key={i} position={[x, y, -14]}><Ball p={[0, 0, 0]} r={0.9} color="#fff" ink={0} /><Ball p={[0.9, -0.15, 0]} r={0.7} color="#fff" ink={0} /><Ball p={[-0.9, -0.2, 0]} r={0.65} color="#fff" ink={0} /></group>)}
  <Glow p={[5, 8, -13]} r={5} color="rgba(255,250,200,1)" o={0.5} />
</>);
const Lab: React.FC<{ warm?: string }> = ({ warm = "#fff0d0" }) => (<><Lights warm={warm} /><Floor kind="tile" a="#3a4a5a" b="#334352" unit={1.4} w={30} d={24} /><WallDoor z={-7} W={28} kind="plain" a="#2a3a4a" b="#243242" base="#10181e" /></>);

/* S1 0 – 2.45 "Two engineers raced to build a dam." establishing wide shot, construction site */
export const S1 = ({ t, f }: Ctx) => {
  const a = pop(t, 0.33), b = pop(t, 0.91), r = pop(t, 1.83), bb = pop(t, 1.0), bc = pop(t, 1.55);
  return (<>
    <Cam t={t} keys={K([[-0.1, [3.8, 6.4, 12.5], [0, 2.4, -4], 58], [2.5, [1.2, 4.0, 9.0], [0, 2.4, -3.2], 52]])} />
    <Out /><Dam3D2 p={[0, 0, -6]} built={0.5} lake={false} gates={false} f={f} />
    <Crane p={[-2.8, 0, -3.8]} s={0.8} load={0.5} f={f} /><Crane p={[3.2, 0, -3.8]} s={0.7} load={0.2} f={f + 9} />
    <Person p={[-1.3, 0, -1.0]} h={3.5} look={engC} f={f} pose={{ mood: "smile", lookX: 0.5, arms: "chest", armK: 1 }} />
    <Person p={[1.3, 0, -1.0]} h={3.5} look={engR} f={f + 5} pose={{ mood: "grin", lookX: -0.5, flip: true, arms: "chest", armK: 1, squash: 0.02 * Math.sin(f * 0.3) }} />
    <group position={[-1.2, 4.5, -0.6]} scale={a + 0.001}><Slab p={[0, 0, 0]} s={[1.7, 0.5]} text="CAREFUL" bg="#2f6bd0" fg="#fff" size={40} /></group>
    <group position={[1.2, 4.5, -0.6]} scale={b + 0.001}><Slab p={[0, 0, 0]} s={[1.7, 0.5]} text="FAST" bg="#e08a2a" fg="#fff" size={44} /></group>
    <group position={[0, 5.7, -0.6]} scale={r + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.6]} text="DAM RACE" bg="#1b1b2a" fg="#ffd23a" size={50} /></group>
    <group position={[1.3, 3.8, -0.4]} scale={(t > 1.0 ? bb : 0) + 0.001}><Bubble p={[0, 0, 0]} w={1.8} h={0.7} text="I'LL WIN!" tail="l" /></group>
    <group position={[-1.3, 3.6, -0.4]} scale={(t > 1.55 ? bc : 0) + 0.001}><Bubble p={[0, 0, 0]} w={1.9} h={0.7} text="WE'LL SEE" tail="r" /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S2 2.45 – 8.86 small blocks + cold water pipes: close low-angle, crane, blocks with coiled pipes */
export const S2 = ({ t, f }: Ctx) => {
  const sb = pop(t, 4.1) * (t > 6.2 ? 0 : 1), cw = pop(t, 6.28), pk = seg(t, 6.3, 8.4, E.linear);
  const cols = 4, rows = 3;
  return (<>
    <Cam t={t} keys={K([[2.4, [-1.6, 2.4, 6.6], [0, 2.8, -4.8], 54], [6.2, [0.4, 3.0, 6.0], [0, 2.9, -4.8], 50], [8.9, [1.8, 3.6, 6.4], [0, 3.0, -4.8], 50]])} />
    <Out /><Dam3D2 p={[0, 0, -6]} built={0} lake={false} gates={false} f={f} />
    <Crane p={[3.4, 0, -4.4]} s={0.9} load={seg(t, 3.0, 4.4)} f={f} />
    {Array.from({ length: cols * rows }, (_, i) => { const r = Math.floor(i / cols), cI = i % cols, u = seg(t, 4.43 + i * 0.26, 4.43 + i * 0.26 + 0.22, E.out(E.back(2))); if (u <= 0) return null; return (<group key={i} position={[-1.7 + cI * 1.14, 0.55 + r * 0.95, -5.0]} scale={u}>
      <Box p={[0, 0, 0]} s={[1.1, 0.92, 1.1]} color="#b7bcc6" line={3} />
      {t > 6.3 ? <><Box p={[0, 0.18, 0.56]} s={[0.95 * seg(t, 6.3 + i * 0.14, 6.7 + i * 0.14), 0.07, 0.02]} color="#2f9be0" line={0} /><Box p={[0, -0.18, 0.56]} s={[0.95 * seg(t, 6.45 + i * 0.14, 6.85 + i * 0.14), 0.07, 0.02]} color="#2f9be0" line={0} /></> : null}
    </group>); })}
    <Person p={[-0.4, 0, -1.2]} h={3.6} look={engC} f={f} pose={{ mood: "smile", lookX: 0.4, arms: "point", armK: seg(t, 2.8, 3.2), squash: 0.015 * Math.sin(f * 0.25) }} />
    <group position={[0, 5.0, -0.6]} scale={sb + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="SMALL BLOCKS" bg="#ffd23a" fg="#1b1b2a" size={48} /></group>
    <group position={[0, 5.0, -0.6]} scale={cw + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.65]} text="COLD WATER PIPES" bg="#2f9be0" fg="#fff" size={44} /></group>
    {pk > 0 ? Array.from({ length: 8 }, (_, i) => <Ball key={i} p={[-1.9 + ((f * 0.06 + i * 0.5) % 3.8), 0.55 + (i % 3) * 0.95 + (i % 2 ? 0.18 : -0.18), -4.4]} r={0.07} color="#9ad8ff" ink={0} />) : null}
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S3 8.86 – 14.06 rival laughs; one giant pour; time-lapse calendar; dam finished months early */
export const S3 = ({ t, f }: Ctx) => {
  const g = seg(t, 10.34, 12.6, E.out(E.cubic)), one = pop(t, 11.5), me = pop(t, 13.0), bu = seg(t, 9.5, 9.76, E.out(E.back(3))) * (t > 11.2 ? 0 : 1);
  const days = Math.round(90 * seg(t, 11.0, 13.2, E.out(E.cubic)));
  return (<>
    <Cam t={t} keys={K([[8.8, [-3.4, 3.4, 8.4], [0, 2.6, -4.2], 56], [11.5, [0.2, 4.2, 9.6], [0, 2.6, -4.4], 54], [14.1, [3.2, 4.4, 8.8], [0, 2.8, -4.4], 52]])} />
    <Out /><Dam3D2 p={[0, 0, -5.4]} built={g} lake={g >= 1} f={f} />
    <Crane p={[-3.2, 0, -3.6]} s={0.9} load={1 - g} f={f} />
    {g > 0 && g < 1 ? Array.from({ length: 8 }, (_, i) => <Ball key={i} p={[Math.sin(f * 0.5 + i) * 1.3, 4.6 - ((f * 0.2 + i * 0.9) % 3.2), -4.8]} r={0.15} color="#8a8f98" ink={0.02} />) : null}
    <Person p={[-1.9, 0, -0.8]} h={3.4} look={engR} f={f} pose={{ mood: t < 10.2 ? "laugh" : "grin", lookX: 0.6, arms: t < 10.2 ? "chest" : "up", armK: t < 10.2 ? 1 : seg(t, 12.3, 12.6), squash: 0.02 * Math.sin(f * 0.6) }} />
    <Person p={[2.0, 0, -0.8]} h={2.9} look={engC} f={f + 6} pose={{ mood: t < 12 ? "worry" : "deadpan", lookX: -0.7, flip: true, hunch: 0.2 }} />
    <group position={[-1.1, 4.0, -0.4]} scale={bu + 0.001}><Bubble p={[0, 0, 0]} w={2.5} h={0.8} text="HA! SMALL BLOCKS?" tail="l" /></group>
    <group position={[0, 6.4, -0.6]} scale={one + 0.001}><Slab p={[0, 0, 0]} s={[2.8, 0.6]} text="ONE POUR" bg="#e08a2a" fg="#fff" size={52} /></group>
    <group position={[-1.3, 4.1, -0.5]} scale={(t > 11.0 ? 1 : 0) + 0.001}><CalFlip p={[0, 0, 0]} day={Math.max(1, days)} label="DAYS" s={0.7} /></group>
    <group position={[0, 5.5, -0.6]} scale={me + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.6]} text="MONTHS EARLY" bg="#1f9a4a" fg="#fff" size={46} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S4 14.06 – 17.45 celebration on the dam, orbiting camera, newspaper */
export const S4 = ({ t, f }: Ctx) => {
  const np = seg(t, 15.31, 15.62, E.out(E.back(3))), ch = seg(t, 14.5, 14.8), bb = pop(t, 14.52);
  return (<>
    <Cam t={t} keys={K([[14.0, [5.0, 3.0, 8.4], [0, 3.0, -4.2], 56], [17.5, [-2.4, 3.8, 8.6], [0, 3.2, -4.2], 52]])} />
    <Out warm="#ffe8c0" /><Dam3D2 p={[0, 0, -6]} f={f} />
    <Person p={[0, 0, -1.4]} h={3.8} look={mayorL} f={f} pose={{ mood: "grin", lookX: 0, arms: "up", armK: ch, air: 0.05 * Math.abs(Math.sin(f * 0.4)) * ch }} />
    {[-1.9, 1.9].map((x, i) => <Person key={i} p={[x, 0, -1.0]} h={3.0} look={crowd[(i * 3 + 2) % 8]} f={f + i * 5} pose={{ mood: "laugh", arms: "up", armK: ch, air: 0.06 * Math.abs(Math.sin(f * 0.5 + i)) * ch, flip: x > 0 }} />)}
    <group position={[1.0, 4.3, -0.8]} scale={(t > 14.5 ? bb : 0) * (t > 15.3 ? 0 : 1) + 0.001}><Bubble p={[0, 0, 0]} w={2.4} h={0.8} text="FINISHED EARLY!" tail="l" /></group>
    <group position={[0, 5.5, -0.8]} scale={np + 0.001}><Headline p={[0, 0, 0]} w={2.0} h={2.4} head="GENIUS!" sub="DAM DONE EARLY" /></group>
    {ch > 0 ? Array.from({ length: 16 }, (_, i) => <Ball key={i} p={[-2.6 + ((i * 37) % 52) / 10, 6.4 - ((f * 0.12 + i * 0.7) % 6.4), -1.6]} r={0.09} color={["#e5233a", "#ffd23a", "#2f6bd0", "#2fa86a"][i % 4]} ink={0} />) : null}
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S5 17.45 – 20.06 time passes (calendar), push-in, the dam cracks and sprays */
export const S5 = ({ t, f }: Ctx) => {
  const lt = pop(t, 17.45) * (t > 19.3 ? 0 : 1), ck = pop(t, 19.41), crack = seg(t, 18.4, 20.0, E.in(E.quad)), wk = Math.max(1, Math.round(8 * seg(t, 17.5, 19.3, E.linear)));
  return (<>
    <Cam t={t} keys={K([[17.4, [0.6, 4.0, 11.0], [0, 2.6, -4.6], 56], [20.1, [0, 3.0, 6.4], [0, 2.4, -4.6], 46]])} impacts={[[19.41, 0.06]]} />
    <Out sky="#9aa8b8" warm="#d8d8e8" /><Dam3D2 p={[0, 0, -6]} crack={crack} leak={seg(t, 19.5, 20.1)} f={f} />
    <Person p={[-2.0, 0, -0.8]} h={3.0} look={mayorL} f={f} pose={{ mood: t < 19.4 ? "smile" : "shock", lookX: 0.6, arms: t < 19.4 ? "chest" : "head", armK: t < 19.4 ? 1 : seg(t, 19.4, 19.7), nerv: t > 19.4 ? 0.7 : 0 }} />
    <group position={[-1.6, 4.6, -0.5]} scale={(t > 17.6 ? 1 : 0) * (t > 19.3 ? 0 : 1) + 0.001}><CalFlip p={[0, 0, 0]} day={wk} label="WEEK" s={0.9} /></group>
    <group position={[0.6, 6.0, -0.6]} scale={lt + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="SOME TIME LATER" bg="#1b1b2a" fg="#ffd23a" size={44} /></group>
    <group position={[0.4, 6.0, -0.6]} scale={ck + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.75]} text="CRACK!" bg="#e5233a" fg="#fff" size={64} rot={[0, 0, -0.05]} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(220,220,235,.8)" />
  </>);
};

/* S6 20.06 – 22.95 inside the dam wall while it cures: temperature climbs */
export const S6 = ({ t, f }: Ctx) => {
  const dr = pop(t, 20.95) * (t > 21.95 ? 0 : 1), hu = pop(t, 22.05), lvl = seg(t, 22.05, 22.9, E.out(E.cubic)), tg = pop(t, 20.2);
  return (<>
    <Cam t={t} keys={K([[20.0, [0, 3.6, 9.4], [0, 3.6, -2.6], 56], [23.0, [0, 3.6, 8.0], [0, 3.6, -2.6], 50]])} />
    <Lab warm={t > 22 ? "#ffb890" : "#fff0d0"} />
    <DamSection p={[-0.7, 3.5, -2.6]} w={3.4} h={3.0} hot={seg(t, 22.05, 22.9) * 0.55} />
    <ThermoBig p={[2.2, 3.4, -2.4]} level={lvl * 0.5 + 0.0} t0={20} t1={80} h={3.4} />
    <Glow p={[-0.7, 3.5, -2.2]} r={4} color="rgba(255,80,30,1)" o={0.4 * lvl} />
    <group position={[0, 5.8, -0.8]} scale={tg + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.4]} text="INSIDE THE DAM WALL" bg="#ffffff" fg="#1b1b2a" size={30} /></group>
    <group position={[0, 6.55, -0.8]} scale={dr + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.65]} text="NOT DRYING" bg="#1b1b2a" fg="#9ad8ff" size={50} /></group>
    <group position={[0, 6.55, -0.8]} scale={hu + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.7]} text="HEATS UP" bg="#e5233a" fg="#fff" size={56} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,190,150,.8)" />
  </>);
};

/* S7 22.95 – 29.42 trapped heat: hot core, cool surface */
export const S7 = ({ t, f }: Ctx) => {
  const tr = pop(t, 23.11), hot = seg(t, 23.4, 27.0, E.out(E.cubic)), trap = seg(t, 24.4, 25.0), tg = pop(t, 23.0);
  return (<>
    <Cam t={t} keys={K([[22.9, [0.6, 3.6, 9.2], [0, 3.7, -2.6], 56], [29.5, [-0.4, 3.8, 7.8], [0, 3.7, -2.6], 48]])} />
    <Lab warm="#ffc8a0" />
    <DamSection p={[0, 3.6, -2.6]} w={4.6} h={4.0} hot={hot} trap={trap} coreTxt={t > 26.58 ? "CORE 70°C" : undefined} surfTxt={t > 27.99 ? "SURFACE 20°C" : undefined} />
    <Glow p={[0.4, 3.6, -2.2]} r={5} color="rgba(255,80,30,1)" o={0.3 * hot} />
    <group position={[0, 5.9, -0.8]} scale={tg + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.4]} text="INSIDE THE DAM WALL" bg="#ffffff" fg="#1b1b2a" size={30} /></group>
    <group position={[0, 6.55, -0.8]} scale={tr + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="NOWHERE TO GO" bg="#e5233a" fg="#fff" size={46} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,190,150,.8)" />
  </>);
};

/* S8 29.42 – 36.65 expansion, stress, cracking inside the wall, then water leaking through the dam */
export const S8 = ({ t, f }: Ctx) => {
  const ex = seg(t, 29.67, 30.8, E.out(E.cubic)), hx = pop(t, 29.67) * (t > 31.3 ? 0 : 1), cl = pop(t, 31.41) * (t > 32.5 ? 0 : 1), st = pop(t, 32.67) * (t > 34.3 ? 0 : 1), crack = seg(t, 33.19, 34.4, E.in(E.quad)), lk = pop(t, 35.93), inside = t < 34.45;
  return (<>
    <Cam t={t} keys={inside ? K([[29.3, [0, 3.7, 9.0], [0, 3.7, -2.6], 56], [34.4, [0, 3.7, 7.6], [0, 3.7, -2.6], 48]]) : K([[34.45, [2.2, 3.6, 9.2], [0, 2.6, -4.6], 54], [36.7, [-1.2, 3.2, 7.2], [0, 2.4, -4.6], 48]])} impacts={[[32.67, 0.03], [33.93, 0.05]]} />
    {inside ? <><Lab warm="#ffc8a0" /><DamSection p={[0, 3.6, -2.6]} w={4.6} h={4.0} hot={1} expand={ex} crack={crack} /></> : <><Out sky="#9aa8b8" warm="#d8d8e8" /><Dam3D2 p={[0, 0, -6]} crack={1} leak={seg(t, 34.5, 35.4)} f={f} /></>}
    <group position={[0, 6.55, -0.8]} scale={hx + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="HOT = EXPANDS" bg="#e5233a" fg="#fff" size={44} /></group>
    <group position={[0, 6.55, -0.8]} scale={cl + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="COOL = DOESN'T" bg="#2f9be0" fg="#fff" size={44} /></group>
    <group position={[0, 6.55, -0.8]} scale={st + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.75]} text="STRESS!" bg="#1b1b2a" fg="#ff3b3b" size={62} rot={[0, 0, -0.04]} /></group>
    <group position={[0, 6.2, -0.8]} scale={lk + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.7]} text="LEAKING" bg="#2f9be0" fg="#fff" size={54} /></group>
    {inside ? <group position={[0, 5.9, -0.8]} scale={pop(t, 29.5)}><Slab p={[0, 0, 0]} s={[2.9, 0.4]} text="INSIDE THE DAM WALL" bg="#ffffff" fg="#1b1b2a" size={30} /></group> : null}
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,190,150,.8)" />
  </>);
};

/* S9 36.65 – 42.74 Hoover Dam: sweeping low shot, tiny people on the crest for scale, 125 YEARS */
export const S9 = ({ t, f }: Ctx) => {
  const hv = pop(t, 38.29), yr = pop(t, 39.74), n = Math.round(125 * seg(t, 39.74, 41.1, E.out(E.cubic)));
  return (<>
    <Cam t={t} keys={K([[36.6, [-4.2, 2.2, 10.0], [0, 3.4, -5], 58], [42.8, [4.0, 3.8, 9.4], [0, 3.4, -5], 52]])} />
    <Out /><Dam3D2 p={[0, 0, -6]} h={4.4} w={5.0} f={f} />
    {[-0.9, 0.5, 1.4].map((x, i) => <Person key={i} p={[x, 4.52, -5.0]} h={0.8} look={crowd[(i * 2 + 1) % 8]} f={f + i * 4} pose={{ mood: "smile", arms: "chest", armK: 1 }} shadow={false} />)}
    <Person p={[-1.6, 0, -1.0]} h={3.0} look={engC} f={f} pose={{ mood: "smile", lookX: 0.6, arms: "point", armK: seg(t, 36.8, 37.2) }} />
    <group position={[0, 6.2, -0.6]} scale={hv + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.65]} text="HOOVER DAM" bg="#1b1b2a" fg="#ffd23a" size={50} /></group>
    <group position={[0.3, 2.7, -0.5]} scale={yr + 0.001}><BigNum p={[0, 0, 0]} w={3.4} h={1.2} text={`${n} YEARS`} color="#ff5a3a" /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S10 42.74 – 46.44 X-ray of the dam with cooling pipes growing through the wall */
export const S10 = ({ t, f }: Ctx) => {
  const pp = seg(t, 43.46, 45.9, E.linear), mi = pop(t, 43.81), cp = pop(t, 44.97);
  return (<>
    <Cam t={t} keys={K([[42.7, [-0.8, 3.6, 9.4], [0, 3.6, -2.6], 56], [46.5, [0.6, 3.7, 7.8], [0, 3.6, -2.6], 48]])} />
    <Lab />
    <DamSection p={[0, 3.6, -2.6]} w={4.6} h={4.0} pipes={pp} />
    <group position={[0, 5.9, -0.8]} scale={pop(t, 42.8) * (t > 44.9 ? 0 : 1) + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.4]} text="X-RAY OF THE DAM" bg="#ffffff" fg="#1b1b2a" size={30} /></group>
    <group position={[0, 6.55, -0.8]} scale={mi + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.62]} text="HUNDREDS OF MILES" bg="#1b1b2a" fg="#ffd23a" size={42} /></group>
    <group position={[0, 5.9, -0.8]} scale={cp + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.55]} text="COOLING PIPES" bg="#2f9be0" fg="#fff" size={44} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S11 46.44 – 49.5 hero shot: the careful engineer's dam still stands */
export const S11 = ({ t, f }: Ctx) => {
  const ss = pop(t, 48.74), up = seg(t, 48.74, 49.1), bb = pop(t, 47.0);
  return (<>
    <Cam t={t} keys={K([[46.4, [0, 1.6, 8.6], [0, 3.2, -4.6], 56], [49.6, [0, 2.8, 6.0], [0, 3.6, -4.6], 52]])} />
    <Out /><Glow p={[0, 5, -3]} r={8} color="rgba(255,250,200,1)" o={0.3} />
    <Dam3D2 p={[0, 0, -6]} f={f} />
    <Person p={[0, 0, -1.2]} h={4.0} look={engC} f={f} pose={{ mood: "grin", lookX: 0, arms: t < 48.7 ? "chest" : "up", armK: t < 48.7 ? 1 : up, air: 0.06 * up * Math.abs(Math.sin(f * 0.3)) }} />
    <group position={[0.55, 4.7, -0.8]} scale={(t > 47.0 ? bb : 0) * (t > 48.6 ? 0 : 1) + 0.001}><Bubble p={[0, 0, 0]} w={2.4} h={0.8} text="SLOW & SAFE" tail="l" /></group>
    <group position={[0, 6.1, -0.8]} scale={ss + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.7]} text="STILL STANDS" bg="#1f9a4a" fg="#fff" size={52} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S12 49.5 – 52.6 SPEED (cracked, spraying) vs SCIENCE (intact) */
export const S12 = ({ t, f }: Ctx) => {
  const sp = pop(t, 49.5) * (t > 51.0 ? 0 : 1), sc = pop(t, 51.06), a = t < 51.06;
  return (<>
    <Cam t={t} keys={K([[49.4, [2.2, 4.0, 9.6], [0, 2.6, -4.6], 56], [52.7, [-1.0, 3.6, 8.2], [0, 2.6, -4.6], 50]])} />
    <Out sky={a ? "#9aa8b8" : "#7ec8f0"} />
    {a ? <Dam3D2 p={[0, 0, -6]} crack={1} leak={1} tint="#a8acb4" f={f} /> : <Dam3D2 p={[0, 0, -6]} f={f} />}
    {a ? <Person p={[-1.3, 0, -0.8]} h={3.3} look={engR} f={f} pose={{ mood: "shock", lookX: 0.4, arms: "head", armK: 1, nerv: 0.5 }} /> : <Person p={[1.3, 0, -0.8]} h={3.3} look={engC} f={f + 4} pose={{ mood: "grin", lookX: -0.4, flip: true, arms: "up", armK: 1 }} />}
    <group position={[0, 6.0, -0.8]} scale={sp + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.75]} text="SPEED" bg="#e08a2a" fg="#fff" size={62} /></group>
    <group position={[0, 6.0, -0.8]} scale={sc + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.75]} text="SCIENCE" bg="#1f9a4a" fg="#fff" size={58} /></group>
    <Dust t={t} area={[6, 5, 4]} />{void [CanvasPlane, lerp, io]}
  </>);
};

export const CUTS = [0, 2.45, 8.86, 14.06, 17.45, 20.06, 22.95, 29.42, 36.65, 42.74, 46.44, 49.5, 52.6];
const BG = ["#7ec8f0", "#7ec8f0", "#7ec8f0", "#7ec8f0", "#9aa8b8", "#2a3a4a", "#2a3a4a", "#2a3a4a", "#7ec8f0", "#2a3a4a", "#7ec8f0", "#9aa8b8"];
const TR: Trans[] = ["whip", "ghost", "zoom", "flash", "ghost", "zoom", "ghost", "whip", "ghost", "zoom", "ghost"];
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
const TINT: [number, string][] = [[2.45, "rgba(255,200,90,.06)"], [8.86, "rgba(60,150,255,.07)"], [14.06, "rgba(255,160,60,.07)"], [17.45, "rgba(255,200,90,.07)"], [20.06, "rgba(255,40,50,.08)"], [22.95, "rgba(60,150,255,.07)"], [29.42, "rgba(255,90,40,.08)"], [36.65, "rgba(255,60,50,.08)"], [42.74, "rgba(255,200,90,.06)"], [46.44, "rgba(60,150,255,.07)"], [49.5, "rgba(255,200,90,.07)"], [99, "rgba(60,200,120,.07)"]];
export const Dam2: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const tint = TINT.find(([e]) => t < e)![1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <AbsoluteFill style={{ filter: "saturate(1.22) contrast(1.06) brightness(1.0)" }}>
        {SC.map((S, i) => <Scene key={i} first={i === 0} start={CUTS[i]} end={CUTS[i + 1]} bg={BG[i]} trans={i === 0 ? "ghost" : TR[i - 1]}>{(c) => <S {...c} />}</Scene>)}
        <Grade t={t} shaft={false} tint={tint} />
      </AbsoluteFill>
      <Captions />
    </AbsoluteFill>
  );
};
