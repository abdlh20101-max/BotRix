import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BotRix - منصة إنشاء بوتات ذكية',
  description: 'منصة SaaS لإنشاء بوتات ذكية مدعومة بـ OpenAI. بدون كود، بدون تعقيد.',
  keywords: 'بوت, ذكاء اصطناعي, OpenAI, SaaS, chatbot',
  authors: [{ name: 'BotRix Team' }],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://botrix.app',
    title: 'BotRix - منصة إنشاء بوتات ذكية',
    description: 'منصة SaaS لإنشاء بوتات ذكية مدعومة بـ OpenAI',
    siteName: 'BotRix',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0f0f0f" />
      </head>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
