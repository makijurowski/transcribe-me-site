import Head from "next/head";
import "../styles/globals.css";
import type { AppProps } from "next/app";

// Fonts load from a stylesheet link rather than next/font/google. next/font fetches the font CSS at
// build time, and that call was failing the production build. Same fonts (Geist, Geist Mono), same
// --font-geist-sans / --font-geist-mono variables (defined in globals.css), no build-time fetch.
export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
        />
      </Head>
      <main className="antialiased">
        <Component {...pageProps} />
      </main>
    </>
  );
}
