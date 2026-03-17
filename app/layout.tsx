import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Alishba Zafar Abbasi - AI Engineer',
  description:
    'Portfolio of Alishba Zafar Abbasi. AI Engineer building production LLM systems, RAG pipelines, and conversational AI.',
  keywords: ['AI Engineer', 'LLM', 'RAG', 'Machine Learning', 'Portfolio'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
