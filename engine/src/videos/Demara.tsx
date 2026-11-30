// DEMARA v7 — "The great impostor at sea". 9:16 720x1280 30fps. 17 scenes (A: 1-8, B: 9-17).
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile } from "remotion";
import { Grade } from "../style/kit";
import { Captions } from "../Main";
import { Scene, FPS, Trans } from "./LustigShared";
import { S1, S2, S3, S4, S5, S6, S7, S8 } from "./DemaraA";
import { S9, S10, S11, S12, S13, S14, S15, S16, S17 } from "./DemaraB";

export const CUTS = [0, 5.4, 7.7, 10.9, 13.1, 16.85, 20.2, 23.65, 26.05, 28.3, 31.5, 36.85, 39.15, 42.0, 45.65, 48.0, 50.0, 54.65];
const BG = ["#141650", "#141650", "#0a0c30", "#1c2a6e", "#a8784a", "#3a4a7a", "#1c2a6e", "#2f7a5a", "#1c2a6e", "#14a88a", "#2f5cd0", "#141650", "#2a2a7a", "#a8784a", "#141650", "#6a3a8a", "#1a2a4a"];
const TR: Trans[] = ["ghost", "zoom", "whip", "ghost", "whip", "flash", "ghost", "ghost", "ghost", "zoom", "flash", "whip", "ghost", "whip", "ghost", "zoom"];
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17];
const TINT: [number, string][] = [[10.9, "rgba(90,120,180,.08)"], [13.1, "rgba(90,140,200,.07)"], [16.85, "rgba(255,170,80,.07)"], [20.2, "rgba(60,80,200,.07)"], [23.65, "rgba(255,40,40,.07)"], [26.05, "rgba(255,180,90,.07)"], [31.5, "rgba(60,220,180,.06)"], [36.85, "rgba(60,220,180,.05)"], [39.15, "rgba(255,200,90,.07)"], [42.0, "rgba(160,190,255,.07)"], [45.65, "rgba(255,170,80,.07)"], [48.0, "rgba(90,120,180,.08)"], [50.0, "rgba(180,90,255,.07)"], [99, "rgba(255,190,90,.07)"]];
export const Demara: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const tint = TINT.find(([e]) => t < e)![1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <AbsoluteFill style={{ filter: "saturate(1.28) contrast(1.06) brightness(0.97)" }}>
        {SC.map((S, i) => <Scene key={i} first={i === 0} start={CUTS[i]} end={CUTS[i + 1]} bg={BG[i]} trans={i === 0 ? "ghost" : TR[i - 1]}>{(c) => <S {...c} />}</Scene>)}
        <Grade t={t} shaft={false} tint={tint} />
      </AbsoluteFill>
      <Captions />
    </AbsoluteFill>
  );
};
