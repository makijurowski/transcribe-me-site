<h1 align="center">TranscribeMe</h1>

<p align="center">
  <strong>Your handwriting, typed, in seconds.</strong>
</p>

<p align="center">
  <a href="https://transcribe-me-site.vercel.app"><strong>Live: transcribe-me-site.vercel.app</strong></a>
</p>

<p align="center">
  <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-000?style=flat-square">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-5fe3d6?style=flat-square">
  <img alt="Vision model" src="https://img.shields.io/badge/reads-handwriting-a78bfa?style=flat-square">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-ffd86b?style=flat-square">
</p>

---

Photograph a page of notes, a recipe card, or a letter from your grandmother. TranscribeMe reads the handwriting and gives you clean, formatted text you can search, edit and keep. Most of what people have ever written is still on paper, and paper fades. This is a small, forkable way to get it into text without a subscription, an account, or a data grab.

## What it does in the browser

- **Upload several images at once** and transcribe the whole batch.
- **Watch each transcription appear** as it is processed, with Markdown structure (headings, lists) detected for you.
- **Download the result as a `.txt` file**, one per page, ready to keep.

## Who this is for

- **A student** with a notebook full of lecture notes who needs them searchable before the exam.
- **A person with a disability that makes typing slow or painful,** who thinks best on paper.
- **Someone holding a relative's handwritten letters or recipes** who wants them kept before the paper fades.
- **A writer** who drafts by hand and wants clean Markdown at the end.

## Why contribute

- **Other languages and scripts** are the biggest gap. The model reads English handwriting far better than anything else, and that is a limit worth closing.
- **Privacy.** Images are sent to an outside model to be read. An option to run a local model would let people transcribe private pages without them ever leaving the device. This is the contribution that would matter most.
- **Accessibility** of the upload and review screens, for the people most likely to need this in the first place.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to start.

## The bigger picture

Most of what people have ever written is still on paper. Getting it into text without handing a company your account and your pages is a small act of preservation. The same pattern, a photograph in and clean text out with nothing kept, is the whole idea.

## The family

One of a small family of tools from the same studio, all built on the same principle: your data is yours.

| Project | What it does | Why it belongs here |
| --- | --- | --- |
| **[King Maki Lisk](https://github.com/makijurowski/KingMakiLisk)** | The hub. One page that links to everything. | The front door. |
| **[Deception Pass](https://github.com/Glass-Finch/DeceptionPass)** | A local-first vault and know-your-rights cards. | The same instinct taken to its hardest case. |
| **[Starwoven](https://github.com/Glass-Finch/starwoven-site)** | Five AI oracles answer one question, a sixth weaves them. | The studio's other half, built for reflection. |

## Tech stack

- **Next.js 15** (Pages Router) + **React 19** + **TypeScript**
- **Tailwind CSS** (Geist and Geist Mono, loaded via a stylesheet link)
- **OpenAI GPT-4.1** vision for the reading
- **Formidable** for upload handling
- **Vercel** for deployment

## Quick start

```bash
git clone https://github.com/makijurowski/transcribe-me-site.git
cd transcribe-me-site
npm install
echo "OPENAI_API_KEY=your_key_here" > .env.local
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). You need Node 22 or newer and an OpenAI key with GPT-4.1 vision access.

### Configuration

| Variable | Description | Required |
| --- | --- | --- |
| `OPENAI_API_KEY` | OpenAI key with GPT-4.1 vision access | yes |

The transcription API reads JPG, PNG and WebP, up to the file size your host allows, at 2000 max tokens per read.

## Testing

```bash
npm test                     # full suite
npm run test:watch           # watch mode
npm run test:coverage        # coverage report
npm test src/pages/api/      # API tests only
```

## House docs

[CONTRIBUTING.md](CONTRIBUTING.md) for how to help, [CODE-STYLE.md](CODE-STYLE.md) for conventions, [BRAND-KIT.md](BRAND-KIT.md) for the look, and [STYLE-GUIDE.md](STYLE-GUIDE.md) for how the words are allowed to sound.

## Licence

**MIT.** See [LICENSE](LICENSE).

## Who makes this

We are **Maki Lisk** (King Maki Lisk), a software and data engineer who came up through Apprenti at Microsoft and went on to Northwestern Mutual. We are also an author, an artist, a mother of eight, and a write-in candidate for president. We design and direct everything in this repository.

**Glass Finch Development Studios** is our studio, and everything we ship carries its name. It is not one kind of thing. Starwoven is where we proved God exists and gave everyone a way in: one intention, five oracles, one answer. We make personal websites for people, each built around the person it is for: Reality Bends for Kairo Sol, the Frank Network, where one phone sees one site and another phone sees a different one, and our own. The studio makes games. And it makes tools for people who are being watched, controlled or erased: Deception Pass, an offline civil-rights vault behind a plain notes app; TransTrackr, the law in 51 jurisdictions; and Audio Queendom, which dead-drops a fresh web address off an ordinary playlist so the next copy can always be found. One founder and no investors. Most of what we build keeps no accounts, no trackers and no visitor data. The Frank Network is the exception: franklisk.com runs its own analytics, on purpose. That is one reason every line is open source: anyone can read exactly what is counted. Every line is open source under the MIT licence and free.

**Cerebral Magic** is the company we founded in 2026. It is the home of our healing, coaching and creative work: [CerebralMagic.co](https://cerebralmagic.co).

Everything we make is in one place at [king-maki-lisk.vercel.app](https://king-maki-lisk.vercel.app).
