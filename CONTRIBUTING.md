# Contributing to TranscribeMe

This is a small tool that does one clear thing: turns a photo of handwriting into clean text, without keeping your pages. Help making it do that for more people is very welcome.

## The short version

1. Fork, branch off `main`, keep the change focused.
2. Match the house style: [CODE-STYLE.md](CODE-STYLE.md) for code, [STYLE-GUIDE.md](STYLE-GUIDE.md) for words, [BRAND-KIT.md](BRAND-KIT.md) for the look.
3. Write tests for new behaviour. Run `npm test`.
4. Open a pull request that says what changed and why. Wait for a human.

## What is especially welcome

- **Other languages and scripts.** English handwriting reads far better than anything else right now. Improving non-English and non-Latin reading is the single biggest gap.
- **A local-model option.** Images currently go to an outside model. A way to run the reading locally would let people transcribe private pages without them leaving the device. This is the contribution that would matter most, and it is the whole privacy story.
- **Accessibility** of the upload and review screens, for the people most likely to need this.

## The one rule that is not negotiable

**The user's images are not yours to keep.** The README promises that pages are read and returned, not stored. Any change that quietly logs, caches or ships a user's image somewhere breaks the one promise this tool makes. Do not do it.

## What makes a change easy to merge

- Small and in scope. One idea per pull request.
- Finishes itself. No new tech debt, no "tests later."
- No marketing copy. If you are adding words to a screen, read [STYLE-GUIDE.md](STYLE-GUIDE.md) first. Describe the thing, do not sell it.

## Be a person about it

Take the note, fix the thing, move on. Nobody owes you a merge.

## Licence

**MIT.** Your contribution ships under MIT. By opening a pull request you confirm the code is yours to give.
