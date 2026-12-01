// PETROV v10 — "The man who didn't press the button". 9:16 720x1280 30fps. 14 scenes (A: 1-7, B: 8-14).
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile } from "remotion";
import { Grade, clamp } from "../style/kit";
import { Captions } from "../Main";
import { Scene, FPS, Trans } from "./LustigShared";
import { S1, S2, S3, S4, S5, S6, S7 } from "./PetrovA";
import { S8, S9, S10, S11, S12, S13, S14 } from "./PetrovB";

export const CUTS = [0, 4.15, 10.1, 13.55, 18.3, 21.35, 22.8, 29.3, 30.55, 33.3, 35.95, 42.15, 45.2, 48.1, 52.0];
const BG = ["#0a1a22", "#0a1a22", "#0a1a22", "#7a1020", "#060a2a", "#0a1a22", "#0a1a22", "#0a1a22", "#0a1a22", "#03041a", "#03041a", "#03041a", "#4a5a32", "#03041a"];
const TR: Trans[] = ["ghost", "zoom", "whip", "flash", "ghost", "zoom", "ghost", "ghost", "whip", "ghost", "zoom", "whip", "ghost"];
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14];
const TINT: [number, string][] = [[13.55, "rgba(255,30,40,.08)"], [18.3, "rgba(255,180,60,.07)"], [21.35, "rgba(60,90,255,.08)"], [30.55, "rgba(255,30,40,.08)"], [35.95, "rgba(140,60,255,.10)"], [45.2, "rgba(60,90,255,.08)"], [48.1, "rgba(255,180,90,.07)"], [99, "rgba(90,160,255,.08)"]];
export const Petrov: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const tint = TINT.find(([e]) => t < e)![1];
  const dream = clamp((t - 30.55) / 0.3) * (1 - clamp((t - 35.7) / 0.3));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <AbsoluteFill style={{ filter: `saturate(${1.22 - 0.5 * dream}) contrast(1.04) brightness(1.12) hue-rotate(${dream * 20}deg)` }}>
        {SC.map((S, i) => <Scene key={i} first={i === 0} start={CUTS[i]} end={CUTS[i + 1]} bg={BG[i]} trans={i === 0 ? "ghost" : TR[i - 1]}>{(c) => <S {...c} />}</Scene>)}
        <Grade t={t} shaft={false} tint={tint} />
        {dream > 0 ? <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(120,60,200,0) 40%, rgba(80,30,160,.55) 100%)", opacity: dream }} /> : null}
        {dream > 0 ? <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 54, color: "#e8d8ff", WebkitTextStroke: "8px #2a1050", paintOrder: "stroke fill", opacity: dream, letterSpacing: 4 }}>IMAGINE...</div> : null}
      </AbsoluteFill>
      <Captions />
    </AbsoluteFill>
  );
};
