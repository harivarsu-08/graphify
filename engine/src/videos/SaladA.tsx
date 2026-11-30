// SALAD OIL v9 — part A: scenes 1-7 (the dipstick, the trick, the paper mountain)
import React from "react";
import { Easing } from "remotion";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "../style/toon";
import { Person, Lights, seg, lerp, clamp, V3 } from "../style/kit";
import { Look } from "../style/puppet";
import { Glow, Shaft, Dust } from "../style/props";
import { Cam, Key, FaceGroup, hand, Stars, StreetLamp, Building, Hydrant } from "../style/extra";
import { Letter } from "../style/extra2";
import { Tank, Rod, Pipe, Valve, Barrel } from "../style/extra5";
import { Ctx, WALK, Cloud } from "./LustigShared";

const E = Easing, io = E.inOut(E.sin);
export const inspector: Look = { skin: "#f1d0b0", body: "#2f6bd0", outfit: "shirt", hair: "short", hairColor: "#3a2a1a", glasses: true, hat: "#ffd23a", shoe: "#2a1a12" };
export const tino: Look = { skin: "#e0b48c", body: "#2a2a3a", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#1b1b1b", hat: "#1b1b2a", shoe: "#0b0d1a" };

/* ---------- Bayonne tank farm at dusk (shared) ---------- */
export const Farm: React.FC<{ t: number; f: number; skip?: boolean }> = ({ t, f, skip }) => (<>
  <Lights warm="#ffc890" />
  <Stars p={[0, 34, -110]} s={[300, 110]} t={t} top="#1a1460" bottom="#ff8a4a" n={40} />
  <Glow p={[30, 6, -105]} r={24} color="rgba(255,140,60,1)" o={0.85} /><Ball p={[30, 5, -108]} r={6} color="#ffd27a" ink={0} />
  <Cloud p={[-30, 26, -100]} s={6} color="#ff9ab0" /><Cloud p={[10, 30, -104]} s={7} color="#ffb090" />
  {/* Manhattan skyline across the water */}
  {Array.from({ length: 16 }, (_, i) => <Building key={i} p={[-60 + i * 8, 0, -90]} s={[6, 10 + ((i * 7) % 13) * 1.6, 4]} color={i % 2 ? "#2a2a6a" : "#3a2a7a"} face="+z" seed={i + 3} lit={0.6} trim="#120a30" />)}
  <Surface p={[0, -0.3, -70]} s={[240, 30]} rot={[-Math.PI / 2, 0, 0]} kind="plain" a="#1f3fa0" b="#1f3fa0" />
  <Surface p={[0, 0, -18]} s={[90, 70]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#3a3f66" b="#363b60" unit={3} />
  {Array.from({ length: 12 }, (_, i) => <Box key={i} p={[-30 + i * 5.5, 0.02, 9]} s={[2.6, 0.02, 0.2]} color="#ffd23a" line={0} />)}
  {!skip ? <>{[[-12, -14], [0, -16], [12, -14], [-18, -30], [-6, -32], [6, -32], [18, -30]].map(([x, z], i) => <Tank key={i} p={[x, 0, z]} r={3.6} H={8} label={`${(i + 7)}`} t={t} />)}</> : null}
  <Pipe a={[-30, 0.6, -6]} b={[30, 0.6, -6]} r={0.3} color="#e5233a" /><Pipe a={[-30, 1.4, -6.4]} b={[30, 1.4, -6.4]} r={0.22} color="#ffc23a" />
  <CanvasPlane p={[-9, 3.4, -5.6]} s={[7.2, 1.6]} px={[720, 160]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#c0261c"; c.font = "900 46px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ALLIED CRUDE VEGETABLE OIL", W / 2, 54); c.fillStyle = "#1d2a5a"; c.font = "800 36px Inter, Arial"; c.fillText("BAYONNE, N.J.", W / 2, 116); }} />
  {[-9 - 3, -9 + 3].map((x) => <Cyl key={x} p={[x, 1.3, -5.6]} rt={0.1} h={2.6} color="#2b3350" line={2} />)}
  {[-20, 20].map((x) => <StreetLamp key={x} p={[x, 0, -4]} h={6} on={1} flip={x > 0} />)}
  <Dust t={t} n={14} area={[12, 8, 8]} color="rgba(255,220,170,.85)" />{void f}
</>);

/* ============ S1 0 – 2.65  "Bayonne, New Jersey, 1963." (fly-in over the tank farm) ============ */
const K1: Key[] = [
  { t: 0, pos: [22, 22, 30], look: [0, 4, -18], fov: 52 },
  { t: 2.8, pos: [8, 9, 14], look: [0, 5, -14], fov: 56 },
];
export const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} />
  <Farm t={t} f={f} />
  <CanvasPlane p={[6, 12, -10]} rot={[0, -0.4, 0]} s={[6, 2.2]} px={[600, 220]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#1d2a5a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd23a"; c.font = "900 96px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("1963", W / 2, 78); c.fillStyle = "#fff"; c.font = "800 48px Inter, Arial"; c.fillText("BAYONNE, N.J.", W / 2, 168); }} />
</>);

/* ---------- the tank the inspector climbs: catwalk on top at y=8.2 ---------- */
const TK: V3 = [0, 0, -16], TOP = 8.2, HX = TK[0] + 1.4;
const Catwalk: React.FC = () => (<>
  <Box p={[TK[0] + 2.0, TOP - 0.1, TK[2] + 0.4]} s={[12, 0.2, 1.4]} color="#5a6470" line={3} />
  {Array.from({ length: 13 }, (_, i) => <Cyl key={i} p={[TK[0] - 4 + i, TOP + 0.55, TK[2] + 1.05]} rt={0.03} h={1.1} color="#ffd23a" line={1} />)}
  <Box p={[TK[0] + 2.0, TOP + 1.1, TK[2] + 1.05]} s={[12, 0.06, 0.06]} color="#ffd23a" line={1} />
  <Cyl p={[HX, TOP + 0.1, TK[2] + 0.4]} rt={0.32} h={0.25} color="#8a96a8" line={2} />
</>);

/* ============ S2 2.65 – 6.5  "An inspector lowers a measuring rod into a giant storage tank." (crane up the tank) ============ */
const K2: Key[] = [
  { t: 2.55, pos: [7, 1.2, 0], look: [0, 6.5, -16], fov: 60 },
  { t: 4.6, pos: [4.5, 8.0, -6.0], look: [0.6, 9.2, -16], fov: 56 },
  { t: 6.6, pos: [2.6, 10.2, -9.4], look: [0.6, 9.6, -15.6], fov: 52 },
];
export const S2 = ({ t, f }: Ctx) => {
  const low = seg(t, 3.37, 6.0, io), P: V3 = [HX - 0.9, TOP, TK[2] + 0.4], h = 3.4;
  const handY = 0.5 - 0.32 * low, rodTop = TOP + handY * h + 0.05;
  return (<>
    <Cam t={t} keys={K2} />
    <Farm t={t} f={f} />
    <Catwalk />
    <Person p={P} sy={TOP} h={h} look={inspector} f={f} pose={{ mood: "deadpan", armR: [0.26, handY], armRK: 1, armL: [-0.22, 0.42], armLK: 1, hunch: 0.4 * low, tilt: 0.06 * low, lookX: 0.3 }} />
    <FaceGroup p={P}><CanvasPlane p={[hand(h, [-0.22, 0.42], 0, false, 0.3)[0] - 0.15, hand(h, [-0.22, 0.42], 0, false, 0.3)[1] + 0.2, 0.32]} s={[0.6, 0.75]} px={[120, 150]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#8a6a3a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fffaf0"; c.fillRect(8, 16, W - 16, H - 24); }} /></FaceGroup>
    <Rod p={[HX, rodTop, TK[2] + 0.4]} L={4.2} />
  </>);
};

/* ============ S3 6.5 – 10.6  "It comes up slick with oil, so he logs the tank as full and moves on." ============ */
const K3: Key[] = [
  { t: 6.4, pos: [2.0, 10.4, -9.8], look: [0.8, 9.8, -15.6], fov: 48 },
  { t: 9.0, pos: [1.6, 10.3, -10.4], look: [0.6, 9.7, -15.6], fov: 46 },
  { t: 10.7, pos: [3.8, 10.4, -10.0], look: [3.0, 9.6, -15.6], fov: 50 },
];
export const S3 = ({ t, f }: Ctx) => {
  const up = seg(t, 6.6, 7.0, io), look = seg(t, 7.0, 7.3), write = seg(t, 8.49, 9.2), tick = seg(t, 9.3, 9.45, E.out(E.back(3))), walk = seg(t, 9.94, 10.6, E.linear);
  const h = 3.4, P: V3 = [HX - 0.9 + 3.0 * walk, TOP, TK[2] + 0.4];
  const handY = lerp(0.18, 0.62, up), rodTop = TOP + handY * h + 0.05;
  const drip = ((t * 1.6) % 1);
  return (<>
    <Cam t={t} keys={K3} />
    <Farm t={t} f={f} />
    <Catwalk />
    <Person p={P} sy={TOP} h={h} look={inspector} f={f} pose={{ mood: t > 9.3 ? "smile" : look > 0.5 ? "deadpan" : "deadpan", walk: walk > 0 && walk < 1 ? 3.0 * walk * WALK : undefined, speed: walk > 0 ? 0.7 : 0, armR: t < 8.4 ? [0.26, handY] : [lerp(0.06, 0.02, write) + Math.sin(f * 1.4) * 0.02 * (write > 0 && write < 1 ? 1 : 0), 0.46], armRK: 1, armL: [-0.22, 0.44], armLK: 1, lookX: t < 8.4 ? 0.6 : 0, nerv: 0 }} />
    <FaceGroup p={P}><CanvasPlane p={[hand(h, [-0.22, 0.44], 0, false, 0.3)[0] - 0.1, hand(h, [-0.22, 0.44], 0, false, 0.3)[1] + 0.25, 0.32]} s={[0.8, 1.0]} px={[160, 200]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#8a6a3a"; c.fillRect(0, 0, W, H); c.fillStyle = "#fffaf0"; c.fillRect(10, 20, W - 20, H - 30); c.fillStyle = INK; c.font = "900 26px Inter, Arial"; c.textAlign = "center"; c.fillText("TANK 6", W / 2, 56); if (write > 0.3) { c.fillStyle = "#1f9a4a"; c.font = "900 40px Inter, Arial"; c.fillText("FULL", W / 2, 110); } if (tick > 0) { c.save(); c.translate(W / 2, 160); c.scale(tick, tick); c.strokeStyle = "#1f9a4a"; c.lineWidth = 9; c.beginPath(); c.moveTo(-26, 0); c.lineTo(-6, 20); c.lineTo(30, -24); c.stroke(); c.restore(); } }} /></FaceGroup>
    {t < 8.4 ? <><Rod p={[HX, rodTop, TK[2] + 0.4]} L={4.2} wet={up} /><Ball p={[HX, rodTop - 4.2 - drip * 1.4, TK[2] + 0.45]} r={0.07} color="#ffcc22" ink={0.01} /><Glow p={[HX, rodTop - 3.9, TK[2] + 0.6]} r={0.7} color="rgba(255,220,60,1)" o={0.6 * up} /></> : null}
    {t >= 8.4 ? <Rod p={[HX + 0.8, TOP + 0.05, TK[2] + 1.1]} L={4.2} wet={1} rot={[0, 0, -1.3]} /> : null}
  </>);
};

/* ============ S4 10.6 – 12.75  "He never sees what lies beneath." (camera sinks: the cutaway) ============ */
const K4: Key[] = [
  { t: 10.5, pos: [0.4, 10.6, -6.0], look: [0, 8.6, -16], fov: 54 },
  { t: 12.9, pos: [0.0, 4.4, -4.2], look: [0, 4.0, -16], fov: 56 },
];
export const S4 = ({ t, f }: Ctx) => {
  const walk = seg(t, 10.6, 12.75, E.linear);
  return (<>
    <Cam t={t} keys={K4} />
    <Farm t={t} f={f} skip />
    <Tank p={TK} r={3.6} H={8} cut water={0.9} oil={0.05} t={t} />
    <Catwalk />
    <Person p={[HX + 2.1 + 4 * walk, TOP, TK[2] + 0.4]} sy={TOP} h={3.4} look={inspector} f={f} pose={{ mood: "smile", walk: 4 * walk * WALK, speed: 0.7, lookX: 0.6 }} />
    <Glow p={[0, 7.4, -15.4]} r={3} color="rgba(255,220,60,1)" o={0.4} />
  </>);
};

/* ============ S5 12.75 – 18.5  "Tino De Angelis has filled his tanks with water and floated a thin layer of vegetable oil on top." ============ */
const K5: Key[] = [
  { t: 12.6, pos: [-1.6, 2.4, 9.2], look: [-0.4, 2.2, -1.0], fov: 56 },
  { t: 15.2, pos: [0.0, 3.0, 11.0], look: [1.0, 3.2, -1.2], fov: 58 },
  { t: 18.6, pos: [1.0, 4.0, 10.6], look: [1.6, 4.0, -1.4], fov: 56 },
];
export const S5 = ({ t, f }: Ctx) => {
  const turn = seg(t, 14.0, 15.0, E.linear), water = 0.86 * seg(t, 14.6, 15.6, E.out(E.quad)), pour = seg(t, 16.0, 16.3, io) * (1 - seg(t, 17.9, 18.2, io)), oil = 0.06 * seg(t, 16.17, 18.0, E.linear);
  const T: V3 = [2.4, 0, -2.4], P: V3 = [-1.4, 0, 0.0], h = 3.6;
  return (<>
    <Cam t={t} keys={K5} />
    <Farm t={t} f={f} skip />
    <Tank p={T} r={2.6} H={6} cut water={water} oil={oil} t={t} />
    {/* water main + valve */}
    <Pipe a={[-0.4, 0.5, -2.4]} b={[-0.2, 0.5, -2.4]} r={0.25} color="#2f6bd0" /><Pipe a={[-0.4, 0.5, -2.4]} b={[-0.4, 2.2, -2.4]} r={0.25} color="#2f6bd0" />
    <Valve p={[-0.4, 2.0, -2.0]} spin={turn * Math.PI * 4} />
    {water > 0 && water < 0.85 ? <Box p={[0.1, 0.6, -2.3]} s={[0.6, 0.25, 0.25]} color="#5aa0ff" line={1} /> : null}
    {/* oil barrel tipped over the top */}
    <group position={[3.6, 6.9, -2.2]} rotation={[0, 0, 0.9 + 0.5 * pour]}><Barrel p={[0, -0.6, 0]} color="#2f7a3a" label="VEG OIL" /></group>
    <Box p={[3.4, 6.5, -2.2]} s={[2.0, 0.2, 1.2]} color="#5a6470" line={2} />
    {pour > 0.3 ? <Box p={[3.0, 6.0, -2.2]} s={[0.14, 1.4, 0.14]} color="#ffcc22" line={1} /> : null}
    <Barrel p={[-3.6, 0, -1.6]} label="VEG OIL" /><Barrel p={[-4.6, 0, -2.2]} color="#e5233a" label="VEG OIL" /><Hydrant p={[-2.8, 0, -3.0]} />
    <Person p={P} h={h} look={tino} f={f} pose={{ mood: t < 15.6 ? "grin" : t < 17.6 ? "smile" : "laugh", lookX: 1, armR: turn > 0 && turn < 1 ? [0.3 + Math.sin(turn * 25) * 0.04, 0.56] : t > 16.4 ? [0.3, 0.84] : undefined, armRK: turn > 0 && turn < 1 ? 1 : seg(t, 16.4, 16.7), squash: t > 17.6 ? 0.03 * Math.sin(f * 0.6) : 0 }} />
    <group position={[2.4, 6.6, -1.2]} scale={seg(t, 16.6, 16.9, E.out(E.back(3))) + 0.001}><CanvasPlane p={[0, 0, 0]} s={[2.8, 0.6]} px={[560, 120]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#ffcc22"; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("THIN LAYER!", W / 2, H / 2 + 3); }} /></group>
  </>);
};

/* ============ S6 18.5 – 24.4  "...hidden pipes shuffle the real oil between tanks to stay ahead of the next inspection." (underground cross-section) ============ */
const K6: Key[] = [
  { t: 18.4, pos: [-4.0, 2.4, 13.0], look: [-3.0, 1.2, 0], fov: 58 },
  { t: 22.0, pos: [0.4, 2.4, 13.0], look: [0.6, 1.2, 0], fov: 58 },
  { t: 24.5, pos: [3.6, 2.6, 13.0], look: [3.4, 1.4, 0], fov: 58 },
];
const XS = [-5.2, 0, 5.2];
export const S6 = ({ t, f }: Ctx) => {
  const ab = seg(t, 20.1, 21.6, io), bc = seg(t, 22.6, 23.5, io);
  const at = ab < 1 ? 0 : bc < 1 ? 1 : 2, moving = (ab > 0 && ab < 1) || (bc > 0 && bc < 1);
  const blobX = ab < 1 ? lerp(XS[0], XS[1], ab) : lerp(XS[1], XS[2], bc);
  const iw1 = seg(t, 21.7, 22.6, io), iw2 = seg(t, 23.5, 24.4, io), ix = lerp(lerp(XS[0] - 2.2, XS[1] - 2.2, iw1), XS[2] - 2.2, iw2), imv = (iw1 > 0 && iw1 < 1) || (iw2 > 0 && iw2 < 1);
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffc890" />
    <Stars p={[0, 22, -40]} s={[140, 50]} t={t} top="#1a1460" bottom="#ff8a4a" n={30} />
    <Surface p={[0, 0, -8]} s={[60, 16]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#3a3f66" b="#363b60" unit={2} />
    {/* soil cross-section with the hidden pipe */}
    <CanvasPlane p={[0, -2.0, 0.02]} s={[24, 4]} px={[1200, 200]} draw={(c, W, H) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#7a4a2a"); g.addColorStop(1, "#4a2a14"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = "rgba(0,0,0,.18)"; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc((i * 97) % W, (i * 53) % H, 4 + (i % 4), 0, 7); c.fill(); }
      const X = (x: number) => (x + 12) / 24 * W, py = H * 0.55;
      c.strokeStyle = INK; c.lineWidth = 30; c.beginPath(); XS.forEach((x) => { c.moveTo(X(x), 0); c.lineTo(X(x), py); }); c.moveTo(X(XS[0]), py); c.lineTo(X(XS[2]), py); c.stroke();
      c.strokeStyle = "#8a96a8"; c.lineWidth = 22; c.stroke();
      if (moving) { c.strokeStyle = "#ffcc22"; c.lineWidth = 16; c.beginPath(); c.moveTo(X(blobX - 1.0), py); c.lineTo(X(blobX + 1.0), py); c.stroke(); }
      c.fillStyle = "#fff"; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.fillText("HIDDEN PIPES", W / 2, H * 0.9);
    }} />
    <Box p={[0, -0.05, 0.0]} s={[24, 0.1, 0.1]} color={INK} line={0} />
    {XS.map((x, i) => <Tank key={i} p={[x, 0, 0]} r={1.9} H={4.6} cut water={at === i ? 0 : 0.8} oil={at === i ? 0.86 : 0.06} t={t + i} ladder={false} />)}
    {XS.map((x, i) => <CanvasPlane key={"l" + i} p={[x, 5.9, 0.1]} s={[1.6, 0.5]} px={[160, 50]} draw={(c, W, H) => { c.fillStyle = at === i ? "#1f9a4a" : "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = at === i ? "#fff" : INK; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(at === i ? "REAL OIL" : `TANK ${i + 1}`, W / 2, H / 2 + 2); }} />)}
    <Person p={[ix, 0, 1.6]} h={2.8} look={inspector} f={f} pose={{ mood: "smile", walk: imv ? (ix - XS[0] + 2.2) * WALK : undefined, speed: imv ? 0.7 : 0, lookX: 0.6, armL: [-0.22, 0.44], armLK: 1 }} />
    <Dust t={t} area={[10, 5, 3]} color="rgba(255,220,170,.85)" />
  </>);
};

/* ============ S7 24.4 – 27.5  "On paper, he owns a mountain of salad oil." (orbit reveals a paper cut-out) ============ */
const K7: Key[] = [
  { t: 24.3, pos: [0.0, 3.0, 11.0], look: [0.0, 3.4, -2.0], fov: 58 },
  { t: 26.2, pos: [3.6, 3.2, 9.6], look: [0.0, 3.4, -2.0], fov: 58 },
  { t: 27.6, pos: [8.8, 3.4, 3.2], look: [0.0, 3.4, -2.0], fov: 56 },
];
export const S7 = ({ t, f }: Ctx) => {
  const sway = Math.sin(t * 2.2) * 0.04 * seg(t, 26.3, 27.2);
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#fff0d0" />
    <Stars p={[0, 22, -40]} s={[140, 60]} t={t} top="#2a1a7a" bottom="#ff9a6a" n={20} />
    <Surface p={[0, 0, -6]} s={[50, 30]} rot={[-Math.PI / 2, 0, 0]} kind="plank" a="#c08a4a" b="#b07e42" unit={1.4} />
    <group position={[0, 0, -2.6]} rotation={[sway, 0, 0]}>
      <CanvasPlane p={[0, 3.6, 0]} s={[11, 7.2]} px={[880, 576]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#fffaf0"; c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(20, H - 6); c.lineTo(W * 0.5, 30); c.lineTo(W - 20, H - 6); c.closePath(); c.fill(); c.stroke();
        c.save(); c.beginPath(); c.moveTo(20, H - 6); c.lineTo(W * 0.5, 30); c.lineTo(W - 20, H - 6); c.closePath(); c.clip();
        for (let r = 0; r < 12; r++) for (let k = 0; k < 24; k++) { const x = 20 + k * 38 + (r % 2) * 19, y = H - 40 - r * 44; c.fillStyle = (r + k) % 3 ? "#ffcc22" : "#2f7a3a"; c.fillRect(x, y, 32, 38); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x, y, 32, 38); }
        c.restore(); c.fillStyle = "#c0261c"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.fillText("SALAD OIL", W / 2, H * 0.74);
      }} />
      <Box p={[0, 3.6, -0.02]} s={[11, 7.2, 0.02]} color="#d8d0b8" line={0} />
      <Box p={[0, 2.0, -1.4]} s={[0.12, 4.4, 0.12]} rot={[0.55, 0, 0]} color="#8a6a3a" line={2} />
    </group>
    <CanvasPlane p={[-3.6, 6.2, -2.4]} s={[2.4, 0.6]} px={[480, 120]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#2f6bd0"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 56px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ON PAPER", W / 2, H / 2 + 3); }} />
    <Person p={[2.2, 0, 0.6]} h={3.6} look={tino} f={f} pose={{ mood: "laugh", lookX: -0.8, flip: true, armR: [0.3, 0.62], armRK: 1, squash: 0.03 * Math.sin(f * 0.5) }} />
    <FaceGroup p={[2.2, 0, 0.6]}><Letter p={[-0.95, 2.45, 0.34]} s={1.0} seal head="WAREHOUSE RECEIPT" headColor="#2f7a3a" /></FaceGroup>
    <Shaft p={[0, 6, -1]} s={[4, 10]} color="255,240,190" o={0.16} /><Dust t={t} area={[6, 5, 4]} />
    {void clamp}
  </>);
};
