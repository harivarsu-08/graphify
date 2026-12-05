// DAM Short — part B: scenes 7-12 (trapped heat, the stress, Hoover, the pipes, the ending)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, INK } from "../style/toon";
import { Person, Lights, seg, lerp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Dust } from "../style/props";
import { Cam } from "../style/extra";
import { Slab } from "../style/extra7";
import { Hourglass } from "../style/extra7";
import { DamWall, HeatBlock, Dam3D } from "../style/extra9";
import { Ctx } from "./LustigShared";
import { engC, engR, kk, kd, Hills } from "./DamA";

const E = Easing, pop = (t: number, a: number) => seg(t, a, a + 0.26, E.out(E.back(3)));
const Lab: React.FC<{ warm?: string }> = ({ warm = "#fff0d0" }) => (<><Lights warm={warm} /><Floor kind="tile" a="#3a4a5a" b="#334352" unit={1.4} w={30} d={24} /><WallDoor z={-7} W={28} kind="plain" a="#2a3a4a" b="#243242" base="#10181e" /></>);
const Out: React.FC<{ sky?: string }> = ({ sky = "#7ec8f0" }) => (<><Lights warm="#fff0d0" /><Floor kind="plank" a="#4a8a3a" b="#438036" unit={1.4} w={40} d={30} /><Box p={[0, 4.5, -14.5]} s={[60, 16, 0.4]} color={sky} line={0} /><Hills /></>);

/* S7 22.95 – 29.42 "In a giant pour, that heat has nowhere to go. The core got scorching hot while the outside stayed cool." */
export const S7 = ({ t, f }: Ctx) => {
  const tr = pop(t, 23.11), co = pop(t, 26.58), ou = pop(t, 27.99), hot = seg(t, 23.5, 27.0, E.out(E.cubic));
  return (<>
    <Cam t={t} keys={kk(22.9, 29.5, [0, 3.3, 9.0], [0, 3.5, -2.2], [0, 3.3, 7.6], [0, 3.6, -2.2], 56, 50)} />
    <Lab warm="#ffc8a0" />
    <HeatBlock p={[0, 3.7, -2.6]} s={3.6} hot={hot} />
    <Glow p={[0, 3.7, -2.2]} r={5} color="rgba(255,80,30,1)" o={0.35 * hot} />
    <group position={[0, 5.8, -1.0]} scale={pop(t, 23.0) + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.4]} text="INSIDE THE CONCRETE" bg="#ffffff" fg="#1b1b2a" size={30} /></group>
    <group position={[0, 6.55, -1.0]} scale={tr + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="NOWHERE TO GO" bg="#e5233a" fg="#fff" size={46} /></group>
    <group position={[0, 3.7, -1.0]} scale={co + 0.001}><Slab p={[0, 0, 0]} s={[1.7, 0.5]} text="CORE: HOT" bg="#e5233a" fg="#fff" size={36} /></group>
    <group position={[0, 2.5, -1.0]} scale={ou + 0.001}><Slab p={[0, 0, 0]} s={[2.0, 0.5]} text="OUTSIDE: COOL" bg="#2f9be0" fg="#fff" size={34} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,190,150,.8)" />
  </>);
};

/* S8 29.42 – 36.65 "Hot concrete expands. Cool concrete doesn't. The stress tore the wall apart, and water leaked through within weeks." */
export const S8 = ({ t, f }: Ctx) => {
  const ex = seg(t, 29.67, 30.8, E.out(E.cubic)), hx = pop(t, 29.67) * (t > 31.3 ? 0 : 1), cl = pop(t, 31.41) * (t > 32.5 ? 0 : 1), st = pop(t, 32.67) * (t > 35.5 ? 0 : 1), crack = seg(t, 33.19, 34.6, E.in(E.quad)), lk = pop(t, 35.93), drip = seg(t, 34.56, 36.6);
  return (<>
    <Cam t={t} keys={kk(29.3, 36.7, [0, 3.3, 9.0], [0, 3.5, -2.2], [0, 3.3, 7.4], [0, 3.6, -2.2], 56, 50)} impacts={[[32.67, 0.03], [33.93, 0.05]]} />
    <Lab warm="#ffc8a0" />
    <HeatBlock p={[0, 3.7, -2.6]} s={3.6} hot={1} expand={ex} crack={crack} />
    {drip > 0 ? Array.from({ length: 8 }, (_, i) => <Ball key={i} p={[-1.3 + i * 0.37, 1.9 - ((f * 0.1 + i * 0.35) % 1.8) * drip, -2.3]} r={0.1} color="#3ab0ff" ink={0} />) : null}
    <group position={[0, 5.8, -1.0]} scale={pop(t, 29.5) + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.4]} text="INSIDE THE CONCRETE" bg="#ffffff" fg="#1b1b2a" size={30} /></group>
    <group position={[0, 6.55, -1.0]} scale={hx + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="HOT = EXPANDS" bg="#e5233a" fg="#fff" size={44} /></group>
    <group position={[0, 6.55, -1.0]} scale={cl + 0.001}><Slab p={[0, 0, 0]} s={[3.2, 0.65]} text="COOL = DOESN'T" bg="#2f9be0" fg="#fff" size={44} /></group>
    <group position={[0, 6.55, -1.0]} scale={st + 0.001}><Slab p={[0, 0, 0]} s={[2.6, 0.75]} text="STRESS!" bg="#1b1b2a" fg="#ff3b3b" size={62} rot={[0, 0, -0.04]} /></group>
    <group position={[0, 6.55, -1.0]} scale={lk + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.7]} text="LEAKING" bg="#2f9be0" fg="#fff" size={54} /></group>
    <Dust t={t} area={[6, 5, 4]} color="rgba(255,190,150,.8)" />
  </>);
};

/* S9 36.65 – 42.74 "Engineers knew this risk. Hoover Dam would have taken about 125 years to cool on its own." */
export const S9 = ({ t, f }: Ctx) => {
  const hv = pop(t, 38.29), yr = pop(t, 39.74), n = Math.round(125 * seg(t, 39.74, 41.1, E.out(E.cubic)));
  return (<>
    <Cam t={t} keys={kd(36.6, 42.8)} />
    <Out />
    <Dam3D p={[0, 0, -5.0]} h={4.0} grid={[6, 5]} />
    <Person p={[-1.45, 0, -0.8]} h={3.2} look={engC} f={f} pose={{ mood: "smile", lookX: 0.6, arms: "point", armK: seg(t, 36.8, 37.2) }} />
    <group position={[0, 6.0, -1.0]} scale={hv + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.65]} text="HOOVER DAM" bg="#1b1b2a" fg="#ffd23a" size={50} /></group>
    <group position={[0.3, 3.2, -2.0]} scale={yr + 0.001}><CanvasPlane p={[0, 0, 0]} s={[3.0, 1.0]} px={[360, 120]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 66px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(`${n} YEARS`, W / 2, H / 2 + 4); }} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S10 42.74 – 46.44 "So they buried hundreds of miles of cooling pipes inside it." */
export const S10 = ({ t, f }: Ctx) => {
  const pp = seg(t, 43.46, 45.9, E.linear), mi = pop(t, 43.81), cp = pop(t, 44.97);
  return (<>
    <Cam t={t} keys={kd(42.7, 46.5)} />
    <Out />
    <Dam3D p={[0, 0, -5.0]} grid={[6, 5]} pipes={pp} />
    <Person p={[-1.6, 0, -0.8]} h={3.0} look={engC} f={f} pose={{ mood: "grin", lookX: 0.6, arms: "up", armK: seg(t, 45.2, 45.6) }} />
    <group position={[0, 5.7, -1.0]} scale={mi + 0.001}><Slab p={[0, 0, 0]} s={[3.4, 0.62]} text="HUNDREDS OF MILES" bg="#1b1b2a" fg="#ffd23a" size={42} /></group>
    <group position={[0, 5.0, -1.0]} scale={cp + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.62]} text="COOLING PIPES" bg="#2f9be0" fg="#fff" size={44} /></group>
    {Array.from({ length: 6 }, (_, i) => pp > 0.3 ? <Ball key={i} p={[-2.0 + ((f * 0.07 + i * 0.7) % 4), 2.0 + (i % 5) * 0.55, -2.4]} r={0.07} color="#9ad8ff" ink={0} /> : null)}
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S11 46.44 – 49.5 "The careful engineer's slow dam still stands." */
export const S11 = ({ t, f }: Ctx) => {
  const ss = pop(t, 48.74), up = seg(t, 48.74, 49.1);
  return (<>
    <Cam t={t} keys={kd(46.4, 49.6)} />
    <Out />
    <Glow p={[0, 5, -3]} r={8} color="rgba(255,250,200,1)" o={0.3} />
    <Dam3D p={[0, 0, -5.0]} grid={[6, 4]} />
    <Person p={[0, 0, -0.8]} h={4.1} look={engC} f={f} pose={{ mood: "grin", lookX: 0, arms: t < 48.7 ? "chest" : "up", armK: t < 48.7 ? 1 : up, air: 0.06 * up * Math.abs(Math.sin(f * 0.3)) }} />
    <group position={[0, 5.9, -1.0]} scale={ss + 0.001}><Slab p={[0, 0, 0]} s={[3.0, 0.7]} text="STILL STANDS" bg="#1f9a4a" fg="#fff" size={52} /></group>
    <Dust t={t} area={[6, 5, 4]} />
  </>);
};

/* S12 49.5 – 52.6 "Speed built one dam. Science built the other." */
export const S12 = ({ t, f }: Ctx) => {
  const sp = pop(t, 49.5) * (t > 51.0 ? 0 : 1), sc = pop(t, 51.06), a = t < 51.06;
  return (<>
    <Cam t={t} keys={kd(49.4, 52.7)} />
    <Out />
    {a ? <Dam3D p={[0, 0, -5.0]} crack={1} leak={0.9} tint="#a8acb4" /> : <Dam3D p={[0, 0, -5.0]} grid={[6, 4]} pipes={1} />}
    {a ? <Person p={[-1.3, 0, -0.8]} h={3.3} look={engR} f={f} pose={{ mood: "shock", lookX: 0.4, arms: "head", armK: 1, nerv: 0.5 }} /> : <Person p={[1.3, 0, -0.8]} h={3.3} look={engC} f={f + 4} pose={{ mood: "grin", lookX: -0.4, flip: true, arms: "up", armK: 1 }} />}
    <group position={[0, 5.9, -1.0]} scale={sp + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.75]} text="SPEED" bg="#e08a2a" fg="#fff" size={62} /></group>
    <group position={[0, 5.9, -1.0]} scale={sc + 0.001}><Slab p={[0, 0, 0]} s={[2.9, 0.75]} text="SCIENCE" bg="#1f9a4a" fg="#fff" size={58} /></group>
    <Dust t={t} area={[6, 5, 4]} />{void [Cyl, SideWall, lerp, Hourglass]}
  </>);
};
