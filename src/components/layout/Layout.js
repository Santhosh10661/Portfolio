import Head from 'next/head';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout({
  children,
  title = 'Santhosh K — Creative Frontend Developer | React, Next.js & React Native',
  description = 'Frontend Developer based in Chennai with 1.5+ years building production web platforms and cross-platform mobile apps using React.js, Next.js, and React Native.',
  ogImage = '/certificates/React Basics.jpg',
  darkHero = false,
}) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
      </Head>

      <Header darkHero={darkHero} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
