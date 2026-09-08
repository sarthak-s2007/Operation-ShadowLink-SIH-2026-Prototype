import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { PersonaProvider } from '@/context/PersonaContext';

export const metadata: Metadata = {
  title: 'Operation ShadowLink | NCRB Intelligence Workbench',
  description: 'AI-Powered Criminal Network Analysis System — SIH26189',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-zinc-950 text-slate-200 antialiased min-h-screen flex flex-col font-sans">
        <PersonaProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
        </PersonaProvider>
      </body>
    </html>
  );
}
