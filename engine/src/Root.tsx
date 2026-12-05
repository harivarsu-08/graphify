import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { Main } from "./Main";
import { NvidiaV4 } from "./videos/NvidiaV4";
import { Lustig } from "./videos/Lustig";
import { Cassie } from "./videos/Cassie";
import { Demara } from "./videos/Demara";
import { Salad } from "./videos/Salad";
import { Petrov } from "./videos/Petrov";
import { Forger } from "./videos/Forger";
import { Bernhard } from "./videos/Bernhard";
import { Dam } from "./videos/Dam";
import { Dam2 } from "./videos/Dam2";
import { ThumbForger, ThumbBernhard, ThumbForgerV, ThumbBernhardV, ThumbDamV } from "./videos/Thumbs";
// DURATION: set durationInFrames = ceil(voiceover_seconds * 30). Use --props or edit per video.
export const Root: React.FC = () => <>
  <Composition id="Main" component={Main} width={720} height={1280} fps={30} durationInFrames={60} />
  <Composition id="NvidiaV4" component={NvidiaV4} width={720} height={1280} fps={30} durationInFrames={661} />
  <Composition id="Lustig" component={Lustig} width={720} height={1280} fps={30} durationInFrames={1548} />
  <Composition id="Cassie" component={Cassie} width={720} height={1280} fps={30} durationInFrames={1592} />
  <Composition id="Demara" component={Demara} width={720} height={1280} fps={30} durationInFrames={1638} />
  <Composition id="Salad" component={Salad} width={720} height={1280} fps={30} durationInFrames={1566} />
  <Composition id="Petrov" component={Petrov} width={720} height={1280} fps={30} durationInFrames={1560} />
  <Composition id="Forger" component={Forger} width={720} height={1280} fps={30} durationInFrames={1377} />
  <Composition id="Bernhard" component={Bernhard} width={720} height={1280} fps={30} durationInFrames={2022} />
  <Composition id="Dam" component={Dam} width={720} height={1280} fps={30} durationInFrames={1578} />
  <Composition id="Dam2" component={Dam2} width={720} height={1280} fps={30} durationInFrames={1578} />
  <Composition id="ThumbForger" component={ThumbForger} width={1280} height={720} fps={30} durationInFrames={2} />
  <Composition id="ThumbBernhard" component={ThumbBernhard} width={1280} height={720} fps={30} durationInFrames={2} />
  <Composition id="ThumbForgerV" component={ThumbForgerV} width={720} height={1280} fps={30} durationInFrames={2} />
  <Composition id="ThumbBernhardV" component={ThumbBernhardV} width={720} height={1280} fps={30} durationInFrames={2} />
  <Composition id="ThumbDamV" component={ThumbDamV} width={720} height={1280} fps={30} durationInFrames={2} />
</>;
