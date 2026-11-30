// SALAD OIL v9 — "The salad oil swindle". 9:16 720x1280 30fps. 15 scenes (A: 1-7, B: 8-15).
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile } from "remotion";
import { Grade } from "../style/kit";
import { Captions } from "../Main";
import { Scene, FPS, Trans } from "./LustigShared";
import { S1, S2, S3, S4, S5, S6, S7 } from "./SaladA";
import { S8, S9, S10, S11, S12, S13, S14, S15 } from "./SaladB";

export const CUTS = [0, 2.65, 6.5, 10.6, 12.75, 18.5, 24.4, 27.5, 30.85, 32.6, 37.4, 40.55, 44.95, 46.7, 48.65, 52.25];
const BG = ["#1a1460", "#1a1460", "#1a1460", "#1a1460", "#1a1460", "#1a1460", "#2a1a7a", "#1d2a8a", "#1f6a4a", "#1f6a4a", "#1a1460", "#2a4a9a", "#2a2f50", "#2a2f50", "#1a1460"];
const TR: Trans[] = ["zoom", "ghost", "ghost", "whip", "ghost", "zoom", "whip", "ghost", "ghost", "flash", "whip", "ghost", "ghost", "zoom"];
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15];
const TINT: [number, string][] = [[12.75, "rgba(255,140,60,.07)"], [24.4, "rgba(120,90,255,.06)"], [32.6, "rgba(255,200,90,.07)"], [40.55, "rgba(255,40,60,.07)"], [44.95, "rgba(60,120,255,.07)"], [48.65, "rgba(60,80,200,.10)"], [99, "rgba(255,140,60,.07)"]];
export const Salad: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const tint = TINT.find(([e]) => t < e)![1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <AbsoluteFill style={{ filter: "saturate(1.22) contrast(1.06) brightness(0.98)" }}>
        {SC.map((S, i) => <Scene key={i} first={i === 0} start={CUTS[i]} end={CUTS[i + 1]} bg={BG[i]} trans={i === 0 ? "ghost" : TR[i - 1]}>{(c) => <S {...c} />}</Scene>)}
        <Grade t={t} shaft={false} tint={tint} />
      </AbsoluteFill>
      <Captions />
    </AbsoluteFill>
  );
};
