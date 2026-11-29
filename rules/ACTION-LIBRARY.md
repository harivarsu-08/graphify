# ACTION LIBRARY (what exists; extend and log new entries)
## Implemented in engine/src/style/puppet.ts
- Pose params: mood (smile, grin, laugh, shock, worry, gulp, angry, deadpan), arms (down, up, hold, point, head, chest, box, shrug) + armK blend, nerv (tremble > 0.5, blush, brow twitch), sweat (sliding + flung drops), squash (+stretch/-squash), tilt, lookX, flip, hunch, air, walk phase + speed.
- Outfits: suit(+tie), blazer, leather, hoodie, shirt; hair: short, swept, bob, grey; glasses, badge, hat, shoe colour.
## Implemented patterns in examples/NvidiaDemo.tsx (copy, then adapt)
- Jump-back shock (anticipation squash -> stretch air -> landing squash), analytic stair hops + tumble + slide, walk-to-door-reach-open-walk-through, carrying a box (box follows hand with bob), crowd cheering behind a door with camera flashes, quake (throne shake with decay), counters, calendar circle draw, chart line draw.
## To build the first time they are needed (recipe)
- Throw: wind-up (arm back, squash) -> release at hand position -> projectile parabola p = p0 + v t + g t^2/2, spin, impact reaction.
- Pick up / put down: reach (arms: point to object height), grasp frame, object parented to hand with offset, release with settle.
- Eat / drink: object to mouth along arc, mouth opens (laugh/gulp mouth), chew bob 6 Hz small, swallow = throat dip + eyes close.
- Fight: stance, wind-up, strike with extended arm + stretch, hit-stop 3 frames, target knock-back with squash and tilt, cartoon-safe.
- Farm work: dig (arm arc + tool prop), sow (hand scatter + seed sprites), water (can tilt + droplet particles), growth (scale spring on sprout meshes timed to words), harvest (pull + carry basket).
- Fear / cry / celebrate: cower (hunch + tremble + arms head), tears particles, jump with arms up + confetti.
- Sit / stand: pose with chair contact, hips lower, legs bent (add `sit` leg mode to puppet.ts).
- Day->night: sun/moon on arc meshes + sky gradient plane + directional light colour + window glow; stars as small additive Glow sprites with twinkle; lamp glow turns on at dusk.
Add every new pose/prop here with its pose-param names and the scene where first used.
## Added in nvidia-v4 (engine/src/style/extra.tsx + puppet.ts)
- puppet.ts: `armR` / `armL` IK hand targets ([x, y] in puppet-height units, x from body centre, y from feet) + `armRK` / `armLK` blend. Used for: sipping a mug, lifting a crown off the head, carrying it, pushing a domino, holding press cameras / phones.
- extra.tsx helpers: `Cam` (Catmull-Rom camera path, micro handheld <=0.004, impact shake decaying < 0.5 s, FOV kicks), `camAt`, `FaceGroup` + `hand()` (props that stay glued to a puppet's hand).
- extra.tsx props: Arrow3D, Extrude (any outlined polygon), Domino (pivots on its leading edge; chain rule: next starts when angle = asin(gap/h), rest angle = acos(th/spacing)), Globe, Crown, Throne, SpotCone, Curtain, Lectern, Building (lit windows), StreetLamp, StreetSign, Taxi, Hydrant, Bench, Bin, Barrier, PressCam, ChipStack, Card, Dice, HangLamp, Mug, Stars.
- Patterns in videos/NvidiaV4.tsx: cable snap + falling arrow spearing the floor (parabolic drop + rotation + crack decal + debris arcs); mug released into a ballistic arc then a puddle; crown lift -> carry -> place with settle bounce; domino chain + winding small chain + hinged sign flipping up; 240 Hz crown physics sliding off a shaking throne and bouncing on a sphere; whip transition (translateX + blur).
## Added in lustig-v5 (engine/src/style/extra2.tsx, videos/Lustig*.tsx)
- Props (extra2.tsx): Newspaper (fold 0..1), Eiffel (Extrude legs + clipped canvas lattice, `rust` 0..1 grows streaks), Letter (stamp 0..1 slams a red FORGED stamp), Suitcase (open lid + cash), CashStack, Envelope, Bulb (idea glow), Paddle, Brick, Table, Chandelier, Flag, Bell (press), WallHole (wall with a rectangular window opening), Torch, ProtestSign.
- Shared (videos/LustigShared.tsx): Scene wrapper (ghost/zoom/flash/whip), Bunting, Awning, RoundTable, Tree, Cloud, Poster, looks (lustig, poisson, crowd[8]).
- FRAMING FACT: a puppet's head centre sits at ~0.68 x h and hands at 0.4-0.6 x h. Aim the camera `look.y` at ~0.43 x h of the subject and keep pos.y 2.2-2.6 so the face lands ~35-45% from the top (captions own 69%+).
- Fake sitting: raise the puppet (y=0.45, shadow off) behind a seat/desk box that hides the legs. Camera-facing billboards cannot show backs: place listeners to the side and use lookX.
- Patterns: newspaper held by two IK hands then folded (S1/S13 mirror), crowd procession walking through a real door hole (S3), stamp-on-letter at a word frame, item sliding along a table with easing + hand push (S9), pocketing = item follows hand then shrinks behind torso, split-flap board that settles letter by letter (S10), brick-wall build with 2 victims (reach -> lift -> arc -> settle) (S14), bell press + key handoff (S15).
- Windows tooling notes: use a SHORT project path (<= ~60 chars, e.g. C:\s3d), python3 may be a Store stub (use python), stills.mjs/align.py patched to be portable.
## Added in cassie-v6 (engine/src/style/extra3.tsx, videos/Cassie*.tsx)
- Props (extra3.tsx): Carriage (horse, opening door, wheel spin = distance / r), MoneyBag, Portrait (drawn tycoon / lady / "?" with label), CardTower (house of cards; `wob` wobble, `fall` 0..1 staggered collapse), Organ (gold pipes light up with k), ThoughtCloud, Sparkle. Letter (extra2) now takes head / stampText / stampColor (e.g. green APPROVED).
- Patterns: walk out of a real doorway to a carriage, then a trip on the step (anticipation squash -> forward tilt + arms up -> recovery); paper released from a hand -> flutter fall (sine sway, tumbling) -> bend + pick up -> read -> "freeze" (fov kick + ice glints); a giant document as set (counter, header pop, signature drawn stroke by stroke, wax seal); thought cloud with portraits joined by a dotted line; oath hand + "zip the lips"; gossip chain (each listener gasps in sequence with a "!" pop); crowd shuffles into a queue; letter crumple -> throw arc into a bin; letter -> paper plane -> flight through a window; catch + read + shrug + "?"; house-of-cards hold -> collapse; polite hat-tip bows.
- Boarding a vehicle: move the billboard into the vehicle box (it is hidden inside), then close the door.
