// Text to video: a prompt in, a video with sound out.

import { make } from "./tikiapi.mjs";

await make("text_to_video", {
  model: "happywan",
  prompt: "A grandmother on roller skates delivers fresh bread through an old town at sunrise, waves to the baker and jumps over a sleeping cat. Steadicam from the front, church bells, wheels on cobblestones",
  duration: 10,
  aspect_ratio: "16:9",
  resolution: "480p",
});
