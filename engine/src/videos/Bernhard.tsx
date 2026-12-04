// BERNHARD Short — "The Nazi counterfeit factory". 9:16 720x1280 30fps, 17 scenes.
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile } from "remotion";
import { Grade } from "../style/kit";
import { Captions } from "../Main";
import { Scene, FPS, Trans } from "./LustigShared";
import { S1, S2, S3, S4, S5, S6, S7, S8, S9 } from "./BernhardA";
import { S10, S11, S12, S13, S14, S15, S16, S17 } from "./BernhardB";

export const CUTS = [0, 5.6, 9.34, 13.82, 17.11, 19.48, 26.3, 29.53, 32.63, 36.62, 40.81, 46.87, 49.68, 54.31, 57.76, 61.11, 63.97, 67.4];
const BG = ["#2f6a4a", "#3a4a5a", "#7a1620", "#1a2a5a", "#20243a", "#8a6a4a", "#2a2a4a", "#6a1220", "#1f6a46", "#b8a888", "#165a3a", "#1a2a5a", "#3a3a4a", "#8ac8f0", "#2a7a5a", "#7a8a9a", "#1f6a46"];
const TR: Trans[] = ["ghost", "zoom", "whip", "ghost", "flash", "ghost", "zoom", "ghost", "whip", "ghost", "zoom", "ghost", "whip", "ghost", "zoom", "ghost"];
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17];
const TINT: [number, string][] = [[5.6, "rgba(60,200,120,.06)"], [9.34, "rgba(60,120,255,.08)"], [13.82, "rgba(255,40,50,.08)"], [17.11, "rgba(60,90,200,.07)"], [19.48, "rgba(60,90,200,.08)"], [26.3, "rgba(255,170,60,.07)"], [29.53, "rgba(150,120,255,.08)"], [32.63, "rgba(255,40,50,.08)"], [36.62, "rgba(60,200,120,.06)"], [40.81, "rgba(255,190,90,.07)"], [46.87, "rgba(60,200,120,.06)"], [49.68, "rgba(60,90,200,.07)"], [54.31, "rgba(255,190,90,.07)"], [57.76, "rgba(60,200,220,.07)"], [61.11, "rgba(60,200,120,.07)"], [63.97, "rgba(255,190,90,.07)"], [99, "rgba(60,200,120,.07)"]];
export const Bernhard: React.FC = () => {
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
