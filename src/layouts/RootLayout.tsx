import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router';

import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import HomepageSameAsJsonLd from '@/components/HomepageSameAsJsonLd';
import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Site-wide <title> and <meta> live in the <Helmet> below. Individual pages can
 * override them by rendering their own <Helmet> — last-mounted wins.
 */
interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      <Helmet>
        <title>Sidveksa — Webcraft Studio | E-Commerce & AI Web Development</title>
        <meta name="description" content="Sidveksa Webcraft Studio builds custom websites, e-commerce platforms, AI integrations and business automation. Premium digital experiences, engineered end-to-end." />
        <link rel="icon" href="https://sidveksa.netlify.app/favicon.ico" />
      </Helmet>
      <HomepageSameAsJsonLd />
      <ScrollRestoration />
      <Header />
      {children}
      <Footer />
      <FloatingWhatsApp />
    </Website>
  );
}

;window.__airoRenderReceipts?.evaluated("/src/layouts/RootLayout.tsx","0bf149f629b63609340f6b90c5f3e68b02bf939d20662fcb1091260a15b6e695");