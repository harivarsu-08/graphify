// CASSIE CHADWICK v6 — "Carnegie's secret daughter". 9:16 720x1280 30fps. 15 scenes (A: 1-7, B: 8-15).
import React from "react";
import { AbsoluteFill, useCurrentFrame, Audio, staticFile } from "remotion";
import { Grade } from "../style/kit";
import { Captions } from "../Main";
import { Scene, FPS, Trans } from "./LustigShared";
import { S1, S2, S3, S4, S5, S6, S7 } from "./CassieA";
import { S8, S9, S10, S11, S12, S13, S14, S15 } from "./CassieB";

export const CUTS = [0, 5.45, 9.7, 14.25, 17.25, 21.15, 22.85, 25.5, 30.1, 35.0, 38.35, 41.4, 45.5, 47.9, 50.3, 53.1];
const BG = ["#2a2a6a", "#2a2a6a", "#1f4a3a", "#2a2a6a", "#2a2a6a", "#ff9a8a", "#6a3a1c", "#c9b88a", "#3a4a3a", "#4a2a6a", "#7a1632", "#2f5a6a", "#5aa0e8", "#1f4a3a", "#2f5a6a"];
const TR: Trans[] = ["ghost", "zoom", "whip", "ghost", "whip", "ghost", "flash", "ghost", "zoom", "ghost", "flash", "whip", "ghost", "zoom"];
const SC = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15];
const TINT: [number, string][] = [[9.7, "rgba(60,80,200,.08)"], [14.25, "rgba(60,200,120,.07)"], [21.15, "rgba(60,80,200,.08)"], [22.85, "rgba(255,140,90,.07)"], [25.5, "rgba(255,150,60,.08)"], [30.1, "rgba(255,220,140,.06)"], [35.0, "rgba(60,160,90,.07)"], [38.35, "rgba(160,60,255,.08)"], [41.4, "rgba(255,200,90,.07)"], [45.5, "rgba(40,170,200,.07)"], [47.9, "rgba(90,170,255,.07)"], [50.3, "rgba(40,170,110,.07)"], [99, "rgba(40,170,200,.07)"]];
export const Cassie: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const tint = TINT.find(([e]) => t < e)![1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      {SC.map((S, i) => <Scene key={i} first={i === 0} start={CUTS[i]} end={CUTS[i + 1]} bg={BG[i]} trans={i === 0 ? "ghost" : TR[i - 1]}>{(c) => <S {...c} />}</Scene>)}
      <Grade t={t} shaft={false} tint={tint} />
      <Captions />
    </AbsoluteFill>
  );
};
