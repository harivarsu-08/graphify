// LUSTIG v5 — "The man who sold the Eiffel Tower". 9:16 720x1280 30fps. 15 scenes (A: 1-8, B: 9-15).
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile } from "remotion";
import { Grade } from "../style/kit";
import { Captions } from "../Main";
import { Scene, FPS } from "./LustigShared";
import { S1, S2, S3, S4, S5, S6, S7, S8 } from "./LustigA";
import { S9, S10, S11, S12, S13, S14, S15 } from "./LustigB";

export const CUTS = [0, 2.95, 7.7, 14.45, 19.75, 21.1, 24.55, 28.3, 32.6, 35.45, 38.6, 41.2, 44.0, 46.65, 49.3, 51.7];
const BG = ["#e8b86a", "#ff9a8a", "#6b1230", "#1f7a52", "#6a7488", "#5a6a7a", "#8a1c3a", "#2a2a5a", "#4a2a1a", "#2a8aa8", "#7a1632", "#1b2342", "#2f8c9a", "#b89a6a", "#7a1632"];
const TR = ["ghost", "ghost", "whip", "ghost", "flash", "zoom", "ghost", "ghost", "whip", "ghost", "ghost", "flash", "zoom", "ghost", "whip"] as const;
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15];
const TINT: [number, string][] = [[2.95, "rgba(255,200,90,.07)"], [7.7, "rgba(255,90,150,.07)"], [14.45, "rgba(200,40,80,.07)"], [19.75, "rgba(40,200,120,.06)"], [24.55, "rgba(120,160,220,.07)"], [28.3, "rgba(255,130,60,.07)"], [32.6, "rgba(160,60,255,.08)"], [35.45, "rgba(255,150,40,.08)"], [38.6, "rgba(40,180,220,.07)"], [41.2, "rgba(255,170,60,.06)"], [44.0, "rgba(40,60,200,.10)"], [46.65, "rgba(40,170,200,.07)"], [49.3, "rgba(255,150,60,.08)"], [99, "rgba(255,190,90,.07)"]];
export const Lustig: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const tint = TINT.find(([e]) => t < e)![1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      {SC.map((S, i) => <Scene key={i} first={i === 0} start={CUTS[i]} end={CUTS[i + 1]} bg={BG[i]} trans={i === 0 ? "ghost" : TR[i - 1 < 0 ? 0 : i - 1] as any}>{(c) => <S {...c} />}</Scene>)}
      <Grade t={t} shaft={false} tint={tint} />
      <Captions />
    </AbsoluteFill>
  );
};
