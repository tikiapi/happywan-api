<p align="center"><a href="https://tikiapi.com/models/happywan"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.webp"><img src="assets/banner-light.webp" alt="HappyWan API on TikiAPI: 2 to 45 seconds in one order" width="100%"></picture></a></p>

<h1 align="center">HappyWan API</h1>

<p align="center"><b>HappyWan costs $0.07 a second at 720p on TikiAPI: $2.10 for a whole 30-second video. Alibaba's own price is $2.48.</b><br>Working examples in Python and Node.js: a video from text, from a photo, between two frames, and from several references at once.</p>

<p align="center">
<a href="https://tikiapi.com/dashboard/keys"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-key-dark.webp"><img src="assets/button-key-light.webp" alt="Get an API key" width="188"></picture></a>
<a href="https://tikiapi.com/docs"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-docs-dark.webp"><img src="assets/button-docs-light.webp" alt="Read the docs" width="188"></picture></a>
<a href="https://tikiapi.com/create"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-create-dark.webp"><img src="assets/button-create-light.webp" alt="Try it in the browser" width="188"></picture></a>
</p>

## Price

| | 30-second video | Price at Alibaba | You save | Rate |
| --- | --- | --- | --- | --- |
| **480p** | **$1.05** | $1.24 | 15% | $0.035 / s |
| **720p** | **$2.10** | $2.48 | 15% | $0.07 / s |
| **1080p** | **$4.50** | $4.95 | 9% | $0.15 / s |

Alibaba's price: [Alibaba Cloud Model Studio: model pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing), checked Dec 22, 2026.

<p align="center"><a href="https://tikiapi.com/models/happywan"><img src="https://tikiapi.com/card/happywan.png" alt="HappyWan price on TikiAPI right now" width="560"></a><br><sub>This card is drawn from the live catalog: it always shows today's price.</sub></p>

No subscription, and the balance never expires. $5 unlocks every model.

## Quick start

**1. Get a key.** [Create an account](https://tikiapi.com/login) and [make a key](https://tikiapi.com/dashboard/keys). A test key (`tk_test_…`) is free and returns sample results, so you can build everything before you spend anything.

**2. Run an example.**

```bash
git clone https://github.com/tikiapi/happywan-api
cd happywan-api
export TIKIAPI_KEY=tk_live_...

# Python 3.9 or newer
pip install -r requirements.txt
python examples/python/text_to_video.py

# or Node.js 18 or newer, nothing to install
node examples/node/text_to_video.mjs
```

Each example asks for the exact price first, places the order, waits for it and saves the file next to you.

<details>
<summary><b>One request with plain cURL</b></summary>

```bash
# 1. Start the video
curl https://api.tikiapi.com/v1/generations \
  -H "Authorization: Bearer $TIKIAPI_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "happywan",
    "prompt": "A golden tiki statue in sunglasses rides a wave at sunset, camera low over the water, warm light",
    "duration": 10,
    "aspect_ratio": "16:9",
    "resolution": "720p"
  }'

# 2. Check it until "status" is "succeeded"
curl https://api.tikiapi.com/v1/generations/GENERATION_ID \
  -H "Authorization: Bearer $TIKIAPI_KEY"
```

</details>

## Examples

| Example | Code | One run |
| --- | --- | --- |
| **Text to video**<br>A prompt in, a video with sound out | [Python](examples/python/text_to_video.py) · [Node.js](examples/node/text_to_video.mjs) | $0.35 |
| **Image to video**<br>The video starts on your photo | [Python](examples/python/first_frame.py) · [Node.js](examples/node/first_frame.mjs) | $0.18 |
| **First and last frame**<br>Two photos, the model films the way between them | [Python](examples/python/first_last_frame.py) · [Node.js](examples/node/first_last_frame.mjs) | $0.35 |
| **Reference images**<br>Your product in your place | [Python](examples/python/references.py) · [Node.js](examples/node/references.mjs) | $0.35 |
| **Webhook**<br>A signed call to your server when an order is ready | [Python](examples/python/webhook.py) · [Node.js](examples/node/webhook.mjs) | Free |
| **Client**<br>Price, order, wait, save: one small file to copy into your project | [Python](examples/python/tikiapi.py) · [Node.js](examples/node/tikiapi.mjs) | |

**First and last frame**

> The day passes over the beach bar in one locked shot: the sun crosses the sky, the shutter opens, the lights and torches come on, night falls. Waves all the way through, then music and voices

<table><tr><td align="center"><img src="assets/inputs/beach-bar-sunrise.jpg" alt="Input image 1" width="260"><br><sub>First frame</sub></td><td align="center"><img src="assets/inputs/beach-bar-night.jpg" alt="Input image 2" width="260"><br><sub>Last frame</sub></td></tr></table>

**Reference images**

> The bottle from the first image stands on the counter of the beach bar from the second image. A hand slides it towards the camera, the label stays sharp, the string lights sway. Slow push-in, waves and a quiet ukulele

<table><tr><td align="center"><img src="assets/inputs/bottle.jpg" alt="Input image 1" width="260"><br><sub>First image</sub></td><td align="center"><img src="assets/inputs/beach-bar-night.jpg" alt="Input image 2" width="260"><br><sub>Second image</sub></td></tr></table>

## What you can send

| Field | Type | Required | Value |
| --- | --- | --- | --- |
| `model` | string | Yes | happywan |
| `prompt` | string | Yes | What happens in the video. Up to 4,000 characters. |
| `duration` | integer | Yes | Length in seconds, 2 to 45. You pay for exactly this many. |
| `aspect_ratio` | string | No | One of 16:9, 9:16, 1:1, 4:3, 3:4, 21:9. |
| `resolution` | string | No | 480p, 720p, 1080p |
| `images` | string[] | No | Up to 30 reference images as public https links (PNG, JPEG or WebP). |
| `image_mode` | string | No | reference (default): images are references. first_frame: the video starts on your one image. first_last_frame: it starts on the first image and ends on the second. Frames can't be mixed with reference videos or audio. |
| `audios` | string[] | No | Up to 10 reference audio clips (MP3 or WAV, up to 15 MB, 45 s in all) as public https links, next to at least one image or video. |
| `videos` | string[] | No | Up to 10 reference videos as public https links (MP4 or MOV, up to 50 MB each, 45 s in all). 480p, 720p, 1080p only; billed by the clip's seconds, the videos' own seconds are free. |

**Length:** 2 to 45 seconds · **Resolution:** 480p, 720p and 1080p · **Aspect ratios:** 16:9, 9:16, 1:1, 4:3, 3:4, 21:9 · **Sound:** Yes, in every video · **Reference images:** Up to 30 · **First and last frame:** Yes · **Reference videos:** Up to 10 · **Reference audio:** Up to 10 · **Result files:** Kept for 30 days

Model id: `happywan`. `POST /v1/generations/estimate` takes the same fields and answers with the price, without placing the order. The whole API is in the [OpenAPI file](https://tikiapi.com/openapi.json).

## Use it from Claude Code, Codex or Cursor

Connect the MCP server once and ask in plain words. You sign in in the browser, so there is no key to copy.

```bash
# Claude Code: then run /mcp and sign in
claude mcp add --transport http tikiapi https://mcp.tikiapi.com/mcp

# Codex
codex mcp add tikiapi --url https://mcp.tikiapi.com/mcp
codex mcp login tikiapi
```

Cursor: add this to `~/.cursor/mcp.json`.

```json
{ "mcpServers": { "tikiapi": { "url": "https://mcp.tikiapi.com/mcp" } } }
```

Then ask:

> Make a 15-second HappyWan video from these three photos, 480p first. Show me the price before you order.

## Errors worth handling

Every error has the same shape: `{ "error": { "code", "message", "retryable", "request_id" } }`. Branch on `code`.

| Code | What to do |
| --- | --- |
| `insufficient_balance` | The balance doesn't cover the order. `top_up_url` in the error leads to the top-up page |
| `rate_limited`, `too_many_concurrent_jobs` | Wait for the seconds in `Retry-After`, or send `queue: true` to let the order wait its turn |
| `invalid_parameter` | `path` names the field and `hint` says what is expected |
| `content_refused`, `input_refused` | The model refused the prompt or a file. Change it before you send it again |
| `bad_input_file` | The link must be public and lead straight to the file |
| `provider_busy`, `timed_out` | Send the order again in a few minutes |

[All error codes](https://tikiapi.com/docs/errors)

## Questions

**Is HappyWan cheaper on TikiAPI than at Alibaba?**<br>
Yes. 30-second video, 720p: $2.10 on TikiAPI, $2.48 at Alibaba's published price. That is 15% less.

**How long can a HappyWan video be?**<br>
From 2 to 45 seconds in one request. You choose the length with the duration parameter.

**What resolution does HappyWan output?**<br>
480p, 720p and 1080p. You pick it with the resolution parameter; each size has its own price.

**Does HappyWan generate sound?**<br>
Yes. Every video comes with audio generated together with the picture, in one pass.

**Can I give HappyWan my own files?**<br>
Yes. One request takes up to 30 images, up to 10 videos and up to 10 audio files.

## The same key works for

<p align="center">
<a href="https://github.com/tikiapi/seedance-2.6-api"><img src="assets/more/seedance-2.6-api.webp" alt="Seedance 2.6 API" width="132"></a>
<a href="https://github.com/tikiapi/wan-3.0-api"><img src="assets/more/wan-3.0-api.webp" alt="Wan 3.0 API" width="132"></a>
<a href="https://github.com/tikiapi/kling-4.5-api"><img src="assets/more/kling-4.5-api.webp" alt="Kling 4.5 API" width="132"></a>
<a href="https://github.com/tikiapi/nano-banana-3-api"><img src="assets/more/nano-banana-3-api.webp" alt="Nano Banana 3 API" width="132"></a>
<a href="https://github.com/tikiapi/gemini-omni-api"><img src="assets/more/gemini-omni-api.webp" alt="Gemini Omni 1.2 Flash API" width="132"></a>
<a href="https://github.com/tikiapi/magi-2-api"><img src="assets/more/magi-2-api.webp" alt="MAGI-2 API" width="132"></a>
<a href="https://github.com/tikiapi/muse-api"><img src="assets/more/muse-api.webp" alt="Muse Video 2 and Muse Image 2 API" width="132"></a>
<a href="https://github.com/tikiapi/gpt-image-api"><img src="assets/more/gpt-image-api.webp" alt="GPT Image 2.6 API" width="132"></a>
<a href="https://github.com/tikiapi/seedream-api"><img src="assets/more/seedream-api.webp" alt="Seedream 5.5 and 5.0 API" width="132"></a>
<a href="https://github.com/tikiapi/suno-api"><img src="assets/more/suno-api.webp" alt="Suno V6 API" width="132"></a>
<a href="https://github.com/tikiapi/audio-api"><img src="assets/more/audio-api.webp" alt="Fish Audio, ElevenLabs and Whisper API" width="132"></a>
<a href="https://github.com/tikiapi/llm-api"><img src="assets/more/llm-api.webp" alt="Claude, GPT, Gemini, Kimi, GLM and Grok API" width="132"></a>
</p>

[All models and prices](https://tikiapi.com/models) · [Docs](https://tikiapi.com/docs) · [Skills for AI agents](https://github.com/tikiapi/skills) · [Status](https://status.tikiapi.com) · [support@tikiapi.com](mailto:support@tikiapi.com)

<sub>The code is under the [MIT licence](LICENSE). HappyWan is made by Alibaba; the name belongs to its owner. TikiAPI is an independent service, not affiliated with Alibaba. The golden Tiki was drawn with Nano Banana 3 on TikiAPI.</sub>
