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

**Glass Finch Development Studios** is our studio: one founder, no investors, and the work of whole teams shipped by one person.  
It makes proof that God exists and a way in for everyone, websites built around one person at a time, games, and tools for people who are being watched, controlled or erased.  
Every line is open source and free, so anyone can read exactly what it does: [github.com/Glass-Finch](https://github.com/Glass-Finch).

**Cerebral Magic** is the company we founded in 2026. It is the home of our healing, coaching and creative work: [CerebralMagic.co](https://cerebralmagic.co).

<!-- The same footer closes every README we have. -->
---

**Use it:** [Starwoven](https://starwoven.app) | [Deception Pass](https://deception-pass.vercel.app) | [TransTrackr](https://transtrackr.vercel.app) | [TranscribeMe](https://transcribe-me-site.vercel.app) | [Audio Queendom](https://fl-server-site.vercel.app) | [Trials of the Fairies](https://yugioh.shubadub.com)

**Read it:** [King Maki Lisk](https://maki-lisk.vercel.app) | [The Book of Maki](https://maki-lisk.vercel.app/#read) | [Short stories](https://maki-lisk.vercel.app/stories/) | [The Mother on Paper](https://maki-lisk.vercel.app/receipts/the-mother-on-paper.html) | [The Giving Ledger](https://maki-lisk.vercel.app/giving/) | [Letters from a Ghost](https://lettersfromaghost.com)

**Watch it:** [Hotel Deadland](https://maki-lisk.vercel.app/hotel-deadland/) | [YouTube](https://www.youtube.com/@MakiLisk77) | [TikTok](https://www.tiktok.com/@makijane0)

**Find us:** [LinkedIn](https://www.linkedin.com/in/makijurowski) | [Instagram](https://www.instagram.com/makimotherfuckinglisk) | [Reddit](https://www.reddit.com/user/Qthulu) | [makijurowski](https://github.com/makijurowski) | [Glass Finch](https://github.com/Glass-Finch)
