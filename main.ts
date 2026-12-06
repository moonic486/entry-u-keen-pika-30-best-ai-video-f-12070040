import { mkdirSync, writeFileSync } from "node:fs";

// The entry text is the deliverable: one compact, rerunnable formula, written to
// /output/entry.txt for the grader. Keep it under the 1000-character gate.
const FORMULA = `TOOLS: ComfyUI+SDXL/PixarXL+IPAdapter FaceID, AnimateDiff v3, ControlNet, ElevenLabs, Suno, ffmpeg.
CHAR: 3-view sheet+face crop; "Milo, orange tabby, green eyes, blue knitted scarf"; seed 4242; same sheet+crop via IPAdapter 0.85 every scene.
PROMPT: "Pixar 3D, warm light, [sheet], [action], [set], [shot], [motion], 9:16,24fps"; neg: extra limbs, face warp, scarf drift.
FLOW: lock sheet+seed > one style block > 5s takes 832x1472,24fps, motion 4-6, ctx16, overlap4, CFG5.5, 24 steps dpmpp_2m > one take/scene+one LUT > voice+SFX+score > 24fps H.264 1080x1920.
S1 "Milo walks in gentle rain, unlit lantern, wide tracking"; S2 "lantern glows gold, rain sparkles, slow push-in"; S3 "Milo shares light with friends under one umbrella, slow pan"; same seed+ref.
SOUND: one ElevenLabs voice/character (Milo warm breathy meow, one take reused); rain loop+lantern chime; one piano cue A72bpm, swell S2, resolve S3.
LOCK: reuse sheet, seed, ref, LUT, voice, style, 24fps; check scarf/eyes/glow vs S1.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
