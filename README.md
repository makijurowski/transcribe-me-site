# 📝 TranscribeMe

**Your handwriting, typed, in seconds.**

Photograph a page of notes, a recipe card or a letter from your grandmother. TranscribeMe reads the handwriting and gives you clean, formatted text you can search, edit and keep. Most of what people have ever written is still on paper, and paper fades.

## Who This Is For

- **A student** with a notebook full of lecture notes who needs them searchable before the exam.
- **A person with a disability that makes typing slow or painful,** who thinks best on paper.
- **Someone holding a relative's handwritten letters or recipes** who wants them kept before the paper fades.
- **A writer** who drafts by hand and wants clean Markdown at the end.

## Why Contribute

- **Handwriting in other languages and scripts** is the biggest gap.
- **Privacy.** Images are sent to an outside model for reading. An option to run a local model would let people transcribe private pages without them leaving the device.
- **Accessibility** of the upload and review screens.

## The Bigger Picture

Most of what people have ever written is still on paper. Getting it into text without a subscription, an account or a data grab is a small act of preservation, and this repo is a simple, forkable way to do it.

## Why TranscribeMe?

- **Lightning Fast**: Upload multiple images and get transcriptions in seconds
- **Smart Recognition**: Advanced AI understands various handwriting styles and layouts
- **Perfect Formatting**: Automatically detects titles, dates, lists, and structure
- **Export Ready**: Download transcriptions as text files for immediate use
- **Privacy Focused**: Your images are processed securely and not stored permanently
- **Developer Friendly**: Built with modern web technologies and fully tested

## Features

- **Bulk Upload Support** - Process multiple images simultaneously
- **Markdown Formatting** - Smart detection of headings, lists, and structure
- **Instant Downloads** - Export transcriptions as .txt files
- **Clean Interface** - Intuitive design that gets out of your way
- **Real-time Preview** - See your transcriptions as they're processed
- **Developer Ready** - Full TypeScript support and comprehensive test suite

## Technology Stack

- **Next.js 15.3** - React framework for production
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **OpenAI GPT-4.1** - Advanced vision AI for text recognition
- **Formidable** - Robust file upload handling

## Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher)
- **OpenAI API key** with GPT-4.1 access
- A modern web browser

## Quick Start

1. **Clone the repository**

```bash
bash
git clone https://github.com/yourusername/transcribeme.git
cd transcribeme
```

2. **Install dependencies:**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```bash
OPENAI_API_KEY=your_api_key_here
```

4. **Start the development server**

```bash
npm run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000) and start transcribing!

## Testing

TranscribeMe comes with a comprehensive test suite to ensure reliability and quality.

### Running Tests

Run all tests:

```bash
npm test
```

Run tests in watch mode during development:

```bash
npm run test:watch
```

Run tests with coverage report:

```bash
npm run test:coverage
```

Run only API tests:

```bash
npm test src/pages/api/
```

Run only component tests:

```bash
npm test src/pages/tests/
```

## Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key with GPT-4.1 access | ✅ |

### API Configuration

The transcription API uses:

- **Model**: GPT-4.1 vision
- **Max Tokens**: 2000
- **File Types**: JPG, PNG, WebP
- **Max File Size**: Determined by your hosting platform

## Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create your feature branch**

   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Write tests** for your changes
4. **Run the test suite**

   ```bash
   npm test
   ```

5. **Commit your changes**

   ```bash
   git commit -m 'Add amazing feature'
   ```

6. **Push to your branch**

   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**

### Development Guidelines

- Write TypeScript for type safety
- Add tests for new functionality
- Follow existing code style
- Update documentation for new features
- Ensure tests pass before submitting PRs

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Who makes this

**Maki Lisk** (King Maki Lisk) is a software and data engineer who came up through Apprenti at Microsoft and went on to Northwestern Mutual. She is also an author, an artist, a mother of eight, and a write-in candidate for president. She designs and directs everything in this repository.

**Glass Finch Development Studios** is her open-source studio. It builds privacy and safety tools for people who need them and gives them away under the MIT licence.

**Cerebral Magic** is the company she founded in 2026. It is the home of her healing, coaching and creative work: [CerebralMagic.co](https://cerebralmagic.co).

Everything she makes is in one place at [king-maki-lisk.vercel.app](https://king-maki-lisk.vercel.app).
