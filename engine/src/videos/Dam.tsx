// DAM Short — "Two engineers raced to build a dam". 9:16 720x1280 30fps, 12 scenes.
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile } from "remotion";
import { Grade } from "../style/kit";
import { Captions } from "../Main";
import { Scene, FPS, Trans } from "./LustigShared";
import { S1, S2, S3, S4, S5, S6 } from "./DamA";
import { S7, S8, S9, S10, S11, S12 } from "./DamB";

export const CUTS = [0, 2.45, 8.86, 14.06, 17.45, 20.06, 22.95, 29.42, 36.65, 42.74, 46.44, 49.5, 52.6];
const BG = ["#7ec8f0", "#7ec8f0", "#7ec8f0", "#7ec8f0", "#9aa8b8", "#2a3a4a", "#2a3a4a", "#2a3a4a", "#7ec8f0", "#7ec8f0", "#7ec8f0", "#7ec8f0"];
const TR: Trans[] = ["whip", "ghost", "zoom", "flash", "ghost", "zoom", "ghost", "whip", "ghost", "zoom", "ghost"];
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
const TINT: [number, string][] = [[2.45, "rgba(255,200,90,.06)"], [8.86, "rgba(60,150,255,.07)"], [14.06, "rgba(255,160,60,.07)"], [17.45, "rgba(255,200,90,.07)"], [20.06, "rgba(255,40,50,.08)"], [22.95, "rgba(60,150,255,.07)"], [29.42, "rgba(255,90,40,.08)"], [36.65, "rgba(255,60,50,.08)"], [42.74, "rgba(255,200,90,.06)"], [46.44, "rgba(60,150,255,.07)"], [49.5, "rgba(255,200,90,.07)"], [99, "rgba(60,200,120,.07)"]];
export const Dam: React.FC = () => {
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
