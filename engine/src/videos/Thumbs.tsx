import { PaintEnv } from "../style/extra11";
// Thumbnails (1280x720) for the Forger and Bernhard Shorts.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Person, Lights, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow } from "../style/props";
import { Cam } from "../style/extra";
import { CashStack, Chandelier } from "../style/extra2";
import { Painting } from "../style/extra7";
import { Note } from "../style/extra8";
import { DamWall, Dam3D } from "../style/extra9";
import { Dam3D2 } from "../style/extra10";
import { engR, engC } from "./DamA";
import { painterL, officerL } from "./ForgerA";
import { prisL, expertL } from "./BernhardA";

const KEY = [{ t: 0, pos: [0, 3.4, 8.2] as V3, look: [0, 3.5, 0] as V3, fov: 48 }, { t: 9, pos: [0, 3.4, 8.2] as V3, look: [0, 3.5, 0] as V3, fov: 48 }];
const T: React.CSSProperties = { position: "absolute", fontFamily: "Inter, Arial", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.92, WebkitTextStroke: "10px #0b0d1a", paintOrder: "stroke fill", textShadow: "0 8px 0 #0b0d1a, 0 14px 24px rgba(0,0,0,.5)" };

export const ThumbForger: React.FC = () => (
  <AbsoluteFill style={{ background: "#8a1c3a", filter: "saturate(1.25) contrast(1.08)" }}>
    <ThreeCanvas width={1280} height={720} camera={{ fov: 48, position: [0, 2.6, 8.2], near: 0.1, far: 200 }} gl={{ antialias: true }}>
      <color attach="background" args={["#8a1c3a"]} />
      <Cam t={0} keys={KEY} />
      <Lights warm="#ffe0b0" />
      <Floor kind="marble" a="#f2e4c4" b="#e0d0a8" unit={2} w={34} d={28} />
      <WallDoor z={-5} W={30} kind="plain" a="#8a1c3a" b="#7a1632" base="#d8b24a" />
      <Chandelier p={[0, 7.4, -2]} s={1.4} o={0.6} /><Glow p={[1.5, 4, -3]} r={8} color="rgba(255,225,140,1)" o={0.3} />
      <Painting p={[3.0, 3.5, -0.6]} rot={[0, -0.18, 0.05]} w={3.0} h={3.7} fake={1} glow={0.4} />
      <Person p={[-0.4, 0, -1.6]} h={4.6} look={officerL} f={4} pose={{ mood: "grin", lookX: 0.5, arms: "chest", armK: 1 }} />
      <Person p={[-3.7, 0, 0.6]} h={5.2} look={painterL} f={0} pose={{ mood: "shock", nerv: 0.6, sweat: 1, lookX: 0.6, arms: "head", armK: 1, hunch: 0.2 }} />
    </ThreeCanvas>
    <div style={{ ...T, left: 0, right: 0, textAlign: "center", top: 22, fontSize: 118, color: "#ffd23a", whiteSpace: "nowrap" }}>He fooled a <span style={{ color: "#ff3b3b" }}>Nazi</span></div>
  </AbsoluteFill>
);

export const ThumbBernhard: React.FC = () => (
  <AbsoluteFill style={{ background: "#1f6a46", filter: "saturate(1.25) contrast(1.08)" }}>
    <ThreeCanvas width={1280} height={720} camera={{ fov: 48, position: [0, 2.6, 8.2], near: 0.1, far: 200 }} gl={{ antialias: true }}>
      <color attach="background" args={["#1f6a46"]} />
      <Cam t={0} keys={KEY} />
      <Lights warm="#fff0c8" />
      <Floor kind="carpet" a="#12402a" b="#0e3624" unit={1.4} w={28} d={22} />
      <WallDoor z={-5} W={26} kind="plain" a="#1f6a46" b="#1a5e3e" base="#d8b24a" />
      <Glow p={[2.4, 3.6, -2]} r={9} color="rgba(255,240,150,1)" o={0.35} />
      <Note p={[2.7, 3.5, -0.4]} rot={[0, -0.2, 0.08]} w={5.0} h={2.75} stamp="FAKE" stampK={1} stampColor="#e5233a" />
      {[0.4, 1.9, 3.4].map((x, i) => <CashStack key={i} p={[x + 0.6, 0, -0.6]} s={1.9} n={6 + i} />)}
      <Person p={[-3.6, 0, 0.6]} h={5.2} look={prisL(0)} f={0} pose={{ mood: "worry", nerv: 0.5, sweat: 1, lookX: 0.6, arms: "hold", armK: 0.7, hunch: 0.2 }} />
    </ThreeCanvas>
    <div style={{ ...T, left: 0, right: 0, textAlign: "center", top: 22, fontSize: 98, color: "#ffd23a", whiteSpace: "nowrap" }}>Nazi <span style={{ color: "#fff" }}>money</span> <span style={{ color: "#ff3b3b" }}>factory</span></div>
  </AbsoluteFill>
);

/* ===== vertical 9:16 versions (720x1280) for Shorts ===== */
const KV = [{ t: 0, pos: [0, 3.0, 9.0] as V3, look: [0, 3.3, 0] as V3, fov: 56 }, { t: 9, pos: [0, 3.0, 9.0] as V3, look: [0, 3.3, 0] as V3, fov: 56 }];
const TV: React.CSSProperties = { ...T, left: 0, right: 0, textAlign: "center", whiteSpace: "nowrap", WebkitTextStroke: "9px #0b0d1a" };
export const ThumbForgerV: React.FC = () => (
  <AbsoluteFill style={{ background: "#8a1c3a", filter: "saturate(1.25) contrast(1.08)" }}>
    <ThreeCanvas width={720} height={1280} camera={{ fov: 56, position: [0, 3.0, 9.0], near: 0.1, far: 200 }} gl={{ antialias: true }}>
      <color attach="background" args={["#8a1c3a"]} />
      <Cam t={0} keys={KV} />
      <Lights warm="#ffe0b0" />
      <Floor kind="marble" a="#f2e4c4" b="#e0d0a8" unit={2} w={34} d={28} />
      <WallDoor z={-5} W={30} kind="plain" a="#8a1c3a" b="#7a1632" base="#d8b24a" />
      <Glow p={[0, 4.6, -3]} r={7} color="rgba(255,225,140,1)" o={0.3} />
      <Painting p={[0.3, 4.9, -1.0]} rot={[0, 0, 0.04]} w={2.5} h={3.1} fake={1} glow={0.4} />
      <Person p={[-1.35, 0, 0.8]} h={4.6} look={painterL} f={0} pose={{ mood: "shock", nerv: 0.6, sweat: 1, lookX: 0.6, arms: "head", armK: 1, hunch: 0.2 }} />
      <Person p={[1.5, 0, -0.4]} h={3.7} look={officerL} f={4} pose={{ mood: "grin", lookX: -0.5, flip: true, arms: "chest", armK: 1 }} />
    </ThreeCanvas>
    <div style={{ ...TV, top: 40, fontSize: 118, color: "#ffd23a" }}>He fooled</div>
    <div style={{ ...TV, top: 160, fontSize: 150, color: "#ff3b3b" }}>a Nazi</div>
  </AbsoluteFill>
);
export const ThumbBernhardV: React.FC = () => (
  <AbsoluteFill style={{ background: "#1f6a46", filter: "saturate(1.25) contrast(1.08)" }}>
    <ThreeCanvas width={720} height={1280} camera={{ fov: 56, position: [0, 3.0, 9.0], near: 0.1, far: 200 }} gl={{ antialias: true }}>
      <color attach="background" args={["#1f6a46"]} />
      <Cam t={0} keys={KV} />
      <Lights warm="#fff0c8" />
      <Floor kind="carpet" a="#12402a" b="#0e3624" unit={1.4} w={28} d={22} />
      <WallDoor z={-5} W={26} kind="plain" a="#1f6a46" b="#1a5e3e" base="#d8b24a" />
      <Glow p={[0, 4.8, -3]} r={8} color="rgba(255,240,150,1)" o={0.35} />
      <Note p={[0, 4.9, -0.6]} rot={[0, 0, 0.07]} w={4.6} h={2.53} stamp="FAKE" stampK={1} stampColor="#e5233a" />
      {[0.9, 1.9].map((x, i) => <CashStack key={i} p={[x + 0.5, 0, -0.4]} s={1.7} n={6 + i * 2} />)}
      <Person p={[-1.35, 0, 0.8]} h={4.4} look={prisL(0)} f={0} pose={{ mood: "worry", nerv: 0.5, sweat: 1, lookX: 0.6, arms: "hold", armK: 0.7, hunch: 0.2 }} />
    </ThreeCanvas>
    <div style={{ ...TV, top: 46, fontSize: 100, color: "#ffd23a" }}>Nazi <span style={{ color: "#fff" }}>money</span></div>
    <div style={{ ...TV, top: 154, fontSize: 130, color: "#ff3b3b" }}>factory</div>
  </AbsoluteFill>
);

export const ThumbDamV: React.FC = () => (
  <AbsoluteFill style={{ background: "#7ec8f0", filter: "saturate(1.25) contrast(1.08)" }}>
    <ThreeCanvas width={720} height={1280} camera={{ fov: 56, position: [0, 3.0, 9.0], near: 0.1, far: 200 }} gl={{ antialias: true }}>
      <color attach="background" args={["#7ec8f0"]} />
      <Cam t={0} keys={KV} />
      <Lights warm="#fff0d0" />
      <PaintEnv mood="day" />
      <Glow p={[0, 5, -3]} r={8} color="rgba(255,250,200,1)" o={0.3} />
      <Dam3D2 cliffs={false} p={[0.2, 1.3, -3.6]} s={0.78} crack={1} leak={1} tint="#a8acb4" />
      <Person p={[-1.35, 0, 0.8]} h={4.4} look={engR} f={0} pose={{ mood: "shock", nerv: 0.6, sweat: 1, lookX: 0.5, arms: "head", armK: 1, hunch: 0.2 }} />
      <Person p={[1.5, 0, -0.2]} h={3.6} look={engC} f={4} pose={{ mood: "grin", lookX: -0.5, flip: true, arms: "chest", armK: 1 }} />
    </ThreeCanvas>
    <div style={{ ...TV, top: 40, fontSize: 130, color: "#ffd23a" }}>His dam</div>
    <div style={{ ...TV, top: 160, fontSize: 130, color: "#ff3b3b" }}>cracked</div>
  </AbsoluteFill>
);
