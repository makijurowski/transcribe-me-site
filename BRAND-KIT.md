# Brand Kit: TranscribeMe

Part of the Glass Finch family. The house brand is canonical in the [King Maki Lisk hub](https://github.com/makijurowski/KingMakiLisk/blob/main/BRAND-KIT.md). TranscribeMe's own skin is deliberately plain: it is a tool that turns paper into text, so it should feel like paper and ink and get out of the way.

## Mood

Paper and ink. Clean, light, quiet. The interface is a worktable, not a showroom. A page comes in, text comes out, nothing distracts from the before and after. Utilitarian is the aesthetic, on purpose.

## Colour

A small, honest palette. The app leans on Tailwind neutrals with one accent; keep it that tight.

| Role | Value | Where it goes |
| --- | --- | --- |
| Paper | `#ffffff` / `#fff8f2` | the page background, warm white like real paper |
| Ink | `#171717` | text |
| Ink soft | `#525252` | secondary text |
| Accent | `#2f6fe0` | the one blue: the transcribe button, links, focus rings |
| Line | `#e5e5e5` | borders and dividers |

Dark mode flips paper to near-black (`#0a0a0a`) and ink to `#ededed`, which the app already does via `prefers-color-scheme`. One accent, used sparingly. No gradients, no decoration.

## Type

**Geist** for text, **Geist Mono** for the transcribed output and any code. Loaded from a stylesheet link (not `next/font`, whose build-time fetch used to break the build), exposed as `--font-geist-sans` and `--font-geist-mono`. Geist Mono on the output is a small, correct touch: typed text that came off a page should look typed.

## Don't

- Don't add a second accent colour. One blue is the whole system.
- Don't decorate. The page and its transcription are the content; chrome stays invisible.
- Don't put marketing language on screen. See [STYLE-GUIDE.md](STYLE-GUIDE.md).
