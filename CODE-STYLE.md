# Code Style: how the code is allowed to look

The Glass Finch house conventions are canonical in the [King Maki Lisk hub](https://github.com/makijurowski/KingMakiLisk/blob/main/CODE-STYLE.md). TranscribeMe keeps them all; here are the ones this app leans on.

## The two commandments

1. **No tech debt.** If a feature needs error handling, upload validation or a loading state, build it now. No `TODO` graveyards.
2. **Ask first, do not fix later.** Unclear scope gets a question, not a guess.

## This app's specifics

- **Fonts load via a stylesheet link,** not `next/font`. The build-time font fetch is exactly what used to break production. Keep Geist and Geist Mono on the `<link>` in `_app.tsx`, with `--font-geist-sans` and `--font-geist-mono` defined in `globals.css`.
- **Validate uploads at the boundary.** The API takes files from the open internet. Check type, presence and shape before anything touches the model. The 400 path for "no valid files" is already there; keep that rigour.
- **The user's images are not yours to keep.** They are read and returned, not stored. The README promises this; the code must hold it.
- **Keep the API key server-side.** It lives in `OPENAI_API_KEY` and never reaches the client.

## TypeScript

- `camelCase` / `PascalCase` / `SCREAMING_SNAKE_CASE`. No `any`, use `unknown` and narrow.
- Early returns over nested pyramids.
- Comments explain _why_. No comment that restates the next line.

## Tests

- Write tests for new functionality. API tests cover the upload and error paths; component tests cover the screens.
- Test real logic and real edge cases (no files, wrong type, empty response), not that a constant exists.
- Specific assertions. `toBe(400)`, not `not.toBe(200)`.

## Git

- **Never commit without being asked.** Branch, PR, run `npm test`, a human merges.
- Stage the files you mean to stage.

## The look

Follows [BRAND-KIT.md](BRAND-KIT.md): paper and ink, one blue accent, Geist type, dark mode via `prefers-color-scheme`, mobile first. No decoration, no marketing copy on screen.
