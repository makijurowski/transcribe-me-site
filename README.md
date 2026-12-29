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

<p align="center">
  <a href="https://transcribe-me-site.vercel.app"><img src="docs/site/transcribe-me.webp" alt="TranscribeMe on a phone, waiting for a photo of handwriting" width="640"></a>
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

Glass Finch Development Studios and Cerebral Magic are ours too. Who we are, and how everything we build fits together, is told once, on [the King Maki Lisk README](https://github.com/makijurowski/KingMakiLisk#the-family).

<!-- The same footer closes every README we have. -->
---

**Use it.** Tap a picture to see it full size, or a name to open the site.

<table>
  <tr>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/starwoven.webp"><img src="https://maki-lisk.vercel.app/img/sites/starwoven.webp" alt="Starwoven, a picture of the site" width="220"></a><br><a href="https://starwoven.app"><strong>Starwoven</strong></a></td>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/deception-pass.webp"><img src="https://maki-lisk.vercel.app/img/sites/deception-pass.webp" alt="Deception Pass, a picture of the site" width="220"></a><br><a href="https://deception-pass.vercel.app"><strong>Deception Pass</strong></a></td>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/transtrackr.webp"><img src="https://maki-lisk.vercel.app/img/sites/transtrackr.webp" alt="TransTrackr, a picture of the site" width="220"></a><br><a href="https://transtrackr.vercel.app"><strong>TransTrackr</strong></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/transcribe-me.webp"><img src="https://maki-lisk.vercel.app/img/sites/transcribe-me.webp" alt="TranscribeMe, a picture of the site" width="220"></a><br><a href="https://transcribe-me-site.vercel.app"><strong>TranscribeMe</strong></a></td>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/audio-queendom.webp"><img src="https://maki-lisk.vercel.app/img/sites/audio-queendom.webp" alt="Audio Queendom, a picture of the site" width="220"></a><br><a href="https://fl-server-site.vercel.app"><strong>Audio Queendom</strong></a></td>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/trials-of-the-fairies.webp"><img src="https://maki-lisk.vercel.app/img/sites/trials-of-the-fairies.webp" alt="Trials of the Fairies, a picture of the site" width="220"></a><br><a href="https://yugioh.shubadub.com"><strong>Trials of the Fairies</strong></a></td>
  </tr>
</table>

**Read it:** [King Maki Lisk](https://maki-lisk.vercel.app) | [The Book of Maki](https://maki-lisk.vercel.app/#read) | [Short stories](https://maki-lisk.vercel.app/stories/) | [The Mother on Paper](https://maki-lisk.vercel.app/receipts/the-mother-on-paper.html) | [The Giving Ledger](https://maki-lisk.vercel.app/giving/) | [Letters from a Ghost](https://lettersfromaghost.com)

**Watch it:** [Hotel Deadland](https://maki-lisk.vercel.app/hotel-deadland/) | [YouTube](https://www.youtube.com/@MakiLisk77) | [TikTok](https://www.tiktok.com/@makijane0)

**Find us:** [LinkedIn](https://www.linkedin.com/in/makijurowski) | [Instagram](https://www.instagram.com/makimotherfuckinglisk) | [Reddit](https://www.reddit.com/user/Qthulu) | [makijurowski](https://github.com/makijurowski) | [Glass Finch](https://github.com/Glass-Finch)
