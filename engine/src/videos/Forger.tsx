// FORGER Short — "The forger who fooled a Nazi, then had to prove he was a fraud". 9:16 720x1280 30fps, 11 scenes.
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile } from "remotion";
import { Grade } from "../style/kit";
import { Captions } from "../Main";
import { Scene, FPS, Trans } from "./LustigShared";
import { S1, S2, S3, S4, S5, S6 } from "./ForgerA";
import { S7, S8, S9, S10, S11 } from "./ForgerB";

export const CUTS = [0, 3.0, 6.5, 10.35, 14.35, 18.5, 23.35, 29.0, 34.7, 39.1, 41.7, 46.3];
const BG = ["#8a1c3a", "#1a3a4a", "#b07444", "#4a1a6a", "#3a4a6a", "#6a1220", "#2a6a4a", "#2a4a3a", "#5a0e28", "#5a4a7a", "#1f6f8a"];
const TR: Trans[] = ["ghost", "zoom", "whip", "ghost", "flash", "ghost", "zoom", "ghost", "whip", "ghost"];
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
const TINT: [number, string][] = [[3.0, "rgba(255,160,60,.07)"], [6.5, "rgba(60,120,255,.08)"], [10.35, "rgba(255,170,60,.07)"], [14.35, "rgba(170,90,255,.08)"], [18.5, "rgba(60,90,200,.07)"], [23.35, "rgba(255,40,50,.08)"], [29.0, "rgba(60,200,120,.06)"], [34.7, "rgba(255,190,90,.07)"], [39.1, "rgba(255,60,90,.07)"], [41.7, "rgba(150,120,255,.09)"], [99, "rgba(60,200,220,.07)"]];
export const Forger: React.FC = () => {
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
